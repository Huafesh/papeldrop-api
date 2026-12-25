from __future__ import annotations

import json
import logging
import re
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import httpx
import yt_dlp
from mutagen.id3 import APIC, ID3, TALB, TIT2, TPE1, ID3NoHeaderError
from mutagen.mp4 import MP4, MP4Cover

logger = logging.getLogger("omnidl.spotify")

SPOTIFY_URL_RE = re.compile(
    r"open\.spotify\.com/(?:intl-[a-z0-9-]+/)?(?:embed/)?(track|album|playlist)/([A-Za-z0-9]+)",
    re.IGNORECASE,
)
SHORT_SPOTIFY_HOSTS = ("spotify.link", "spoti.fi", "spotify.app.link")
NEXT_DATA_RE = re.compile(
    r'<script\s+id="__NEXT_DATA__"\s+type="application/json">(.*?)</script>',
    re.DOTALL,
)

PENALTY_KEYWORDS = (
    "live",
    "en vivo",
    "karaoke",
    "instrumental",
    "cover",
    "remix",
    "slowed",
    "reverb",
    "nightcore",
    "8d audio",
    "reaction",
    "tutorial",
    "piano version",
    "acoustic",
    "sped up",
    "concert",
    "concierto",
)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
}


def is_spotify_url(url: str) -> bool:
    try:
        host = (urlparse(url).hostname or "").lower()
    except Exception:
        return False
    return "spotify.com" in host or any(h in host for h in SHORT_SPOTIFY_HOSTS)


def parse_spotify_url(url: str) -> tuple[str, str] | None:
    """Return (kind, spotify_id) where kind is 'track' | 'album' | 'playlist'."""
    m = SPOTIFY_URL_RE.search(url)
    if m:
        return m.group(1).lower(), m.group(2)

    # Resolve short Spotify links (spotify.link / spoti.fi)
    host = (urlparse(url).hostname or "").lower()
    if any(h in host for h in SHORT_SPOTIFY_HOSTS):
        try:
            with httpx.Client(timeout=12.0, follow_redirects=True, headers=HEADERS) as client:
                resp = client.get(url)
                final_url = str(resp.url)
                m2 = SPOTIFY_URL_RE.search(final_url)
                if m2:
                    return m2.group(1).lower(), m2.group(2)
        except Exception as exc:
            logger.warning("Failed resolving short Spotify link %s: %s", url, exc)

    return None


def _pick_best_image(entity: dict[str, Any]) -> str:
    candidates: list[dict[str, Any]] = []
    cover_art = entity.get("coverArt") or {}
    if isinstance(cover_art, dict) and cover_art.get("sources"):
        candidates.extend(cover_art["sources"])
    vis = entity.get("visualIdentity") or {}
    if isinstance(vis, dict) and vis.get("image"):
        candidates.extend(vis["image"])

    valid = [c for c in candidates if isinstance(c, dict) and c.get("url")]
    if not valid:
        return ""

    valid.sort(
        key=lambda c: int(c.get("width") or c.get("maxWidth") or c.get("height") or c.get("maxHeight") or 0),
        reverse=True,
    )
    url = str(valid[0]["url"])
    # Upgrade Spotify 300px ab67616d00001e02 covers to 640px ab67616d0000b273 when applicable
    if "ab67616d00001e02" in url:
        return url.replace("ab67616d00001e02", "ab67616d0000b273")
    return url


def _clean_text(text: str | None) -> str:
    return (text or "").replace("\xa0", " ").strip()


def fetch_spotify_track_cover(track_url: str) -> str:
    """Fetch individual 640x640 album art for a single Spotify track via public oEmbed."""
    if not track_url or "open.spotify.com/track/" not in track_url:
        return ""
    try:
        with httpx.Client(timeout=8.0, follow_redirects=True, headers=HEADERS) as client:
            resp = client.get("https://open.spotify.com/oembed", params={"url": track_url})
            if resp.status_code == 200:
                thumb = str(resp.json().get("thumbnail_url") or "")
                if "ab67616d00001e02" in thumb:
                    thumb = thumb.replace("ab67616d00001e02", "ab67616d0000b273")
                return thumb
    except Exception as exc:
        logger.debug("Spotify oEmbed cover lookup failed for %s: %s", track_url, exc)
    return ""


