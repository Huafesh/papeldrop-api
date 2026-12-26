from __future__ import annotations

import asyncio
import ipaddress
import json
import logging
import os
import re
import shutil
import socket
import subprocess
import threading
import time
import uuid
import zipfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs, urlparse

import httpx
import yt_dlp

from .config import (
    ALLOW_PRIVATE_URLS,
    DOWNLOAD_DIR,
    FILE_TTL_SECONDS,
    MAX_CONCURRENT_JOBS,
    MAX_DURATION_SECONDS,
    MAX_FILESIZE_MB,
    MAX_PLAYLIST_ITEMS,
    PLAYLIST_CONCURRENCY,
    POST_DOWNLOAD_CLEANUP_SECONDS,
    STATS_FILE,
    get_cookies_file,
    get_ffmpeg_location,
    get_js_runtimes,
)
from .spotify import (
    apply_custom_metadata_and_cover,
    fetch_spotify_entity,
    fetch_spotify_track_cover,
    is_spotify_url,
    parse_spotify_url,
    search_youtube_for_spotify_track,
)
from .social_resolvers import (
    is_custom_social_url,
    resolve_social_media,
)

logger = logging.getLogger("omnidl.downloader")

_PREVIEW_LOCK = threading.Lock()
_PREVIEW_STORE: dict[str, dict[str, Any]] = {}
_PREVIEW_MAX_ITEMS = 80

_STATS_LOCK = threading.Lock()


def get_total_downloads() -> int:
    with _STATS_LOCK:
        try:
            if STATS_FILE.is_file():
                data = json.loads(STATS_FILE.read_text(encoding="utf-8"))
                return max(0, int(data.get("total_downloads", 0)))
        except Exception:
            pass
        return 0


def increment_total_downloads(delta: int = 1) -> int:
    step = max(1, int(delta))
    with _STATS_LOCK:
        cur = 0
        try:
            if STATS_FILE.is_file():
                data = json.loads(STATS_FILE.read_text(encoding="utf-8"))
                cur = max(0, int(data.get("total_downloads", 0)))
        except Exception:
            cur = 0
        nxt = cur + step
        try:
            tmp = STATS_FILE.with_suffix(".tmp")
            tmp.write_text(json.dumps({"total_downloads": nxt}), encoding="utf-8")
            os.replace(tmp, STATS_FILE)
        except OSError:
            pass
        return nxt
_PREVIEW_TTL_SECONDS = 1800


def register_preview(url: str, headers: dict[str, str], kind: str, content_type: str) -> str:
    """Register a yt-dlp-verified media stream for short-lived inline browser preview."""
    now = time.time()
    token = uuid.uuid4().hex[:16]
    safe_headers: dict[str, str] = {}
    for k, v in (headers or {}).items():
        if isinstance(k, str) and isinstance(v, str) and k.lower() in (
            "user-agent",
            "referer",
            "origin",
            "accept",
            "accept-language",
            "cookie",
        ):
            safe_headers[k] = v
    if "User-Agent" not in safe_headers and "user-agent" not in {k.lower() for k in safe_headers}:
        safe_headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"

    with _PREVIEW_LOCK:
        # Evict expired entries
        expired = [k for k, v in _PREVIEW_STORE.items() if now - v["created_at"] > _PREVIEW_TTL_SECONDS]
        for k in expired:
            _PREVIEW_STORE.pop(k, None)
        # Evict oldest if over capacity
        if len(_PREVIEW_STORE) >= _PREVIEW_MAX_ITEMS:
            oldest = sorted(_PREVIEW_STORE.items(), key=lambda kv: kv[1]["created_at"])[: len(_PREVIEW_STORE) - _PREVIEW_MAX_ITEMS + 1]
            for k, _ in oldest:
                _PREVIEW_STORE.pop(k, None)
        _PREVIEW_STORE[token] = {
            "url": url,
            "headers": safe_headers,
            "kind": kind,
            "content_type": content_type,
            "created_at": now,
        }
    return token


def get_preview_entry(token: str) -> dict[str, Any] | None:
    if not token or not re.match(r"^[a-f0-9]{16}$", token):
        return None
    now = time.time()
    with _PREVIEW_LOCK:
        entry = _PREVIEW_STORE.get(token)
        if not entry:
            return None
        if now - entry["created_at"] > _PREVIEW_TTL_SECONDS:
            _PREVIEW_STORE.pop(token, None)
            return None
        return dict(entry)


def _select_preview_payload(
    info: dict[str, Any],
    video_streams: list[dict[str, Any]],
    audio_streams: list[dict[str, Any]],
) -> tuple[str, str, str]:
    """Return (preview_url, preview_kind, embed_url) without any extra network calls."""
    ext_key = (info.get("extractor_key") or info.get("extractor") or "").lower()
    vid_id = str(info.get("id") or "").strip()
    embed_url = ""
    if "youtube" in ext_key and re.match(r"^[A-Za-z0-9_-]{11}$", vid_id):
        embed_url = f"https://www.youtube-nocookie.com/embed/{vid_id}?autoplay=1&rel=0&modestbranding=1"
    elif "vimeo" in ext_key and vid_id.isdigit():
        embed_url = f"https://player.vimeo.com/video/{vid_id}?autoplay=1"

    def _is_direct_http(fmt: dict[str, Any]) -> bool:
        u = fmt.get("url") or ""
        if not u.startswith(("http://", "https://")):
            return False
        proto = (fmt.get("protocol") or "").lower()
        if any(bad in proto for bad in ("m3u8", "dash", "f4m", "rtmp", "rtsp")):
            return False
        if ".m3u8" in u.lower().split("?")[0] or ".mpd" in u.lower().split("?")[0]:
            return False
        return True

    # 1) Prefer combined video+audio direct MP4/WebM stream (instant start, native <video controls>, no ads!)
    muxed_candidates: list[tuple[tuple[int, int, int], dict[str, Any]]] = []
    for vf in video_streams:
        if not _is_direct_http(vf):
            continue
        has_audio = vf.get("acodec") not in (None, "none")
        if vf.get("acodec") is None and not audio_streams:
            has_audio = True
        if not has_audio:
            continue
        ext = (vf.get("ext") or "").lower()
        if ext not in ("mp4", "webm", "mov", "m4v"):
            continue
        qp = _extract_quality_p(vf) or 360
        is_mp4 = 1 if ext == "mp4" else 0
        is_h264 = 1 if "avc" in (vf.get("vcodec") or "").lower() or "h264" in (vf.get("vcodec") or "").lower() else 0
        # Target ~480-720p for fast responsive preview streaming
        ideal_dist = -abs(qp - 480) if qp <= 720 else -(qp - 480) * 2
        muxed_candidates.append(((is_mp4, is_h264, ideal_dist), vf))

    if muxed_candidates:
        muxed_candidates.sort(key=lambda x: x[0], reverse=True)
        chosen = muxed_candidates[0][1]
        ext = (chosen.get("ext") or "mp4").lower()
        ctype = "video/webm" if ext == "webm" else "video/mp4"
        hdrs = chosen.get("http_headers") or info.get("http_headers") or {}
        tok = register_preview(chosen["url"], hdrs, "video", ctype)
        return f"/api/preview/{tok}", "video", embed_url

    # 2) Audio-only direct stream (SoundCloud, Bandcamp, audio-only links, or YouTube audio fallback)
    audio_candidates: list[tuple[tuple[int, float], dict[str, Any]]] = []
    for af in audio_streams:
        if not _is_direct_http(af):
            continue
        ext = (af.get("ext") or "").lower()
        if ext not in ("m4a", "mp3", "webm", "ogg", "opus", "aac", "mp4"):
            continue
        pref = 2 if ext in ("mp3", "m4a") else 1
        abr = float(af.get("abr") or af.get("tbr") or 0)
        audio_candidates.append(((pref, abr), af))

    if audio_candidates:
        audio_candidates.sort(key=lambda x: x[0], reverse=True)
        chosen = audio_candidates[0][1]
        ext = (chosen.get("ext") or "m4a").lower()
        ctype_map = {
            "mp3": "audio/mpeg",
            "m4a": "audio/mp4",
            "mp4": "audio/mp4",
            "aac": "audio/aac",
            "webm": "audio/webm",
            "ogg": "audio/ogg",
            "opus": "audio/ogg",
        }
        hdrs = chosen.get("http_headers") or info.get("http_headers") or {}
        tok = register_preview(chosen["url"], hdrs, "audio", ctype_map.get(ext, "audio/mpeg"))
        return f"/api/preview/{tok}", "audio", embed_url

    # 3) Fallback direct info["url"] if simple direct link
    if _is_direct_http(info):
        ext = (info.get("ext") or "mp4").lower()
        is_aud = ext in ("mp3", "m4a", "ogg", "opus", "wav", "aac")
        ctype = "audio/mpeg" if is_aud else "video/mp4"
        tok = register_preview(info["url"], info.get("http_headers") or {}, "audio" if is_aud else "video", ctype)
        return f"/api/preview/{tok}", ("audio" if is_aud else "video"), embed_url

    return "", "", embed_url

SAFE_FORMAT_RE = re.compile(r"^[A-Za-z0-9_+\-/=\[\].<> ,()]+$")
SAFE_LANG_RE = re.compile(r"^[A-Za-z0-9_-]{2,24}$")

SUBTITLE_LANG_NAMES: dict[str, str] = {
    "es": "Español",
    "es-419": "Español (LatAm)",
    "es-es": "Español (España)",
    "en": "Inglés",
    "en-us": "Inglés (EE. UU.)",
    "en-gb": "Inglés (UK)",
    "pt": "Portugués",
    "pt-br": "Portugués (Brasil)",
    "fr": "Francés",
    "de": "Alemán",
    "it": "Italiano",
    "ja": "Japonés",
    "ko": "Coreano",
    "ru": "Ruso",
    "zh-hans": "Chino (Simpl.)",
    "zh-hant": "Chino (Trad.)",
}

PRIORITY_SUB_LANGS = ("es", "es-419", "es-es", "en", "en-us", "pt", "pt-br", "fr", "de", "it", "ja", "ko")


def format_views(count: int | float | None) -> str:
    if not count or count <= 0:
        return ""
    n = float(count)
    if n >= 1_000_000_000:
        return f"{n / 1_000_000_000:.1f}B vistas"
    if n >= 1_000_000:
        return f"{n / 1_000_000:.1f}M vistas"
    if n >= 1_000:
        return f"{n / 1_000:.1f}K vistas"
    return f"{int(n)} vistas"


def _extract_subtitles_list(info: dict[str, Any]) -> list[dict[str, Any]]:
    manual = info.get("subtitles") or {}
    auto = info.get("automatic_captions") or {}
    results: list[dict[str, Any]] = []
    seen_base: set[str] = set()

    def lang_label(code: str) -> str:
        low = code.lower()
        if low in SUBTITLE_LANG_NAMES:
            return SUBTITLE_LANG_NAMES[low]
        parts = low.split("-")
        base = parts[0]
        if base in SUBTITLE_LANG_NAMES:
            # Hide opaque YouTube track IDs like "en-nP7-2PuUl7o"
            if len(parts) > 1 and len(parts[1]) <= 4 and parts[1].isalpha():
                return f"{SUBTITLE_LANG_NAMES[base]} ({parts[1].upper()})"
            return SUBTITLE_LANG_NAMES[base]
        return code.upper()

    # 1. Manual subtitles (prioritizing common languages first)
    ordered_manual = sorted(
        (k for k in manual.keys() if k != "live_chat"),
        key=lambda c: (PRIORITY_SUB_LANGS.index(c.lower()) if c.lower() in PRIORITY_SUB_LANGS else 999, c),
    )
    for code in ordered_manual[:10]:
        if not manual.get(code):
            continue
        results.append({"lang": code, "label": lang_label(code), "auto": False})
        seen_base.add(code.lower().split("-")[0])

    # 2. Automatic captions (only for priority languages not already present manually)
    for code in PRIORITY_SUB_LANGS:
        # Find exact or case-insensitive key in auto
        matched_key = next((k for k in auto.keys() if k.lower() == code), None)
        if not matched_key or not auto.get(matched_key):
            continue
        base = code.split("-")[0]
        if base in seen_base:
            continue
        results.append({"lang": matched_key, "label": f"{lang_label(matched_key)} (Auto)", "auto": True})
        seen_base.add(base)
        if len(results) >= 12:
            break

    return results


def search_media(query: str, limit: int = 8) -> dict[str, Any]:
    """Search YouTube / YouTube Music by text query when the user doesn't have a link."""
    cleaned = (query or "").strip()
    if len(cleaned) < 2:
        raise MediaError("Escribe al menos 2 caracteres para buscar.")

    capped = max(1, min(12, int(limit)))
    opts = _base_ydl_opts()
    opts.update(
        {
            "skip_download": True,
            "extract_flat": "in_playlist",
            "noplaylist": True,
            "ignoreerrors": True,
        }
    )

    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            res = ydl.extract_info(f"ytsearch{capped}:{cleaned}", download=False)
    except Exception as exc:
        logger.warning("search_media failed for %r: %s", cleaned, exc)
        raise MediaError(translate_ytdlp_error(exc))

    entries = [e for e in (res.get("entries") or []) if isinstance(e, dict) and e.get("id")] if res else []
    items: list[dict[str, Any]] = []
    for e in entries:
        vid = str(e.get("id") or "")
        if not vid:
            continue
        dur = e.get("duration")
        thumb = _resolve_flat_entry_thumb(e, "Youtube")
        items.append(
            {
                "id": vid,
                "title": (e.get("title") or "Sin título").strip(),
                "uploader": (e.get("uploader") or e.get("channel") or "").strip(),
                "duration": dur,
                "duration_text": format_duration(dur),
                "views_text": format_views(e.get("view_count")),
                "thumbnail": thumb,
                "url": f"https://www.youtube.com/watch?v={vid}",
            }
        )

    return {"query": cleaned, "count": len(items), "results": items}


