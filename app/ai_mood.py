from __future__ import annotations

import json
import logging
import re
from collections import OrderedDict
from typing import Any

import httpx

from .config import GEMINI_API_KEY, GEMINI_FALLBACK_MODEL, GEMINI_MODEL

logger = logging.getLogger("omnidl.ai_mood")

_MAX_CACHE = 240
_mood_cache: OrderedDict[str, dict[str, Any]] = OrderedDict()

_HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
_ALNUM_ONLY_RE = re.compile(r"^[\x00-\x7F]+$")


def is_ai_mood_configured() -> bool:
    return bool(GEMINI_API_KEY)


def _is_valid_emoji(token: Any) -> bool:
    if not isinstance(token, str):
        return False
    s = token.strip()
    if not s or len(s) > 12:
        return False
    if _ALNUM_ONLY_RE.match(s):
        return False
    return True


def _sanitize_mood_payload(raw: dict[str, Any]) -> dict[str, Any] | None:
    if not isinstance(raw, dict):
        return None

    label_raw = str(raw.get("label") or "").strip().strip('"\' ')
    # Keep label concise (1–3 words, max 26 chars)
    label = re.sub(r"\s+", " ", label_raw)[:26].strip()
    if not label:
        label = "Ambiente"

    raw_emojis = raw.get("emojis")
    emojis: list[str] = []
    if isinstance(raw_emojis, list):
        for item in raw_emojis:
            if _is_valid_emoji(item):
                clean = item.strip()
                if clean not in emojis:
                    emojis.append(clean)
            if len(emojis) >= 10:
                break

    badge = raw.get("badge_emoji")
    if _is_valid_emoji(badge):
        badge_emoji = str(badge).strip()
    elif emojis:
        badge_emoji = emojis[0]
    else:
        return None

    if len(emojis) < 4:
        return None

    tint = str(raw.get("tint") or "").strip()
    tint2 = str(raw.get("tint2") or "").strip()
    if not _HEX_RE.match(tint):
        tint = "#a855f7"
    if not _HEX_RE.match(tint2):
        tint2 = "#e879f9"

    try:
        speed = float(raw.get("speed", 1.0))
    except (TypeError, ValueError):
        speed = 1.0
    speed = round(max(0.62, min(1.38, speed)), 2)

    is_mixed = bool(raw.get("is_mixed", False))
    raw_mix_tags = raw.get("mix_tags")
    mix_tags: list[str] = []
    if isinstance(raw_mix_tags, list):
        for tag in raw_mix_tags:
            if not isinstance(tag, str):
                continue
            clean_tag = re.sub(r"\s+", " ", tag.strip().strip('"\' '))[:20].strip()
            if clean_tag and clean_tag not in mix_tags:
                mix_tags.append(clean_tag)
            if len(mix_tags) >= 4:
                break

    return {
        "label": label,
        "badge_emoji": badge_emoji,
        "emojis": emojis,
        "tint": tint,
        "tint2": tint2,
        "speed": speed,
        "is_mixed": is_mixed,
        "mix_tags": mix_tags,
    }


def _extract_json_object(text: str) -> dict[str, Any] | None:
    cleaned = (text or "").strip()
    if not cleaned:
        return None
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass
    m = re.search(r"\{[\s\S]*\}", cleaned)
    if m:
        try:
            parsed = json.loads(m.group(0))
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            return None
    return None


