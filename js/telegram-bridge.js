/* ==================== TELEGRAM MINI APP & CLOUDSTORAGE BRIDGE ==================== */
(function() {
  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  const CLOUD_KEY = 'kidem_turk_mitoloji_save_v1';

  function getTgUser() {
    if (!tg || !tg.initDataUnsafe || !tg.initDataUnsafe.user) return null;
    const u = tg.initDataUnsafe.user;
    return {
      id: u.id,
      username: u.username ? ('@' + u.username) : null,
      firstName: u.first_name || 'Savaşçı',
      label: u.username ? ('@' + u.username) : ((u.first_name || 'Savaşçı') + ' #' + String(u.id).slice(-4))
    };
  }

  function initTelegramUI() {
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      if (tg.isVersionAtLeast && tg.isVersionAtLeast('6.1')) {
        if (tg.setHeaderColor) tg.setHeaderColor('#10141c');
        if (tg.setBackgroundColor) tg.setBackgroundColor('#07090d');
      }
    } catch (e) {}

    const u = getTgUser();
    window.__TG_USER = u;

    // Show @username badge cleanly in header if available
    if (u) {
      const hdrSub = document.getElementById('hdrClassLv');
      if (hdrSub && !document.getElementById('tgUserPill')) {
        const pill = document.createElement('span');
        pill.id = 'tgUserPill';
        pill.style.cssText = 'padding:0px 4px;border-radius:4px;border:1px solid rgba(212,168,83,0.45);background:rgba(212,168,83,0.12);color:#f6dc9b;font-size:9px;font-weight:700;';
        pill.textContent = u.label;
        hdrSub.parentNode.appendChild(pill);
      }
    }
  }

  // Wrap localStorage.setItem to mirror game saves into Telegram CloudStorage (best-effort)
  function mirrorToCloud(key, val) {
    if (!tg || !tg.CloudStorage || !val) return;
    if (val.length > 4000) {
      // Telegram CloudStorage value limit is 4096 chars per key -> split into chunks
      const chunkSize = 3800;
      const chunks = Math.ceil(val.length / chunkSize);
      try {
        tg.CloudStorage.setItem(CLOUD_KEY + '_meta', JSON.stringify({ key, chunks, ts: Date.now() }));
        for (let i = 0; i < chunks; i++) {
          tg.CloudStorage.setItem(CLOUD_KEY + '_' + i, val.slice(i * chunkSize, (i + 1) * chunkSize));
        }
      } catch (e) {}
    } else {
      try {
        tg.CloudStorage.setItem(CLOUD_KEY + '_meta', JSON.stringify({ key, chunks: 1, ts: Date.now() }));
        tg.CloudStorage.setItem(CLOUD_KEY + '_0', val);
      } catch (e) {}
    }
  }

  window.__tgCloudSaveNow = function() {
    if (!tg || !tg.CloudStorage) return { ok: false, msg: 'Telegram dışı ortam: yerel kayıt alındı.' };
    try {
      // Find the largest localStorage entry (the game save)
      let bestKey = null, bestVal = '';
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const v = localStorage.getItem(k) || '';
        if (v.length > bestVal.length) { bestKey = k; bestVal = v; }
      }
      if (!bestKey) return { ok: false, msg: 'Kaydedilecek veri bulunamadı.' };
      mirrorToCloud(bestKey, bestVal);
      return { ok: true, msg: 'Telegram Buluta yedeklendi (' + Math.round(bestVal.length / 1024 * 10) / 10 + ' KB).' };
    } catch (e) {
      return { ok: false, msg: 'Bulut kaydı başarısız.' };
    }
  };

  window.__tgCloudRestore = function(cb) {
    if (!tg || !tg.CloudStorage) { if (cb) cb(false, 'Telegram dışı ortam.'); return; }
    tg.CloudStorage.getItem(CLOUD_KEY + '_meta', function(err, metaStr) {
      if (err || !metaStr) { if (cb) cb(false, 'Bulutta kayıtlı yedek yok.'); return; }
      try {
        const meta = JSON.parse(metaStr);
        const keys = [];
        for (let i = 0; i < meta.chunks; i++) keys.push(CLOUD_KEY + '_' + i);
        tg.CloudStorage.getItems(keys, function(err2, map) {
          if (err2 || !map) { if (cb) cb(false, 'Bulut parçaları okunamadı.'); return; }
          let full = '';
          for (let i = 0; i < meta.chunks; i++) full += (map[CLOUD_KEY + '_' + i] || '');
          if (full && meta.key) {
            localStorage.setItem(meta.key, full);
            if (cb) cb(true, 'Yedek geri yüklendi! Sayfa yenileniyor...');
            setTimeout(() => location.reload(), 600);
          } else {
            if (cb) cb(false, 'Yedek verisi boş.');
          }
        });
      } catch (e) {
        if (cb) cb(false, 'Yedek okuma hatası.');
      }
    });
  };

  // Hook into Ayarlar modal to add Telegram Cloud Backup/Restore buttons
  const origSetItem = localStorage.setItem.bind(localStorage);
  let lastCloudSync = 0;
  localStorage.setItem = function(k, v) {
    origSetItem(k, v);
    const now = Date.now();
    if (tg && tg.CloudStorage && typeof v === 'string' && v.length > 200 && (now - lastCloudSync > 15000)) {
      lastCloudSync = now;
      mirrorToCloud(k, v);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTelegramUI);
  } else {
    initTelegramUI();
  }
})();
