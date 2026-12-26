from __future__ import annotations

import base64
import logging
import os
import shutil
import tempfile
from functools import lru_cache
from pathlib import Path

logger = logging.getLogger("omnidl.config")

BASE_DIR = Path(__file__).resolve().parent.parent


def _load_dotenv(env_file: Path) -> None:
    if not env_file.is_file():
        return
    try:
        for raw_line in env_file.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key:
                os.environ.setdefault(key, val)
    except OSError:
        pass


_load_dotenv(BASE_DIR / ".env")

STATIC_DIR = BASE_DIR / "static"
STATS_FILE = Path(os.getenv("STATS_FILE", "").strip() or str(BASE_DIR / ".omnidl_stats.json"))
_DEFAULT_DOWNLOAD_DIR = Path(tempfile.gettempdir()) / "omnidl_tmp"
DOWNLOAD_DIR = Path(os.getenv("DOWNLOAD_DIR", "").strip() or str(_DEFAULT_DOWNLOAD_DIR))
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)

HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))
FILE_TTL_SECONDS = int(os.getenv("FILE_TTL_SECONDS", "300"))  # 5 minutes max if unfetched
POST_DOWNLOAD_CLEANUP_SECONDS = int(os.getenv("POST_DOWNLOAD_CLEANUP_SECONDS", "20"))  # auto-clean 20s after delivery
MAX_CONCURRENT_JOBS = int(os.getenv("MAX_CONCURRENT_JOBS", "3"))
MAX_PLAYLIST_ITEMS = int(os.getenv("MAX_PLAYLIST_ITEMS", "100"))
PLAYLIST_CONCURRENCY = max(1, min(6, int(os.getenv("PLAYLIST_CONCURRENCY", "3"))))
COOKIES_FILE = os.getenv("COOKIES_FILE", "").strip()
ALLOW_PRIVATE_URLS = os.getenv("ALLOW_PRIVATE_URLS", "false").lower() == "true"

# Optional Gemini AI Vibe Engine
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"
GEMINI_FALLBACK_MODEL = os.getenv("GEMINI_FALLBACK_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"

# Production hardening settings (all configurable via environment variables)
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]
RATE_LIMIT_INFO_PER_MIN = int(os.getenv("RATE_LIMIT_INFO_PER_MIN", "45"))
RATE_LIMIT_DOWNLOAD_PER_MIN = int(os.getenv("RATE_LIMIT_DOWNLOAD_PER_MIN", "30"))
MAX_DURATION_SECONDS = int(os.getenv("MAX_DURATION_SECONDS", "10800"))  # 3h default (0 = unlimited)
MAX_FILESIZE_MB = int(os.getenv("MAX_FILESIZE_MB", "0"))  # 0 = unlimited locally
TRUST_PROXY_HEADERS = os.getenv("TRUST_PROXY_HEADERS", "false").lower() == "true"


@lru_cache(maxsize=1)
def get_ffmpeg_location() -> str | None:
    """Resolve FFmpeg directory (containing ffmpeg and ffprobe if possible).

    Priority:
    1. FFMPEG_LOCATION environment variable
    2. System PATH (ffmpeg + ffprobe)
    3. Local ./bin folder
    4. static-ffmpeg package (auto-downloads ffmpeg + ffprobe locally)
    5. imageio-ffmpeg fallback
    """
    env_loc = os.getenv("FFMPEG_LOCATION", "").strip()
    if env_loc and Path(env_loc).exists():
        logger.info("Using FFmpeg from FFMPEG_LOCATION: %s", env_loc)
        return env_loc

    sys_ffmpeg = shutil.which("ffmpeg")
    if sys_ffmpeg:
        loc = str(Path(sys_ffmpeg).resolve().parent)
        logger.info("Using system FFmpeg: %s", loc)
        return loc

    local_bin = BASE_DIR / "bin"
    if (local_bin / "ffmpeg.exe").exists() or (local_bin / "ffmpeg").exists():
        logger.info("Using local bin FFmpeg: %s", local_bin)
        return str(local_bin)

    try:
        import static_ffmpeg  # type: ignore

        static_ffmpeg.add_paths()
        static_bin = shutil.which("ffmpeg")
        if static_bin:
            loc = str(Path(static_bin).resolve().parent)
            logger.info("Using static-ffmpeg: %s", loc)
            return loc
    except Exception as exc:
        logger.warning("static-ffmpeg unavailable: %s", exc)

    try:
        import imageio_ffmpeg  # type: ignore

        exe = imageio_ffmpeg.get_ffmpeg_exe()
        if exe and Path(exe).exists():
            logger.info("Using imageio-ffmpeg: %s", exe)
            return exe
    except Exception as exc:
        logger.warning("imageio-ffmpeg unavailable: %s", exc)

    logger.warning("FFmpeg not found. MP3 conversion and HD MP4 merging require FFmpeg.")
    return None


