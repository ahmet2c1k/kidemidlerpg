// js/telegram-bridge.js
const STORAGE_KEYS = {
  gifts: 'kidem_claimed_gifts_v1',
  ranking: 'kidem_local_ranking_v1',
};

const BRIDGE_CONFIG = {
  // tgcloud CLI ile aynı kök altında yayınlanınca boş kalır;
  // harici bir proxy/gateway URL'si olursa buraya yazılır.
  baseUrl: '',
  routes: {
    notify: '/api/notify',
    gift: '/api/gift',
    ranking: '/api/ranking',
  },
};

function getTgContext() {
  const tg = window.Telegram?.WebApp;
  const user = tg?.initDataUnsafe?.user || null;
  return {
    tg,
    initData: tg?.initData || '',
    userId: user?.id ? String(user.id) : '',
    userName: user?.first_name || user?.username || 'Savaşçı',
  };
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // depolama kapalıysa sessiz geç
  }
}

async function postApi(routeKey, payload = {}) {
  const path = BRIDGE_CONFIG.routes[routeKey];
  const root = BRIDGE_CONFIG.baseUrl.replace(/\/+$/, '');
  const url = `${root}${path}`;
  const { initData, userId, userName } = getTgContext();

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Telegram-Init-Data': initData,
      },
      body: JSON.stringify({
        user_id: userId,
        name: userName,
        ...payload,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        offline: false,
        status: res.status,
        error: data?.error || `http_${res.status}`,
      };
    }
    return { ok: true, offline: false, data };
  } catch (err) {
    return {
      ok: false,
      offline: true,
      error: 'endpoint_unreachable',
      detail: String(err?.message || err),
    };
  }
}

export const TelegramBridge = {
  setBaseUrl(url) {
    BRIDGE_CONFIG.baseUrl = String(url || '').trim();
  },

  ready() {
    const { tg, userId, userName } = getTgContext();
    tg?.ready?.();
    tg?.expand?.();
    return { ready: Boolean(tg), userId, userName };
  },

  async sendNotify({ title = 'Kıdem RPG', body = '', chatId = '' } = {}) {
    return postApi('notify', { title, body, chat_id: chatId });
  },

  async claimGift(code) {
    const cleanCode = String(code || '').trim().toUpperCase();
    const { userId } = getTgContext();
    const result = await postApi('gift', { code: cleanCode });

    if (result.ok) return result;
    if (!result.offline) return result;

    // CLI deploy öncesi yerel çakışma koruması
    const map = readJson(STORAGE_KEYS.gifts, {});
    const scopeKey = `${userId || 'local'}:${cleanCode}`;
    if (map[scopeKey]) {
      return { ok: false, offline: true, error: 'already_claimed_local' };
    }
    map[scopeKey] = new Date().toISOString();
    writeJson(STORAGE_KEYS.gifts, map);
    return { ok: true, offline: true, data: { code: cleanCode } };
  },

  async syncRanking(score, name) {
    const { userId, userName } = getTgContext();
    const finalName = String(name || userName || 'Savaşçı').slice(0, 16);
    const finalScore = Number(score) || 0;
    const result = await postApi('ranking', { score: finalScore, name: finalName });

    if (result.ok) return result;

    const list = readJson(STORAGE_KEYS.ranking, []);
    const key = userId || finalName;
    const next = list.filter((item) => item.user_id !== key);
    next.push({
      user_id: key,
      name: finalName,
      score: finalScore,
      updated_at: new Date().toISOString(),
    });
    next.sort((a, b) => b.score - a.score);
    const top = next.slice(0, 20);
    writeJson(STORAGE_KEYS.ranking, top);

    return { ok: false, offline: true, data: { top } };
  },
};
