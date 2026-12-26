from __future__ import annotations

import asyncio
import json
import logging
from contextlib import asynccontextmanager
from urllib.parse import quote

import httpx
import yt_dlp
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from starlette.background import BackgroundTask

from .ai_mood import analyze_ai_mood, is_ai_mood_configured
from .config import (
    CORS_ORIGINS,
    MAX_CONCURRENT_JOBS,
    MAX_DURATION_SECONDS,
    MAX_PLAYLIST_ITEMS,
    PLAYLIST_CONCURRENCY,
    RATE_LIMIT_DOWNLOAD_PER_MIN,
    RATE_LIMIT_INFO_PER_MIN,
    STATIC_DIR,
    get_cookies_file,
    get_ffmpeg_location,
    get_js_runtimes,
)
from .downloader import (
    MediaError,
    download_subtitle_srt,
    extract_media_info,
    get_preview_entry,
    get_total_downloads,
    manager,
    sanitize_filename,
    search_media,
    validate_url,
)
from .security import enforce_rate_limit

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("omnidl.api")


async def _cleanup_loop() -> None:
    while True:
        await asyncio.sleep(60)
        try:
            removed = await asyncio.to_thread(manager.cleanup_expired)
            if removed:
                logger.info("Cleaned up %d expired download job(s).", removed)
        except Exception:
            logger.exception("Error during cleanup loop")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    orphans = await asyncio.to_thread(manager.cleanup_all_orphans)
    if orphans:
        logger.info("Cleaned %d stale temporary folder(s) from temp staging dir on startup.", orphans)
    ffmpeg_loc = await asyncio.to_thread(get_ffmpeg_location)
    js_rt = get_js_runtimes()
    logger.info(
        "OmniDL started | yt-dlp=%s | ffmpeg=%s | js_runtimes=%s | playlist_workers=%d",
        yt_dlp.version.__version__,
        ffmpeg_loc or "MISSING",
        list(js_rt.keys()) or "none",
        PLAYLIST_CONCURRENCY,
    )
    cleanup_task = asyncio.create_task(_cleanup_loop())
    try:
        yield
    finally:
        cleanup_task.cancel()


app = FastAPI(
    title="OmniDL",
    description="Descargador universal MP4 y MP3 con búsqueda, recorte, playlists paralelas y subtítulos.",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["Content-Disposition", "Content-Length", "Content-Range", "Accept-Ranges"],
)


class InfoRequest(BaseModel):
    url: str = Field(..., min_length=4, max_length=2048)
    force_playlist: bool = Field(default=False)


class SearchRequest(BaseModel):
    query: str = Field(..., min_length=2, max_length=200)
    limit: int = Field(default=8, ge=1, le=12)


class DownloadRequest(BaseModel):
    url: str = Field(..., min_length=4, max_length=2048)
    mode: str = Field(..., pattern="^(mp4|mp3)$")
    format_selector: str = Field(default="bestvideo+bestaudio/best", max_length=180)
    audio_bitrate: int = Field(default=192, ge=64, le=320)
    title: str = Field(default="", max_length=200)
    embed_thumbnail: bool = Field(default=True)
    custom_artist: str = Field(default="", max_length=200)
    custom_cover_url: str = Field(default="", max_length=2048)
    start_time: float | None = Field(default=None, ge=0)
    end_time: float | None = Field(default=None, gt=0)
    subtitle_mode: str = Field(default="none", pattern="^(none|soft|burn)$")
    subtitle_lang: str = Field(default="", max_length=24)
    subtitle_auto: bool = Field(default=False)


class PlaylistItemInput(BaseModel):
    url: str = Field(..., min_length=4, max_length=2048)
    title: str = Field(default="", max_length=240)
    artist: str = Field(default="", max_length=200)
    duration: float | None = Field(default=None)
    cover_url: str = Field(default="", max_length=2048)


class PlaylistDownloadRequest(BaseModel):
    playlist_title: str = Field(default="Playlist", max_length=200)
    mode: str = Field(..., pattern="^(mp4|mp3)$")
    max_height: int = Field(default=1080, ge=0, le=2160)
    audio_bitrate: int = Field(default=192, ge=64, le=320)
    embed_thumbnail: bool = Field(default=True)
    items: list[PlaylistItemInput] = Field(..., min_length=1, max_length=MAX_PLAYLIST_ITEMS)


class SubtitleRequest(BaseModel):
    url: str = Field(..., min_length=4, max_length=2048)
    lang: str = Field(..., min_length=2, max_length=24)
    auto: bool = Field(default=False)
    title: str = Field(default="", max_length=200)


class AIMoodRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=260)
    uploader: str = Field(default="", max_length=180)
    platform: str = Field(default="", max_length=80)
    media_type: str = Field(default="single", pattern="^(single|playlist)$")
    url: str = Field(default="", max_length=2048)
    tags: list[str] = Field(default_factory=list, max_length=24)
    categories: list[str] = Field(default_factory=list, max_length=8)
    description_snippet: str = Field(default="", max_length=320)
    sample_titles: list[str] = Field(default_factory=list, max_length=24)
    total_items: int = Field(default=0, ge=0, le=5000)
    lang: str = Field(default="es", pattern="^(es|en)$")


@app.get("/api/health")
async def health() -> dict:
    return {
        "status": "ok",
        "yt_dlp_version": yt_dlp.version.__version__,
        "ffmpeg_available": get_ffmpeg_location() is not None,
        "js_runtimes": list(get_js_runtimes().keys()),
        "cookies_configured": bool(get_cookies_file()),
        "playlist_concurrency": PLAYLIST_CONCURRENCY,
        "max_concurrent_jobs": MAX_CONCURRENT_JOBS,
        "ai_mood_available": is_ai_mood_configured(),
        "total_downloads": get_total_downloads(),
        "max_playlist_items": MAX_PLAYLIST_ITEMS,
        "max_duration_seconds": MAX_DURATION_SECONDS,
    }


@app.post("/api/info")
async def get_info(payload: InfoRequest, request: Request) -> dict:
    enforce_rate_limit(request, "info", RATE_LIMIT_INFO_PER_MIN)
    try:
        return await asyncio.to_thread(extract_media_info, payload.url, payload.force_playlist)
    except MediaError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /api/info")
        raise HTTPException(status_code=500, detail=f"Error interno analizando el enlace: {exc}")


@app.post("/api/search")
async def search_endpoint(payload: SearchRequest, request: Request) -> dict:
    enforce_rate_limit(request, "search", RATE_LIMIT_INFO_PER_MIN)
    try:
        return await asyncio.to_thread(search_media, payload.query, payload.limit)
    except MediaError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /api/search")
        raise HTTPException(status_code=500, detail=f"Error buscando contenido: {exc}")


@app.post("/api/ai-mood")
async def ai_mood_endpoint(payload: AIMoodRequest, request: Request) -> dict:
    enforce_rate_limit(request, "ai-mood", RATE_LIMIT_INFO_PER_MIN)
    if not is_ai_mood_configured():
        return {"available": False, "cached": False, "mood": None}
    mood, was_cached = await analyze_ai_mood(
        title=payload.title,
        uploader=payload.uploader,
        platform=payload.platform,
        media_type=payload.media_type,
        url=payload.url,
        tags=payload.tags,
        categories=payload.categories,
        description_snippet=payload.description_snippet,
        sample_titles=payload.sample_titles,
        total_items=payload.total_items,
        lang=payload.lang,
    )
    return {"available": True, "cached": was_cached, "mood": mood}


@app.post("/api/download")
async def start_download(payload: DownloadRequest, request: Request) -> dict:
    enforce_rate_limit(request, "download", RATE_LIMIT_DOWNLOAD_PER_MIN)
    try:
        job = manager.create_job(
            url=payload.url,
            mode=payload.mode,
            format_selector=payload.format_selector,
            audio_bitrate=payload.audio_bitrate,
            title_hint=payload.title,
            embed_thumbnail=payload.embed_thumbnail,
            custom_artist=payload.custom_artist,
            custom_cover_url=payload.custom_cover_url,
            start_time=payload.start_time,
            end_time=payload.end_time,
            subtitle_mode=payload.subtitle_mode,
            subtitle_lang=payload.subtitle_lang,
            subtitle_auto=payload.subtitle_auto,
        )
        return {"job_id": job.job_id, "status": job.status}
    except MediaError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /api/download")
        raise HTTPException(status_code=500, detail=f"No se pudo iniciar la descarga: {exc}")


@app.post("/api/download-playlist")
async def start_playlist_download(payload: PlaylistDownloadRequest, request: Request) -> dict:
    enforce_rate_limit(request, "download", RATE_LIMIT_DOWNLOAD_PER_MIN)
    try:
        job = manager.create_playlist_job(
            items=[
                {
                    "url": i.url,
                    "title": i.title,
                    "artist": i.artist,
                    "duration": i.duration,
                    "cover_url": i.cover_url,
                }
                for i in payload.items
            ],
            mode=payload.mode,
            max_height=payload.max_height,
            audio_bitrate=payload.audio_bitrate,
            playlist_title=payload.playlist_title,
            embed_thumbnail=payload.embed_thumbnail,
        )
        return {"job_id": job.job_id, "status": job.status}
    except MediaError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /api/download-playlist")
        raise HTTPException(status_code=500, detail=f"No se pudo iniciar la descarga de la playlist: {exc}")