def download_subtitle_srt(url: str, lang: str, auto: bool = False, title_hint: str = "") -> tuple[bytes, str]:
    """Download a single subtitle track and convert it to clean UTF-8 .srt."""
    cleaned_url = validate_url(url)
    clean_lang = (lang or "").strip()
    if not SAFE_LANG_RE.match(clean_lang):
        raise MediaError("Código de idioma de subtítulo inválido.")

    sub_dir = DOWNLOAD_DIR / f"sub-{uuid.uuid4().hex[:10]}"
    sub_dir.mkdir(parents=True, exist_ok=True)
    try:
        opts = _base_ydl_opts()
        opts.update(
            {
                "skip_download": True,
                "writesubtitles": not auto,
                "writeautomaticsub": bool(auto),
                "subtitleslangs": [clean_lang],
                "subtitlesformat": "srt/vtt/best",
                "outtmpl": str(sub_dir / "subtitle.%(ext)s"),
            }
        )
        if get_ffmpeg_location() is not None:
            opts["postprocessors"] = [{"key": "FFmpegSubtitlesConvertor", "format": "srt"}]

        with yt_dlp.YoutubeDL(opts) as ydl:
            ydl.extract_info(cleaned_url, download=True)

        srt_files = list(sub_dir.glob("*.srt"))
        if not srt_files:
            # Fallback to any downloaded subtitle file (.vtt, .ass, etc.)
            srt_files = [p for p in sub_dir.iterdir() if p.is_file()]
        if not srt_files:
            raise MediaError("No se encontraron subtítulos descargables en ese idioma.")

        sub_file = srt_files[0]
        ext = sub_file.suffix.lower() or ".srt"
        base_name = sanitize_filename(title_hint or "subtitulos", max_len=95)
        filename = f"{base_name}.{clean_lang}{ext}"
        return sub_file.read_bytes(), filename
    except MediaError:
        raise
    except Exception as exc:
        logger.warning("Subtitle download failed (%s, %s): %s", cleaned_url, clean_lang, exc)
        raise MediaError(translate_ytdlp_error(exc))
    finally:
        shutil.rmtree(sub_dir, ignore_errors=True)


_ISO639_2_MAP: dict[str, str] = {
    "es": "spa",
    "en": "eng",
    "pt": "por",
    "fr": "fra",
    "de": "deu",
    "it": "ita",
    "ja": "jpn",
    "ko": "kor",
    "ru": "rus",
    "zh": "zho",
    "ar": "ara",
    "hi": "hin",
    "nl": "nld",
    "pl": "pol",
    "tr": "tur",
    "vi": "vie",
    "th": "tha",
    "id": "ind",
    "uk": "ukr",
}

_SRT_TIME_RE = re.compile(
    r"^\s*(?:(\d{1,2}):)?(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(?:(\d{1,2}):)?(\d{2}):(\d{2})[,.](\d{3})"
)
_VTT_INLINE_TAG_RE = re.compile(r"</?c(?:\.[^>]*)?>|<\d{2}:\d{2}:\d{2}\.\d{3}>", re.IGNORECASE)
_FFMPEG_TIME_RE = re.compile(r"time=(\d+):(\d{2}):(\d{2}(?:\.\d+)?)")


def _resolve_ffmpeg_exe() -> str:
    loc = get_ffmpeg_location()
    if loc:
        p = Path(loc)
        if p.is_file():
            return str(p)
        if p.is_dir():
            for name in ("ffmpeg.exe", "ffmpeg"):
                cand = p / name
                if cand.is_file():
                    return str(cand)
    found = shutil.which("ffmpeg")
    if found:
        return found
    raise MediaError("FFmpeg no está disponible para incrustar subtítulos en el MP4.")


def _lang_to_iso639_2(lang: str) -> str:
    base = (lang or "").strip().lower().split("-")[0].split("_")[0]
    return _ISO639_2_MAP.get(base, "und")


def _format_srt_ts(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    hrs, rem = divmod(ms_total, 3_600_000)
    mins, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1_000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def _clean_and_shift_srt(
    raw_bytes: bytes,
    offset_seconds: float = 0.0,
    max_duration: float | None = None,
) -> bytes:
    """Clean UTF-8/VTT artifacts, remove rolling-caption flicker, and shift timestamps for trimmed clips."""
    text = raw_bytes.decode("utf-8-sig", errors="replace").replace("\r\n", "\n").replace("\r", "\n")
    blocks = re.split(r"\n{2,}", text)
    offset = max(0.0, float(offset_seconds or 0.0))

    cues: list[tuple[float, float, str]] = []
    for block in blocks:
        lines = [ln for ln in block.split("\n") if ln.strip()]
        if not lines:
            continue
        ts_idx = -1
        m = None
        for idx, ln in enumerate(lines[:3]):
            m = _SRT_TIME_RE.match(ln)
            if m:
                ts_idx = idx
                break
        if ts_idx < 0 or not m:
            continue

        h1, m1, s1, ms1, h2, m2, s2, ms2 = m.groups()
        start_s = int(h1 or 0) * 3600 + int(m1) * 60 + int(s1) + int(ms1) / 1000.0
        end_s = int(h2 or 0) * 3600 + int(m2) * 60 + int(s2) + int(ms2) / 1000.0
        if end_s <= offset + 0.01:
            continue

        new_start = max(0.0, start_s - offset)
        new_end = end_s - offset
        if max_duration is not None and max_duration > 0:
            if new_start >= max_duration:
                continue
            new_end = min(new_end, max_duration)
        if new_end <= new_start + 0.02:
            continue

        body_lines: list[str] = []
        for raw_ln in lines[ts_idx + 1 :]:
            cleaned = _VTT_INLINE_TAG_RE.sub("", raw_ln).strip()
            if cleaned and (not body_lines or body_lines[-1] != cleaned):
                body_lines.append(cleaned)
        if not body_lines:
            continue
        cue_text = "\n".join(body_lines)

        # Drop 10-80ms duplicate flash cues common in auto-generated captions
        if cues and (new_end - new_start) < 0.09 and cues[-1][2] == cue_text:
            continue
        cues.append((new_start, new_end, cue_text))

    if not cues:
        return b""

    out_parts: list[str] = []
    for idx, (st, en, body) in enumerate(cues, start=1):
        out_parts.append(f"{idx}\n{_format_srt_ts(st)} --> {_format_srt_ts(en)}\n{body}\n")
    return ("\n".join(out_parts)).encode("utf-8")


def _extract_mp4_covr(mp4_path: Path) -> Any:
    try:
        from mutagen.mp4 import MP4  # type: ignore

        tags = MP4(str(mp4_path))
        if tags and "covr" in tags:
            return list(tags["covr"])
    except Exception:
        pass
    return None


def _restore_mp4_covr(mp4_path: Path, covr_val: Any) -> None:
    if not covr_val:
        return
    try:
        from mutagen.mp4 import MP4  # type: ignore

        tags = MP4(str(mp4_path))
        tags["covr"] = covr_val
        tags.save()
    except Exception:
        pass


def _extract_mp3_apic(mp3_path: Path) -> list[Any]:
    try:
        from mutagen.id3 import ID3  # type: ignore

        tags = ID3(str(mp3_path))
        return list(tags.getall("APIC"))
    except Exception:
        return []


def _restore_mp3_apic(mp3_path: Path, apics: list[Any]) -> None:
    if not apics:
        return
    try:
        from mutagen.id3 import ID3, ID3NoHeaderError  # type: ignore

        try:
            tags = ID3(str(mp3_path))
        except ID3NoHeaderError:
            tags = ID3()
        tags.delall("APIC")
        for frame in apics:
            tags.add(frame)
        tags.save(str(mp3_path), v2_version=3)
    except Exception:
        pass


def _run_ffmpeg_cancellable(
    cmd: list[str],
    cwd: Path,
    job: DownloadJob,
    *,
    duration_sec: float | None = None,
    pct_start: float = 72.0,
    pct_end: float = 99.0,
    stage_label: str = "Procesando archivo con FFmpeg...",
    error_message: str = "FFmpeg no pudo procesar el archivo.",
) -> None:
    """Execute FFmpeg with cancellation polling and live encoding progress from stderr."""
    creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0) if os.name == "nt" else 0
    proc = subprocess.Popen(
        cmd,
        cwd=str(cwd),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        creationflags=creationflags,
    )
    tail_lines: list[str] = []
    last_emit = 0.0

    def _drain_stderr() -> None:
        nonlocal last_emit
        if not proc.stderr:
            return
        buf = bytearray()
        try:
            while True:
                ch = proc.stderr.read(1)
                if not ch:
                    break
                if ch in (b"\r", b"\n"):
                    if buf:
                        line = buf.decode("utf-8", errors="replace").strip()
                        buf.clear()
                        if line:
                            tail_lines.append(line)
                            if len(tail_lines) > 40:
                                tail_lines.pop(0)
                            if duration_sec and duration_sec > 0:
                                m = _FFMPEG_TIME_RE.search(line)
                                if m:
                                    now = time.monotonic()
                                    if now - last_emit >= 0.25:
                                        last_emit = now
                                        cur_s = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
                                        frac = max(0.0, min(1.0, cur_s / duration_sec))
                                        pct = pct_start + frac * (pct_end - pct_start)
                                        job.update(
                                            status="processing",
                                            percent=max(job.percent, min(pct_end, pct)),
                                            speed="",
                                            eta="",
                                            stage_label=stage_label,
                                        )
                else:
                    buf.extend(ch)
        except Exception:
            pass

    reader = threading.Thread(target=_drain_stderr, daemon=True)
    reader.start()

    try:
        while proc.poll() is None:
            if job.cancel_event.is_set():
                proc.terminate()
                try:
                    proc.wait(timeout=2.5)
                except subprocess.TimeoutExpired:
                    proc.kill()
                raise DownloadCancelledError()
            time.sleep(0.15)
    finally:
        reader.join(timeout=2.0)

    if proc.returncode != 0:
        err_tail = " | ".join(tail_lines[-5:])
        logger.error("FFmpeg command failed (rc=%s): %s", proc.returncode, err_tail)
        raise MediaError(error_message)


def _trim_local_media_file(
    media_path: Path,
    mode: str,
    start_time: float | None,
    end_time: float | None,
    job_dir: Path,
    job: DownloadJob,
    *,
    orig_duration: float | None = None,
    pct_start: float = 70.0,
    pct_end: float = 96.0,
) -> Path:
    """Trim an already-downloaded local MP4/MP3 with FFmpeg so audio & video never desync or drop."""
    s_val = max(0.0, float(start_time or 0.0))
    e_val = float(end_time) if end_time is not None else None
    if orig_duration and orig_duration > 0 and s_val >= orig_duration:
        raise MediaError("El tiempo de inicio del recorte supera la duración del archivo.")

    dur_limit: float | None = None
    if e_val is not None:
        if e_val <= s_val:
            raise MediaError("El tiempo final del recorte debe ser mayor que el tiempo de inicio.")
        dur_limit = e_val - s_val

    est_clip_dur = dur_limit
    if est_clip_dur is None and orig_duration and orig_duration > s_val:
        est_clip_dur = orig_duration - s_val

    ffmpeg_exe = _resolve_ffmpeg_exe()
    ext = ".mp3" if mode == "mp3" else ".mp4"
    out_tmp = job_dir / f"_trim_out{ext}"
    stage = (
        f"Recortando audio exacto ({format_duration(s_val)} → {format_duration(e_val) if e_val is not None else 'fin'})..."
        if mode == "mp3"
        else f"Recortando video con audio sincronizado ({format_duration(s_val)} → {format_duration(e_val) if e_val is not None else 'fin'})..."
    )

    saved_covr = _extract_mp4_covr(media_path) if (mode == "mp4" and job.embed_thumbnail) else None
    saved_apics = _extract_mp3_apic(media_path) if (mode == "mp3" and job.embed_thumbnail) else []

    job.update(status="processing", percent=max(job.percent, pct_start), speed="", eta="", stage_label=stage)

    cmd = [ffmpeg_exe, "-y"]
    if s_val > 0:
        cmd.extend(["-ss", f"{s_val:.3f}"])
    cmd.extend(["-i", str(media_path.resolve())])
    if dur_limit is not None:
        cmd.extend(["-t", f"{dur_limit:.3f}"])

    if mode == "mp3":
        bitrate = max(64, min(320, int(job.audio_bitrate)))
        cmd.extend(
            [
                "-vn",
                "-c:a",
                "libmp3lame",
                "-b:a",
                f"{bitrate}k",
                "-map_metadata",
                "0",
                "-avoid_negative_ts",
                "make_zero",
                out_tmp.name,
            ]
        )
    else:
        cmd.extend(
            [
                "-map",
                "0:V:0",
                "-map",
                "0:a:0?",
                "-c:v",
                "libx264",
                "-preset",
                "veryfast",
                "-crf",
                "20",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-map_metadata",
                "0",
                "-avoid_negative_ts",
                "make_zero",
                "-movflags",
                "+faststart",
                out_tmp.name,
            ]
        )

    try:
        _run_ffmpeg_cancellable(
            cmd,
            job_dir,
            job,
            duration_sec=est_clip_dur,
            pct_start=pct_start,
            pct_end=pct_end,
            stage_label=stage,
            error_message="FFmpeg no pudo recortar el archivo.",
        )
        if not out_tmp.is_file() or out_tmp.stat().st_size == 0:
            raise MediaError("FFmpeg terminó sin generar el archivo recortado.")

        os.replace(out_tmp, media_path)
        if saved_covr:
            _restore_mp4_covr(media_path, saved_covr)
        elif saved_apics:
            _restore_mp3_apic(media_path, saved_apics)
        return media_path
    finally:
        try:
            if out_tmp.exists():
                out_tmp.unlink()
        except OSError:
            pass