def fetch_spotify_entity(kind: str, spotify_id: str) -> dict[str, Any]:
    """Fetch public Spotify metadata from the embed endpoint (no API key required)."""
    embed_url = f"https://open.spotify.com/embed/{kind}/{spotify_id}"
    try:
        with httpx.Client(timeout=15.0, follow_redirects=True, headers=HEADERS) as client:
            resp = client.get(embed_url)
    except Exception as exc:
        raise ValueError(f"No se pudo conectar con Spotify: {exc}")

    if resp.status_code == 404:
        raise ValueError("El enlace de Spotify no existe o es privado.")
    if resp.status_code != 200:
        raise ValueError(f"Spotify devolvió un error temporal (HTTP {resp.status_code}).")

    m = NEXT_DATA_RE.search(resp.text)
    if not m:
        raise ValueError("No se pudieron leer los metadatos públicos de este enlace de Spotify.")

    try:
        payload = json.loads(m.group(1))
        entity = (
            payload.get("props", {})
            .get("pageProps", {})
            .get("state", {})
            .get("data", {})
            .get("entity")
        )
    except Exception as exc:
        raise ValueError(f"Error interpretando datos de Spotify: {exc}")

    if not entity:
        raise ValueError("Este contenido de Spotify es privado o no está disponible públicamente.")

    title = _clean_text(entity.get("name") or entity.get("title"))
    cover = _pick_best_image(entity)
    duration_ms = entity.get("duration") or 0
    duration_sec = round(duration_ms / 1000.0, 2) if duration_ms else None

    if kind == "track":
        artist_list = [
            _clean_text(a.get("name"))
            for a in (entity.get("artists") or [])
            if isinstance(a, dict) and a.get("name")
        ]
        artists = ", ".join(artist_list) or _clean_text(entity.get("subtitle"))
        return {
            "kind": "track",
            "id": spotify_id,
            "title": title or "Canción de Spotify",
            "artists": artists,
            "duration": duration_sec,
            "thumbnail": cover,
            "webpage_url": f"https://open.spotify.com/track/{spotify_id}",
        }

    # Album or Playlist
    subtitle = _clean_text(entity.get("subtitle"))
    if not subtitle and entity.get("authors"):
        subtitle = ", ".join(
            _clean_text(a.get("name"))
            for a in entity["authors"]
            if isinstance(a, dict) and a.get("name")
        )

    raw_tracks = entity.get("trackList") or []
    tracks: list[dict[str, Any]] = []
    for idx, t in enumerate(raw_tracks, start=1):
        if not isinstance(t, dict):
            continue
        t_title = _clean_text(t.get("title") or t.get("name"))
        t_artists = _clean_text(t.get("subtitle"))
        if not t_title:
            continue
        t_uri = str(t.get("uri") or "")
        t_id = t_uri.split(":")[-1] if ":" in t_uri else str(idx)
        t_dur_ms = t.get("duration") or 0
        t_dur = round(t_dur_ms / 1000.0, 2) if t_dur_ms else None
        tracks.append(
            {
                "index": len(tracks) + 1,
                "playlist_pos": idx,
                "id": t_id,
                "title": f"{t_artists} - {t_title}" if t_artists else t_title,
                "raw_title": t_title,
                "artists": t_artists,
                "url": f"https://open.spotify.com/track/{t_id}" if t_id else f"https://open.spotify.com/{kind}/{spotify_id}",
                "duration": t_dur,
                "thumbnail": cover,
            }
        )

    return {
        "kind": kind,
        "id": spotify_id,
        "title": title or ("Álbum de Spotify" if kind == "album" else "Playlist de Spotify"),
        "uploader": subtitle or "Spotify",
        "thumbnail": cover,
        "webpage_url": f"https://open.spotify.com/{kind}/{spotify_id}",
        "tracks": tracks,
    }


def _score_youtube_candidate(
    entry: dict[str, Any],
    sp_title: str,
    sp_artists: str,
    target_duration: float | None,
) -> float:
    score = 0.0
    cand_title = (entry.get("title") or "").lower()
    cand_uploader = (entry.get("uploader") or entry.get("channel") or "").lower()
    sp_low = f"{sp_title} {sp_artists}".lower()
    cand_dur = entry.get("duration")

    # 1. Duration match is the strongest signal for the exact studio recording
    if target_duration and target_duration > 0 and cand_dur and cand_dur > 0:
        diff = abs(float(cand_dur) - float(target_duration))
        if diff <= 4:
            score += 55.0
        elif diff <= 10:
            score += 42.0
        elif diff <= 22:
            score += 22.0
        elif diff <= 40:
            score += 6.0
        else:
            score -= min(65.0, diff * 0.5)
        # Heavy penalty for full-album compilations or 30s previews
        if float(cand_dur) > float(target_duration) * 1.9 or float(cand_dur) < float(target_duration) * 0.45:
            score -= 55.0

    # 2. Prefer YouTube Music auto-generated studio tracks ("Artist - Topic") & official audio
    if cand_uploader.endswith("- topic") or " - topic" in cand_uploader:
        score += 32.0
    if "official audio" in cand_title or "audio oficial" in cand_title:
        score += 18.0
    elif "official" in cand_title or "oficial" in cand_title:
        score += 10.0

    # 3. Title / artist token overlap
    if sp_title and sp_title.lower() in cand_title:
        score += 14.0
    first_artist = (sp_artists.split(",")[0] if sp_artists else "").strip().lower()
    if first_artist and (first_artist in cand_title or first_artist in cand_uploader):
        score += 12.0

    # 4. Penalize covers/live/remix/slowed unless requested in original Spotify track title
    for bad in PENALTY_KEYWORDS:
        if bad in cand_title and bad not in sp_low:
            score -= 34.0

    return score


