FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=7860 \
    HOST=0.0.0.0 \
    CORS_ORIGINS=* \
    TRUST_PROXY_HEADERS=true \
    DOWNLOAD_DIR=/tmp/omnidl_downloads \
    STATS_FILE=/tmp/omnidl_stats.json \
    HOME=/home/user \
    XDG_CACHE_HOME=/tmp/.cache

# Install system FFmpeg + Node.js (JS runtime for yt-dlp YouTube extractors)
RUN apt-get update && \
    apt-get install -y --no-install-recommends ffmpeg nodejs ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Hugging Face Spaces runs Docker containers as UID 1000
RUN useradd -m -u 1000 user

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

COPY --chown=user:user app ./app
COPY --chown=user:user static ./static

RUN mkdir -p /tmp/omnidl_downloads /tmp/.cache && \
    chmod -R 777 /tmp/omnidl_downloads /tmp/.cache && \
    chown -R user:user /app

USER user

EXPOSE 7860

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
    CMD python -c "import os, urllib.request; urllib.request.urlopen(f'http://127.0.0.1:{os.getenv(\"PORT\",\"7860\")}/api/health', timeout=3)" || exit 1

CMD ["sh", "-c", "uvicorn app.main:app --host ${HOST} --port ${PORT}"]