def _build_prompt(
    *,
    title: str,
    uploader: str,
    platform: str,
    media_type: str,
    tags: list[str],
    categories: list[str],
    description_snippet: str,
    sample_titles: list[str],
    total_items: int = 0,
    lang: str = "es",
) -> str:
    is_playlist = media_type == "playlist"
    is_en = lang == "en"
    if is_en:
        lines = [
            "You are the visual mood engine for PapelDrop / OmniDL (a music and video downloader).",
            "Analyze the real content (song, artist, known lyrics, genre, culture, anime, film, gaming, topic, or playlist) and return ONLY a valid JSON object with:",
            "{",
            '  "label": "Short natural vibe name in English (1 to 3 words, no emojis, e.g. Classic Heartbreak, Epic Anime, Late-Night Party, Mixed Vibes, Party & Nostalgia, Lo-Fi Chill, NCS Energy)",',
            '  "badge_emoji": "1 primary representative emoji",',
            '  "emojis": ["7 to 8 distinct emojis for focused content, or 9 to 10 balanced emojis for a multi-genre playlist"],',
            '  "tint": "#RRGGBB primary neon color matching the emotion (vivid and readable)",',
            '  "tint2": "#RRGGBB harmonious secondary color",',
            '  "speed": 0.65 to 1.35 (slow 0.65-0.85 for sad/romantic/chill, medium 0.95-1.08 for pop/classic/mixed, fast 1.15-1.35 for epic/NCS/phonk/party/gaming),',
            '  "is_mixed": false (true ONLY if it is a playlist that clearly blends 2 or more distinct genres/moods),',
            '  "mix_tags": [] (if is_mixed is true, list of 2 to 4 short genre/vibe labels in English, e.g. ["Ballad", "Rock", "Party", "Anime"]; otherwise [])',
            "}",
            "Rules: prioritize the real emotional feel over generic tags like 'Pop' or 'Music'. "
            "If it is a sad/heartbreak ballad (e.g. Adele, Billie Eilish, Juan Gabriel, José José), use melancholic/dramatic emojis, NOT happy ones. "
            "If it is electronic, NCS, EDM, epic, gaming, or phonk (e.g. Alan Walker, Janji, Elektronomia, Skrillex, epic soundtracks), use energetic/epic emojis (⚡, 🔥, 🚀, 💥, 🎧, 🌌, ⚔️, 👑, etc.) and fast speed. "
            "If it is upbeat, dance, party, salsa, cumbia, or reggaeton, use vibrant celebratory emojis. "
            "If it is lo-fi, acoustic, or chill, use relaxed emojis and slower speed.",
        ]
        if is_playlist:
            lines.append(
                "Special PLAYLIST rule: inspect the ENTIRE sample (start, middle, and end). "
                "If most tracks share a style or artist, keep a focused vibe (is_mixed: false). "
                "If it mixes distinct genres/emotions, mark is_mixed: true, pick an expressive mixed label (e.g. 'Mixed Vibes', 'Party & Nostalgia'), "
                "and distribute 9 to 10 emojis covering EACH detected style."
            )
    else:
        lines = [
            "Eres el motor de ambiente visual de OmniDL (un descargador de música y videos).",
            "Analiza el contenido real (canción, artista, letra conocida, género, cultura, anime, película, deporte, tema del video o playlist) y devuelve SOLO un objeto JSON válido con:",
            '{',
            '  "label": "Nombre corto y natural del vibe en español (1 a 3 palabras, sin emojis, ej: Desamor Clásico, Anime Épico, Perreo Nocturno, Mix Variado, Fiesta y Nostalgia, Lo-Fi Chill)",',
            '  "badge_emoji": "1 emoji principal muy representativo",',
            '  "emojis": ["7 a 8 emojis distintos para contenido homogéneo, o 9 a 10 emojis variados y equilibrados si es una playlist con varios géneros/emociones distintas"],',
            '  "tint": "#RRGGBB color neón principal que combine con la emoción (vivo y legible sobre fondo oscuro)",',
            '  "tint2": "#RRGGBB color secundario armónico",',
            '  "speed": 0.65 a 1.35 (lento 0.65-0.85 para triste/romántico/chill, medio 0.95-1.08 para pop/clásico/mix variado, rápido 1.15-1.35 para épica/phonk/fiesta/gaming),',
            '  "is_mixed": false (true SOLO si es una playlist que mezcla claramente 2 o más géneros o emociones distintas),',
            '  "mix_tags": [] (si is_mixed es true, lista de 2 a 4 géneros/vibes cortos en español detectados, ej: ["Balada", "Rock", "Fiesta", "Anime"]; si no, [])',
            '}',
            "Reglas: prioriza el sentimiento real de la obra por encima de etiquetas genéricas como 'Pop' o 'Music'. "
            "Si es una balada triste o de desamor (ej. Juan Gabriel, José José, Alberto Cortez, Adele, Billie Eilish), usa emociones melancólicas/dramáticas, NO alegres. "
            "Si es electrónica, NCS, EDM, épica, gaming o phonk (ej. Alan Walker, Janji, Elektronomia, Skrillex, bandas sonoras épicas), usa emojis energéticos/épicos (⚡, 🔥, 🚀, 💥, 🎧, 🌌, ⚔️, 👑, etc.) y velocidad rápida. "
            "Si es alegre, fiesta, cumbia, salsa o reggaetón bailable, usa emojis festivos y vibrantes. "
            "Si es lo-fi, acústica o chill, usa emojis relajados y velocidad lenta.",
        ]
        if is_playlist:
            lines.append(
                "Regla especial para PLAYLISTS: observa TODA la muestra de canciones (inicio, medio y final). "
                "Si la mayoría comparte un mismo estilo o artista, mantén un vibe enfocado (is_mixed: false). "
                "Pero si mezcla claramente géneros o emociones distintas (ej. baladas + rock + reggaetón + anime + salsa + electrónica), "
                "NO la aplanes a un solo género: marca is_mixed: true, usa una etiqueta expresiva de mezcla (ej. 'Mix Variado', 'Surtido Musical', 'Fiesta y Nostalgia'), "
                "y reparte 9 a 10 emojis poniendo 1 o 2 emojis representativos de CADA estilo detectado para que las burbujas reflejen toda la variedad."
            )
    lines.extend([
        "",
        f"Tipo: {'Playlist' if is_playlist else 'Video / Canción'}",
        f"Plataforma: {platform or 'Web'}",
        f"Título: {title[:180]}",
    ])
    if uploader:
        lines.append(f"Artista / Canal: {uploader[:120]}")
    if categories:
        lines.append(f"Categorías: {', '.join(categories[:4])}")
    if tags:
        lines.append(f"Etiquetas: {', '.join(tags[:10])}")
    if sample_titles:
        clean_samples = [t.strip()[:80] for t in sample_titles[:18] if t and t.strip()]
        if clean_samples:
            if total_items > len(clean_samples):
                sample_header = f"Muestra repartida (inicio, medio y final de {total_items} temas): "
            else:
                sample_header = f"Temas en la playlist ({len(clean_samples)}): "
            lines.append(sample_header + " | ".join(clean_samples))
    if description_snippet:
        lines.append(f"Descripción breve: {description_snippet[:200]}")
    return "\n".join(lines)