def _apply_mp4_subtitles(
    video_path: Path,
    srt_bytes: bytes,
    mode: str,
    lang: str,
    job_dir: Path,
    job: DownloadJob,
    *,
    clip_duration: float | None = None,
) -> Path:
    """Burn subtitles onto MP4 pixels (`burn`) or mux a toggleable mov_text track (`soft`)."""
    ffmpeg_exe = _resolve_ffmpeg_exe()
    sub_file = job_dir / "subs.srt"
    out_tmp = job_dir / "_sub_out.mp4"
    sub_file.write_bytes(srt_bytes)

    saved_covr = _extract_mp4_covr(video_path) if job.embed_thumbnail else None
    iso3 = _lang_to_iso639_2(lang)
    lang_label = SUBTITLE_LANG_NAMES.get(lang.lower(), lang.upper())

    try:
        if mode == "burn":
            force_style = (
                "FontName=Arial,FontSize=15,Bold=1,"
                "PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BackColour=&H78000000,"
                "BorderStyle=1,Outline=1.6,Shadow=0.8,Alignment=2,MarginV=16"
            )
            vf_arg = f"subtitles=subs.srt:charenc=UTF-8:force_style='{force_style}'"
            stage = f"Pegando subtítulos ({lang_label}) en el video..."
            job.update(status="processing", percent=max(job.percent, 72.0), speed="", eta="", stage_label=stage)
            cmd = [
                ffmpeg_exe,
                "-y",
                "-i",
                str(video_path.resolve()),
                "-map",
                "0:v:0",
                "-map",
                "0:a?",
                "-vf",
                vf_arg,
                "-c:v",
                "libx264",
                "-preset",
                "veryfast",
                "-crf",
                "21",
                "-pix_fmt",
                "yuv420p",
                "-c:a",
                "copy",
                "-map_metadata",
                "0",
                "-movflags",
                "+faststart",
                out_tmp.name,
            ]
            _run_ffmpeg_cancellable(
                cmd,
                job_dir,
                job,
                duration_sec=clip_duration,
                pct_start=72.0,
                pct_end=99.0,
                stage_label=stage,
                error_message="FFmpeg no pudo incrustar los subtítulos en el MP4.",
            )
        else:
            stage = f"Incrustando subtítulos ({lang_label}) en el MP4..."
            job.update(status="processing", percent=max(job.percent, 95.0), speed="", eta="", stage_label=stage)
            cmd = [
                ffmpeg_exe,
                "-y",
                "-i",
                str(video_path.resolve()),
                "-sub_charenc",
                "UTF-8",
                "-i",
                sub_file.name,
                "-map",
                "0:v:0",
                "-map",
                "0:a?",
                "-map",
                "1:0",
                "-c:v",
                "copy",
                "-c:a",
                "copy",
                "-c:s",
                "mov_text",
                "-map_metadata",
                "0",
                f"-metadata:s:s:0",
                f"language={iso3}",
                f"-metadata:s:s:0",
                f"title={lang_label}",
                "-disposition:s:0",
                "default",
                "-movflags",
                "+faststart",
                out_tmp.name,
            ]
            _run_ffmpeg_cancellable(
                cmd,
                job_dir,
                job,
                duration_sec=None,
                pct_start=95.0,
                pct_end=99.0,
                stage_label=stage,
                error_message="FFmpeg no pudo incrustar los subtítulos en el MP4.",
            )

        if not out_tmp.is_file() or out_tmp.stat().st_size == 0:
            raise MediaError("FFmpeg terminó sin generar el MP4 con subtítulos.")

        os.replace(out_tmp, video_path)
        if saved_covr:
            _restore_mp4_covr(video_path, saved_covr)
        return video_path
    finally:
        for tmp_p in (sub_file, out_tmp):
            try:
                if tmp_p.exists():
                    tmp_p.unlink()
            except OSError:
                pass

PLATFORM_ALIASES: dict[str, str] = {
    "youtube": "YouTube",
    "youtubetab": "YouTube",
    "spotify": "Spotify",
    "tiktok": "TikTok",
    "instagram": "Instagram",
    "twitter": "X (Twitter)",
    "x": "X (Twitter)",
    "facebook": "Facebook",
    "facebookreel": "Facebook",
    "pinterest": "Pinterest",
    "snapchatspotlight": "Snapchat",
    "snapchat": "Snapchat",
    "kwai": "Kwai",
    "threads": "Threads",
    "dailymotion": "DailyMotion",
    "soundcloud": "SoundCloud",
    "bluesky": "BlueSky",
    "odnoklassniki": "OK.ru",
    "reddit": "Reddit",
    "vimeo": "Vimeo",
    "twitchvod": "Twitch",
    "twitchclips": "Twitch",
    "twitch": "Twitch",
    "bandcamp": "Bandcamp",
    "bilibili": "Bilibili",
    "kick": "Kick",
    "rumble": "Rumble",
    "generic": "Enlace directo",
}


class MediaError(Exception):
    """User-facing error with clear Spanish message."""


class DownloadCancelledError(Exception):
    """Raised inside yt-dlp hook when user cancels a job."""


def validate_url(url: str) -> str:
    cleaned = (url or "").strip()
    if not cleaned:
        raise MediaError("Pega un enlace válido para continuar.")

    if not cleaned.startswith(("http://", "https://")):
        # Help users who paste "youtube.com/..." without scheme
        if "." in cleaned and " " not in cleaned and not cleaned.startswith("/"):
            cleaned = "https://" + cleaned
        else:
            raise MediaError("El enlace debe comenzar con http:// o https://.")

    parsed = urlparse(cleaned)
    if parsed.scheme not in ("http", "https") or not parsed.hostname:
        raise MediaError("El formato del enlace no es válido.")

    host = parsed.hostname.lower().strip(".")
    if not ALLOW_PRIVATE_URLS:
        if host in ("localhost", "0.0.0.0") or host.endswith(".local"):
            raise MediaError("No se permiten enlaces a direcciones locales o internas.")
        try:
            ip = ipaddress.ip_address(host)
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                raise MediaError("No se permiten direcciones IP privadas o locales.")
        except ValueError:
            # Hostname (not raw IP): resolve to guard against SSRF
            try:
                infos = socket.getaddrinfo(host, None)
                for info in infos:
                    ip = ipaddress.ip_address(info[4][0])
                    if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                        raise MediaError("No se permiten enlaces que apunten a redes internas.")
            except socket.gaierror:
                raise MediaError("No se pudo resolver el dominio del enlace. Verifica que esté bien escrito.")

    return cleaned


def validate_format_selector(selector: str) -> str:
    selector = (selector or "").strip()
    if not selector:
        return "bestvideo+bestaudio/best"
    if len(selector) > 180 or not SAFE_FORMAT_RE.match(selector):
        raise MediaError("El selector de calidad especificado no es válido.")
    return selector


def format_duration(seconds: int | float | None) -> str:
    if seconds is None or seconds < 0:
        return ""
    total = int(round(seconds))
    h, rem = divmod(total, 3600)
    m, s = divmod(rem, 60)
    if h > 0:
        return f"{h}:{m:02d}:{s:02d}"
    return f"{m}:{s:02d}"


def format_eta_human(seconds: int | float | None) -> str:
    if seconds is None or seconds < 0:
        return ""
    total = max(1, int(round(seconds)))
    if total < 60:
        return f"~{total}s"
    h, rem = divmod(total, 3600)
    m, s = divmod(rem, 60)
    if h > 0:
        return f"~{h}h {m:02d}m"
    if m >= 10 or s == 0:
        return f"~{m}m"
    return f"~{m}m {s:02d}s"


def format_bytes(size: int | float | None) -> str:
    if not size or size <= 0:
        return ""
    units = ["B", "KB", "MB", "GB"]
    val = float(size)
    for unit in units:
        if val < 1024 or unit == units[-1]:
            return f"{val:.1f} {unit}" if unit != "B" else f"{int(val)} B"
        val /= 1024
    return ""


def sanitize_filename(name: str, max_len: int = 110) -> str:
    cleaned = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name or "descarga")
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" .")
    if not cleaned:
        cleaned = "descarga"
    if len(cleaned) > max_len:
        cleaned = cleaned[:max_len].rstrip(" .")
    return cleaned


def translate_ytdlp_error(exc: Exception) -> str:
    raw = str(exc)
    low = raw.lower()
    if "unsupported url" in low:
        return "Este enlace no es compatible o no contiene un video/audio público descargable."
    if "sign in to confirm" in low or "not a bot" in low or "this content isn't available" in low or "content isn’t available" in low:
        return (
            "YouTube restringió temporalmente la IP del servidor en la nube. "
            "Configura cookies.txt en Render (/etc/secrets/cookies.txt o COOKIES_TXT_B64), "
            "o usa la app de Android / tu servidor local."
        )
    if "login required" in low or "private" in low or "members-only" in low or "subscribers" in low:
        return "Este contenido es privado o requiere iniciar sesión en la plataforma."
    if "geo" in low or "not available in your country" in low:
        return "Este contenido está bloqueado por región geográfica."
    if "video unavailable" in low or "video is unavailable" in low or "has been removed" in low or "does not exist" in low or "404" in low:
        return "El contenido no existe, fue eliminado o ya no está disponible."
    if "ffmpeg" in low or "ffprobe" in low:
        return "FFmpeg no está disponible para unir o convertir el archivo."
    if "timed out" in low or "timeout" in low:
        return "La plataforma tardó demasiado en responder. Intenta nuevamente."
    if "unable to download webpage" in low or "http error 403" in low:
        return "La plataforma rechazó temporalmente la solicitud (403). Intenta de nuevo en unos segundos."
    # Strip ANSI escape codes from yt-dlp messages
    clean = re.sub(r"\x1b\[[0-9;]*m", "", raw)
    clean = re.sub(r"^ERROR:\s*", "", clean, flags=re.IGNORECASE).strip()
    if len(clean) > 220:
        clean = clean[:220] + "..."
    return f"No se pudo procesar el enlace: {clean}"


def friendly_platform(extractor_key: str | None) -> str:
    if not extractor_key:
        return "Web"
    key = extractor_key.lower()
    if key in PLATFORM_ALIASES:
        return PLATFORM_ALIASES[key]
    for prefix, label in PLATFORM_ALIASES.items():
        if key.startswith(prefix):
            return label
    return extractor_key


def _base_ydl_opts() -> dict[str, Any]:
    opts: dict[str, Any] = {
        "quiet": True,
        "no_warnings": True,
        "noprogress": True,
        "noplaylist": True,
        "socket_timeout": 25,
        "retries": 3,
        "fragment_retries": 3,
        "nocheckcertificate": False,
        "extractor_args": {"youtube": {"skip": ["translated_subs"]}},
    }
    ffmpeg_loc = get_ffmpeg_location()
    if ffmpeg_loc:
        opts["ffmpeg_location"] = ffmpeg_loc

    js_runtimes = get_js_runtimes()
    if js_runtimes:
        opts["js_runtimes"] = js_runtimes

    cookies_file = get_cookies_file()
    if cookies_file:
        opts["cookiefile"] = cookies_file

    return opts


def _estimate_stream_size(fmt: dict[str, Any], duration: float | None) -> int | None:
    size = fmt.get("filesize") or fmt.get("filesize_approx")
    if size and size > 0:
        return int(size)
    tbr = fmt.get("tbr") or fmt.get("vbr") or fmt.get("abr")
    if tbr and duration and duration > 0:
        return int((float(tbr) * 1000 / 8) * float(duration))
    return None


def _quality_badge(quality_p: int) -> str:
    if quality_p >= 2160:
        return "4K"
    if quality_p >= 1440:
        return "2K"
    if quality_p >= 1080:
        return "Full HD"
    if quality_p >= 720:
        return "HD"
    if quality_p > 0:
        return "SD"
    return "Original"


def _codec_label(vcodec: str | None) -> str:
    vc = (vcodec or "").lower()
    if vc.startswith(("avc", "h264")):
        return "H.264"
    if vc.startswith(("hev", "hvc", "h265")):
        return "HEVC"
    if vc.startswith(("vp9", "vp09")):
        return "VP9"
    if vc.startswith(("av01", "av1")):
        return "AV1"
    if vc and vc != "none":
        return vc.split(".")[0].upper()
    return ""


def _audio_codec_label(acodec: str | None) -> str:
    ac = (acodec or "").lower()
    if ac.startswith("mp4a") or "aac" in ac:
        return "AAC"
    if "opus" in ac:
        return "Opus"
    if "mp3" in ac:
        return "MP3"
    if "vorbis" in ac:
        return "Vorbis"
    if "flac" in ac:
        return "FLAC"
    if ac and ac != "none":
        return ac.split(".")[0].upper()
    return ""


def _extract_quality_p(fmt: dict[str, Any]) -> int:
    w = fmt.get("width") or 0
    h = fmt.get("height") or 0
    if w > 0 and h > 0:
        # Use min(w, h) so 1080x1920 vertical videos (TikTok/Reels/Shorts) are labeled 1080p, not 1920p
        return int(min(w, h))
    if h > 0:
        return int(h)
    note = f"{fmt.get('format_note') or ''} {fmt.get('resolution') or ''}"
    m = re.search(r"(\d{3,4})p", note, re.IGNORECASE)
    if m:
        return int(m.group(1))
    return 0


def _is_descriptive_audio(fmt: dict[str, Any]) -> bool:
    note = f"{fmt.get('format_note') or ''} {fmt.get('format_id') or ''}".lower()
    return "descriptive" in note or "audio description" in note or "-drc" in note


def _is_watermarked(fmt: dict[str, Any]) -> bool:
    note = f"{fmt.get('format_note') or ''} {fmt.get('format_id') or ''} {fmt.get('format') or ''}".lower()
    return "watermark" in note and "no watermark" not in note and "nowm" not in note


def _video_stream_score(fmt: dict[str, Any]) -> tuple[int, int, int, int, float]:
    """Higher tuple = better candidate for a given (quality_p, fps_bucket)."""
    no_watermark = 0 if _is_watermarked(fmt) else 1
    protocol = (fmt.get("protocol") or "").lower()
    is_direct = 1 if protocol in ("https", "http") else 0

    vc = (fmt.get("vcodec") or "").lower()
    ext = (fmt.get("ext") or "").lower()
    # Prefer H.264/MP4 for fastest muxing and universal playback, then VP9, then AV1/HEVC
    if vc.startswith(("avc", "h264")) and ext == "mp4":
        codec_rank = 4
    elif vc.startswith(("avc", "h264")):
        codec_rank = 3
    elif vc.startswith(("vp9", "vp09")):
        codec_rank = 2
    elif ext == "mp4":
        codec_rank = 2
    else:
        codec_rank = 1

    has_audio = 1 if (fmt.get("acodec") not in (None, "none")) else 0
    bitrate = float(fmt.get("vbr") or fmt.get("tbr") or 0)
    return (no_watermark, is_direct, codec_rank, has_audio, bitrate)


