/**
 * PapelDrop · Motor de Sincronización Firebase en Tiempo Real (Web <-> Android)
 * Usa Firebase Modular SDK v11 desde gstatic CDN (Plan Spark $0).
 * Esquema Firestore compartido con la App Android Nativa:
 *   users/{uid}/sync/favorites  -> { items: [...], updatedAt }
 *   users/{uid}/sync/history    -> { items: [...], updatedAt }
 *   users/{uid}/sync/pending    -> { items: [...], updatedAt }
 *   users/{uid}/sync/stickers   -> { defaults: [...], extras: [...], updatedAt }
 *   users/{uid}/sync/prefs      -> { paper, lang, holidayMode, poppedTotal, updatedAt }
 */
(() => {
  "use strict";

  const FB_VER = "11.6.0";
  const FB_CDN = `https://www.gstatic.com/firebasejs/${FB_VER}`;

  function getConfig() {
    const c = window.PAPELDROP_FIREBASE_CONFIG;
    if (!c || typeof c !== "object") return null;
    if (!c.apiKey || !c.projectId || !c.appId) return null;
    return c;
  }

  function isConfigured() {
    return Boolean(getConfig());
  }

  let fbApp = null;
  let fbAuth = null;
  let fbDb = null;
  let authMod = null;
  let fsMod = null;
  let currentUser = null;
  let unsubs = [];
  let callbacks = {
    onUserChange: null,
    onRemoteFavorites: null,
    onRemoteHistory: null,
    onRemotePrefs: null,
    onRemoteStickers: null,
    onRemotePending: null,
  };
  let pushTimers = {};
  let readyPromise = null;

  async function ensureLoaded() {
    if (fbApp && fbAuth && fbDb) return true;
    const cfg = getConfig();
    if (!cfg) return false;
    if (readyPromise) return readyPromise;

    readyPromise = (async () => {
      const [appM, aM, fM] = await Promise.all([
        import(`${FB_CDN}/firebase-app.js`),
        import(`${FB_CDN}/firebase-auth.js`),
        import(`${FB_CDN}/firebase-firestore.js`),
      ]);
      authMod = aM;
      fsMod = fM;
      fbApp = appM.getApps().length ? appM.getApps()[0] : appM.initializeApp(cfg);
      fbAuth = authMod.getAuth(fbApp);
      fbDb = fsMod.getFirestore(fbApp);
      return true;
    })().catch((err) => {
      readyPromise = null;
      throw err;
    });
    return readyPromise;
  }

  function stopListeners() {
    for (const u of unsubs) {
      try { u(); } catch (_) {}
    }
    unsubs = [];
  }

  function attachRealtimeListeners(uid) {
    stopListeners();
    if (!fbDb || !fsMod || !uid) return;

    const favRef = fsMod.doc(fbDb, "users", uid, "sync", "favorites");
    const histRef = fsMod.doc(fbDb, "users", uid, "sync", "history");
    const prefsRef = fsMod.doc(fbDb, "users", uid, "sync", "prefs");
    const stickersRef = fsMod.doc(fbDb, "users", uid, "sync", "stickers");
    const pendingRef = fsMod.doc(fbDb, "users", uid, "sync", "pending");

    unsubs.push(
      fsMod.onSnapshot(favRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items) && typeof callbacks.onRemoteFavorites === "function") {
          callbacks.onRemoteFavorites(data.items);
        }
      }, () => {})
    );

    unsubs.push(
      fsMod.onSnapshot(histRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items) && typeof callbacks.onRemoteHistory === "function") {
          callbacks.onRemoteHistory(data.items);
        }
      }, () => {})
    );

    unsubs.push(
      fsMod.onSnapshot(prefsRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (typeof callbacks.onRemotePrefs === "function") {
          callbacks.onRemotePrefs(data);
        }
      }, () => {})
    );

    unsubs.push(
      fsMod.onSnapshot(stickersRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (typeof callbacks.onRemoteStickers === "function") {
          callbacks.onRemoteStickers({
            defaults: Array.isArray(data.defaults) ? data.defaults : [],
            extras: Array.isArray(data.extras) ? data.extras : [],
          });
        }
      }, () => {})
    );

    unsubs.push(
      fsMod.onSnapshot(pendingRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items) && typeof callbacks.onRemotePending === "function") {
          callbacks.onRemotePending(data.items);
        }
      }, () => {})
    );
  }

  async function init(cbs = {}) {
    callbacks = { ...callbacks, ...cbs };
    if (!isConfigured()) {
      if (typeof callbacks.onUserChange === "function") callbacks.onUserChange(null, { configured: false });
      return false;
    }
    try {
      const ok = await ensureLoaded();
      if (!ok) return false;
      authMod.onAuthStateChanged(fbAuth, (user) => {
        currentUser = user || null;
        if (currentUser) attachRealtimeListeners(currentUser.uid);
        else stopListeners();
        if (typeof callbacks.onUserChange === "function") {
          callbacks.onUserChange(currentUser, { configured: true });
        }
      });
      return true;
    } catch (err) {
      console.warn("[PapelDropCloud] Firebase init failed:", err);
      if (typeof callbacks.onUserChange === "function") callbacks.onUserChange(null, { configured: true, error: err.message });
      return false;
    }
  }

  function scheduleWrite(slot, payload, delayMs = 650) {
    if (!currentUser || !fbDb || !fsMod) return;
    clearTimeout(pushTimers[slot]);
    pushTimers[slot] = setTimeout(async () => {
      if (!currentUser || !fbDb || !fsMod) return;
      try {
        const ref = fsMod.doc(fbDb, "users", currentUser.uid, "sync", slot);
        await fsMod.setDoc(ref, { ...payload, updatedAt: Date.now() }, { merge: true });
      } catch (err) {
        console.warn(`[PapelDropCloud] Write ${slot} failed:`, err);
      }
    }, delayMs);
  }

  function sanitizeStickers(data) {
    const defaults = Array.isArray(data && data.defaults)
      ? data.defaults.slice(0, 20).map((d) => ({
          idx: Math.max(0, Math.floor(Number(d && d.idx) || 0)),
          tx: Math.round((Number(d && d.tx) || 0) * 10) / 10,
          ty: Math.round((Number(d && d.ty) || 0) * 10) / 10,
        }))
      : [];
    const extras = Array.isArray(data && data.extras)
      ? data.extras.slice(0, 50).map((ex) => ({
          key: String((ex && ex.key) || "star").slice(0, 32),
          left: String((ex && ex.left) || "120px").slice(0, 24),
          top: String((ex && ex.top) || "120px").slice(0, 24),
          rot: String((ex && ex.rot) || "0deg").slice(0, 20),
          tx: Math.round((Number(ex && ex.tx) || 0) * 10) / 10,
          ty: Math.round((Number(ex && ex.ty) || 0) * 10) / 10,
        }))
      : [];
    return { defaults, extras };
  }

  function sanitizePending(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const raw of list) {
      if (typeof raw !== "string") continue;
      const clean = raw.trim().slice(0, 600);
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      out.push(clean);
      if (out.length >= 20) break;
    }
    return out;
  }

  function sanitizeFavorite(f) {
    return {
      title: String(f.title || "Guardado").slice(0, 180),
      platform: String(f.platform || "Web").slice(0, 60),
      thumb: String(f.thumb || "").slice(0, 1024),
      durationText: String(f.durationText || "").slice(0, 24),
      metaText: String(f.metaText || "").slice(0, 120),
      sourceUrl: String(f.sourceUrl || "").slice(0, 1024),
    };
  }

  function sanitizeHistoryItem(h) {
    return {
      id: String(h.id || `dl-${Date.now()}`).slice(0, 64),
      name: String(h.name || "Descarga").slice(0, 200),
      mode: h.mode === "mp4" ? "mp4" : "mp3",
      quality: String(h.quality || "").slice(0, 48),
      size: String(h.size || "").slice(0, 40),
      platform: String(h.platform || "Web").slice(0, 60),
      sourceUrl: String(h.sourceUrl || "").slice(0, 1024),
      createdAt: Number(h.createdAt) || Date.now(),
    };
  }

  window.PapelDropCloud = {
    isConfigured,
    getUser: () => currentUser,
    init,

    async signInWithGoogle() {
      await ensureLoaded();
      const provider = new authMod.GoogleAuthProvider();
      const res = await authMod.signInWithPopup(fbAuth, provider);
      return res.user;
    },

    async signInWithEmail(email, password) {
      await ensureLoaded();
      const res = await authMod.signInWithEmailAndPassword(fbAuth, email.trim(), password);
      return res.user;
    },

    async signUpWithEmail(email, password) {
      await ensureLoaded();
      const res = await authMod.createUserWithEmailAndPassword(fbAuth, email.trim(), password);
      return res.user;
    },

    async signOut() {
      if (!fbAuth || !authMod) return;
      stopListeners();
      await authMod.signOut(fbAuth);
    },

    pushFavorites(list) {
      if (!Array.isArray(list)) return;
      scheduleWrite("favorites", { items: list.slice(0, 40).map(sanitizeFavorite) });
    },

    pushHistory(list) {
      if (!Array.isArray(list)) return;
      scheduleWrite("history", { items: list.slice(0, 60).map(sanitizeHistoryItem) });
    },

    pushPrefs(prefs) {
      if (!prefs || typeof prefs !== "object") return;
      const doc = {
        paper: String(prefs.paper || "escolar"),
        lang: prefs.lang === "en" ? "en" : "es",
        holidayMode: prefs.holidayMode === "global" ? "global" : "regional",
      };
      if (prefs.poppedTotal != null) {
        doc.poppedTotal = Math.max(0, Math.floor(Number(prefs.poppedTotal) || 0));
      }
      scheduleWrite("prefs", doc);
    },

    pushPoppedTotal(total) {
      const n = Math.max(0, Math.floor(Number(total) || 0));
      scheduleWrite("prefs", { poppedTotal: n }, 1800);
    },

    pushStickers(data) {
      if (!data || typeof data !== "object") return;
      scheduleWrite("stickers", sanitizeStickers(data), 750);
    },

    pushPending(list) {
      scheduleWrite("pending", { items: sanitizePending(list) }, 650);
    },

    async forceSyncNow({ favorites, history, prefs, stickers, pending }) {
      if (!currentUser || !fbDb || !fsMod) return false;
      const uid = currentUser.uid;
      const writes = [
        fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "favorites"), { items: (favorites || []).slice(0, 40).map(sanitizeFavorite), updatedAt: Date.now() }, { merge: true }),
        fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "history"), { items: (history || []).slice(0, 60).map(sanitizeHistoryItem), updatedAt: Date.now() }, { merge: true }),
        fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "prefs"), { ...(prefs || {}), updatedAt: Date.now() }, { merge: true }),
      ];
      if (stickers && typeof stickers === "object") {
        writes.push(fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "stickers"), { ...sanitizeStickers(stickers), updatedAt: Date.now() }, { merge: true }));
      }
      if (Array.isArray(pending)) {
        writes.push(fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "pending"), { items: sanitizePending(pending), updatedAt: Date.now() }, { merge: true }));
      }
      await Promise.all(writes);
      return true;
    },
  };
})();