@app.post("/api/subtitle")
async def get_subtitle(payload: SubtitleRequest, request: Request) -> Response:
    enforce_rate_limit(request, "info", RATE_LIMIT_INFO_PER_MIN)
    try:
        content, filename = await asyncio.to_thread(
            download_subtitle_srt, payload.url, payload.lang, payload.auto, payload.title
        )
        ascii_fb = filename.encode("ascii", "ignore").decode("ascii").strip() or "subtitulos.srt"
        encoded = quote(filename)
        return Response(
            content=content,
            media_type="text/plain; charset=utf-8",
            headers={
                "Content-Disposition": f"attachment; filename=\"{ascii_fb}\"; filename*=UTF-8''{encoded}",
                "Cache-Control": "no-store",
            },
        )
    except MediaError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error in /api/subtitle")
        raise HTTPException(status_code=500, detail=f"No se pudieron descargar los subtítulos: {exc}")


@app.get("/api/progress/{job_id}")
async def stream_progress(job_id: str, request: Request) -> StreamingResponse:
    job = manager.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Trabajo de descarga no encontrado.")

    loop = asyncio.get_running_loop()
    queue = job.subscribe(loop)

    async def event_generator():
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    data = await asyncio.wait_for(queue.get(), timeout=15.0)
                    yield f"data: {json.dumps(data, ensure_ascii=False)}\n\n"
                    if data.get("status") in ("ready", "error", "cancelled"):
                        break
                except asyncio.TimeoutError:
                    yield ": keep-alive\n\n"
                    if job.status in ("ready", "error", "cancelled"):
                        yield f"data: {json.dumps(job.to_event(), ensure_ascii=False)}\n\n"
                        break
        finally:
            job.unsubscribe(queue)

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@app.post("/api/cancel/{job_id}")
async def cancel_download(job_id: str) -> dict:
    ok = manager.cancel_job(job_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Trabajo de descarga no encontrado.")
    return {"cancelled": True}


@app.get("/api/file/{job_id}")
async def download_file(job_id: str) -> FileResponse:
    job = manager.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Archivo no encontrado o expirado.")
    if job.status != "ready" or not job.filepath or not job.filepath.exists():
        raise HTTPException(status_code=409, detail="El archivo aún no está listo para descargar.")

    suffix = job.filepath.suffix.lower()
    if suffix == ".zip":
        media_type = "application/zip"
    elif suffix == ".mp3" or job.mode == "mp3":
        media_type = "audio/mpeg"
    else:
        media_type = "video/mp4"
    filename = job.filename or job.filepath.name
    ascii_fallback = filename.encode("ascii", "ignore").decode("ascii").strip() or f"descarga{suffix or '.' + job.mode}"
    encoded = quote(filename)

    return FileResponse(
        path=str(job.filepath),
        media_type=media_type,
        headers={
            "Content-Disposition": f"attachment; filename=\"{ascii_fallback}\"; filename*=UTF-8''{encoded}",
            "Cache-Control": "no-store",
        },
        background=BackgroundTask(manager.schedule_post_download_cleanup, job_id),
    )


@app.get("/api/preview/{token}")
async def stream_preview(token: str, request: Request) -> StreamingResponse:
    """Range-capable streaming proxy for inline pre-download video/audio preview."""
    entry = get_preview_entry(token)
    if not entry:
        raise HTTPException(status_code=404, detail="Vista previa no disponible o expirada.")

    req_headers = dict(entry.get("headers") or {})
    range_header = request.headers.get("range")
    if range_header:
        req_headers["Range"] = range_header

    client = httpx.AsyncClient(
        timeout=httpx.Timeout(connect=12.0, read=30.0, write=30.0, pool=12.0),
        follow_redirects=True,
    )
    try:
        upstream_req = client.build_request("GET", entry["url"], headers=req_headers)
        upstream_resp = await client.send(upstream_req, stream=True)
    except Exception:
        await client.aclose()
        raise HTTPException(status_code=502, detail="No se pudo conectar con la vista previa.")

    if upstream_resp.status_code not in (200, 206):
        status_err = upstream_resp.status_code
        await upstream_resp.aclose()
        await client.aclose()
        raise HTTPException(status_code=502 if status_err >= 500 else 404, detail="Vista previa no disponible.")

    resp_headers: dict[str, str] = {
        "Accept-Ranges": upstream_resp.headers.get("accept-ranges", "bytes"),
        "Cache-Control": "no-store",
    }
    for h_name in ("content-length", "content-range"):
        val = upstream_resp.headers.get(h_name)
        if val:
            resp_headers[h_name.title()] = val

    media_type = (
        (upstream_resp.headers.get("content-type") or "").split(";")[0].strip()
        or entry.get("content_type")
        or "video/mp4"
    )

    async def body_stream():
        try:
            async for chunk in upstream_resp.aiter_bytes(chunk_size=65536):
                if await request.is_disconnected():
                    break
                yield chunk
        except (httpx.HTTPError, asyncio.CancelledError):
            pass
        finally:
            await upstream_resp.aclose()
            await client.aclose()

    return StreamingResponse(
        body_stream(),
        status_code=upstream_resp.status_code,
        media_type=media_type,
        headers=resp_headers,
    )


@app.get("/api/thumbnail")
async def proxy_thumbnail(
    url: str = Query(..., min_length=8, max_length=2048),
    download: bool = Query(default=False),
    name: str = Query(default="miniatura", max_length=120),
) -> Response:
    """Safely proxy thumbnails (for display or direct HD download)."""
    try:
        cleaned = validate_url(url)
    except MediaError:
        raise HTTPException(status_code=400, detail="URL de miniatura inválida.")

    try:
        async with httpx.AsyncClient(timeout=12.0, follow_redirects=True) as client:
            resp = await client.get(
                cleaned,
                headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
            )
            content_type = (resp.headers.get("content-type") or "").split(";")[0].strip().lower()
            if resp.status_code != 200 or not content_type.startswith("image/"):
                raise HTTPException(status_code=404, detail="Miniatura no disponible.")
            if len(resp.content) > 8 * 1024 * 1024:
                raise HTTPException(status_code=413, detail="Miniatura demasiado grande.")

            headers = {"Cache-Control": "public, max-age=3600"}
            if download:
                ext_map = {
                    "image/jpeg": ".jpg",
                    "image/jpg": ".jpg",
                    "image/png": ".png",
                    "image/webp": ".webp",
                }
                ext = ext_map.get(content_type, ".jpg")
                safe_name = sanitize_filename(name, max_len=95) + ext
                ascii_fb = safe_name.encode("ascii", "ignore").decode("ascii").strip() or f"miniatura{ext}"
                headers["Content-Disposition"] = (
                    f"attachment; filename=\"{ascii_fb}\"; filename*=UTF-8''{quote(safe_name)}"
                )
            return Response(content=resp.content, media_type=content_type, headers=headers)
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=404, detail="No se pudo cargar la miniatura.")


