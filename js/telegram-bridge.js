(function (global) {
  // 👇 Kopyaladığın Google Apps Script /exec linkini buraya yapıştır
  const EXEC_URL = "https://script.google.com/macros/s/AKfycbyrMtVegAGeg0b6PcDUbLJ3bEVE_1GQNY6MsNQ_f2nuc6UEU4uS6edxoUwmeoDtoN0V/exec";

  const ADMIN_IDS = ["1070547375"];
  const ADMIN_USERNAMES = ["ahmet2c1k"];
  const NOTIFY_KEY = "kidem_tg_notify_v1";
  const seenLocal = new Map();

  function getTgUser() {
    const tg = global.Telegram && global.Telegram.WebApp;
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    return {
      tg: tg || null,
      userId: u && u.id ? String(u.id) : "",
      username: u && u.username ? String(u.username).toLowerCase() : "",
      name: (u && (u.first_name || u.username)) || "Savaşçı"
    };
  }

  function syncAdmin() {
    const u = getTgUser();
    const isAdmin =
      (u.userId && ADMIN_IDS.includes(u.userId)) ||
      (u.username && ADMIN_USERNAMES.includes(u.username));
    global.__IS_ADMIN_USER = Boolean(isAdmin);
    const btn = document.getElementById("btnAdmin");
    if (btn && isAdmin) btn.classList.remove("hidden");
  }

  async function postAction(action, payload) {
    if (!EXEC_URL || EXEC_URL.includes("https://script.google.com/macros/s/AKfycbyrMtVegAGeg0b6PcDUbLJ3bEVE_1GQNY6MsNQ_f2nuc6UEU4uS6edxoUwmeoDtoN0V/exec")) {
      return { ok: false, offline: true, error: "no_url" };
    }
    const u = getTgUser();
    try {
      const res = await fetch(EXEC_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(
          Object.assign({ action: action, user_id: u.userId, name: u.name }, payload || {})
        )
      });
      return await res.json().catch(() => ({ ok: res.ok }));
    } catch (e) {
      return { ok: false, offline: true, error: "network_error" };
    }
  }

  global.__isTgNotifyEnabled = function () {
    const v = localStorage.getItem(NOTIFY_KEY);
    return v === null ? true : v === "1";
  };

  global.__setTgNotifyEnabled = function (enabled) {
    localStorage.setItem(NOTIFY_KEY, enabled ? "1" : "0");
  };

  global.TelegramBridge = {
    ready: function () {
      const u = getTgUser();
      if (u.tg && u.tg.ready) u.tg.ready();
      if (u.tg && u.tg.expand) u.tg.expand();
      syncAdmin();
    },

    sendNotify: async function (opts) {
      if (!global.__isTgNotifyEnabled()) return { ok: false, error: "disabled" };
      const o = opts || {};
      const u = getTgUser();
      const chatId = String(o.chatId || u.userId || "").trim();
      if (!chatId) return { ok: false, error: "missing_user_id" };

      const eventId = String(o.eventId || `${o.kind || "ev"}_${Math.floor(Date.now() / 60000)}`);
      const prev = seenLocal.get(eventId) || 0;
      if (Date.now() - prev < 60000) return { ok: true, deduped: true };
      seenLocal.set(eventId, Date.now());

      return postAction("notify", {
        chat_id: chatId,
        title: o.title || "Kıdem RPG",
        body: o.body || "",
        event_id: eventId
      });
    },

    claimGift: async function (code) {
      const clean = String(code || "").trim().toUpperCase();
      if (!clean) return { ok: false, error: "missing_code" };
      return postAction("gift", { code: clean });
    },

    syncRanking: async function (score, name) {
      const u = getTgUser();
      const finalName = String(name || u.name || "Savaşçı").slice(0, 16);
      const finalScore = Math.max(0, Math.floor(Number(score) || 0));
      return postAction("ranking", {
        mode: "upsert",
        score: finalScore,
        name: finalName
      });
    }
  };

  global.__tgNotify = function (kind, title, body) {
    global.TelegramBridge.sendNotify({ kind: kind, title: title, body: body });
  };

  document.addEventListener("DOMContentLoaded", syncAdmin);
})(window);
