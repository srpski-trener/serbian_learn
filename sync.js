/* Srpski trener — personal cloud sync via Google Firebase (Auth + Firestore REST API).
   Syncs quiz progress, personal dictionary, UI preferences (theme, stress, script), and non-secret AI settings.
   Secret AI API keys (srpski-ai-key, srpski-ai-or-key) stay strictly local in this browser. */
(() => {
  // Optional built-in Firebase web config (safe to publish when Firestore Security Rules restrict access to request.auth.uid == userId)
  const DEFAULT_CFG = { projectId: "srpski-trener-sync", apiKey: "AIzaSyCVHC1gJkiVPy98FXiHKaFrD9W-eEOEn4M" };

  const CFG_KEY = "srpski-sync-cfg";
  const AUTH_KEY = "srpski-sync-auth";
  const TS_KEY = "srpski-sync-ts";
  const LAST_KEY = "srpski-sync-last";
  const ERR_KEY = "srpski-sync-err";

  const SYNC_RE = /^(?:[a-z0-9]+-(?:progress|script)|home-tab$|srpski-)/;
  const SECRET_KEYS = new Set(["srpski-ai-key", "srpski-ai-or-key"]);

  const rawGet = Storage.prototype.getItem;
  const rawSet = Storage.prototype.setItem;
  const rawDel = Storage.prototype.removeItem;
  const lsGet = k => { try { return rawGet.call(localStorage, k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { rawSet.call(localStorage, k, String(v)); return true; } catch (e) { return false; } };
  const lsDel = k => { try { rawDel.call(localStorage, k); } catch (e) {} };
  const readJSON = k => { try { return JSON.parse(lsGet(k) || "null"); } catch (e) { return null; } };

  function isSyncKey(k) {
    return typeof k === "string" && !k.startsWith("srpski-sync-") && !SECRET_KEYS.has(k) && SYNC_RE.test(k);
  }

  function getConfig() {
    const saved = readJSON(CFG_KEY) || {};
    return {
      projectId: String(saved.projectId || DEFAULT_CFG.projectId || "").trim(),
      apiKey: String(saved.apiKey || DEFAULT_CFG.apiKey || "").trim()
    };
  }
  function setConfig(projectId, apiKey) {
    lsSet(CFG_KEY, JSON.stringify({ projectId: String(projectId || "").trim(), apiKey: String(apiKey || "").trim() }));
    updateHeaderBadge();
  }
  function getAuth() {
    const a = readJSON(AUTH_KEY);
    return a && a.uid && a.refreshToken ? a : null;
  }
  function setAuth(a) {
    if (a) lsSet(AUTH_KEY, JSON.stringify(a)); else lsDel(AUTH_KEY);
    updateHeaderBadge();
  }
  function isConnected() {
    const c = getConfig(), a = getAuth();
    return Boolean(c.projectId && c.apiKey && a && a.uid && a.refreshToken);
  }

  function collectLocal() {
    const out = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isSyncKey(k)) {
          const v = lsGet(k);
          if (v !== null) out[k] = v;
        }
      }
    } catch (e) {}
    return out;
  }

  function mergeWords(aJson, bJson) {
    let a = [], b = [];
    try { a = JSON.parse(aJson || "[]"); } catch (e) {}
    try { b = JSON.parse(bJson || "[]"); } catch (e) {}
    if (!Array.isArray(a)) a = [];
    if (!Array.isArray(b)) b = [];
    const map = new Map();
    const keyOf = w => w && typeof w.sr === "string" ? (w.sr + "|" + (w.ru || "")).toLowerCase() : "";
    const score = w => (Number(w.right) || 0) + (Number(w.wrong) || 0);
    for (const w of [...a, ...b]) {
      const k = keyOf(w);
      if (!k) continue;
      const prev = map.get(k);
      if (!prev || score(w) > score(prev) || (score(w) === score(prev) && (Number(w.last) || Number(w.added) || 0) >= (Number(prev.last) || Number(prev.added) || 0))) {
        map.set(k, w);
      }
    }
    return JSON.stringify([...map.values()]);
  }

  function mergeData(local, remote) {
    const out = { ...local, ...remote };
    if (local["srpski-recnik-words"] || remote["srpski-recnik-words"]) {
      out["srpski-recnik-words"] = mergeWords(local["srpski-recnik-words"], remote["srpski-recnik-words"]);
    }
    for (const k of Object.keys(local)) {
      if (k.endsWith("-progress:done") && remote[k]) {
        try {
          const ld = JSON.parse(local[k]), rd = JSON.parse(remote[k]);
          if (ld && rd && ld.n === rd.n && (ld.c || 0) > (rd.c || 0)) out[k] = local[k];
        } catch (e) {}
      }
    }
    return out;
  }

  let applying = false;
  function refreshUI() {
    const t = lsGet("srpski-theme");
    if (t === "dark" || t === "light") document.documentElement.dataset.theme = t;
    const th = document.getElementById("theme-tg");
    if (th) {
      const d = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      th.textContent = d ? "☀️" : "🌙";
      th.setAttribute("aria-pressed", d);
    }
    const stg = document.getElementById("stress-tg");
    if (stg) {
      const on = lsGet("srpski-stress") !== "off";
      document.body.classList.toggle("nostress", !on);
      stg.setAttribute("aria-pressed", on ? "true" : "false");
      stg.textContent = "Ударения: " + (on ? "вкл" : "выкл");
    }
    updateHeaderBadge();
    try { window.dispatchEvent(new StorageEvent("storage", { key: "srpski-recnik-words" })); } catch (e) {}
    try { window.dispatchEvent(new Event("pageshow")); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent("srpski-sync")); } catch (e) {}
  }

  function applySnapshot(data, ts) {
    applying = true;
    try {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isSyncKey(k)) keys.push(k);
      }
      for (const k of keys) {
        if (!(k in data)) lsDel(k);
      }
      for (const [k, v] of Object.entries(data)) {
        if (isSyncKey(k) && typeof v === "string") lsSet(k, v);
      }
      if (ts) lsSet(TS_KEY, String(ts));
      lsSet(LAST_KEY, String(Date.now()));
      lsDel(ERR_KEY);
    } finally {
      applying = false;
    }
    refreshUI();
  }

  async function fbJson(url, opt) {
    const r = await fetch(url, opt);
    const data = await r.json().catch(() => ({}));
    const msg = (data.error && (data.error.message || data.error.status)) || "";
    return { r, data, msg };
  }

  async function signIn(email, password, isSignUp) {
    const cfg = getConfig();
    if (!cfg.projectId || !cfg.apiKey) throw new Error("Укажи Project ID и Web API Key.");
    const ep = isSignUp ? "signUp" : "signInWithPassword";
    const res = await fbJson(`https://identitytoolkit.googleapis.com/v1/accounts:${ep}?key=${encodeURIComponent(cfg.apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: String(email || "").trim(), password: String(password || ""), returnSecureToken: true })
    });
    if (!res.r.ok || !res.data.idToken) {
      const e = new Error(res.msg || `HTTP ${res.r.status}`);
      e.code = res.msg; e.status = res.r.status;
      throw e;
    }
    const auth = {
      uid: res.data.localId,
      email: res.data.email || String(email || "").trim(),
      idToken: res.data.idToken,
      refreshToken: res.data.refreshToken,
      exp: Date.now() + Math.max(60, (Number(res.data.expiresIn) || 3600) - 60) * 1000
    };
    setAuth(auth);
    return auth;
  }

  async function getValidToken() {
    const cfg = getConfig(), auth = getAuth();
    if (!cfg.apiKey || !auth) return "";
    if (auth.idToken && Date.now() < (auth.exp || 0)) return auth.idToken;
    const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(cfg.apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(auth.refreshToken)}`
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.id_token) {
      const e = new Error((d.error && d.error.message) || `TOKEN_REFRESH_${r.status}`);
      e.status = r.status;
      throw e;
    }
    const next = {
      uid: d.user_id || auth.uid,
      email: auth.email,
      idToken: d.id_token,
      refreshToken: d.refresh_token || auth.refreshToken,
      exp: Date.now() + Math.max(60, (Number(d.expires_in) || 3600) - 60) * 1000
    };
    setAuth(next);
    return next.idToken;
  }

  function docUrl() {
    const cfg = getConfig(), auth = getAuth();
    return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/users/${encodeURIComponent(auth.uid)}`;
  }

  async function fetchCloud() {
    const token = await getValidToken();
    const res = await fbJson(docUrl(), { headers: { "Authorization": "Bearer " + token } });
    if (res.r.status === 404) return { exists: false, ts: 0, data: {} };
    if (!res.r.ok) {
      const e = new Error(res.msg || `HTTP ${res.r.status}`);
      e.status = res.r.status; e.code = res.msg;
      throw e;
    }
    const f = res.data.fields || {};
    const ts = Number((f.updatedAt && f.updatedAt.integerValue) || 0);
    let data = {};
    try { data = JSON.parse((f.payload && f.payload.stringValue) || "{}"); } catch (e) {}
    return { exists: true, ts, data: data && typeof data === "object" ? data : {} };
  }

  async function pushCloud(opts = {}) {
    if (!isConnected()) return false;
    const token = await getValidToken();
    const data = collectLocal();
    const ts = Number(lsGet(TS_KEY)) || Date.now();
    lsSet(TS_KEY, String(ts));
    const res = await fbJson(docUrl(), {
      method: "PATCH",
      keepalive: Boolean(opts.keepalive),
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
      body: JSON.stringify({
        fields: {
          updatedAt: { integerValue: String(ts) },
          payload: { stringValue: JSON.stringify(data) }
        }
      })
    });
    if (!res.r.ok) {
      const e = new Error(res.msg || `HTTP ${res.r.status}`);
      e.status = res.r.status; e.code = res.msg;
      throw e;
    }
    lsSet(LAST_KEY, String(Date.now()));
    lsDel(ERR_KEY);
    updateHeaderBadge();
    return true;
  }

  let inFlight = null;
  async function syncNow(mode = "auto") {
    if (!isConnected()) return { ok: false, reason: "not_connected" };
    if (inFlight) return inFlight;
    inFlight = (async () => {
      try {
        if (mode === "push") {
          lsSet(TS_KEY, String(Date.now()));
          await pushCloud();
          return { ok: true, action: "pushed" };
        }
        const remote = await fetchCloud();
        if (mode === "pull") {
          if (!remote.exists) return { ok: true, action: "empty_cloud" };
          applySnapshot(remote.data, remote.ts || Date.now());
          return { ok: true, action: "pulled" };
        }
        const localTs = Number(lsGet(TS_KEY) || 0);
        const local = collectLocal();
        if (!remote.exists) {
          if (Object.keys(local).length) {
            await pushCloud();
            return { ok: true, action: "pushed" };
          }
          lsSet(LAST_KEY, String(Date.now()));
          lsDel(ERR_KEY);
          updateHeaderBadge();
          return { ok: true, action: "up_to_date" };
        }
        if (localTs === 0) {
          const merged = mergeData(local, remote.data);
          const mergedTs = Math.max(remote.ts || Date.now(), Date.now());
          applySnapshot(merged, mergedTs);
          if (JSON.stringify(merged) !== JSON.stringify(remote.data)) await pushCloud();
          return { ok: true, action: "merged" };
        }
        if (remote.ts > localTs) {
          applySnapshot(remote.data, remote.ts);
          return { ok: true, action: "pulled" };
        }
        if (localTs > remote.ts) {
          await pushCloud();
          return { ok: true, action: "pushed" };
        }
        lsSet(LAST_KEY, String(Date.now()));
        lsDel(ERR_KEY);
        updateHeaderBadge();
        return { ok: true, action: "up_to_date" };
      } catch (e) {
        lsSet(ERR_KEY, (e && e.message) || "sync_error");
        updateHeaderBadge();
        throw e;
      } finally {
        inFlight = null;
      }
    })();
    return inFlight;
  }

  let pushTimer = null;
  let dirty = false;
  function schedulePush() {
    if (!isConnected()) return;
    dirty = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      dirty = false;
      pushCloud().catch(e => lsSet(ERR_KEY, (e && e.message) || "sync_error"));
    }, 1200);
  }

  Storage.prototype.setItem = function (k, v) {
    rawSet.call(this, k, v);
    if (this === localStorage && !applying && isSyncKey(k)) {
      rawSet.call(this, TS_KEY, String(Date.now()));
      schedulePush();
    }
  };
  Storage.prototype.removeItem = function (k) {
    rawDel.call(this, k);
    if (this === localStorage && !applying && isSyncKey(k)) {
      rawSet.call(this, TS_KEY, String(Date.now()));
      schedulePush();
    }
  };

  function updateHeaderBadge() {
    const el = document.getElementById("sync-tg");
    if (!el) return;
    const on = isConnected(), err = lsGet(ERR_KEY), last = Number(lsGet(LAST_KEY) || 0);
    el.classList.toggle("on", on && !err);
    el.classList.toggle("err", on && Boolean(err));
    if (!on) {
      el.title = "Подключить облачную синхронизацию (Firebase)";
      return;
    }
    const auth = getAuth();
    const when = last ? new Date(last).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }) : "—";
    el.title = err
      ? `Ошибка синхронизации (${auth.email}): ${err}`
      : `Облако подключено (${auth.email}), синхронизировано в ${when}`;
  }

  function flush(opts) {
    if (!dirty || !isConnected()) return;
    clearTimeout(pushTimer);
    dirty = false;
    pushCloud(opts).catch(() => {});
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flush({ keepalive: true });
    } else if (isConnected()) {
      const last = Number(lsGet(LAST_KEY) || 0);
      if (Date.now() - last > 15000) syncNow("auto").catch(() => {});
    }
  });
  window.addEventListener("pagehide", () => flush({ keepalive: true }));

  function init() {
    updateHeaderBadge();
    if (isConnected() && !/\/sync\.html(?:$|\?)/.test(location.pathname)) {
      syncNow("auto").catch(() => {});
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.SrpskiSync = {
    getConfig,
    setConfig,
    getAuth,
    saveAuth: setAuth,
    signOut() { setAuth(null); lsDel(ERR_KEY); updateHeaderBadge(); },
    isConnected,
    signIn,
    syncNow,
    fetchCloud,
    pushCloud,
    collectLocal,
    isSyncKey,
    status() {
      return {
        connected: isConnected(),
        cfg: getConfig(),
        auth: getAuth(),
        ts: Number(lsGet(TS_KEY) || 0),
        last: Number(lsGet(LAST_KEY) || 0),
        err: lsGet(ERR_KEY) || ""
      };
    }
  };
})();