def detect_playlist_context(url: str) -> tuple[bool, str | None]:
    """Return (is_direct_playlist, linked_playlist_url_if_single_video)."""
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    path = (parsed.path or "").lower().rstrip("/")
    qs = parse_qs(parsed.query)

    # YouTube / YouTube Music
    if any(d in host for d in ("youtube.com", "youtu.be")):
        list_ids = qs.get("list") or []
        list_id = list_ids[0].strip() if list_ids else ""
        if path == "/playlist" and list_id:
            return True, f"https://www.youtube.com/playlist?list={list_id}"
        if list_id:
            # Skip infinite auto-mix radio playlists (RD...) unless explicitly opened as /playlist
            if not list_id.upper().startswith("RD"):
                return False, f"https://www.youtube.com/playlist?list={list_id}"
        return False, None

    # SoundCloud sets / albums
    if "soundcloud.com" in host and "/sets/" in path:
        return True, url

    # Bandcamp albums
    if "bandcamp.com" in host and "/album/" in path:
        return True, url

    # Vimeo showcase / album
    if "vimeo.com" in host and ("/showcase/" in path or "/album/" in path):
        return True, url

    return False, None


PLAYLIST_VIDEO_PRESETS: list[dict[str, Any]] = [
    {
        "id": "best",
        "label": "Máxima",
        "badge": "Auto",
        "max_height": 0,
        "description": "Mejor calidad de cada video (4K/2K/HD)",
    },
    {
        "id": "1080",
        "label": "1080p",
        "badge": "Full HD",
        "max_height": 1080,
        "description": "Hasta 1080p (o la más cercana)",
    },
    {
        "id": "720",
        "label": "720p",
        "badge": "HD",
        "max_height": 720,
        "description": "Ideal calidad / peso para lotes",
    },
    {
        "id": "480",
        "label": "480p",
        "badge": "SD",
        "max_height": 480,
        "description": "Descarga más rápida y liviana",
    },
    {
        "id": "360",
        "label": "360p",
        "badge": "Ligero",
        "max_height": 360,
        "description": "Peso mínimo para listas largas",
    },
]

PLAYLIST_AUDIO_PRESETS: list[dict[str, Any]] = [
    {
        "id": "320",
        "bitrate": 320,
        "label": "320 kbps",
        "badge": "Máxima",
        "recommended": False,
        "description": "Máxima fidelidad en MP3",
    },
    {
        "id": "256",
        "bitrate": 256,
        "label": "256 kbps",
        "badge": "Muy alta",
        "recommended": False,
        "description": "Excelente calidad musical",
    },
    {
        "id": "192",
        "bitrate": 192,
        "label": "192 kbps",
        "badge": "Recomendada",
        "recommended": True,
        "description": "Balance perfecto calidad / peso",
    },
    {
        "id": "128",
        "bitrate": 128,
        "label": "128 kbps",
        "badge": "Estándar",
        "recommended": False,
        "description": "Rápido y ligero para muchas pistas",
    },
    {
        "id": "96",
        "bitrate": 96,
        "label": "96 kbps",
        "badge": "Ligero",
        "recommended": False,
        "description": "Ideal para podcasts y voz",
    },
]


def _resolve_flat_entry_url(entry: dict[str, Any], extractor_key: str) -> str:
    raw_url = (entry.get("webpage_url") or entry.get("url") or "").strip()
    if raw_url.startswith(("http://", "https://")):
        return raw_url
    eid = (entry.get("id") or raw_url).strip()
    if eid and "youtube" in (extractor_key or "").lower():
        return f"https://www.youtube.com/watch?v={eid}"
    return raw_url


def _resolve_flat_entry_thumb(entry: dict[str, Any], extractor_key: str) -> str:
    thumb = entry.get("thumbnail") or ""
    if not thumb and entry.get("thumbnails"):
        thumbs = [t for t in entry["thumbnails"] if t.get("url")]
        if thumbs:
            # Prefer a medium-res thumbnail so 50+ items load super fast
            thumb = thumbs[min(len(thumbs) - 1, 1)]["url"]
    if not thumb and entry.get("id") and "youtube" in (extractor_key or "").lower():
        thumb = f"https://i.ytimg.com/vi/{entry['id']}/mqdefault.jpg"
    return thumb


UNAVAILABLE_TITLES = {
    "[deleted video]",
    "[private video]",
    "[unavailable video]",
    "[video privado]",
    "[video eliminado]",
    "[video no disponible]",
    "deleted video",
    "private video",
    "unavailable video",
}


def _detect_unavailable_reason(entry: dict[str, Any]) -> str | None:
    title = (entry.get("title") or "").strip()
    low_title = title.lower()
    if low_title in UNAVAILABLE_TITLES:
        if "priv" in low_title:
            return "Video privado"
        if "delet" in low_title or "elimin" in low_title:
            return "Video eliminado"
        return "No disponible en la plataforma"

    avail = (entry.get("availability") or "").lower()
    if avail in ("private", "needs_auth", "subscriber_only", "premium_only"):
        return "Privado o requiere sesión"

    thumb = (entry.get("thumbnail") or "").lower()
    if "no_thumbnail" in thumb:
        return "Eliminado o oculto en la plataforma"

    dur = entry.get("duration")
    uploader = (entry.get("uploader") or entry.get("channel") or "").strip()
    # YouTube flat entries for dead/blocked songs often arrive with empty title, no duration & no uploader
    if not title and dur is None and not uploader:
        return "No disponible / sin metadatos en la plataforma"

    return None


def extract_playlist_info(url: str) -> dict[str, Any]:
    """Fast flat extraction of all items in a playlist/album."""
    cleaned_url = validate_url(url)
    opts = _base_ydl_opts()
    opts["skip_download"] = True
    opts["noplaylist"] = False
    opts["extract_flat"] = "in_playlist"
    opts["playlistend"] = MAX_PLAYLIST_ITEMS
    opts["ignoreerrors"] = True

    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(cleaned_url, download=False)
    except MediaError:
        raise
    except Exception as exc:
        logger.warning("extract_playlist_info failed for %s: %s", cleaned_url, exc)
        raise MediaError(translate_ytdlp_error(exc))

    if not info:
        raise MediaError("No se encontró información en esta playlist.")

    # If the URL actually resolved to a single media item, fall back cleanly
    if info.get("_type") != "playlist" or not info.get("entries"):
        return extract_media_info(cleaned_url, force_playlist=False)

    extractor_key = info.get("extractor_key") or info.get("extractor") or ""
    raw_entries = list(info.get("entries") or [])
    items: list[dict[str, Any]] = []
    unavailable_items: list[dict[str, Any]] = []
    total_duration = 0.0

    for orig_pos, entry in enumerate(raw_entries, start=1):
        if not entry:
            unavailable_items.append(
                {
                    "position": orig_pos,
                    "title": f"Posición #{orig_pos}",
                    "url": "",
                    "reason": "Video eliminado o no disponible",
                }
            )
            continue

        item_url = _resolve_flat_entry_url(entry, extractor_key)
        unavail_reason = _detect_unavailable_reason(entry)
        if unavail_reason or not item_url.startswith(("http://", "https://")):
            raw_title = (entry.get("title") or "").strip()
            unavailable_items.append(
                {
                    "position": orig_pos,
                    "title": raw_title or f"Posición #{orig_pos}",
                    "url": item_url if item_url.startswith(("http://", "https://")) else "",
                    "reason": unavail_reason or "Enlace no accesible",
                }
            )
            continue

        title = (entry.get("title") or "").strip()
        dur = entry.get("duration")
        if dur and dur > 0:
            total_duration += float(dur)

        items.append(
            {
                "index": len(items) + 1,
                "playlist_pos": orig_pos,
                "id": str(entry.get("id") or orig_pos),
                "title": title or f"Pista #{orig_pos}",
                "url": item_url,
                "uploader": entry.get("uploader") or entry.get("channel") or "",
                "duration": dur,
                "duration_text": format_duration(dur),
                "thumbnail": _resolve_flat_entry_thumb(entry, extractor_key),
            }
        )

    if not items:
        raise MediaError("La playlist no contiene videos o audios públicos descargables.")

    # If it's a 1-item playlist (e.g., single post wrapper), open normal single-media view
    if len(items) == 1 and len(unavailable_items) == 0:
        return extract_media_info(items[0]["url"], force_playlist=False)

    cover = info.get("thumbnail") or ""
    if not cover and info.get("thumbnails"):
        thumbs = [t for t in info["thumbnails"] if t.get("url")]
        if thumbs:
            cover = thumbs[-1]["url"]
    if not cover:
        cover = items[0].get("thumbnail") or ""

    total_reported = info.get("playlist_count") or len(raw_entries)
    truncated = len(raw_entries) >= MAX_PLAYLIST_ITEMS and total_reported > len(items)

    return {
        "media_type": "playlist",
        "title": info.get("title") or "Playlist multimedia",
        "uploader": info.get("uploader") or info.get("channel") or "",
        "platform": friendly_platform(extractor_key),
        "thumbnail": cover,
        "webpage_url": info.get("webpage_url") or cleaned_url,
        "item_count": len(items),
        "skipped_unavailable": len(unavailable_items),
        "unavailable_items": unavailable_items,
        "total_duration": total_duration if total_duration > 0 else None,
        "total_duration_text": format_duration(total_duration) if total_duration > 0 else "",
        "truncated": truncated,
        "max_items": MAX_PLAYLIST_ITEMS,
        "items": items,
        "video_presets": PLAYLIST_VIDEO_PRESETS,
        "audio_presets": PLAYLIST_AUDIO_PRESETS,
        "ffmpeg_available": get_ffmpeg_location() is not None,
    }


def extract_spotify_media_info(url: str) -> dict[str, Any]:
    """Resolve Spotify track, album, or playlist via public metadata + YouTube Music matching."""
    parsed = parse_spotify_url(url)
    if not parsed:
        raise MediaError(
            "Solo se admiten enlaces de canción, álbum o playlist pública de Spotify (open.spotify.com)."
        )

    kind, spotify_id = parsed
    try:
        entity = fetch_spotify_entity(kind, spotify_id)
    except ValueError as exc:
        raise MediaError(str(exc))

    if kind == "track":
        try:
            yt_url = search_youtube_for_spotify_track(
                title=entity["title"],
                artists=entity["artists"],
                duration_sec=entity["duration"],
                base_ydl_opts=_base_ydl_opts(),
            )
        except ValueError as exc:
            raise MediaError(str(exc))

        info = extract_media_info(yt_url, force_playlist=False)
        display_title = (
            f"{entity['artists']} - {entity['title']}"
            if entity.get("artists")
            else entity["title"]
        )
        info["platform"] = "Spotify"
        info["title"] = display_title
        info["uploader"] = entity.get("artists") or info.get("uploader") or ""
        info["spotify_title"] = entity["title"]
        info["spotify_artist"] = entity.get("artists") or ""
        info["spotify_url"] = entity["webpage_url"]
        if entity.get("thumbnail"):
            info["thumbnail"] = entity["thumbnail"]
            info["custom_cover_url"] = entity["thumbnail"]
        info["default_mode"] = "mp3"
        info["playlist_notice"] = (
            "Enlace de Spotify emparejado automáticamente con YouTube Music · Portada cuadrada incluida."
        )
        return info

    # Album or Playlist
    raw_tracks = entity.get("tracks") or []
    if not raw_tracks:
        raise MediaError("Esta playlist o álbum de Spotify no tiene canciones públicas disponibles.")

    truncated = len(raw_tracks) > MAX_PLAYLIST_ITEMS
    sliced = raw_tracks[:MAX_PLAYLIST_ITEMS]

    items: list[dict[str, Any]] = []
    total_duration = 0.0
    for idx, t in enumerate(sliced, start=1):
        dur = t.get("duration")
        if dur and dur > 0:
            total_duration += float(dur)
        items.append(
            {
                "index": idx,
                "playlist_pos": t.get("playlist_pos") or idx,
                "id": t["id"],
                "title": t["title"],
                "raw_title": t["raw_title"],
                "uploader": t.get("artists") or "",
                "url": t["url"],
                "duration": dur,
                "duration_text": format_duration(dur),
                "thumbnail": t.get("thumbnail") or entity.get("thumbnail") or "",
                "is_spotify_track": True,
            }
        )

    return {
        "media_type": "playlist",
        "title": entity["title"],
        "uploader": entity.get("uploader") or "Spotify",
        "platform": "Spotify",
        "default_mode": "mp3",
        "thumbnail": entity.get("thumbnail") or "",
        "webpage_url": entity["webpage_url"],
        "item_count": len(items),
        "skipped_unavailable": 0,
        "unavailable_items": [],
        "total_duration": total_duration if total_duration > 0 else None,
        "total_duration_text": format_duration(total_duration) if total_duration > 0 else "",
        "truncated": truncated,
        "max_items": MAX_PLAYLIST_ITEMS,
        "items": items,
        "video_presets": PLAYLIST_VIDEO_PRESETS,
        "audio_presets": PLAYLIST_AUDIO_PRESETS,
        "ffmpeg_available": get_ffmpeg_location() is not None,
    }