def search_youtube_for_spotify_track(
    title: str,
    artists: str,
    duration_sec: float | None,
    base_ydl_opts: dict[str, Any],
) -> str:
    """Find the closest official studio match on YouTube / YouTube Music for a Spotify track."""
    clean_title = _clean_text(title)
    clean_artists = _clean_text(artists)
    if clean_artists and clean_artists.lower() not in clean_title.lower():
        query = f"{clean_artists} - {clean_title} official audio"
    else:
        query = f"{clean_title} official audio"

    opts = dict(base_ydl_opts)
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
            res = ydl.extract_info(f"ytsearch6:{query}", download=False)
    except Exception as exc:
        raise ValueError(f"Error buscando la canción en YouTube: {exc}")

    entries = [e for e in (res.get("entries") or []) if isinstance(e, dict) and e.get("id")] if res else []
    if not entries:
        raise ValueError(f"No se encontró coincidencia en YouTube para '{clean_title}'.")

    best = max(
        entries,
        key=lambda e: _score_youtube_candidate(e, clean_title, clean_artists, duration_sec),
    )
    return f"https://www.youtube.com/watch?v={best['id']}"


def apply_custom_metadata_and_cover(
    filepath: Path,
    title: str = "",
    artist: str = "",
    album: str = "",
    cover_url: str = "",
    embed_thumbnail: bool = True,
) -> None:
    """Embed crisp Spotify square cover art + clean title/artist tags into MP3 or MP4."""
    cover_bytes: bytes | None = None
    cover_mime = "image/jpeg"

    if embed_thumbnail and cover_url and cover_url.startswith(("http://", "https://")):
        try:
            with httpx.Client(timeout=12.0, follow_redirects=True, headers=HEADERS) as client:
                r = client.get(cover_url)
                ctype = (r.headers.get("content-type") or "").lower()
                if r.status_code == 200 and r.content and len(r.content) <= 6 * 1024 * 1024:
                    if "png" in ctype:
                        cover_mime = "image/png"
                    cover_bytes = r.content
        except Exception as exc:
            logger.debug("Could not fetch custom cover %s: %s", cover_url, exc)

    suffix = filepath.suffix.lower()
    try:
        if suffix == ".mp3":
            try:
                tags = ID3(str(filepath))
            except ID3NoHeaderError:
                tags = ID3()
            if title:
                tags.delall("TIT2")
                tags.add(TIT2(encoding=3, text=title))
            if artist:
                tags.delall("TPE1")
                tags.add(TPE1(encoding=3, text=artist))
            if album:
                tags.delall("TALB")
                tags.add(TALB(encoding=3, text=album))
            if cover_bytes:
                tags.delall("APIC")
                tags.add(
                    APIC(
                        encoding=3,
                        mime=cover_mime,
                        type=3,
                        desc="Album cover",
                        data=cover_bytes,
                    )
                )
            tags.save(str(filepath))

        elif suffix == ".mp4":
            mp4 = MP4(str(filepath))
            if mp4.tags is None:
                mp4.add_tags()
            if title:
                mp4.tags["\xa9nam"] = [title]
            if artist:
                mp4.tags["\xa9ART"] = [artist]
            if album:
                mp4.tags["\xa9alb"] = [album]
            if cover_bytes:
                fmt = MP4Cover.FORMAT_PNG if cover_mime == "image/png" else MP4Cover.FORMAT_JPEG
                mp4.tags["covr"] = [MP4Cover(cover_bytes, imageformat=fmt)]
            mp4.save()
    except Exception as exc:
        logger.warning("Failed writing custom metadata/cover on %s: %s", filepath, exc)
