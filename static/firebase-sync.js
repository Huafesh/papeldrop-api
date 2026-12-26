/**
 * PapelDrop · Motor de Sincronización Firebase en Tiempo Real (Web <-> Android)
 * Usa Firebase Modular SDK v11 desde gstatic CDN (Plan Spark $0).
 * Esquema Firestore compartido con la App Android Nativa:
 *   users/{uid}/sync/favorites  -> { items: [...], updatedAt }
 *   users/{uid}/sync/history    -> { items: [...], updatedAt }
 *   users/{uid}/sync/pending    -> { items: [...], updatedAt }
 *   users/{uid}/sync/stickers   -> { defaults: [...], extras: [...], mobileStickers?: [...], updatedAt }
 *   users/{uid}/sync/doodles    -> { strokes: [{ id, penKey, pts: [...] }], updatedAt }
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
    onRemoteDoodles: null,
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
    const doodlesRef = fsMod.doc(fbDb, "users", uid, "sync", "doodles");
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
          if (Array.isArray(data.defaults) || Array.isArray(data.extras)) {
            callbacks.onRemoteStickers({
              defaults: Array.isArray(data.defaults) ? data.defaults : [],
              extras: Array.isArray(data.extras) ? data.extras : [],
            });
          }
        }
      }, () => {})
    );

    unsubs.push(
      fsMod.onSnapshot(doodlesRef, (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.strokes) && typeof callbacks.onRemoteDoodles === "function") {
          callbacks.onRemoteDoodles(data.strokes);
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

  function sanitizeDoodles(strokes) {
    if (!Array.isArray(strokes)) return [];
    const allowedPens = new Set(["bic-blue", "bic-red", "highlighter", "pink", "hl-yellow", "hl-pink"]);
    const out = [];
    for (const s of strokes.slice(-120)) {
      if (!s || typeof s !== "object") continue;
      let pen = String(s.penKey || "bic-blue");
      if (pen === "hl-yellow") pen = "highlighter";
      if (pen === "hl-pink") pen = "pink";
      if (!allowedPens.has(pen)) pen = "bic-blue";
      const rawPts = Array.isArray(s.pts) ? s.pts : [];
      if (rawPts.length < 4) continue;
      const pts = [];
      const limit = Math.min(rawPts.length - (rawPts.length % 2), 180);
      for (let i = 0; i < limit; i += 2) {
        const x = Math.max(0, Math.min(1, Number(rawPts[i]) || 0));
        const y = Math.max(0, Math.min(1, Number(rawPts[i + 1]) || 0));
        pts.push(Math.round(x * 10000) / 10000, Math.round(y * 10000) / 10000);
      }
      if (pts.length >= 4) {
        out.push({
          id: String(s.id || `dr-${Date.now()}-${out.length}`).slice(0, 64),
          penKey: pen,
          pts,
        });
      }
    }
    return out;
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

    pushDoodles(strokes) {
      if (!Array.isArray(strokes)) return;
      scheduleWrite("doodles", { strokes: sanitizeDoodles(strokes) }, 750);
    },

    pushPending(list) {
      scheduleWrite("pending", { items: sanitizePending(list) }, 650);
    },

    async mergeOnSignIn({ favorites, history, prefs, stickers, doodles, pending }) {
      if (!currentUser || !fbDb || !fsMod) return null;
      const uid = currentUser.uid;
      const refs = {
        favorites: fsMod.doc(fbDb, "users", uid, "sync", "favorites"),
        history: fsMod.doc(fbDb, "users", uid, "sync", "history"),
        prefs: fsMod.doc(fbDb, "users", uid, "sync", "prefs"),
        stickers: fsMod.doc(fbDb, "users", uid, "sync", "stickers"),
        doodles: fsMod.doc(fbDb, "users", uid, "sync", "doodles"),
        pending: fsMod.doc(fbDb, "users", uid, "sync", "pending"),
      };
      const [favSnap, histSnap, prefsSnap, stSnap, ddSnap, pendSnap] = await Promise.all([
        fsMod.getDoc(refs.favorites),
        fsMod.getDoc(refs.history),
        fsMod.getDoc(refs.prefs),
        fsMod.getDoc(refs.stickers),
        fsMod.getDoc(refs.doodles),
        fsMod.getDoc(refs.pending),
      ]);

      // 1. Merge Favorites (union by sourceUrl)
      const remFavs = favSnap.exists() && Array.isArray(favSnap.data().items) ? favSnap.data().items : [];
      const seenFav = new Set();
      const mergedFavs = [];
      for (const f of [...remFavs, ...(favorites || [])]) {
        if (!f || !f.sourceUrl || seenFav.has(f.sourceUrl)) continue;
        seenFav.add(f.sourceUrl);
        mergedFavs.push(sanitizeFavorite(f));
        if (mergedFavs.length >= 40) break;
      }

      // 2. Merge History (union by id|name|createdAt, newest first)
      const remHist = histSnap.exists() && Array.isArray(histSnap.data().items) ? histSnap.data().items : [];
      const seenHist = new Set();
      const mergedHist = [];
      for (const h of [...remHist, ...(history || [])]) {
        if (!h || !h.name) continue;
        const k = `${h.id || ""}|${h.name}|${h.createdAt || ""}`;
        if (seenHist.has(k)) continue;
        seenHist.add(k);
        mergedHist.push(sanitizeHistoryItem(h));
      }
      mergedHist.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
      const finalHist = mergedHist.slice(0, 60);

      // 3. Merge Pending Links (union)
      const remPend = pendSnap.exists() && Array.isArray(pendSnap.data().items) ? pendSnap.data().items : [];
      const mergedPend = sanitizePending([...remPend, ...(pending || [])]);

      // 4. Merge Stickers (remote + local extras union; remote defaults if moved else local)
      const locSt = sanitizeStickers(stickers || {});
      const remStRaw = stSnap.exists() ? (stSnap.data() || {}) : {};
      const remSt = sanitizeStickers({ defaults: remStRaw.defaults, extras: remStRaw.extras });
      const remHasMovedDefaults = remSt.defaults.some((d) => Math.abs(d.tx) > 0.5 || Math.abs(d.ty) > 0.5);
      const mergedDefaults = remHasMovedDefaults ? remSt.defaults : (locSt.defaults.length ? locSt.defaults : remSt.defaults);
      const seenEx = new Set();
      const mergedExtras = [];
      for (const ex of [...remSt.extras, ...locSt.extras]) {
        const k = `${ex.key}|${ex.left}|${ex.top}|${Math.round(ex.tx)}|${Math.round(ex.ty)}`;
        if (seenEx.has(k)) continue;
        seenEx.add(k);
        mergedExtras.push(ex);
        if (mergedExtras.length >= 50) break;
      }
      const mergedStickers = { defaults: mergedDefaults, extras: mergedExtras };

      // 5. Merge Doodles (union by id — preserves BOTH cloud & pre-login strokes!)
      const remDd = ddSnap.exists() && Array.isArray(ddSnap.data().strokes) ? sanitizeDoodles(ddSnap.data().strokes) : [];
      const locDd = sanitizeDoodles(doodles || []);
      const seenDd = new Set();
      const mergedDoodles = [];
      for (const s of [...remDd, ...locDd]) {
        if (!s || !s.id || seenDd.has(s.id)) continue;
        seenDd.add(s.id);
        mergedDoodles.push(s);
      }
      const finalDoodles = mergedDoodles.slice(-120);

      // 6. Merge Prefs (keep existing cloud theme/lang if present, else local; poppedTotal = max)
      const remPrefs = prefsSnap.exists() ? (prefsSnap.data() || {}) : null;
      const locPrefs = prefs || {};
      const mergedPrefs = {
        paper: String((remPrefs && remPrefs.paper) || locPrefs.paper || "escolar"),
        lang: ((remPrefs && remPrefs.lang) || locPrefs.lang) === "en" ? "en" : "es",
        holidayMode: ((remPrefs && remPrefs.holidayMode) || locPrefs.holidayMode) === "global" ? "global" : "regional",
        poppedTotal: Math.max(
          Math.max(0, Math.floor(Number(remPrefs && remPrefs.poppedTotal) || 0)),
          Math.max(0, Math.floor(Number(locPrefs.poppedTotal) || 0))
        ),
      };

      const now = Date.now();
      const writes = [
        fsMod.setDoc(refs.favorites, { items: mergedFavs, updatedAt: now }, { merge: true }),
        fsMod.setDoc(refs.history, { items: finalHist, updatedAt: now }, { merge: true }),
        fsMod.setDoc(refs.prefs, { ...mergedPrefs, updatedAt: now }, { merge: true }),
        fsMod.setDoc(refs.pending, { items: mergedPend, updatedAt: now }, { merge: true }),
      ];
      if (mergedStickers.extras.length > 0 || mergedStickers.defaults.some((d) => Math.abs(d.tx) > 0.5 || Math.abs(d.ty) > 0.5) || stSnap.exists()) {
        writes.push(fsMod.setDoc(refs.stickers, { ...mergedStickers, updatedAt: now }, { merge: true }));
      }
      if (finalDoodles.length > 0 || ddSnap.exists()) {
        writes.push(fsMod.setDoc(refs.doodles, { strokes: finalDoodles, updatedAt: now }, { merge: true }));
      }
      await Promise.all(writes);
      return {
        favorites: mergedFavs,
        history: finalHist,
        prefs: mergedPrefs,
        stickers: mergedStickers,
        doodles: finalDoodles,
        pending: mergedPend,
      };
    },

    async forceSyncNow({ favorites, history, prefs, stickers, doodles, pending }) {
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
      if (Array.isArray(doodles)) {
        writes.push(fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "doodles"), { strokes: sanitizeDoodles(doodles), updatedAt: Date.now() }, { merge: true }));
      }
      if (Array.isArray(pending)) {
        writes.push(fsMod.setDoc(fsMod.doc(fbDb, "users", uid, "sync", "pending"), { items: sanitizePending(pending), updatedAt: Date.now() }, { merge: true }));
      }
      await Promise.all(writes);
      return true;
    },
  };
})();
