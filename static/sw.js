const CACHE_NAME = "omnidl-shell-v59";
const SHELL_ASSETS = [
  "/",
  "/index.html",
  "/static/styles.css?v=59",
  "/static/firebase-config.js?v=59",
  "/static/firebase-sync.js?v=59",
  "/static/holidays-i18n.js?v=59",
  "/static/app.js?v=59",
  "/static/assets/creator-huafesh.jpg",
  "/static/favicon.svg",
  "/static/manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        SHELL_ASSETS.map((asset) =>
          fetch(asset, { cache: "no-cache" })
            .then((resp) => (resp && resp.ok ? cache.put(asset, resp) : null))
            .catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never cache live API calls, SSE streams, or the OTA release manifest
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname === "/app-release.json" ||
    url.pathname === "/static/app-release.json"
  ) {
    return;
  }

  // HTML navigations (opening PWA from mobile home screen offline!)
  // Network-first so online updates appear instantly, cached app shell fallback offline.
  if (req.mode === "navigate" || url.pathname === "/" || url.pathname === "/index.html") {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put("/index.html", clone)).catch(() => {});
          }
          return resp;
        })
        .catch(() =>
          caches.match("/index.html").then((hit) => hit || caches.match("/"))
        )
    );
    return;
  }

  // Static shell assets: Network-first with query-tolerant cache fallback offline
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }))
      )
  );
});
