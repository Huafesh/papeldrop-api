"""Custom lightweight extractors for social platforms not natively covered by yt-dlp.

Currently supports:
- Threads (threads.net / threads.com) public video posts
- Kwai (kwai.com / m.kwai.com / k.kwai.com / s.kw.ai / kwai-video.com / kw.ai) public videos
"""
from __future__ import annotations

import html
import json
import logging
import re
import threading
import time
from typing import Any
from urllib.parse import urlparse

import httpx

logger = logging.getLogger("omnidl.social_resolvers")

_DESKTOP_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
_MOBILE_UA = (
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
)

_CACHE_LOCK = threading.Lock()
_CACHE: dict[str, tuple[float, dict[str, Any]]] = {}
_CACHE_TTL_SEC = 600.0
_CACHE_MAX = 64


def _host_of(url: str) -> str:
    try:
        return (urlparse(url.strip()).hostname or "").lower().removeprefix("www.")
    except Exception:
        return ""


def is_threads_url(url: str) -> bool:
    h = _host_of(url)
    return h in ("threads.net", "threads.com") or h.endswith(".threads.net") or h.endswith(".threads.com")


def is_kwai_url(url: str) -> bool:
    h = _host_of(url)
    return (
        h in ("kwai.com", "kw.ai", "kwai-video.com", "kuaishou.com")
        or h.endswith(".kwai.com")
        or h.endswith(".kw.ai")
        or h.endswith(".kwai-video.com")
        or h.endswith(".kuaishou.com")
    )


def is_custom_social_url(url: str) -> bool:
    return is_threads_url(url) or is_kwai_url(url)


def _clean_json_url(raw: str) -> str:
    if not raw:
        return ""
    s = raw.strip()
    # Unescape JSON / JS unicode & slash escapes
    s = s.replace("\\/", "/")
    s = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), s)
    s = html.unescape(s).strip().strip('"').strip("'")
    if s.startswith("//"):
        s = "https:" + s
    return s


def _parse_iso8601_duration(raw: str | None) -> float | None:
    if not raw or not isinstance(raw, str):
        return None
    m = re.match(r"^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$", raw.strip(), flags=re.IGNORECASE)
    if not m:
        return None
    h = int(m.group(1) or 0)
    mi = int(m.group(2) or 0)
    sec = float(m.group(3) or 0.0)
    total = h * 3600 + mi * 60 + sec
    return total if total > 0 else None


def _meta_content(page_html: str, prop_or_name: str) -> str:
    patterns = [
        rf'<meta[^>]+(?:property|name)=["\']{re.escape(prop_or_name)}["\'][^>]+content=["\']([^"\']+)["\']',
        rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']{re.escape(prop_or_name)}["\']',
    ]
    for pat in patterns:
        m = re.search(pat, page_html, flags=re.IGNORECASE)
        if m and m.group(1).strip():
            return _clean_json_url(m.group(1))
    return ""


def _extract_balanced_json_array(text: str, start_idx: int) -> str | None:
    if start_idx < 0 or start_idx >= len(text) or text[start_idx] != "[":
        return None
    depth = 0
    in_str = False
    escaped = False
    for i in range(start_idx, min(len(text), start_idx + 24000)):
        ch = text[i]
        if in_str:
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == '"':
                in_str = False
        else:
            if ch == '"':
                in_str = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    return text[start_idx : i + 1]
    return None


def _extract_ld_json_blocks(page_html: str) -> list[dict[str, Any]]:
    blocks: list[dict[str, Any]] = []
    for m in re.finditer(
        r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
        page_html,
        flags=re.IGNORECASE | re.DOTALL,
    ):
        raw = m.group(1).strip()
        if not raw:
            continue
        try:
            parsed = json.loads(raw)
            if isinstance(parsed, dict):
                blocks.append(parsed)
            elif isinstance(parsed, list):
                blocks.extend(item for item in parsed if isinstance(item, dict))
        except Exception:
            continue
    return blocks


