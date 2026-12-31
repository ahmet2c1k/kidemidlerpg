(function (global) {
  const KEYS = {
    gifts: 'kidem_claimed_gifts_v1',
    ranking: 'kidem_local_ranking_v1',
    seenEvents: 'kidem_seen_events_v1',
  };

  const CFG = {
    baseUrl: '', // Kendi serverless/Worker HTTPS adresin varsa buraya yaz
    routes: {
      notify: '/api/notify',
      gift: '/api/gift',
      ranking: '/api/ranking',
    },
    adminIds: ['1070547375'],
    adminUsernames: ['ahmet2c1k'],
    allowLocalAdmin: false,
  };

  function getTg() {
    const tg = global.Telegram && global.Telegram.WebApp;
    const u = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    return {
      tg,
      initData: (tg && tg.initData) || '',
      userId: u && u.id ? String(u.id) : '',
      username: u && u.username ? String(u.username).toLowerCase() : '',
      name: (u && (u.first_name || u.username)) || 'Savaşçı',
    };
  }

  function loadObj(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveObj(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function isEventDuplicate(eventId) {
    if (!eventId) return false;
    const map = loadObj(KEYS.seenEvents, {});
    const now = Date.now();
    const prev = map[eventId] || 0;
    if (now - prev < 60000) return true;
    map[eventId] = now;
    saveObj(KEYS.seenEvents, map);
    return false;
  }

  async function postJson(routeKey, payload) {
    const root = String(CFG.baseUrl || '').replace(/\/+$/, '');
    if (!root) return { ok: false, offline: true, error: 'no_base_url' };

    const tgCtx = getTg();
    try {
      const res = await fetch(root + CFG.routes[routeKey], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Telegram-Init-Data': tgCtx.initData,
        },
        body: JSON.stringify(Object.assign({ user_id: tgCtx.userId, name: tgCtx.name }, payload || {})),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return { ok: false, offline: false, status: res.status, error: data.error || 'http_' + res.status };
      }
      return { ok: true, offline: false, data };
    } catch (err) {
      return { ok: false, offline: true, error: 'unreachable', detail: String((err && err.message) || err) };
    }
  }

  function syncAdmin() {
    const ctx = getTg();
    const isAdmin =
      CFG.allowLocalAdmin ||
      (ctx.userId && CFG.adminIds.includes(ctx.userId)) ||
      (ctx.username && CFG.adminUsernames.includes(ctx.username));
    global.__IS_ADMIN_USER = Boolean(isAdmin);

    const btn = document.getElementById('btnAdmin');
    if (btn) {
      btn.classList.toggle('hidden', !global.__IS_ADMIN_USER);
      if (global.__IS_ADMIN_USER && !btn.dataset.adminBound) {
        btn.dataset.adminBound = '1';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (global.muApp && typeof global.muApp.openAdminModal === 'function') {
            global.muApp.openAdminModal();
          }
        });
      }
    }
  }

  global.TelegramBridge = {
    setBaseUrl(url) {
      CFG.baseUrl = String(url || '').trim();
    },
    setAdminAllowLocal(flag) {
      CFG.allowLocalAdmin = Boolean(flag);
      syncAdmin();
    },
    ready() {
      const ctx = getTg();
      if (ctx.tg && ctx.tg.ready) ctx.tg.ready();
      if (ctx.tg && ctx.tg.expand) ctx.tg.expand();
      syncAdmin();
      return { ready: Boolean(ctx.tg), userId: ctx.userId, name: ctx.name, isAdmin: global.__IS_ADMIN_USER };
    },
    async sendNotify(opts) {
      const o = opts || {};
      const eventId = String(o.eventId || o.event_id || '');
      if (isEventDuplicate(eventId)) return { ok: true, deduped: true };
      return postJson('notify', {
        kind: o.kind || 'generic',
        title: o.title || 'Kıdem RPG',
        body: o.body || '',
        chat_id: o.chatId || '',
        event_id: eventId,
      });
    },
    async claimGift(code) {
      const clean = String(code || '').trim().toUpperCase();
      if (!clean) return { ok: false, error: 'missing_code' };
      const res = await postJson('gift', { code: clean });
      if (res.ok || !res.offline) return res;

      const ctx = getTg();
      const map = loadObj(KEYS.gifts, {});
      const k = (ctx.userId || 'local') + ':' + clean;
      if (map[k]) return { ok: false, offline: true, error: 'already_claimed_local' };
      map[k] = new Date().toISOString();
      saveObj(KEYS.gifts, map);
      return { ok: true, offline: true, data: { code: clean } };
    },
    async syncRanking(score, name) {
      const ctx = getTg();
      const finalName = String(name || ctx.name || 'Savaşçı').slice(0, 16);
      const finalScore = Math.max(0, Math.floor(Number(score) || 0));
      const res = await postJson('ranking', { score: finalScore, name: finalName });
      if (res.ok) return res;

      const list = loadObj(KEYS.ranking, []);
      const key = ctx.userId || finalName;
      const next = list.filter((x) => x.user_id !== key);
      next.push({ user_id: key, name: finalName, score: finalScore, updated_at: new Date().toISOString() });
      next.sort((a, b) => b.score - a.score);
      const top = next.slice(0, 20);
      saveObj(KEYS.ranking, top);
      return { ok: false, offline: true, error: res.error || 'offline_saved', data: { top } };
    },
  };

  document.addEventListener('DOMContentLoaded', syncAdmin);
})(window);
