(function (global) {
  // 👇 Kopyaladığın Google Apps Script /exec linkini buraya yapıştır
  const NOTIFY_URL = "https://script.google.com/macros/s/AKfycbzFsB_Ch8fPkb9KLpsp8Fhkjv28SBU8GEfc7iI1Dmia6e-2Zx3gH2K0VOzmv-dAuplc/exec";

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
      if (!NOTIFY_URL || NOTIFY_URL.includes("BURAYA_KENDI_EXEC_LINKINI")) {
        return { ok: false, error: "no_url" };
      }

      const o = opts || {};
      const u = getTgUser();
      const chatId = String(o.chatId || u.userId || "").trim();
      if (!chatId) return { ok: false, error: "missing_user_id" };

      const eventId = String(o.eventId || `${o.kind || "ev"}_${Math.floor(Date.now() / 60000)}`);
      const prev = seenLocal.get(eventId) || 0;
      if (Date.now() - prev < 60000) return { ok: true, deduped: true };
      seenLocal.set(eventId, Date.now());

      try {
        const res = await fetch(NOTIFY_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            user_id: chatId,
            chat_id: chatId,
            title: o.title || "Kıdem RPG",
            body: o.body || "",
            event_id: eventId
          })
        });
        return await res.json().catch(() => ({ ok: true }));
      } catch (e) {
        return { ok: false, error: "network_error" };
      }
    }
  };

  // game.js içindeki otomatik bildirim çağrıları (Nöbet, Kervan, Kadim Han)
  global.__tgNotify = function (kind, title, body) {
    global.TelegramBridge.sendNotify({ kind, title, body });
  };

  document.addEventListener("DOMContentLoaded", syncAdmin);
window.__tgNotify = function (kind, title, body) {
  if (!window.TelegramBridge || !window.TelegramBridge.sendNotify) return;
  window.TelegramBridge.sendNotify({
    kind,
    title,
    body,
    eventId: `${kind}_${Math.floor(Date.now() / 60000)}`
  });
};
  
})(window);