def _dedupe_streams(candidates: list[dict[str, Any]], headers: dict[str, str]) -> list[dict[str, Any]]:
    seen_urls: set[str] = set()
    cleaned: list[dict[str, Any]] = []
    for c in candidates:
        u = _clean_json_url(str(c.get("url") or ""))
        if not u.startswith(("http://", "https://")):
            continue
        # Skip obvious non-video assets
        low = u.lower()
        if any(bad in low for bad in (".jpg", ".jpeg", ".png", ".webp", ".svg", ".css", ".js")) and ".mp4" not in low:
            continue
        key = u.split("#")[0]
        if key in seen_urls:
            continue
        seen_urls.add(key)
        w = int(c.get("width") or 0)
        h = int(c.get("height") or 0)
        cleaned.append(
            {
                "url": u,
                "width": w or None,
                "height": h or None,
                "ext": "mp4",
                "vcodec": "avc1",
                "acodec": "mp4a",
                "protocol": "https",
                "http_headers": dict(headers),
            }
        )

    # Sort highest resolution first
    cleaned.sort(key=lambda f: (int(f.get("height") or 0), int(f.get("width") or 0)), reverse=True)
    # Assign deterministic format_ids
    for idx, fmt in enumerate(cleaned):
        h = int(fmt.get("height") or 0)
        fmt["format_id"] = f"social-{h}p-{idx}" if h > 0 else f"social-best-{idx}"
    return cleaned


def _fetch_html(client: httpx.Client, url: str, headers: dict[str, str]) -> tuple[str, str]:
    resp = client.get(url, headers=headers, follow_redirects=True)
    if resp.status_code >= 400:
        return "", str(resp.url)
    return resp.text or "", str(resp.url)


def _resolve_threads(url: str) -> dict[str, Any]:
    parsed = urlparse(url.strip())
    path = parsed.path.rstrip("/")
    # Extract shortcode & optional @username
    m_post = re.search(r"/(?:@([^/]+)/)?post/([A-Za-z0-9_-]+)", path)
    username = m_post.group(1) if m_post and m_post.group(1) else ""
    shortcode = m_post.group(2) if m_post else ""

    candidates_urls: list[str] = []
    if shortcode:
        user_seg = f"/@{username}" if username else ""
        candidates_urls.extend(
            [
                f"https://www.threads.com{user_seg}/post/{shortcode}/embed",
                f"https://www.threads.com{user_seg}/post/{shortcode}",
                f"https://www.threads.net{user_seg}/post/{shortcode}/embed",
                f"https://www.threads.net{user_seg}/post/{shortcode}",
            ]
        )
    else:
        clean_base = f"https://www.threads.com{path}"
        candidates_urls.extend([clean_base, f"{clean_base}/embed", url.strip()])

    # Deduplicate candidate URLs preserving order
    unique_urls = list(dict.fromkeys(candidates_urls))

    req_headers = {
        "User-Agent": _DESKTOP_UA,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Upgrade-Insecure-Requests": "1",
    }
    stream_headers = {
        "User-Agent": _DESKTOP_UA,
        "Referer": "https://www.threads.com/",
    }

    streams: list[dict[str, Any]] = []
    title = ""
    uploader = f"@{username}" if username else "Threads"
    thumbnail = ""
    duration: float | None = None
    final_url = url.strip()

    with httpx.Client(timeout=18.0, follow_redirects=True) as client:
        for cand_url in unique_urls:
            try:
                page_html, resolved_u = _fetch_html(client, cand_url, req_headers)
            except Exception as exc:
                logger.debug("Threads fetch error on %s: %s", cand_url, exc)
                continue
            if not page_html:
                continue
            final_url = resolved_u or final_url

            # 1. Structured Meta JSON: "video_versions": [...]
            for vm in re.finditer(r'"video_versions"\s*:\s*\[', page_html):
                arr_str = _extract_balanced_json_array(page_html, vm.end() - 1)
                if not arr_str:
                    continue
                try:
                    arr = json.loads(arr_str)
                except Exception:
                    continue
                if isinstance(arr, list):
                    for item in arr:
                        if isinstance(item, dict) and item.get("url"):
                            streams.append(
                                {
                                    "url": item["url"],
                                    "width": item.get("width") or 0,
                                    "height": item.get("height") or 0,
                                }
                            )

            # 2. <video> / <source> tags (very common on /embed pages)
            for sm in re.finditer(r'<(?:video|source)[^>]+src=["\']([^"\']+)["\']', page_html, flags=re.IGNORECASE):
                src = _clean_json_url(sm.group(1))
                if src.startswith("http"):
                    streams.append({"url": src, "width": 0, "height": 720})

            # 3. OpenGraph video tags
            for prop in ("og:video:secure_url", "og:video", "twitter:player:stream"):
                ov = _meta_content(page_html, prop)
                if ov and ov.startswith("http"):
                    streams.append({"url": ov, "width": 0, "height": 720})

            # 4. Inline escaped .mp4 URLs from Meta CDN (fbcdn / cdninstagram)
            if not streams:
                for mp4m in re.finditer(
                    r'"(https:(?:\\/|/)[^"]+(?:cdninstagram|fbcdn)[^"]+\.mp4[^"]*)"',
                    page_html,
                ):
                    streams.append({"url": mp4m.group(1), "width": 0, "height": 720})

            # Metadata extraction
            if not thumbnail:
                thumbnail = _meta_content(page_html, "og:image")
                if not thumbnail:
                    pm = re.search(r'<video[^>]+poster=["\']([^"\']+)["\']', page_html, flags=re.IGNORECASE)
                    if pm:
                        thumbnail = _clean_json_url(pm.group(1))
                if not thumbnail:
                    im = re.search(r'"image_versions2"\s*:\s*\{\s*"candidates"\s*:\s*\[\s*\{[^}]*"url"\s*:\s*"([^"]+)"', page_html)
                    if im:
                        thumbnail = _clean_json_url(im.group(1))

            if not title:
                og_desc = _meta_content(page_html, "og:description")
                og_title = _meta_content(page_html, "og:title")
                cap_m = re.search(r'"caption"\s*:\s*\{\s*"text"\s*:\s*"([^"]{2,260})"', page_html)
                if cap_m:
                    try:
                        title = json.loads(f'"{cap_m.group(1)}"')
                    except Exception:
                        title = cap_m.group(1)
                if not title:
                    title = og_desc or og_title

            if not username:
                um = re.search(r'"username"\s*:\s*"([A-Za-z0-9._]{2,40})"', page_html)
                if um:
                    username = um.group(1)
                    uploader = f"@{username}"

            if duration is None:
                dm = re.search(r'"video_duration"\s*:\s*(\d+(?:\.\d+)?)', page_html)
                if dm:
                    try:
                        duration = float(dm.group(1))
                    except ValueError:
                        pass

            if streams:
                break

    formats = _dedupe_streams(streams, stream_headers)
    if not formats:
        raise ValueError(
            "No se encontró un video descargable en ese enlace de Threads. "
            "Verifica que la publicación sea pública y contenga video."
        )

    clean_title = " ".join((title or "").split()).strip()
    if len(clean_title) > 100:
        clean_title = clean_title[:97] + "..."
    if not clean_title:
        clean_title = f"Threads {uploader}" + (f" ({shortcode})" if shortcode else "")

    return {
        "id": shortcode or f"threads-{int(time.time())}",
        "title": clean_title,
        "uploader": uploader,
        "extractor_key": "Threads",
        "extractor": "threads",
        "webpage_url": final_url,
        "thumbnail": thumbnail,
        "duration": duration,
        "formats": formats,
        "http_headers": stream_headers,
    }


