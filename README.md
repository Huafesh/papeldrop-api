# OmniDL — Descargador Universal MP4 y MP3

Aplicación web moderna en **Python (FastAPI) + HTML/CSS/JS** con estética táctil de estudio (modo oscuro carbón y modo claro papel piedra) para descargar videos y audio desde más de 1,000 sitios y enlaces de Spotify.

## Características principales

- **Multisitio + Spotify:** compatible con YouTube, YouTube Music, Spotify (canciones, álbumes y playlists públicas emparejadas con YouTube Music + portada individual 640×640), TikTok, Instagram, X, Facebook, Reddit, SoundCloud, Twitch, Vimeo y +1,000 sitios vía `yt-dlp`.
- **Buscador integrado sin link:** escribe el nombre de una canción o video en la misma barra y elige directo entre los resultados.
- **Resoluciones reales + recorte exacto:** detecta 4K, 2K, 1080p 60fps, videos verticales 9:16, audio nativo y permite recortar fragmentos exactos (`Inicio → Fin`).
- **Playlists rápidas en paralelo (×3):** descarga hasta 3 elementos a la vez, omite videos privados/eliminados reportando el motivo exacto, muestra estimado de tiempo total y entrega todo en un único `.zip` numerado con portadas incrustadas.
- **Extras incluidos:** descarga de **miniatura HD**, **subtítulos `.srt`**, ventana nativa **"Guardar como..."**, historial persistente y **PWA instalable** en Windows y celular.
- **Blindaje para producción:** rate limiting por IP, límites configurables de duración y peso, protección anti-SSRF, CORS restringible y soporte de `TRUST_PROXY_HEADERS` / `COOKIES_FILE`.

---

## Uso local en Windows

Haz doble clic en `start.bat` (crea el entorno virtual, instala dependencias y abre `http://localhost:8000`).

O manualmente en PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

---

## Despliegue en producción (Docker / Railway / Render / VPS)

El proyecto incluye `Dockerfile` (con `ffmpeg` y `nodejs` preinstalados) y `docker-compose.yml`.

### Opción 1: Railway / Render / Fly.io
1. Sube esta carpeta a un repositorio de GitHub (`.gitignore` ya excluye `.venv`, `downloads_tmp` y `cookies.txt`).
2. Crea un servicio Web en Railway o Render apuntando al repositorio — detectarán el `Dockerfile` automáticamente.
3. Configura las variables de entorno recomendadas abajo (especialmente `CORS_ORIGINS` con tu dominio y `TRUST_PROXY_HEADERS=true`).

### Opción 2: VPS propio (Hetzner / DigitalOcean / Oracle Cloud)
```bash
git clone <tu-repo>
cd media-downloader
docker compose up -d --build
```
Pon **Caddy** o **Nginx** delante para HTTPS automático apuntando a `127.0.0.1:8000` (con `proxy_buffering off;` en Nginx para SSE en tiempo real).

### Variables de entorno

| Variable | Por defecto | Descripción |
|---|---|---|
| `HOST` / `PORT` | `0.0.0.0` / `8000` | Dirección y puerto HTTP |
| `PLAYLIST_CONCURRENCY` | `3` | Descargas simultáneas por playlist (1 a 6) |
| `MAX_PLAYLIST_ITEMS` | `100` | Máximo de elementos por playlist |
| `MAX_CONCURRENT_JOBS` | `3` | Trabajos simultáneos en el servidor |
| `FILE_TTL_SECONDS` | `1800` | Limpieza automática de temporales (segundos) |
| `CORS_ORIGINS` | `*` | Dominios permitidos separados por coma (ej. `https://tuweb.com`) |
| `RATE_LIMIT_INFO_PER_MIN` | `30` | Máx. análisis/búsquedas por IP por minuto (`0` = sin límite) |
| `RATE_LIMIT_DOWNLOAD_PER_MIN` | `15` | Máx. descargas por IP por minuto (`0` = sin límite) |
| `MAX_DURATION_SECONDS` | `10800` | Duración máxima sugerida (3 h por defecto; `0` = sin límite) |
| `MAX_FILESIZE_MB` | `0` | Tope opcional de peso en MB (`0` = sin límite local; ej. `1500` en VPS) |
| `TRUST_PROXY_HEADERS` | `false` | Activar (`true`) detrás de Cloudflare / Nginx / Railway para leer IP real |
| `COOKIES_FILE` | *(vacío)* | Ruta opcional a `cookies.txt` si un VPS sufre bloqueos anti-bot |

> **Mantener compatibilidad:** si YouTube/TikTok cambian algo con el tiempo, actualiza `yt-dlp`:
> `.\.venv\Scripts\pip install -U "yt-dlp[default]"` (o reconstruye la imagen Docker).
