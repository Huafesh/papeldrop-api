from __future__ import annotations

import threading
import time
from collections import deque

from fastapi import HTTPException, Request

from .config import TRUST_PROXY_HEADERS


class SlidingWindowRateLimiter:
    """Thread-safe in-memory per-IP sliding-window rate limiter."""

    def __init__(self) -> None:
        self._buckets: dict[tuple[str, str], deque[float]] = {}
        self._lock = threading.Lock()
        self._last_gc = time.monotonic()

    def check(self, key_bucket: str, client_ip: str, limit: int, window_seconds: int = 60) -> None:
        if limit <= 0:
            return

        now = time.monotonic()
        cutoff = now - window_seconds
        full_key = (key_bucket, client_ip)

        with self._lock:
            # Periodic lightweight cleanup of stale buckets
            if now - self._last_gc > 300:
                stale = [k for k, dq in self._buckets.items() if not dq or dq[-1] < cutoff]
                for k in stale:
                    self._buckets.pop(k, None)
                self._last_gc = now

            dq = self._buckets.setdefault(full_key, deque())
            while dq and dq[0] <= cutoff:
                dq.popleft()

            if len(dq) >= limit:
                retry_after = max(1, int(window_seconds - (now - dq[0])))
                raise HTTPException(
                    status_code=429,
                    detail=f"Demasiadas solicitudes seguidas. Intenta de nuevo en {retry_after} s.",
                    headers={"Retry-After": str(retry_after)},
                )
            dq.append(now)


rate_limiter = SlidingWindowRateLimiter()


def get_client_ip(request: Request) -> str:
    if TRUST_PROXY_HEADERS:
        cf_ip = request.headers.get("cf-connecting-ip")
        if cf_ip:
            return cf_ip.strip()
        xff = request.headers.get("x-forwarded-for")
        if xff:
            return xff.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def enforce_rate_limit(request: Request, bucket: str, limit: int, window_seconds: int = 60) -> None:
    if limit <= 0:
        return
    ip = get_client_ip(request)
    rate_limiter.check(bucket, ip, limit=limit, window_seconds=window_seconds)
