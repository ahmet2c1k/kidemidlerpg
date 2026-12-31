(function (global) {
  const STORAGE_KEYS = {
    gifts: 'kidem_claimed_gifts_v1',
    ranking: 'kidem_local_ranking_v1',
    notify: 'kidem_tg_notify_v1',
  };

  const BRIDGE_CONFIG = {
    baseUrl: '', // Gerekirse https://... serverless/Worker URL yaz
    routes: {
      notify: '/api/notify',
      gift: '/api/gift',
      ranking: '/api/ranking',
    },
    adminIds: ['1070547375'],
    adminUsernames: ['ahmet2c1k'],
    allowLocalAdmin: false, // Yerel testte admini zorlamak için true yapabilirsin
  };

  function getTgContext() {
    const tg = global.Telegram && global.Telegram.WebApp;
    const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;
    return {
      tg: tg || null,
      initData: (tg && tg.initData) || '',
      userId: user && user.id ? String(user.id) : '',
      username: user && user.username ? String(user.username).toLowerCase() : '',
      userName: (user && (user.first_name || user.username)) || 'Savaşçı',
    };
  }

  function isAdminUser(ctx) {
    if (BRIDGE_CONFIG.allowLocalAdmin) return true;
    const idMatch = ctx.userId && BRIDGE_CONFIG.adminIds.includes(String(ctx.userId));
    const nameMatch = ctx.username && BRIDGE_CONFIG.adminUsernames.includes(ctx.username);
    return Boolean(idMatch || nameMatch);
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

  function pushToast(msg, kind) {
    const app = global.muApp;
    if (app && typeof app.pushToast === 'function') {
      app.pushToast(msg, kind || 'ok');
      return;
    }
    const host = document.getElementById('toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'rpg-toast' + (kind === 'warn' ? ' warn' : '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      try { el.remove(); } catch (_) {}
    }, 2400);
  }

  async function postApi(routeKey, payload) {
    const path = BRIDGE_CONFIG.routes[routeKey];
    const root = String(BRIDGE_CONFIG.baseUrl || '').replace(/\/+$/, '');
    if (!root) {
      return { ok: false, offline: true, error: 'no_base_url' };
    }
    const url = root + path;
    const ctx = getTgContext();

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Telegram-Init-Data': ctx.initData,
        },
        body: JSON.stringify(
          Object.assign(
            {
              user_id: ctx.userId,
              name: ctx.userName,
            },
            payload || {}
          )
        ),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          ok: false,
          offline: false,
          status: res.status,
          error: data.error || ('http_' + res.status),
          data: data,
        };
      }
      return { ok: true, offline: false, data: data };
    } catch (err) {
      return {
        ok: false,
        offline: true,
        error: 'endpoint_unreachable',
        detail: String((err && err.message) || err),
      };
    }
  }

  function syncAdminAndHeader() {
    const ctx = getTgContext();
    const admin = isAdminUser(ctx);
    global.__IS_ADMIN_USER = admin;

    const btnAdmin = document.getElementById('btnAdmin');
    if (btnAdmin) {
      btnAdmin.classList.toggle('hidden', !admin);
      if (admin && !btnAdmin.dataset.bridgeAdminBound) {
        btnAdmin.dataset.bridgeAdminBound = '1';
        btnAdmin.addEventListener('click', (e) => {
          if (!global.__IS_ADMIN_USER) return;
          const app = global.muApp;
          if (app && typeof app.openAdminModal === 'function') {
            e.preventDefault();
            e.stopPropagation();
            app.openAdminModal();
          }
        });
      }
    }

    const subLine = document.querySelector('.hdr-sub-line');
    if (subLine && (ctx.userId || ctx.userName) && !document.getElementById('hdrTgUser')) {
      const badge = document.createElement('span');
      badge.id = 'hdrTgUser';
      badge.style.cssText = 'margin-left:6px;opacity:0.85;font-size:10px;';
      const handle = ctx.username ? '@' + ctx.username : ctx.userName;
      badge.textContent = '• ' + handle;
      subLine.appendChild(badge);
    }
  }

  // Beceri öğrenme (itLearn) için güvenli senkron & geri bildirim
  function bindSkillLearnGuard() {
    document.addEventListener(
      'click',
      function (e) {
        const btn = e.target.closest('#itLearn');
        if (!btn) return;

        const app = global.muApp;
        if (!app || !app.state) return;

        // Eğer game.js içindeki onclick bir sebeple çalışmazsa yedek olarak öğrenmeyi tamamla
        setTimeout(() => {
          const modalBg = document.getElementById('modalBg');
          const stillOpen = modalBg && !modalBg.classList.contains('hidden');
          if (!stillOpen) return;

          const inv = app.state.inventory || [];
          const bookIdx = inv.findIndex((x) => x && x.type === 'skillbook');
          if (bookIdx === -1) return;

          const book = inv[bookIdx];
          const sk = global.SKILLS_DB && global.SKILLS_DB[book.skillId];
          if (!sk) return;

          if (!Array.isArray(sk.classes) || !sk.classes.includes(app.state.classId)) {
            pushToast('Bu beceri sınıfına uygun değil', 'warn');
            return;
          }
          if (app.state.level < (sk.reqLv || 1)) {
            pushToast(`Bu beceri için Sv.${sk.reqLv} gerekli`, 'warn');
            return;
          }

          app.state.learnedYeteneks = app.state.learnedYeteneks || [];
          if (!app.state.learnedYeteneks.includes(sk.id)) {
            app.state.learnedYeteneks.push(sk.id);
          }
          if (!app.state.activeYetenek) {
            app.state.activeYetenek = sk.id;
          }
          inv.splice(bookIdx, 1);
          if (typeof app.recalcStats === 'function') app.recalcStats(false);
          if (typeof app.closeModal === 'function') app.closeModal();
          if (typeof app.renderAll === 'function') app.renderAll();
          if (typeof app.save === 'function') app.save();
          pushToast(`Beceri öğrenildi: ${sk.name}`, 'ok');
        }, 120);
      },
      false
    );
  }

  // Bildirim & ayar yardımcıları (game.js uyumu)
  global.__isTgNotifyEnabled = function () {
    const v = localStorage.getItem(STORAGE_KEYS.notify);
    return v === null ? true : v === '1';
  };
  global.__setTgNotifyEnabled = function (enabled) {
    localStorage.setItem(STORAGE_KEYS.notify, enabled ? '1' : '0');
  };
  global.__tgNotify = function (kind, title, body) {
    if (!global.__isTgNotifyEnabled()) return;
    if (!global.TelegramBridge || typeof global.TelegramBridge.sendNotify !== 'function') return;
    const ctx = getTgContext();
    if (!ctx.userId) return;
    global.TelegramBridge.sendNotify({
      kind: kind,
      title: title,
      body: body,
      chatId: ctx.userId,
    });
  };

  global.TelegramBridge = {
    setBaseUrl: function (url) {
      BRIDGE_CONFIG.baseUrl = String(url || '').trim();
    },
    setAdminAllowLocal: function (flag) {
      BRIDGE_CONFIG.allowLocalAdmin = Boolean(flag);
      syncAdminAndHeader();
    },
    ready: function () {
      const ctx = getTgContext();
      if (ctx.tg && ctx.tg.ready) ctx.tg.ready();
      if (ctx.tg && ctx.tg.expand) ctx.tg.expand();
      syncAdminAndHeader();
      return {
        ready: Boolean(ctx.tg),
        userId: ctx.userId,
        userName: ctx.userName,
        isAdmin: Boolean(global.__IS_ADMIN_USER),
      };
    },
    sendNotify: function (opts) {
      const o = opts || {};
      const ctx = getTgContext();
      const targetId = String(o.chatId || ctx.userId || '').trim();
      if (!targetId) return Promise.resolve({ ok: false, error: 'missing_user_id' });
      return postApi('notify', {
        kind: o.kind || 'generic',
        title: o.title || 'Kıdem RPG',
        body: o.body || '',
        chat_id: targetId,
        event_id: o.eventId || `${o.kind || 'ev'}_${Date.now()}`,
      });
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
      next.push({
        user_id: key,
        name: finalName,
        score: finalScore,
        updated_at: new Date().toISOString(),
      });
      next.sort((a, b) => b.score - a.score);
      const top = next.slice(0, 20);
      writeJson(STORAGE_KEYS.ranking, top);
      return { ok: false, offline: true, data: { top: top } };
    },
  };

  // Uyarı metinlerini sadeleştir (eski yama uyumu)
  const origAlert = global.alert;
  global.alert = function (msg) {
    const txt = String(msg || '');
    if (/valeria|sylvaria/i.test(txt)) {
      const fixed = txt.replace(/Valeria veya Sylvaria/gi, 'Ötüken I veya Kutlu Orman');
      pushToast(fixed, 'warn');
      return;
    }
    return origAlert ? origAlert.apply(this, arguments) : undefined;
  };

  document.addEventListener('DOMContentLoaded', function () {
    syncAdminAndHeader();
    bindSkillLearnGuard();
  });
})(window);