def extract_media_info(url: str, force_playlist: bool = False) -> dict[str, Any]:
    """Inspect a URL using yt-dlp without downloading, returning real video & audio options or playlist items."""
    cleaned_url = validate_url(url)
    if is_spotify_url(cleaned_url):
        return extract_spotify_media_info(cleaned_url)

    is_direct_playlist, linked_playlist_url = detect_playlist_context(cleaned_url)

    if force_playlist or is_direct_playlist:
        target = linked_playlist_url if (force_playlist and linked_playlist_url) else cleaned_url
        return extract_playlist_info(target)

    opts = _base_ydl_opts()
    opts["skip_download"] = True

    info: dict[str, Any] | None = None
    if is_custom_social_url(cleaned_url):
        try:
            info = resolve_social_media(cleaned_url)
        except Exception as social_exc:
            logger.info("Custom social resolver fallback to yt-dlp for %s: %s", cleaned_url, social_exc)
            try:
                with yt_dlp.YoutubeDL(opts) as ydl:
                    info = ydl.extract_info(cleaned_url, download=False)
            except Exception:
                raise MediaError(str(social_exc))
    else:
        try:
            with yt_dlp.YoutubeDL(opts) as ydl:
                info = ydl.extract_info(cleaned_url, download=False)
        except MediaError:
            raise
        except Exception as exc:
            logger.warning("extract_info failed for %s: %s", cleaned_url, exc)
            raise MediaError(translate_ytdlp_error(exc))

    if not info:
        raise MediaError("No se encontró información descargable en ese enlace.")

    playlist_notice: str | None = None
    if info.get("_type") == "playlist":
        entries = [e for e in (info.get("entries") or []) if e]
        if not entries:
            raise MediaError("La lista o publicación está vacía o no tiene medios accesibles.")
        if len(entries) > 1:
            playlist_notice = (
                f"Este enlace contiene {len(entries)} elementos; mostrando el primero disponible."
            )
        first = entries[0]
        # If flat entry lacks formats, re-extract the first item's full URL
        if not first.get("formats") and first.get("url"):
            try:
                with yt_dlp.YoutubeDL(opts) as ydl:
                    info = ydl.extract_info(first["url"], download=False)
            except Exception as exc:
                raise MediaError(translate_ytdlp_error(exc))
        else:
            info = first

    duration = info.get("duration")
    formats = info.get("formats") or []

    # Separate audio-only and video streams, ignoring storyboards/images
    audio_streams: list[dict[str, Any]] = []
    video_streams: list[dict[str, Any]] = []

    for f in formats:
        ext = (f.get("ext") or "").lower()
        note = (f.get("format_note") or "").lower()
        res_str = (f.get("resolution") or "").lower()
        if ext in ("mhtml", "jpg", "jpeg", "png", "webp", "vtt", "srt") or "storyboard" in note:
            continue

        vcodec = f.get("vcodec")
        acodec = f.get("acodec")
        video_ext = f.get("video_ext")
        audio_ext = f.get("audio_ext")

        is_audio_only_fmt = (
            vcodec == "none"
            or video_ext == "none"
            or "audio only" in res_str
        )
        has_video = (not is_audio_only_fmt) and (
            vcodec not in (None, "none")
            or (f.get("height") or 0) > 0
            or (f.get("width") or 0) > 0
        )
        has_audio = acodec not in (None, "none") or (audio_ext not in (None, "none"))

        if has_video:
            video_streams.append(f)
        elif has_audio or is_audio_only_fmt:
            if not (acodec == "none" and audio_ext == "none"):
                audio_streams.append(f)
        elif f.get("url") and ext in ("mp4", "webm", "mkv", "mov", "flv"):
            # Generic direct video link where yt-dlp omitted codec & dimensions
            video_streams.append(f)
        elif f.get("url") and ext in ("mp3", "m4a", "ogg", "opus", "wav", "flac", "aac"):
            audio_streams.append(f)

    # Filter out descriptive audio tracks if normal ones exist
    normal_audio = [a for a in audio_streams if not _is_descriptive_audio(a)]
    if normal_audio:
        audio_streams = normal_audio

    audio_streams.sort(
        key=lambda a: (
            1 if (a.get("ext") == "m4a") else 0,
            float(a.get("abr") or a.get("tbr") or 0),
        ),
        reverse=True,
    )

    best_audio_stream = audio_streams[0] if audio_streams else None
    best_audio_size = _estimate_stream_size(best_audio_stream, duration) if best_audio_stream else None

    # Group video streams by (quality_p, fps_bucket) so users see clean, real resolutions
    grouped_videos: dict[tuple[int, int], dict[str, Any]] = {}
    for vf in video_streams:
        qp = _extract_quality_p(vf)
        fps = vf.get("fps")
        fps_int = int(round(fps)) if fps else 0
        fps_bucket = 60 if fps_int >= 48 else 30
        key = (qp, fps_bucket)

        if key not in grouped_videos or _video_stream_score(vf) > _video_stream_score(grouped_videos[key]):
            grouped_videos[key] = vf

    video_options: list[dict[str, Any]] = []
    for (qp, fps_bucket), vf in sorted(grouped_videos.items(), key=lambda item: (item[0][0], item[0][1]), reverse=True):
        fid = str(vf.get("format_id") or "")
        has_audio = vf.get("acodec") not in (None, "none")
        # Some extractors don't report acodec on combined streams when ext=mp4 and no audio_streams exist
        if vf.get("acodec") is None and not audio_streams:
            has_audio = True

        w = vf.get("width") or 0
        h = vf.get("height") or 0
        fps = int(round(vf["fps"])) if vf.get("fps") else None
        is_vertical = h > w > 0

        if qp > 0:
            label = f"{qp}p"
            if fps and fps >= 48:
                label += f" {fps}fps"
        else:
            label = vf.get("format_note") or vf.get("resolution") or "Calidad original"

        dimensions = f"{w}×{h}" if (w > 0 and h > 0) else (vf.get("resolution") or "")
        v_size = _estimate_stream_size(vf, duration)
        est_size = v_size
        if not has_audio and v_size and best_audio_size:
            est_size = v_size + best_audio_size

        res_fallback = (
            f"bestvideo[height<={qp}]+bestaudio[ext=m4a]/bestvideo[height<={qp}]+bestaudio/best[height<={qp}]/best"
            if qp > 0
            else "bestvideo+bestaudio/best"
        )
        if fid:
            if has_audio:
                selector = f"{fid}/{res_fallback}"
            else:
                selector = f"{fid}+bestaudio[ext=m4a]/{fid}+bestaudio/{res_fallback}"
        else:
            selector = res_fallback

        video_options.append(
            {
                "id": f"v-{fid or qp}-{fps_bucket}",
                "format_id": fid,
                "label": label,
                "quality_p": qp,
                "badge": _quality_badge(qp),
                "dimensions": dimensions,
                "is_vertical": is_vertical,
                "fps": fps,
                "codec": _codec_label(vf.get("vcodec")),
                "has_audio": has_audio,
                "needs_merge": not has_audio,
                "filesize": est_size,
                "filesize_text": format_bytes(est_size) if est_size else "Tamaño variable",
                "format_selector": selector,
            }
        )

    # Fallback if yt-dlp exposed a direct media URL without a formats list
    if not video_options and not audio_streams and info.get("url"):
        ext = (info.get("ext") or "").lower()
        if ext not in ("mp3", "m4a", "ogg", "opus", "wav", "flac"):
            est = _estimate_stream_size(info, duration)
            video_options.append(
                {
                    "id": "v-best",
                    "format_id": "best",
                    "label": "Calidad original",
                    "quality_p": _extract_quality_p(info),
                    "badge": "Original",
                    "dimensions": info.get("resolution") or "",
                    "is_vertical": False,
                    "fps": int(round(info["fps"])) if info.get("fps") else None,
                    "codec": _codec_label(info.get("vcodec")),
                    "has_audio": True,
                    "needs_merge": False,
                    "filesize": est,
                    "filesize_text": format_bytes(est) if est else "Tamaño variable",
                    "format_selector": "bestvideo+bestaudio/best",
                }
            )

    # Build real-link-aware MP3 audio quality options
    detected_abrs: list[dict[str, Any]] = []
    seen_source_keys: set[tuple[int, str]] = set()
    source_candidates = audio_streams if audio_streams else [
        f for f in video_streams if f.get("abr") or f.get("acodec") not in (None, "none")
    ]
    for af in source_candidates:
        abr = af.get("abr") or (af.get("tbr") if af.get("vcodec") in (None, "none") else None)
        abr_int = int(round(float(abr))) if abr else 0
        acodec = _audio_codec_label(af.get("acodec")) or (af.get("ext") or "").upper()
        if abr_int > 0 and (abr_int, acodec) not in seen_source_keys:
            seen_source_keys.add((abr_int, acodec))
            detected_abrs.append({"bitrate": abr_int, "codec": acodec})

    detected_abrs.sort(key=lambda x: x["bitrate"], reverse=True)
    max_source_abr = detected_abrs[0]["bitrate"] if detected_abrs else 0
    best_source_codec = detected_abrs[0]["codec"] if detected_abrs else ""

    # Standard MP3 target bitrates + reflect detected link source quality honestly
    mp3_tiers = [
        (320, "320 kbps", "Máxima", "Ideal para audiófilos y equipos Hi-Fi"),
        (256, "256 kbps", "Muy alta", "Excelente fidelidad con menor peso"),
        (192, "192 kbps", "Alta", "Equilibrio perfecto calidad / peso"),
        (128, "128 kbps", "Estándar", "Compatible y ligero para móvil"),
        (96, "96 kbps", "Ligero", "Ideal para voz, podcasts y ahorro de datos"),
    ]
    # If the source link only offers low-bitrate audio (e.g., 48-64 kbps), add 64 kbps
    if 0 < max_source_abr <= 80:
        mp3_tiers.append((64, "64 kbps", "Original", "Coincide con la pista original ligera"))

    # Pick which bitrate best matches the link's real highest audio stream
    if max_source_abr >= 240:
        recommended_kbps = 320
    elif max_source_abr >= 150:
        recommended_kbps = 192
    elif max_source_abr >= 100:
        recommended_kbps = 128
    elif max_source_abr > 0:
        recommended_kbps = 96 if max_source_abr > 72 else 64
    else:
        recommended_kbps = 192

    audio_selector = "bestaudio/best"
    if best_audio_stream and best_audio_stream.get("format_id"):
        audio_selector = f"{best_audio_stream['format_id']}/bestaudio/best"

    audio_options: list[dict[str, Any]] = []
    for kbps, label, badge, desc in mp3_tiers:
        est_mp3_size = int((kbps * 1000 / 8) * float(duration)) if (duration and duration > 0) else None
        is_recommended = kbps == recommended_kbps
        source_note = ""
        if is_recommended and max_source_abr > 0:
            codec_part = f" ({best_source_codec})" if best_source_codec else ""
            source_note = f"Óptima para fuente de ~{max_source_abr} kbps{codec_part}"
        elif max_source_abr > 0 and kbps > max_source_abr + 80:
            source_note = f"Fuente original ~{max_source_abr} kbps (re-codificado a {kbps}k)"

        audio_options.append(
            {
                "id": f"a-mp3-{kbps}",
                "bitrate": kbps,
                "label": label,
                "badge": "Recomendada" if is_recommended else badge,
                "description": source_note or desc,
                "recommended": is_recommended,
                "filesize": est_mp3_size,
                "filesize_text": f"~{format_bytes(est_mp3_size)}" if est_mp3_size else "Tamaño variable",
                "format_selector": audio_selector,
            }
        )

    # Pick best thumbnail URL
    thumbnail = info.get("thumbnail") or ""
    if not thumbnail and info.get("thumbnails"):
        thumbs = [t for t in info["thumbnails"] if t.get("url")]
        if thumbs:
            thumbnail = thumbs[-1]["url"]

    is_audio_only = len(video_options) == 0
    subtitles = _extract_subtitles_list(info)
    exceeds_limit = bool(MAX_DURATION_SECONDS > 0 and duration and float(duration) > MAX_DURATION_SECONDS)
    raw_tags = info.get("tags") or []
    tags = [str(t).strip() for t in raw_tags if isinstance(t, str) and t.strip()][:20]
    raw_cats = info.get("categories") or []
    categories = [str(c).strip() for c in raw_cats if isinstance(c, str) and c.strip()][:6]
    desc_raw = (info.get("description") or "").strip()
    description_snippet = " ".join(desc_raw.split())[:260] if desc_raw else ""
    preview_url, preview_kind, embed_url = _select_preview_payload(info, video_streams, audio_streams)

    return {
        "media_type": "single",
        "title": info.get("title") or "Archivo multimedia",
        "uploader": info.get("uploader") or info.get("channel") or info.get("creator") or "",
        "platform": friendly_platform(info.get("extractor_key") or info.get("extractor")),
        "duration": duration,
        "duration_text": format_duration(duration),
        "thumbnail": thumbnail,
        "webpage_url": info.get("webpage_url") or cleaned_url,
        "linked_playlist_url": linked_playlist_url,
        "is_audio_only": is_audio_only,
        "playlist_notice": playlist_notice,
        "detected_audio_streams": detected_abrs[:5],
        "video_options": video_options,
        "audio_options": audio_options,
        "subtitles": subtitles,
        "tags": tags,
        "categories": categories,
        "description_snippet": description_snippet,
        "preview_url": preview_url,
        "preview_kind": preview_kind,
        "embed_url": embed_url,
        "exceeds_max_duration": exceeds_limit,
        "max_duration_text": format_duration(MAX_DURATION_SECONDS) if MAX_DURATION_SECONDS > 0 else "",
        "ffmpeg_available": get_ffmpeg_location() is not None,
    }


@dataclass
class DownloadJob:
    job_id: str
    url: str
    mode: str  # "mp4" or "mp3"
    format_selector: str
    audio_bitrate: int
    title_hint: str
    embed_thumbnail: bool = True
    custom_artist: str = ""
    custom_cover_url: str = ""
    start_time: float | None = None
    end_time: float | None = None
    subtitle_mode: str = "none"  # "none" | "soft" | "burn"
    subtitle_lang: str = ""
    subtitle_auto: bool = False
    is_playlist: bool = False
    max_height: int = 1080
    playlist_items: list[dict[str, Any]] = field(default_factory=list)
    total_items: int = 0
    current_item_index: int = 0
    current_item_title: str = ""
    current_item_url: str = ""
    completed_items: int = 0
    failed_items: int = 0
    batch_eta: str = ""
    elapsed_text: str = ""
    failed_details: list[dict[str, Any]] = field(default_factory=list)
    item_statuses: dict[str, str] = field(default_factory=dict)
    status: str = "queued"  # queued | downloading | processing | ready | error | cancelled
    percent: float = 0.0
    speed: str = ""
    eta: str = ""
    downloaded_bytes: int = 0
    total_bytes: int | None = None
    stage_label: str = "En cola..."
    filename: str | None = None
    filepath: Path | None = None
    filesize: int | None = None
    error: str | None = None
    server_total_downloads: int | None = None
    created_at: float = field(default_factory=time.time)
    updated_at: float = field(default_factory=time.time)
    cancel_event: threading.Event = field(default_factory=threading.Event)
    _subscribers: list[tuple[asyncio.AbstractEventLoop, asyncio.Queue[dict[str, Any]]]] = field(
        default_factory=list
    )
    _lock: threading.Lock = field(default_factory=threading.Lock)

    def to_event(self) -> dict[str, Any]:
        return {
            "job_id": self.job_id,
            "mode": self.mode,
            "is_playlist": self.is_playlist,
            "total_items": self.total_items,
            "current_item_index": self.current_item_index,
            "current_item_title": self.current_item_title,
            "current_item_url": self.current_item_url,
            "completed_items": self.completed_items,
            "failed_items": self.failed_items,
            "batch_eta": self.batch_eta,
            "elapsed_text": self.elapsed_text,
            "failed_details": list(self.failed_details),
            "item_statuses": dict(self.item_statuses),
            "status": self.status,
            "percent": round(self.percent, 1),
            "speed": self.speed,
            "eta": self.eta,
            "downloaded_bytes": self.downloaded_bytes,
            "downloaded_text": format_bytes(self.downloaded_bytes),
            "total_bytes": self.total_bytes,
            "total_text": format_bytes(self.total_bytes),
            "stage_label": self.stage_label,
            "filename": self.filename,
            "filesize": self.filesize,
            "filesize_text": format_bytes(self.filesize),
            "server_total_downloads": self.server_total_downloads,
            "error": self.error,
        }

    def update(self, **kwargs: Any) -> None:
        with self._lock:
            for k, v in kwargs.items():
                setattr(self, k, v)
            self.updated_at = time.time()
            payload = self.to_event()
            subs = list(self._subscribers)

        for loop, queue in subs:
            if not loop.is_closed():
                loop.call_soon_threadsafe(self._push_queue, queue, payload)

    @staticmethod
    def _push_queue(queue: asyncio.Queue[dict[str, Any]], payload: dict[str, Any]) -> None:
        try:
            if queue.full():
                try:
                    queue.get_nowait()
                except asyncio.QueueEmpty:
                    pass
            queue.put_nowait(payload)
        except Exception:
            pass

    def subscribe(self, loop: asyncio.AbstractEventLoop) -> asyncio.Queue[dict[str, Any]]:
        q: asyncio.Queue[dict[str, Any]] = asyncio.Queue(maxsize=32)
        with self._lock:
            self._subscribers.append((loop, q))
            q.put_nowait(self.to_event())
        return q

    def unsubscribe(self, queue: asyncio.Queue[dict[str, Any]]) -> None:
        with self._lock:
            self._subscribers = [(lp, q) for lp, q in self._subscribers if q is not queue]