app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/sw.js", include_in_schema=False)
async def service_worker() -> FileResponse:
    return FileResponse(
        str(STATIC_DIR / "sw.js"),
        media_type="application/javascript",
        headers={"Cache-Control": "no-cache", "Service-Worker-Allowed": "/"},
    )


@app.get("/app-release.json", include_in_schema=False)
async def app_release_manifest() -> FileResponse:
    return FileResponse(
        str(STATIC_DIR / "app-release.json"),
        media_type="application/json",
        headers={"Cache-Control": "no-store, must-revalidate"},
    )


@app.get("/favicon.ico", include_in_schema=False)
async def favicon() -> FileResponse:
    ico = STATIC_DIR / "favicon.ico"
    if ico.exists():
        return FileResponse(str(ico), media_type="image/x-icon")
    return FileResponse(str(STATIC_DIR / "favicon.svg"), media_type="image/svg+xml")


@app.get("/")
async def index(request: Request, design: str | None = Query(default=None)) -> FileResponse:
    valid_designs = ("papeldrop", "emoji", "anime")
    chosen = (design or request.cookies.get("omnidl_design_v3") or "papeldrop").strip().lower()
    if chosen not in valid_designs:
        chosen = "papeldrop"

    if chosen == "anime":
        candidate = STATIC_DIR / "themes" / "anime" / "index.html"
    elif chosen == "emoji":
        candidate = STATIC_DIR / "themes" / "emoji" / "index.html"
    else:
        candidate = STATIC_DIR / "index.html"

    target = candidate if candidate.is_file() else (STATIC_DIR / "index.html")
    resp = FileResponse(
        str(target),
        headers={"Cache-Control": "no-store, must-revalidate"},
    )
    if design in valid_designs:
        resp.set_cookie("omnidl_design_v3", chosen, max_age=31536000, samesite="lax", path="/")
    return resp