def _resolve_kwai(url: str) -> dict[str, Any]:
    raw_url = url.strip()
    mobile_headers = {
        "User-Agent": _MOBILE_UA,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-ES,es;q=0.9,pt;q=0.8,en;q=0.7",
    }
    desktop_headers = {
        "User-Agent": _DESKTOP_UA,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-ES,es;q=0.9,pt;q=0.8,en;q=0.7",
    }

    streams: list[dict[str, Any]] = []
    title = ""
    uploader = "Kwai"
    thumbnail = ""
    duration: float | None = None
    final_url = raw_url

    with httpx.Client(timeout=18.0, follow_redirects=True) as client:
        for hdrs in (mobile_headers, desktop_headers):
            try:
                page_html, resolved_u = _fetch_html(client, raw_url, hdrs)
            except Exception as exc:
                logger.debug("Kwai fetch error on %s: %s", raw_url, exc)
                continue
            if not page_html:
                continue
            final_url = resolved_u or final_url

            # 1. JSON-LD VideoObject (very common on kwai.com / m.kwai.com!)
            for ld in _extract_ld_json_blocks(page_html):
                c_url = ld.get("contentUrl") or ld.get("embedUrl")
                if isinstance(c_url, str) and c_url.startswith("http") and (".mp4" in c_url.lower() or "kwai" in c_url.lower() or "kwimgs" in c_url.lower()):
                    w = int(ld.get("width") or 0) if str(ld.get("width") or "").isdigit() else 0
                    h = int(ld.get("height") or 0) if str(ld.get("height") or "").isdigit() else 0
                    streams.append({"url": c_url, "width": w, "height": h or 720})
                if not thumbnail:
                    tu = ld.get("thumbnailUrl")
                    if isinstance(tu, list) and tu:
                        thumbnail = _clean_json_url(str(tu[0]))
                    elif isinstance(tu, str):
                        thumbnail = _clean_json_url(tu)
                if not title:
                    title = str(ld.get("name") or ld.get("description") or "").strip()
                if uploader == "Kwai":
                    auth = ld.get("author")
                    if isinstance(auth, dict) and auth.get("name"):
                        uploader = str(auth["name"]).strip()
                    elif isinstance(auth, str) and auth.strip():
                        uploader = auth.strip()
                if duration is None:
                    duration = _parse_iso8601_duration(ld.get("duration"))

            # 2. Inline state keys (srcNoMark, videoUrl, playUrl, mp4Url, mainMvUrls)
            for key in ("srcNoMark", "videoUrl", "playUrl", "mp4Url", "url"):
                if key == "url":
                    pat = r'"mainMvUrls"\s*:\s*\[\s*\{[^}]*"url"\s*:\s*"([^"]+)"'
                else:
                    pat = rf'"{key}"\s*:\s*"(https?:[^"]+)"'
                for km in re.finditer(pat, page_html):
                    u = _clean_json_url(km.group(1))
                    if u.startswith("http"):
                        streams.append({"url": u, "width": 0, "height": 720})

            # 3. <video> / <source> / og:video
            for sm in re.finditer(r'<(?:video|source)[^>]+src=["\']([^"\']+)["\']', page_html, flags=re.IGNORECASE):
                src = _clean_json_url(sm.group(1))
                if src.startswith("http"):
                    streams.append({"url": src, "width": 0, "height": 720})
            for prop in ("og:video:secure_url", "og:video", "twitter:player:stream"):
                ov = _meta_content(page_html, prop)
                if ov and ov.startswith("http"):
                    streams.append({"url": ov, "width": 0, "height": 720})

            # 4. Fallback scan for direct Kwai CDN mp4 URLs
            if not streams:
                for cm in re.finditer(
                    r'"(https:(?:\\/|/)[^"]+(?:kwimgs|kwaicdn|yximgs|kwai)[^"]+\.mp4[^"]*)"',
                    page_html,
                ):
                    streams.append({"url": cm.group(1), "width": 0, "height": 720})

            # Metadata fallbacks
            if not thumbnail:
                thumbnail = _meta_content(page_html, "og:image")
                if not thumbnail:
                    cm = re.search(r'"(?:coverUrl|poster|thumbnailUrl)"\s*:\s*"(https?:[^"]+)"', page_html)
                    if cm:
                        thumbnail = _clean_json_url(cm.group(1))
            if not title:
                title = _meta_content(page_html, "og:title") or _meta_content(page_html, "og:description")
                if not title:
                    cm = re.search(r'"(?:caption|title)"\s*:\s*"([^"]{2,220})"', page_html)
                    if cm:
                        title = cm.group(1)
            if uploader == "Kwai":
                um = re.search(r'"(?:userName|authorName|kwaiId)"\s*:\s*"([^"]{2,60})"', page_html)
                if um:
                    uploader = um.group(1)
            if duration is None:
                dm = re.search(r'"duration"\s*:\s*(\d{2,7})', page_html)
                if dm:
                    val = float(dm.group(1))
                    # Kwai often stores duration in milliseconds
                    duration = val / 1000.0 if val > 3600 else val

            if streams:
                break

    stream_headers = {
        "User-Agent": _MOBILE_UA,
        "Referer": final_url or "https://www.kwai.com/",
    }
    formats = _dedupe_streams(streams, stream_headers)
    if not formats:
        raise ValueError(
            "No se encontró un video descargable en ese enlace de Kwai. "
            "Verifica que el video sea público y copia el enlace desde Compartir."
        )

    clean_title = " ".join((title or "").split()).strip()
    if len(clean_title) > 100:
        clean_title = clean_title[:97] + "..."
    if not clean_title:
        clean_title = f"Kwai · {uploader}"

    return {
        "id": f"kwai-{abs(hash(final_url)) % 10_000_000}",
        "title": clean_title,
        "uploader": uploader,
        "extractor_key": "Kwai",
        "extractor": "kwai",
        "webpage_url": final_url,
        "thumbnail": thumbnail,
        "duration": duration,
        "formats": formats,
        "http_headers": stream_headers,
    }


def resolve_social_media(url: str, use_cache: bool = True) -> dict[str, Any]:
    key = url.strip()
    now = time.time()
    if use_cache:
        with _CACHE_LOCK:
            hit = _CACHE.get(key)
            if hit and (now - hit[0]) < _CACHE_TTL_SEC:
                return dict(hit[1])

    if is_threads_url(key):
        info = _resolve_threads(key)
    elif is_kwai_url(key):
        info = _resolve_kwai(key)
    else:
        raise ValueError("URL social no reconocida por el resolver personalizado.")

    with _CACHE_LOCK:
        if len(_CACHE) >= _CACHE_MAX:
            oldest = sorted(_CACHE.items(), key=lambda kv: kv[1][0])[: len(_CACHE) - _CACHE_MAX + 1]
            for old_k, _ in oldest:
                _CACHE.pop(old_k, None)
        _CACHE[key] = (now, dict(info))
    return info