class DownloadManager:
    def __init__(self) -> None:
        self._jobs: dict[str, DownloadJob] = {}
        self._lock = threading.Lock()
        self._semaphore = threading.Semaphore(MAX_CONCURRENT_JOBS)
        self._cleanup_timers: dict[str, threading.Timer] = {}

    def create_job(
        self,
        url: str,
        mode: str,
        format_selector: str,
        audio_bitrate: int = 192,
        title_hint: str = "",
        embed_thumbnail: bool = True,
        custom_artist: str = "",
        custom_cover_url: str = "",
        start_time: float | None = None,
        end_time: float | None = None,
        subtitle_mode: str = "none",
        subtitle_lang: str = "",
        subtitle_auto: bool = False,
    ) -> DownloadJob:
        cleaned_url = validate_url(url)
        if mode not in ("mp4", "mp3"):
            raise MediaError("El formato debe ser MP4 o MP3.")

        selector = validate_format_selector(format_selector)
        bitrate = max(64, min(320, int(audio_bitrate)))

        s_time = float(start_time) if start_time is not None else None
        e_time = float(end_time) if end_time is not None else None
        if s_time is not None and s_time < 0:
            raise MediaError("El tiempo de inicio del recorte no puede ser negativo.")
        if e_time is not None and e_time <= 0:
            raise MediaError("El tiempo final del recorte debe ser mayor a 0.")
        if s_time is not None and e_time is not None and e_time <= s_time:
            raise MediaError("El tiempo final del recorte debe ser mayor que el tiempo de inicio.")

        sub_mode = (subtitle_mode or "none").strip().lower()
        sub_lang = (subtitle_lang or "").strip()
        sub_auto = bool(subtitle_auto)
        if mode != "mp4" or sub_mode not in ("soft", "burn") or not sub_lang:
            sub_mode = "none"
            sub_lang = ""
            sub_auto = False
        elif not SAFE_LANG_RE.match(sub_lang):
            raise MediaError("Código de idioma de subtítulo inválido.")

        if (mode == "mp3" or s_time is not None or e_time is not None or sub_mode != "none") and get_ffmpeg_location() is None:
            raise MediaError(
                "FFmpeg no está disponible para convertir, recortar o incrustar subtítulos. Ejecuta el instalador o usa Docker."
            )

        valid_cover = ""
        if custom_cover_url:
            try:
                valid_cover = validate_url(custom_cover_url)
            except MediaError:
                valid_cover = ""

        job_id = uuid.uuid4().hex[:12]
        job = DownloadJob(
            job_id=job_id,
            url=cleaned_url,
            mode=mode,
            format_selector=selector,
            audio_bitrate=bitrate,
            title_hint=sanitize_filename(title_hint) if title_hint else "",
            embed_thumbnail=bool(embed_thumbnail),
            custom_artist=(custom_artist or "").strip(),
            custom_cover_url=valid_cover,
            start_time=s_time,
            end_time=e_time,
            subtitle_mode=sub_mode,
            subtitle_lang=sub_lang,
            subtitle_auto=sub_auto,
        )
        with self._lock:
            self._jobs[job_id] = job

        worker = threading.Thread(target=self._run_job, args=(job,), daemon=True, name=f"job-{job_id}")
        worker.start()
        return job

    def create_playlist_job(
        self,
        items: list[dict[str, Any]],
        mode: str,
        max_height: int = 1080,
        audio_bitrate: int = 192,
        playlist_title: str = "Playlist",
        embed_thumbnail: bool = True,
    ) -> DownloadJob:
        if mode not in ("mp4", "mp3"):
            raise MediaError("El formato debe ser MP4 o MP3.")
        if not items:
            raise MediaError("Selecciona al menos un elemento de la playlist.")
        if len(items) > MAX_PLAYLIST_ITEMS:
            raise MediaError(f"El máximo por lote es de {MAX_PLAYLIST_ITEMS} elementos.")
        if mode == "mp3" and get_ffmpeg_location() is None:
            raise MediaError(
                "FFmpeg no está disponible para convertir a MP3. Ejecuta el instalador o usa Docker."
            )

        validated_items: list[dict[str, Any]] = []
        for it in items:
            u = validate_url(it.get("url") or "")
            cov = ""
            if it.get("cover_url"):
                try:
                    cov = validate_url(it["cover_url"])
                except MediaError:
                    cov = ""
            validated_items.append(
                {
                    "url": u,
                    "title": (it.get("title") or "").strip(),
                    "artist": (it.get("artist") or "").strip(),
                    "duration": it.get("duration"),
                    "cover_url": cov,
                }
            )

        bitrate = max(64, min(320, int(audio_bitrate)))
        height = max(0, min(2160, int(max_height)))

        if mode == "mp3":
            selector = "bestaudio/best"
        elif height == 0:
            # True highest available resolution (4K/2K/1080p/etc.) + best AAC/audio, merged to MP4
            selector = "bestvideo+bestaudio[ext=m4a]/bestvideo+bestaudio/best"
        else:
            selector = "bestvideo+bestaudio[ext=m4a]/bestvideo+bestaudio/best"

        job_id = uuid.uuid4().hex[:12]
        job = DownloadJob(
            job_id=job_id,
            url=validated_items[0]["url"],
            mode=mode,
            format_selector=selector,
            audio_bitrate=bitrate,
            title_hint=sanitize_filename(playlist_title or "Playlist", max_len=80),
            embed_thumbnail=bool(embed_thumbnail),
            is_playlist=True,
            max_height=height,
            playlist_items=validated_items,
            total_items=len(validated_items),
        )
        with self._lock:
            self._jobs[job_id] = job

        worker = threading.Thread(
            target=self._run_playlist_job, args=(job,), daemon=True, name=f"pl-{job_id}"
        )
        worker.start()
        return job

    def get_job(self, job_id: str) -> DownloadJob | None:
        with self._lock:
            return self._jobs.get(job_id)

    def cancel_job(self, job_id: str) -> bool:
        job = self.get_job(job_id)
        if not job:
            return False
        job.cancel_event.set()
        if job.status in ("queued", "downloading", "processing"):
            job.update(status="cancelled", stage_label="Descarga cancelada", speed="", eta="")
        return True

    def remove_job_files(self, job_id: str) -> None:
        with self._lock:
            timer = self._cleanup_timers.pop(job_id, None)
            if timer:
                timer.cancel()
            job = self._jobs.get(job_id)
            if job and job.status in ("ready", "error", "cancelled"):
                self._jobs.pop(job_id, None)
        job_dir = DOWNLOAD_DIR / job_id
        if job_dir.exists():
            shutil.rmtree(job_dir, ignore_errors=True)

    def schedule_post_download_cleanup(self, job_id: str, delay_seconds: int = POST_DOWNLOAD_CLEANUP_SECONDS) -> None:
        delay = max(5, int(delay_seconds))
        with self._lock:
            prev = self._cleanup_timers.pop(job_id, None)
            if prev:
                prev.cancel()
            timer = threading.Timer(delay, self.remove_job_files, args=(job_id,))
            timer.daemon = True
            self._cleanup_timers[job_id] = timer
            timer.start()

    def cleanup_all_orphans(self) -> int:
        """Remove all leftover temporary folders from prior runs on startup."""
        removed = 0
        if DOWNLOAD_DIR.exists():
            for child in DOWNLOAD_DIR.iterdir():
                if child.is_dir():
                    with self._lock:
                        active = child.name in self._jobs
                    if not active:
                        shutil.rmtree(child, ignore_errors=True)
                        removed += 1
        return removed

    def cleanup_expired(self) -> int:
        now = time.time()
        removed = 0
        with self._lock:
            expired_ids = [
                jid
                for jid, j in self._jobs.items()
                if j.status in ("ready", "error", "cancelled")
                and (now - j.updated_at) > FILE_TTL_SECONDS
            ]
            for jid in expired_ids:
                self._jobs.pop(jid, None)

        for jid in expired_ids:
            job_dir = DOWNLOAD_DIR / jid
            if job_dir.exists():
                shutil.rmtree(job_dir, ignore_errors=True)
            removed += 1

        # Also clean stray orphaned folders older than TTL
        if DOWNLOAD_DIR.exists():
            for child in DOWNLOAD_DIR.iterdir():
                if child.is_dir() and child.name not in self._jobs:
                    try:
                        age = now - child.stat().st_mtime
                        if age > FILE_TTL_SECONDS:
                            shutil.rmtree(child, ignore_errors=True)
                            removed += 1
                    except OSError:
                        pass
        return removed

    def _acquire_slot(self, job: DownloadJob) -> None:
        if self._semaphore.acquire(blocking=False):
            return
        job.update(status="queued", stage_label="En cola · esperando espacio...", percent=0.0)
        while not self._semaphore.acquire(timeout=0.3):
            if job.cancel_event.is_set():
                raise DownloadCancelledError()

    def _run_job(self, job: DownloadJob) -> None:
        job_dir = DOWNLOAD_DIR / job.job_id
        job_dir.mkdir(parents=True, exist_ok=True)

        acquired = False
        try:
            job.update(status="queued", stage_label="Preparando descarga...", percent=0.0)
            self._acquire_slot(job)
            acquired = True

            if job.cancel_event.is_set():
                raise DownloadCancelledError()

            is_trimmed = job.start_time is not None or job.end_time is not None
            is_dual_stream = job.mode == "mp4" and "+" in job.format_selector
            wants_burn_subs = job.mode == "mp4" and job.subtitle_mode == "burn" and bool(job.subtitle_lang)
            wants_any_subs = job.mode == "mp4" and job.subtitle_mode in ("soft", "burn") and bool(job.subtitle_lang)
            if is_trimmed and wants_burn_subs:
                dl_cap = 52.0
            elif is_trimmed:
                dl_cap = 66.0
            elif wants_burn_subs:
                dl_cap = 66.0
            else:
                dl_cap = 92.0
            stream_index = 0
            stream_start_ts = time.monotonic()
            last_emit_ts = 0.0
            last_speed_str = ""
            last_eta_str = ""

            def progress_hook(d: dict[str, Any]) -> None:
                nonlocal stream_index, stream_start_ts, last_emit_ts, last_speed_str, last_eta_str
                if job.cancel_event.is_set():
                    raise DownloadCancelledError()

                status = d.get("status")
                now = time.monotonic()

                if status == "downloading":
                    downloaded = int(d.get("downloaded_bytes") or 0)
                    total = d.get("total_bytes") or d.get("total_bytes_estimate")
                    total_int = int(total) if total else None

                    if total_int and total_int > 0:
                        raw_pct = min(100.0, (downloaded / total_int) * 100.0)
                    else:
                        frag_idx = d.get("fragment_index") or 0
                        frag_cnt = d.get("fragment_count") or 0
                        raw_pct = (frag_idx / frag_cnt) * 100.0 if frag_cnt else 0.0

                    if now - last_emit_ts < 0.14 and raw_pct < 99.5:
                        return
                    last_emit_ts = now

                    if is_dual_stream:
                        v_share = dl_cap * 0.84
                        a_share = dl_cap - v_share
                        if stream_index == 0:
                            scaled = (raw_pct / 100.0) * v_share
                            label = "Descargando pista de video..."
                        else:
                            scaled = v_share + (raw_pct / 100.0) * a_share
                            label = "Descargando pista de audio..."
                    else:
                        scaled = (raw_pct / 100.0) * (dl_cap * 0.95)
                        label = "Descargando audio..." if job.mode == "mp3" else "Descargando video..."

                    elapsed_stream = max(0.25, now - stream_start_ts)
                    speed_val = d.get("speed")
                    if (not speed_val or speed_val <= 0) and downloaded > 0:
                        speed_val = downloaded / elapsed_stream

                    eta_val = d.get("eta")
                    if eta_val is None:
                        if speed_val and speed_val > 0 and total_int and total_int > downloaded:
                            eta_val = (total_int - downloaded) / float(speed_val)
                        elif raw_pct >= 2.0 and elapsed_stream >= 1.0:
                            eta_val = elapsed_stream * (100.0 - raw_pct) / raw_pct

                    # Include brief post-processing margin (audio download + FFmpeg merge/convert)
                    if eta_val is not None:
                        extra_sec = 3.0 if (is_dual_stream and stream_index == 0) else 1.5
                        eta_str = format_eta_human(float(eta_val) + extra_sec)
                        last_eta_str = eta_str
                    else:
                        eta_str = last_eta_str or "calculando..."

                    if speed_val and speed_val > 0:
                        speed_str = f"{format_bytes(speed_val)}/s"
                        last_speed_str = speed_str
                    else:
                        speed_str = last_speed_str

                    job.update(
                        status="downloading",
                        percent=max(job.percent, scaled),
                        speed=speed_str,
                        eta=eta_str,
                        downloaded_bytes=downloaded,
                        total_bytes=total_int,
                        stage_label=label,
                    )

                elif status == "finished":
                    stream_index += 1
                    stream_start_ts = time.monotonic()
                    if is_dual_stream and stream_index == 1:
                        job.update(
                            status="downloading",
                            percent=max(job.percent, dl_cap * 0.84),
                            speed="",
                            eta="~3s",
                            stage_label="Video listo, obteniendo audio...",
                        )
                    else:
                        proc_label = (
                            f"Convirtiendo a MP3 ({job.audio_bitrate} kbps)..."
                            if job.mode == "mp3"
                            else "Preparando archivo MP4..." if wants_any_subs else "Finalizando archivo MP4..."
                        )
                        job.update(
                            status="processing",
                            percent=max(job.percent, dl_cap),
                            speed="",
                            eta="~2s",
                            stage_label=proc_label,
                        )

            def postprocessor_hook(d: dict[str, Any]) -> None:
                if job.cancel_event.is_set():
                    raise DownloadCancelledError()
                pp_status = d.get("status")
                pp_name = (d.get("postprocessor") or "").lower()
                if pp_status == "started":
                    if "extractaudio" in pp_name:
                        label = f"Convirtiendo a MP3 ({job.audio_bitrate} kbps)..."
                    elif "merger" in pp_name:
                        label = "Uniendo video y audio en MP4..."
                    elif "remux" in pp_name or "convert" in pp_name:
                        label = "Empaquetando archivo en MP4..."
                    elif "embedthumbnail" in pp_name:
                        label = "Incrustando portada/miniatura..."
                    elif "thumbnailsconvertor" in pp_name:
                        label = "Preparando miniatura en JPG..."
                    elif "metadata" in pp_name:
                        label = "Agregando metadatos al archivo..."
                    else:
                        label = "Procesando archivo con FFmpeg..."
                    job.update(
                        status="processing",
                        percent=max(job.percent, dl_cap + 2.0),
                        speed="",
                        eta="",
                        stage_label=label,
                    )

            opts = _base_ydl_opts()
            opts.update(
                {
                    "format": job.format_selector,
                    "outtmpl": str(job_dir / "%(title).110B.%(ext)s"),
                    "windowsfilenames": True,
                    "overwrites": True,
                    "progress_hooks": [progress_hook],
                    "postprocessor_hooks": [postprocessor_hook],
                }
            )
            if MAX_FILESIZE_MB > 0:
                opts["max_filesize"] = MAX_FILESIZE_MB * 1024 * 1024

            has_ffmpeg = get_ffmpeg_location() is not None
            want_thumb = job.embed_thumbnail and has_ffmpeg
            if want_thumb:
                opts["writethumbnail"] = True

            if job.mode == "mp3":
                pps: list[dict[str, Any]] = [
                    {
                        "key": "FFmpegExtractAudio",
                        "preferredcodec": "mp3",
                        "preferredquality": str(job.audio_bitrate),
                    }
                ]
                if want_thumb:
                    pps.append({"key": "FFmpegThumbnailsConvertor", "format": "jpg"})
                pps.append({"key": "FFmpegMetadata", "add_metadata": True})
                if want_thumb:
                    pps.append({"key": "EmbedThumbnail", "already_have_thumbnail": False})
                opts["postprocessors"] = pps
            else:
                opts["merge_output_format"] = "mp4"
                if has_ffmpeg:
                    pps = [{"key": "FFmpegVideoRemuxer", "preferedformat": "mp4"}]
                    if want_thumb:
                        pps.append({"key": "FFmpegThumbnailsConvertor", "format": "jpg"})
                    pps.append({"key": "FFmpegMetadata", "add_metadata": True})
                    if want_thumb:
                        pps.append({"key": "EmbedThumbnail", "already_have_thumbnail": False})
                    opts["postprocessors"] = pps

            job.update(
                status="downloading",
                stage_label="Conectando con la plataforma...",
                percent=1.0,
            )

            extracted_info: dict[str, Any] | None = None
            output_file: Path | None = None

            if is_custom_social_url(job.url):
                try:
                    extracted_info = resolve_social_media(job.url, use_cache=True)
                except Exception as social_exc:
                    raise MediaError(str(social_exc))

                fmts = extracted_info.get("formats") or []
                picked_fmt = None
                for f in fmts:
                    fid = str(f.get("format_id") or "")
                    if fid and fid in (job.format_selector or ""):
                        picked_fmt = f
                        break
                if picked_fmt is None and fmts:
                    picked_fmt = fmts[0]
                if not picked_fmt or not picked_fmt.get("url"):
                    raise MediaError("No se pudo obtener el stream de video directo.")

                dl_headers = dict(picked_fmt.get("http_headers") or extracted_info.get("http_headers") or {})
                raw_mp4 = job_dir / "social_source.mp4"
                stream_start = time.monotonic()
                last_emit = 0.0
                downloaded = 0

                with httpx.Client(timeout=30.0, follow_redirects=True) as client:
                    with client.stream("GET", picked_fmt["url"], headers=dl_headers) as resp:
                        if resp.status_code >= 400:
                            raise MediaError(f"La plataforma devolvió error HTTP {resp.status_code} al descargar.")
                        total_bytes = int(resp.headers.get("content-length") or 0) or None
                        with raw_mp4.open("wb") as fh:
                            for chunk in resp.iter_bytes(chunk_size=65536):
                                if job.cancel_event.is_set():
                                    raise DownloadCancelledError()
                                if not chunk:
                                    continue
                                fh.write(chunk)
                                downloaded += len(chunk)
                                now = time.monotonic()
                                if now - last_emit >= 0.14:
                                    last_emit = now
                                    elapsed = max(0.25, now - stream_start)
                                    spd = downloaded / elapsed
                                    raw_pct = min(100.0, (downloaded / total_bytes) * 100.0) if total_bytes else min(85.0, downloaded / (1024 * 60))
                                    eta_s = format_eta_human((total_bytes - downloaded) / spd) if (total_bytes and spd > 0) else ""
                                    job.update(
                                        status="downloading",
                                        percent=max(job.percent, (raw_pct / 100.0) * (dl_cap * 0.92)),
                                        speed=f"{format_bytes(spd)}/s",
                                        eta=eta_s,
                                        downloaded_bytes=downloaded,
                                        total_bytes=total_bytes,
                                        stage_label="Descargando audio..." if job.mode == "mp3" else "Descargando video...",
                                    )

                if not raw_mp4.exists() or raw_mp4.stat().st_size < 1024:
                    raise MediaError("El video descargado está vacío o fue bloqueado por la plataforma.")

                clean_stem = sanitize_filename(job.title_hint or str(extracted_info.get("title") or "social_video"), max_len=95)
                if job.mode == "mp3":
                    job.update(
                        status="processing",
                        percent=max(job.percent, dl_cap),
                        speed="",
                        eta="~2s",
                        stage_label=f"Convirtiendo a MP3 ({job.audio_bitrate} kbps)...",
                    )
                    out_mp3 = job_dir / f"{clean_stem}.mp3"
                    ffmpeg_exe = _resolve_ffmpeg_exe()
                    cmd = [
                        ffmpeg_exe, "-y", "-i", str(raw_mp4),
                        "-vn", "-c:a", "libmp3lame", "-b:a", f"{job.audio_bitrate}k",
                        str(out_mp3),
                    ]
                    rc, stderr_out = _run_ffmpeg_cancellable(cmd, job)
                    if rc != 0 or not out_mp3.exists():
                        logger.warning("Social MP3 ffmpeg failed: %s", stderr_out[-300:])
                        raise MediaError("No se pudo convertir el audio a MP3.")
                    raw_mp4.unlink(missing_ok=True)
                    output_file = out_mp3
                else:
                    out_mp4 = job_dir / f"{clean_stem}.mp4"
                    ffmpeg_exe = _resolve_ffmpeg_exe() if has_ffmpeg else ""
                    if ffmpeg_exe:
                        job.update(
                            status="processing",
                            percent=max(job.percent, dl_cap),
                            speed="",
                            eta="~1s",
                            stage_label="Finalizando archivo MP4...",
                        )
                        cmd = [
                            ffmpeg_exe, "-y", "-i", str(raw_mp4),
                            "-c", "copy", "-movflags", "+faststart",
                            str(out_mp4),
                        ]
                        rc, _ = _run_ffmpeg_cancellable(cmd, job)
                        if rc == 0 and out_mp4.exists() and out_mp4.stat().st_size > 1024:
                            raw_mp4.unlink(missing_ok=True)
                            output_file = out_mp4
                        else:
                            raw_mp4.rename(out_mp4)
                            output_file = out_mp4
                    else:
                        raw_mp4.rename(out_mp4)
                        output_file = out_mp4

                social_thumb = str(extracted_info.get("thumbnail") or "")
                if job.embed_thumbnail and social_thumb and not job.custom_cover_url:
                    apply_custom_metadata_and_cover(
                        output_file,
                        title=job.title_hint or str(extracted_info.get("title") or output_file.stem),
                        artist=str(extracted_info.get("uploader") or ""),
                        cover_url=social_thumb,
                        embed_thumbnail=True,
                    )
            else:
                with yt_dlp.YoutubeDL(opts) as ydl:
                    extracted_info = ydl.extract_info(job.url, download=True)

                if job.cancel_event.is_set():
                    raise DownloadCancelledError()

                output_file = self._locate_output_file(job_dir, job.mode)

            if job.cancel_event.is_set():
                raise DownloadCancelledError()

            if not output_file or not output_file.exists():
                raise MediaError("La descarga terminó, pero no se encontró el archivo resultante.")

            orig_dur = float((extracted_info or {}).get("duration") or 0) or None

            # Trim locally with FFmpeg AFTER clean full download so audio never cuts out mid-video
            if is_trimmed:
                trim_pct_end = 71.0 if wants_burn_subs else (93.0 if wants_any_subs else 98.0)
                output_file = _trim_local_media_file(
                    output_file,
                    job.mode,
                    job.start_time,
                    job.end_time,
                    job_dir,
                    job,
                    orig_duration=orig_dur,
                    pct_start=dl_cap + 2.0,
                    pct_end=trim_pct_end,
                )

            # Embed or burn subtitles into MP4 when requested
            if wants_any_subs:
                lang_label = SUBTITLE_LANG_NAMES.get(job.subtitle_lang.lower(), job.subtitle_lang.upper())
                job.update(
                    status="processing",
                    percent=max(job.percent, 70.0 if wants_burn_subs else 94.5),
                    speed="",
                    eta="",
                    stage_label=f"Descargando subtítulos ({lang_label})...",
                )
                raw_srt, _ = download_subtitle_srt(
                    job.url,
                    job.subtitle_lang,
                    auto=job.subtitle_auto,
                    title_hint=job.title_hint,
                )
                if job.cancel_event.is_set():
                    raise DownloadCancelledError()

                clip_start = float(job.start_time or 0.0)
                clip_end = float(job.end_time) if job.end_time is not None else orig_dur
                clip_dur = (clip_end - clip_start) if (clip_end is not None and clip_end > clip_start) else orig_dur

                clean_srt = _clean_and_shift_srt(
                    raw_srt,
                    offset_seconds=clip_start,
                    max_duration=clip_dur if is_trimmed else None,
                )
                if clean_srt:
                    output_file = _apply_mp4_subtitles(
                        output_file,
                        clean_srt,
                        job.subtitle_mode,
                        job.subtitle_lang,
                        job_dir,
                        job,
                        clip_duration=clip_dur,
                    )
                elif not is_trimmed:
                    raise MediaError("Los subtítulos descargados están vacíos o no son compatibles.")

            # Apply custom Spotify filename, tags, and crisp square cover art if provided
            if job.custom_cover_url or job.custom_artist:
                apply_custom_metadata_and_cover(
                    output_file,
                    title=job.title_hint or output_file.stem,
                    artist=job.custom_artist,
                    cover_url=job.custom_cover_url,
                    embed_thumbnail=job.embed_thumbnail,
                )

            # Build clean final filename (with trim suffix when clipped)
            desired_base = sanitize_filename(job.title_hint or output_file.stem, max_len=95)
            if is_trimmed:
                s_tag = format_duration(job.start_time or 0).replace(":", "-")
                e_tag = format_duration(job.end_time).replace(":", "-") if job.end_time is not None else "fin"
                desired_base = f"{desired_base} [{s_tag} a {e_tag}]"
            if job.custom_cover_url or job.custom_artist or is_trimmed:
                target_file = job_dir / f"{desired_base}{output_file.suffix.lower()}"
                if target_file != output_file:
                    try:
                        output_file.rename(target_file)
                        output_file = target_file
                    except OSError:
                        pass

            final_size = output_file.stat().st_size
            total_dl = increment_total_downloads(1)
            job.update(
                status="ready",
                percent=100.0,
                speed="",
                eta="",
                stage_label="¡Listo para descargar!",
                filename=output_file.name,
                filepath=output_file,
                filesize=final_size,
                server_total_downloads=total_dl,
            )

        except DownloadCancelledError:
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(status="cancelled", stage_label="Descarga cancelada", speed="", eta="")
        except MediaError as exc:
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(status="error", error=str(exc), stage_label="Error", speed="", eta="")
        except Exception as exc:
            logger.exception("Download job %s failed", job.job_id)
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(
                status="error",
                error=translate_ytdlp_error(exc),
                stage_label="Error en la descarga",
                speed="",
                eta="",
            )
        finally:
            if acquired:
                self._semaphore.release()

    def _run_playlist_job(self, job: DownloadJob) -> None:
        job_dir = DOWNLOAD_DIR / job.job_id
        items_root = job_dir / "items"
        items_root.mkdir(parents=True, exist_ok=True)

        acquired = False
        try:
            total = len(job.playlist_items)
            pad_width = max(2, len(str(total)))
            has_ffmpeg = get_ffmpeg_location() is not None
            want_thumb = job.embed_thumbnail and has_ffmpeg
            workers = min(PLAYLIST_CONCURRENCY, total)

            job.update(
                status="queued",
                stage_label=f"Preparando lote de {total} elementos (×{workers} en paralelo)...",
                percent=0.0,
                total_items=total,
            )
            self._acquire_slot(job)
            acquired = True

            if job.cancel_event.is_set():
                raise DownloadCancelledError()

            state_lock = threading.Lock()
            collected_by_idx: dict[int, tuple[Path, str]] = {}
            used_arcnames: set[str] = set()
            completed = 0
            failed = 0
            failed_details: list[dict[str, Any]] = []
            item_statuses: dict[str, str] = {}
            item_progress: dict[int, float] = {}
            item_speeds: dict[int, float] = {}
            active_titles: dict[int, str] = {}
            batch_start = time.monotonic()
            last_emit_ts = 0.0

            def emit_snapshot(force: bool = False, custom_stage: str = "") -> None:
                nonlocal last_emit_ts
                now = time.monotonic()
                if not force and (now - last_emit_ts) < 0.22:
                    return
                last_emit_ts = now

                total_frac = sum(item_progress.values()) / max(1, total)
                pct = min(94.0, total_frac * 94.0)
                elapsed = now - batch_start
                el_txt = format_duration(elapsed)

                if total_frac >= 0.08 and elapsed >= 2.5:
                    est_total = elapsed / total_frac
                    rem = max(1.0, est_total - elapsed) + (2.0 if total > 1 else 0.0)
                    b_eta = format_eta_human(rem)
                else:
                    b_eta = "calculando..."

                agg_speed = sum(item_speeds.values())
                spd_str = f"{format_bytes(agg_speed)}/s" if agg_speed > 0 else ""

                if custom_stage:
                    stage = custom_stage
                else:
                    act_cnt = len(active_titles)
                    sample_title = next(iter(active_titles.values()), "")
                    if act_cnt > 1 and sample_title:
                        stage = f"En paralelo (×{act_cnt}) · {completed}/{total} · {sample_title}"
                    elif sample_title:
                        stage = f"[{completed + failed + 1}/{total}] {sample_title}"
                    else:
                        stage = f"Procesando lote ({completed}/{total})..."

                job.update(
                    status="downloading",
                    completed_items=completed,
                    failed_items=failed,
                    batch_eta=b_eta,
                    elapsed_text=el_txt,
                    failed_details=list(failed_details),
                    item_statuses=dict(item_statuses),
                    percent=max(job.percent, pct),
                    speed=spd_str,
                    eta="",
                    stage_label=stage,
                )

            def process_one(idx: int, item: dict[str, Any]) -> None:
                nonlocal completed, failed
                if job.cancel_event.is_set():
                    return

                item_url = item["url"]
                item_title = item.get("title") or f"Pista #{idx}"
                short_title = item_title if len(item_title) <= 40 else item_title[:37] + "..."
                item_dir = items_root / f"{idx:03d}"
                item_dir.mkdir(parents=True, exist_ok=True)

                with state_lock:
                    item_statuses[item_url] = "active"
                    item_progress[idx] = 0.02
                    active_titles[idx] = short_title
                    emit_snapshot(force=True)

                def p_hook(d: dict[str, Any]) -> None:
                    if job.cancel_event.is_set():
                        raise DownloadCancelledError()
                    st = d.get("status")
                    if st == "downloading":
                        dl_b = int(d.get("downloaded_bytes") or 0)
                        tot_b = d.get("total_bytes") or d.get("total_bytes_estimate")
                        tot_int = int(tot_b) if tot_b else None
                        if tot_int and tot_int > 0:
                            frac = min(1.0, dl_b / tot_int)
                        else:
                            fi = d.get("fragment_index") or 0
                            fc = d.get("fragment_count") or 0
                            frac = (fi / fc) if fc else 0.0
                        spd = float(d.get("speed") or 0.0)
                        with state_lock:
                            item_progress[idx] = max(item_progress.get(idx, 0.0), 0.05 + frac * 0.78)
                            item_speeds[idx] = spd
                            emit_snapshot(force=False)
                    elif st == "finished":
                        with state_lock:
                            item_progress[idx] = max(item_progress.get(idx, 0.0), 0.86)
                            item_speeds[idx] = 0.0
                            emit_snapshot(force=False)

                def pp_hook(d: dict[str, Any]) -> None:
                    if job.cancel_event.is_set():
                        raise DownloadCancelledError()
                    if d.get("status") == "started":
                        with state_lock:
                            item_progress[idx] = max(item_progress.get(idx, 0.0), 0.92)
                            item_speeds[idx] = 0.0
                            emit_snapshot(force=False)

                opts = _base_ydl_opts()
                opts.update(
                    {
                        "format": job.format_selector,
                        "outtmpl": str(item_dir / "%(title).100B.%(ext)s"),
                        "windowsfilenames": True,
                        "overwrites": True,
                        "progress_hooks": [p_hook],
                        "postprocessor_hooks": [pp_hook],
                    }
                )
                if MAX_FILESIZE_MB > 0:
                    opts["max_filesize"] = MAX_FILESIZE_MB * 1024 * 1024

                is_sp_item = is_spotify_url(item_url)
                # For Spotify tracks we embed crisp individual Spotify cover art after download
                use_yt_thumb = want_thumb and not is_sp_item
                if use_yt_thumb:
                    opts["writethumbnail"] = True

                if job.mode == "mp3":
                    pps: list[dict[str, Any]] = [
                        {
                            "key": "FFmpegExtractAudio",
                            "preferredcodec": "mp3",
                            "preferredquality": str(job.audio_bitrate),
                        }
                    ]
                    if use_yt_thumb:
                        pps.append({"key": "FFmpegThumbnailsConvertor", "format": "jpg"})
                    pps.append({"key": "FFmpegMetadata", "add_metadata": True})
                    if use_yt_thumb:
                        pps.append({"key": "EmbedThumbnail", "already_have_thumbnail": False})
                    opts["postprocessors"] = pps
                else:
                    opts["merge_output_format"] = "mp4"
                    if job.max_height > 0:
                        opts["format_sort"] = [f"res:{job.max_height}", "ext:mp4:m4a"]
                    else:
                        opts["format_sort"] = ["res", "fps", "ext:mp4:m4a"]
                    if has_ffmpeg:
                        pps = [{"key": "FFmpegVideoRemuxer", "preferedformat": "mp4"}]
                        if use_yt_thumb:
                            pps.append({"key": "FFmpegThumbnailsConvertor", "format": "jpg"})
                        pps.append({"key": "FFmpegMetadata", "add_metadata": True})
                        if use_yt_thumb:
                            pps.append({"key": "EmbedThumbnail", "already_have_thumbnail": False})
                        opts["postprocessors"] = pps

                try:
                    target_download_url = item_url
                    sp_individual_cover = ""
                    item_artist = (item.get("artist") or "").strip()
                    item_duration = item.get("duration")
                    if is_sp_item:
                        # Auto-resolve real Spotify metadata when coming from manual multi-link batch
                        if not item_title or item_title.lower().startswith("pista ") or not item_artist:
                            parsed_sp = parse_spotify_url(item_url)
                            if parsed_sp and parsed_sp[0] == "track":
                                try:
                                    sp_meta = fetch_spotify_entity("track", parsed_sp[1])
                                    if sp_meta.get("title"):
                                        item_title = sp_meta["title"]
                                    if sp_meta.get("artists"):
                                        item_artist = sp_meta["artists"]
                                    if sp_meta.get("duration") and not item_duration:
                                        item_duration = sp_meta["duration"]
                                    if sp_meta.get("thumbnail"):
                                        sp_individual_cover = sp_meta["thumbnail"]
                                except Exception as sp_exc:
                                    logger.warning("Spotify track lookup failed for %s: %s", item_url, sp_exc)
                        if want_thumb and not sp_individual_cover:
                            sp_individual_cover = fetch_spotify_track_cover(item_url)
                        target_download_url = search_youtube_for_spotify_track(
                            title=item_title,
                            artists=item_artist,
                            duration_sec=item_duration,
                            base_ydl_opts=_base_ydl_opts(),
                        )

                    if job.cancel_event.is_set():
                        return

                    with yt_dlp.YoutubeDL(opts) as ydl:
                        ydl.extract_info(target_download_url, download=True)

                    if job.cancel_event.is_set():
                        return

                    out_file = self._locate_output_file(item_dir, job.mode)
                    if out_file and out_file.exists():
                        if is_sp_item:
                            cover_to_use = sp_individual_cover or item.get("cover_url") or ""
                            apply_custom_metadata_and_cover(
                                out_file,
                                title=item_title,
                                artist=item_artist,
                                album=job.title_hint or "",
                                cover_url=cover_to_use,
                                embed_thumbnail=job.embed_thumbnail,
                            )
                        num_prefix = str(idx).zfill(pad_width)
                        stem_src = item_title if (is_sp_item and item_title) else out_file.stem
                        stem = sanitize_filename(stem_src, max_len=95)
                        ext = out_file.suffix.lower() or f".{job.mode}"
                        with state_lock:
                            arcname = f"{num_prefix} - {stem}{ext}"
                            dedup = 2
                            while arcname.lower() in used_arcnames:
                                arcname = f"{num_prefix} - {stem} ({dedup}){ext}"
                                dedup += 1
                            used_arcnames.add(arcname.lower())
                            collected_by_idx[idx] = (out_file, arcname)
                            completed += 1
                            item_statuses[item_url] = "done"
                            item_progress[idx] = 1.0
                            item_speeds[idx] = 0.0
                            active_titles.pop(idx, None)
                            emit_snapshot(force=True)
                    else:
                        with state_lock:
                            failed += 1
                            item_statuses[item_url] = "error"
                            item_progress[idx] = 1.0
                            item_speeds[idx] = 0.0
                            active_titles.pop(idx, None)
                            failed_details.append(
                                {
                                    "index": idx,
                                    "title": item_title,
                                    "url": item_url,
                                    "reason": "No se generó archivo de salida",
                                }
                            )
                            emit_snapshot(force=True)
                except DownloadCancelledError:
                    with state_lock:
                        item_speeds[idx] = 0.0
                        active_titles.pop(idx, None)
                    return
                except Exception as exc:
                    logger.warning("Playlist item %d (%s) failed: %s", idx, item_url, exc)
                    shutil.rmtree(item_dir, ignore_errors=True)
                    with state_lock:
                        failed += 1
                        item_statuses[item_url] = "error"
                        item_progress[idx] = 1.0
                        item_speeds[idx] = 0.0
                        active_titles.pop(idx, None)
                        failed_details.append(
                            {
                                "index": idx,
                                "title": item_title,
                                "url": item_url,
                                "reason": translate_ytdlp_error(exc),
                            }
                        )
                        emit_snapshot(force=True)

            with ThreadPoolExecutor(max_workers=workers) as pool:
                futures = [
                    pool.submit(process_one, idx, item)
                    for idx, item in enumerate(job.playlist_items, start=1)
                ]
                for fut in as_completed(futures):
                    if job.cancel_event.is_set():
                        break
                    try:
                        fut.result()
                    except Exception:
                        pass

            if job.cancel_event.is_set():
                raise DownloadCancelledError()

            # Preserve exact playlist order inside the ZIP even though downloads ran in parallel
            collected = [collected_by_idx[i] for i in sorted(collected_by_idx.keys())]
            failed_details.sort(key=lambda d: d["index"])

            if not collected:
                raise MediaError(
                    "No se pudo descargar ningún elemento de la playlist (pueden ser privados o estar bloqueados)."
                )

            # If user only requested 1 item, deliver that file directly without wrapping in a ZIP
            if total == 1 and len(collected) == 1:
                single_src, single_name = collected[0]
                final_path = job_dir / single_name
                shutil.move(str(single_src), str(final_path))
                shutil.rmtree(items_root, ignore_errors=True)
                final_size = final_path.stat().st_size
                total_dl = increment_total_downloads(1)
                job.update(
                    status="ready",
                    percent=100.0,
                    speed="",
                    eta="",
                    completed_items=completed,
                    failed_items=failed,
                    stage_label="¡Listo para descargar!",
                    filename=final_path.name,
                    filepath=final_path,
                    filesize=final_size,
                    server_total_downloads=total_dl,
                )
                return

            # Package 2+ files into an instant ZIP (ZIP_STORED avoids slow useless re-compression)
            job.update(
                status="processing",
                percent=96.0,
                speed="",
                eta="",
                stage_label=f"Empaquetando {len(collected)} archivos en ZIP...",
            )

            zip_name = f"{job.title_hint or 'Playlist'} ({job.mode.upper()}).zip"
            zip_path = job_dir / zip_name
            with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_STORED) as zf:
                for src_path, arcname in collected:
                    if job.cancel_event.is_set():
                        raise DownloadCancelledError()
                    zf.write(src_path, arcname=arcname)

            # Remove loose copies immediately after ZIP is safely written
            shutil.rmtree(items_root, ignore_errors=True)
            final_size = zip_path.stat().st_size

            summary = (
                f"¡Playlist lista! {completed} archivos en ZIP"
                if failed == 0
                else f"¡Playlist lista! {completed} de {total} archivos ({failed} omitidos)"
            )
            total_dl = increment_total_downloads(max(1, completed))
            job.update(
                status="ready",
                percent=100.0,
                speed="",
                eta="",
                completed_items=completed,
                failed_items=failed,
                stage_label=summary,
                filename=zip_path.name,
                filepath=zip_path,
                filesize=final_size,
                server_total_downloads=total_dl,
            )

        except DownloadCancelledError:
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(status="cancelled", stage_label="Descarga de playlist cancelada", speed="", eta="")
        except MediaError as exc:
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(status="error", error=str(exc), stage_label="Error", speed="", eta="")
        except Exception as exc:
            logger.exception("Playlist job %s failed", job.job_id)
            shutil.rmtree(job_dir, ignore_errors=True)
            job.update(
                status="error",
                error=translate_ytdlp_error(exc),
                stage_label="Error procesando la playlist",
                speed="",
                eta="",
            )
        finally:
            if acquired:
                self._semaphore.release()

    @staticmethod
    def _locate_output_file(job_dir: Path, mode: str) -> Path | None:
        preferred_ext = ".mp3" if mode == "mp3" else ".mp4"
        ignored = (".part", ".ytdl", ".temp", ".jpg", ".jpeg", ".png", ".webp", ".json")
        candidates = [
            p
            for p in job_dir.iterdir()
            if p.is_file() and not p.name.lower().endswith(ignored)
        ]
        if not candidates:
            return None
        preferred = [p for p in candidates if p.suffix.lower() == preferred_ext]
        if preferred:
            return max(preferred, key=lambda p: p.stat().st_size)
        return max(candidates, key=lambda p: p.stat().st_size)


manager = DownloadManager()
