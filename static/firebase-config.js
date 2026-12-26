/**
 * PapelDrop · Configuración de Firebase (Plan Spark $0 gratis)
 * Proyecto: papeldrop-c57d4 (https://papeldrop-c57d4.web.app)
 */
window.PAPELDROP_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAUolSS1fpPjuKhgp-bTOuKM0tPocnYlls",
  authDomain: "papeldrop-c57d4.firebaseapp.com",
  projectId: "papeldrop-c57d4",
  storageBucket: "papeldrop-c57d4.firebasestorage.app",
  messagingSenderId: "691783637697",
  appId: "1:691783637697:web:d5cb095425b88d536f9240",
};

/**
 * URL del servidor de descargas (FastAPI en Render Free).
 * - Si corres PapelDrop desde localhost/127.0.0.1, usa tu servidor local automáticamente.
 * - En la web pública (https://papeldrop-c57d4.web.app), conecta al backend Docker en Render.
 */
window.PAPELDROP_API_BASE = /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname)
  ? ""
  : "https://papeldrop-api.onrender.com";

/**
 * URL del Cloudflare Worker para el motor de ambiente visual (gratis 24/7).
 * Si se deja vacío, usa el endpoint local /api/ai-mood del servidor FastAPI.
 */
window.PAPELDROP_MOOD_URL = "https://papeldrop-mood.bajo-la-lluvia.workers.dev/api/ai-mood";
