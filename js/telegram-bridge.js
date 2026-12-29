(function (global) {
  const STORAGE_KEYS = {
    gifts: 'kidem_claimed_gifts_v1',
    ranking: 'kidem_local_ranking_v1',
  };

  const BRIDGE_CONFIG = {
    baseUrl: '',
    routes: {
      notify: '/api/notify',
      gift: '/api/gift',
      ranking: '/api/ranking',
    },
  };

  function getTgContext() {
    const tg = global.Telegram && global.Telegram.WebApp;
    const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    return {
      tg: tg || null,
      initData: (tg && tg.initData) || '',
      userId: user && user.id ? String(user.id) : '',
      userName: (user && (user.first_name || user.username)) || 'Savaşçı',
    };
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  async function postApi(routeKey, payload) {
    const path = BRIDGE_CONFIG.routes[routeKey];
    const root = BRIDGE_CONFIG.baseUrl.replace(/\/+$/, '');
    const url = root + path;
    const ctx = getTgContext();

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Telegram-Init-Data': ctx.initData,
        },
        body: JSON.stringify(Object.assign({ user_id: ctx.userId, name: ctx.userName }, payload || {})),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return { ok: false, offline: false, status: res.status, error: data.error || ('http_' + res.status) };
      return { ok: true, offline: false, data: data };
    } catch (err) {
      return { ok: false, offline: true, error: 'endpoint_unreachable', detail: String((err && err.message) || err) };
    }
  }

  global.TelegramBridge = {
    setBaseUrl: function (url) {
      BRIDGE_CONFIG.baseUrl = String(url || '').trim();
    },
    ready: function () {
      const ctx = getTgContext();
      if (ctx.tg && ctx.tg.ready) ctx.tg.ready();
      if (ctx.tg && ctx.tg.expand) ctx.tg.expand();
      return { ready: Boolean(ctx.tg), userId: ctx.userId, userName: ctx.userName };
    },
    sendNotify: function (opts) {
      const o = opts || {};
      return postApi('notify', { title: o.title || 'Kıdem RPG', body: o.body || '', chat_id: o.chatId || '' });
    },
    claimGift: async function (code) {
      const cleanCode = String(code || '').trim().toUpperCase();
      const ctx = getTgContext();
      const res = await postApi('gift', { code: cleanCode });
      if (res.ok || !res.offline) return res;

      const map = readJson(STORAGE_KEYS.gifts, {});
      const key = (ctx.userId || 'local') + ':' + cleanCode;
      if (map[key]) return { ok: false, offline: true, error: 'already_claimed_local' };
      map[key] = new Date().toISOString();
      writeJson(STORAGE_KEYS.gifts, map);
      return { ok: true, offline: true, data: { code: cleanCode } };
    },
    syncRanking: async function (score, name) {
      const ctx = getTgContext();
      const finalName = String(name || ctx.userName || 'Savaşçı').slice(0, 16);
      const finalScore = Number(score) || 0;
      const res = await postApi('ranking', { score: finalScore, name: finalName });
      if (res.ok) return res;

      const list = readJson(STORAGE_KEYS.ranking, []);
      const key = ctx.userId || finalName;
      const next = list.filter((i) => i.user_id !== key);
      next.push({ user_id: key, name: finalName, score: finalScore, updated_at: new Date().toISOString() });
      next.sort((a, b) => b.score - a.score);
      const top = next.slice(0, 20);
      writeJson(STORAGE_KEYS.ranking, top);
      return { ok: false, offline: true, data: { top: top } };
    },
  };
  // Telegram kullanıcı adı ve Admin Paneli (👑) geri getirme
  document.addEventListener('DOMContentLoaded', function () {
    const ctx = getTgContext();
    const tgUser = ctx.tg && ctx.tg.initDataUnsafe && ctx.tg.initDataUnsafe.user;
    const isAdmin =
      ctx.userId === '1070547375' ||
      (tgUser && String(tgUser.username || '').toLowerCase() === 'ahmet2c1k');

    // Admin butonunu aç
    const btnAdmin = document.getElementById('btnAdmin');
    if (btnAdmin && isAdmin) {
      btnAdmin.classList.remove('hidden');
    }

    // Üst bara Telegram kullanıcı adını ekle
    const subLine = document.querySelector('.hdr-sub-line');
    if (subLine && (ctx.userId || ctx.userName) && !document.getElementById('hdrTgUser')) {
      const badge = document.createElement('span');
      badge.id = 'hdrTgUser';
      badge.style.cssText = 'margin-left:6px;opacity:0.85;font-size:10px;';
      const handle = tgUser && tgUser.username ? '@' + tgUser.username : ctx.userName;
      badge.textContent = '• ' + handle;
      subLine.appendChild(badge);
    }
  });

  (function patchKidemGameUx() {
    function notifyUi(msg, kind) {
      if (global.game && typeof global.game.pushToast === 'function') {
        global.game.pushToast(msg, kind || 'ok');
        return;
      }
      const host = document.getElementById('toastHost');
      if (!host) return;
      const el = document.createElement('div');
      el.className = 'rpg-toast' + (kind === 'warn' ? ' warn' : '');
      el.textContent = msg;
      host.appendChild(el);
      setTimeout(() => { try { el.remove(); } catch (_) {} }, 2400);
    }

    const origAlert = global.alert;
    global.alert = function (msg) {
      const txt = String(msg || '');
      if (/valeria|sylvaria/i.test(txt)) {
        const fixed = txt.replace(/Valeria veya Sylvaria/gi, 'Ötüken I veya Kutlu Orman');
        notifyUi(fixed, 'warn');
        return;
      }
      return origAlert ? origAlert.apply(this, arguments) : undefined;
    };

    document.addEventListener('click', function (e) {
      const btn = e.target.closest('button');
      if (!btn) return;
      const id = btn.id || '';
      const txt = (btn.textContent || '').trim().toLowerCase();

      if (id === 'npConfirmBuy' || btn.hasAttribute('data-buy-st')) {
        setTimeout(() => notifyUi('Alındı', 'ok'), 80);
      }

      if (id === 'itLearn' || txt.includes('öğren')) {
        setTimeout(() => {
          const modalBg = document.getElementById('modalBg');
          const closed = !modalBg || modalBg.classList.contains('hidden');
          if (closed) {
            notifyUi('Alındı • Beceri öğrenildi', 'ok');
          } else {
            notifyUi('Beceri öğrenilemedi (sınıf/seviye kontrol et)', 'warn');
          }
        }, 160);
      }
    }, true);
  })();


})(window);