@lru_cache(maxsize=1)
def get_js_runtimes() -> dict[str, dict[str, str]]:
    """Detect available JS runtimes (Deno / Node / Bun) for yt-dlp extractors like YouTube."""
    runtimes: dict[str, dict[str, str]] = {}
    for name in ("deno", "node", "bun"):
        found = shutil.which(name)
        if found:
            runtimes[name] = {"path": found}
    return runtimes


def _writable_cookies_copy(src: Path) -> str:
    """Copy a read-only cookies file (e.g. Render /etc/secrets/cookies.txt) to writable /tmp
    because yt-dlp writes updated session cookies back to cookiefile on exit."""
    tmp_cookies = Path(tempfile.gettempdir()) / "omnidl_cookies.txt"
    try:
        need_copy = (
            not tmp_cookies.is_file()
            or tmp_cookies.stat().st_size == 0
            or src.stat().st_mtime > tmp_cookies.stat().st_mtime
        )
        if need_copy:
            shutil.copyfile(src, tmp_cookies)
            try:
                os.chmod(tmp_cookies, 0o600)
            except OSError:
                pass
        return str(tmp_cookies)
    except OSError as exc:
        logger.warning("Failed to stage writable cookies copy from %s: %s", src, exc)
        return str(src)


def get_cookies_file() -> str | None:
    """Resolve optional Netscape cookies.txt for authenticated yt-dlp extraction.

    Priority:
    1. COOKIES_FILE env var path (copied to writable /tmp if read-only)
    2. Render Secret File (/etc/secrets/cookies.txt -> copied to writable /tmp)
    3. COOKIES_TXT_B64 or COOKIES_TXT env var (written to temp file once)
    4. Local ./cookies.txt
    """
    if COOKIES_FILE and Path(COOKIES_FILE).is_file():
        p = Path(COOKIES_FILE)
        return _writable_cookies_copy(p) if not os.access(p, os.W_OK) else str(p)

    render_secret = Path("/etc/secrets/cookies.txt")
    if render_secret.is_file() and render_secret.stat().st_size > 0:
        return _writable_cookies_copy(render_secret)

    raw_b64 = os.getenv("COOKIES_TXT_B64", "").strip()
    raw_txt = os.getenv("COOKIES_TXT", "").strip()
    if raw_b64 or raw_txt:
        tmp_cookies = Path(tempfile.gettempdir()) / "omnidl_cookies.txt"
        try:
            content = (
                base64.b64decode(raw_b64).decode("utf-8", errors="ignore")
                if raw_b64
                else raw_txt.replace("\\n", "\n")
            )
            if content.strip():
                tmp_cookies.write_text(content, encoding="utf-8")
                try:
                    os.chmod(tmp_cookies, 0o600)
                except OSError:
                    pass
                return str(tmp_cookies)
        except Exception as exc:
            logger.warning("Failed to decode COOKIES_TXT env var: %s", exc)

    default_cookies = BASE_DIR / "cookies.txt"
    if default_cookies.is_file():
        return str(default_cookies)
    return None