async def _call_gemini(model: str, prompt: str) -> dict[str, Any] | None:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    gen_cfg: dict[str, Any] = {
        "temperature": 0.65,
        "maxOutputTokens": 340,
        "responseMimeType": "application/json",
    }
    if model.startswith("gemini-2.5"):
        gen_cfg["thinkingConfig"] = {"thinkingBudget": 0}

    body = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": gen_cfg,
    }

    async with httpx.AsyncClient(timeout=12.0) as client:
        resp = await client.post(
            url,
            headers={
                "x-goog-api-key": GEMINI_API_KEY,
                "Content-Type": "application/json",
            },
            json=body,
        )

    if resp.status_code != 200:
        logger.warning("Gemini model %s returned HTTP %d", model, resp.status_code)
        return None

    data = resp.json()
    candidates = data.get("candidates") or []
    if not candidates:
        return None
    parts = (candidates[0].get("content") or {}).get("parts") or []
    text = "".join(str(p.get("text") or "") for p in parts if isinstance(p, dict))
    parsed = _extract_json_object(text)
    return _sanitize_mood_payload(parsed) if parsed else None


async def analyze_ai_mood(
    *,
    title: str,
    uploader: str = "",
    platform: str = "",
    media_type: str = "single",
    url: str = "",
    tags: list[str] | None = None,
    categories: list[str] | None = None,
    description_snippet: str = "",
    sample_titles: list[str] | None = None,
    total_items: int = 0,
    lang: str = "es",
) -> tuple[dict[str, Any] | None, bool]:
    """Return (mood_dict_or_None, was_cached)."""
    if not GEMINI_API_KEY or not title.strip():
        return None, False

    clean_lang = "en" if str(lang or "").lower().startswith("en") else "es"
    cache_key = f"{clean_lang}|{(url.strip() or f'{media_type}|{title.strip().lower()}|{uploader.strip().lower()}')[:256]}"
    cached = _mood_cache.get(cache_key)
    if cached is not None:
        _mood_cache.move_to_end(cache_key)
        return dict(cached), True

    prompt = _build_prompt(
        title=title.strip(),
        uploader=uploader.strip(),
        platform=platform.strip(),
        media_type=media_type,
        tags=tags or [],
        categories=categories or [],
        description_snippet=description_snippet.strip(),
        sample_titles=sample_titles or [],
        total_items=total_items,
        lang=clean_lang,
    )

    models_to_try = [GEMINI_MODEL]
    if GEMINI_FALLBACK_MODEL and GEMINI_FALLBACK_MODEL not in models_to_try:
        models_to_try.append(GEMINI_FALLBACK_MODEL)

    mood: dict[str, Any] | None = None
    for model in models_to_try:
        try:
            mood = await _call_gemini(model, prompt)
            if mood:
                mood["model"] = model
                break
        except Exception as exc:
            logger.warning("Gemini call failed on %s: %s", model, exc)

    if mood:
        _mood_cache[cache_key] = dict(mood)
        _mood_cache.move_to_end(cache_key)
        while len(_mood_cache) > _MAX_CACHE:
            _mood_cache.popitem(last=False)

    return mood, False
