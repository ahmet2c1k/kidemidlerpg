/* ==========================================================================
   KIDEM RPG — TRAVIAN ELEMENT MADENCİLİĞİ, SİMYA/KUYUMCU & SÜRELİ MACERA
   ========================================================================== */
(function (global) {
  const RES_DEFS = [
    { key: 'herb', icon: '🌿', name: 'Şifa Bahçesi',   short: 'Şifa Otu',   baseRate: 18, perLv: 14, desc: 'Can İksiri & Can Cevheri için şifalı ot toplar.' },
    { key: 'mana', icon: '💧', name: 'Ruh Pınarı',     short: 'Ruh Özü',    baseRate: 16, perLv: 13, desc: 'Ruh İksiri & Işınlanma Tomarı için öz biriktirir.' },
    { key: 'ore',  icon: '💎', name: 'Cevher Madeni',  short: 'Ham Cevher', baseRate: 10, perLv: 9,  desc: 'Kut, Ruh, Can ve Köz Cevheri işlemek için cevher kazar.' },
    { key: 'dust', icon: '✨', name: 'Rün Damarı',     short: 'Altın Tozu', baseRate: 8,  perLv: 7,  desc: 'Yüzük, Kolye ve Köz Cevheri üretimi için rün tozu çıkarır.' }
  ];

  const CRAFT_RECIPES = [
    // İksir & Tomar
    { id: 'c_pot_hp',  cat: 'potion', title: '🧪 Can İksiri x5',        itemId: 'pot_hp',      qty: 5, cost: { herb: 20 },                 note: 'Savaşta otomatik can yeniler.' },
    { id: 'c_pot_mp',  cat: 'potion', title: '💧 Ruh İksiri x5',        itemId: 'pot_mp',      qty: 5, cost: { mana: 20 },                 note: 'Yetenek kullanımı için ruh yeniler.' },
    { id: 'c_tp_scr',  cat: 'potion', title: '⚡ Işınlanma Tomarı x1',  itemId: 'tp_scroll',   qty: 1, cost: { mana: 35, dust: 15 },       note: 'Haritada pususuz anında ışınlar.' },
    { id: 'c_afk_scr', cat: 'potion', title: '🌙 Nöbet Tomarı x1',      itemId: 'afk_scroll',  qty: 1, cost: { herb: 30, mana: 30, dust: 20 }, note: 'Nöbet süresine +15 dk ekler.' },
    // Cevher İşleme
    { id: 'c_j_bless', cat: 'jewel',  title: '💎 Kut Cevheri x1',       itemId: 'jewel_bless', qty: 1, cost: { ore: 55 },                  note: '+6 seviyesine kadar %100 yükseltir.' },
    { id: 'c_j_life',  cat: 'jewel',  title: '💚 Can Cevheri x1',       itemId: 'jewel_life',  qty: 1, cost: { ore: 75, herb: 35 },        note: 'Ekipmana +4 Ek Özellik basar.' },
    { id: 'c_j_soul',  cat: 'jewel',  title: '🔷 Ruh Cevheri x1',       itemId: 'jewel_soul',  qty: 1, cost: { ore: 85, mana: 25 },        note: '+6’dan +9’a yükseltir.' },
    { id: 'c_j_chaos', cat: 'jewel',  title: '🔥 Köz Cevheri x1',       itemId: 'jewel_chaos', qty: 1, cost: { ore: 110, dust: 45 },       note: '+10/+11 ve Kanat üretimi sağlar.' },
    // Kuyumcu (Yüzük & Kolye)
    { id: 'c_r_ice',   cat: 'jewelry', title: '💍 Ayaz Yüzüğü',         itemId: 'ring_ice',     qty: 1, cost: { dust: 120, ore: 40 },      excChance: 0.35, note: 'Buz Direnci + %35 Kutlu şansı!' },
    { id: 'c_p_fire',  cat: 'jewelry', title: '📿 Od Kolyesi',          itemId: 'pendant_fire', qty: 1, cost: { dust: 150, ore: 50 },      excChance: 0.35, note: 'Ateş Direnci + %5 Hasar + %35 Kutlu!' },
    { id: 'c_r_pois',  cat: 'jewelry', title: '💍 Ağı Yüzüğü',          itemId: 'ring_poison',  qty: 1, cost: { dust: 200, ore: 65 },      excChance: 0.40, note: 'Zehir Direnci + %40 Kutlu şansı!' },
    { id: 'c_r_fire',  cat: 'jewelry', title: '💍 Od Yüzüğü',           itemId: 'ring_fire',    qty: 1, cost: { dust: 280, ore: 90 },      excChance: 0.45, note: 'Yüksek Savunma + %45 Kutlu şansı!' }
  ];

  const ADVENTURE_DEFS = [
    { id: 'adv_short', icon: '🌲', name: 'Bozkır İzleri',  baseMin: 5,  hpRisk: 0.08, desc: 'Hızlı keşif: Şifa Otu, Ruh Özü, Akçe ve TP.' },
    { id: 'adv_mid',   icon: '🏚️', name: 'Eski Kurgan',    baseMin: 15, hpRisk: 0.16, desc: 'Orta sefer: Ham Cevher, Altın Tozu, %35 Cevher.' },
    { id: 'adv_long',  icon: '🔥', name: 'Tamu Yarığı',    baseMin: 45, hpRisk: 0.25, desc: 'Uzun sefer: Bol Rün/Cevher, %55 Cevher, %25 Kutlu Takı!' }
  ];

  let activeCraftTab = 'potion';

  function fmtClock(ts) {
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function fmtRem(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}sa ${String(m).padStart(2, '0')}dk`;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function notifyScheduled(kind, title, durationMs, extraNote) {
    if (!global.__tgNotify || durationMs < 60000) return; // 1 dk altı spam yapmasın
    const endAt = Date.now() + durationMs;
    const mins = Math.max(1, Math.round(durationMs / 60000));
    const body = `Süre: ${mins} dk • Saat ${fmtClock(endAt)}'de burada ol!${extraNote ? ' ' + extraNote : ''}`;
    global.__tgNotify(kind, title, body);
  }

  function ensureTrvState(app) {
    if (!app || !app.state) return null;
    if (!app.state.trv) {
      app.state.trv = {
        res: { herb: 30, mana: 30, ore: 20, dust: 15 },
        fields: { herb: 1, mana: 1, ore: 1, dust: 1 },
        fieldQueue: null, // { key, targetLv, startAt, endAt }
        adventure: null,  // { id, name, icon, startAt, endAt, durMs }
        lastTs: Date.now()
      };
    }
    return app.state.trv;
  }

  function getResCap(app) {
    const depotLv = (app.state && app.state.bldgs && app.state.bldgs.depot) ? app.state.bldgs.depot : 1;
    return 200 + depotLv * 150;
  }

  function getHourlyRate(app, key) {
    const trv = ensureTrvState(app);
    const def = RES_DEFS.find(r => r.key === key);
    const lv = (trv.fields && trv.fields[key]) || 1;
    const kdBonus = 1 + ((app.state.resets || 0) * 0.08);
    return Math.round((def.baseRate + (lv - 1) * def.perLv) * kdBonus);
  }

  function accrueResources(app) {
    const trv = ensureTrvState(app);
    if (!trv) return;
    const now = Date.now();
    const dtSec = Math.max(0, (now - (trv.lastTs || now)) / 1000);
    if (dtSec < 1) return;
    const cap = getResCap(app);
    RES_DEFS.forEach(r => {
      const ratePerSec = getHourlyRate(app, r.key) / 3600;
      const cur = Number(trv.res[r.key]) || 0;
      trv.res[r.key] = Math.min(cap, cur + ratePerSec * dtSec);
    });
    trv.lastTs = now;

    // Alan yükseltme kuyruğu kontrolü
    if (trv.fieldQueue && now >= trv.fieldQueue.endAt) {
      const q = trv.fieldQueue;
      trv.fields[q.key] = q.targetLv;
      trv.fieldQueue = null;
      const def = RES_DEFS.find(r => r.key === q.key);
      app.addReport('win', `🌿 ${def.name} → Sv.${q.targetLv}`, `Saatlik ${def.short} üretimi +${getHourlyRate(app, q.key)}/sa oldu!`, 'mob_skeleton', [`[Oba] ${def.name} Sv.${q.targetLv} tamamlandı.`]);
      app.pushToast(`${def.name} Sv.${q.targetLv} tamamlandı!`, 'ok');
      app.save();
    }
  }

  function getFieldUpgradeCost(lv) {
    const zen = Math.round(3500 * Math.pow(1.42, lv - 1));
    const ore = Math.round(12 * Math.pow(1.35, lv - 1));
    const dust = Math.round(8 * Math.pow(1.32, lv - 1));
    return { zen, ore, dust };
  }

  function startFieldUpgrade(app, key) {
    const trv = ensureTrvState(app);
    if (trv.fieldQueue) return app.pushToast('Zaten yükselen bir kaynak alanı var!', 'warn');
    const lv = trv.fields[key] || 1;
    if (lv >= 15) return app.pushToast('Bu alan maksimum seviyede (Sv.15)!', 'info');
    const cost = getFieldUpgradeCost(lv);
    if (app.state.zen < cost.zen) return app.pushToast(`Yetersiz Akçe (${cost.zen.toLocaleString()})`, 'warn');
    if ((trv.res.ore || 0) < cost.ore) return app.pushToast(`Yetersiz Ham Cevher (${cost.ore})`, 'warn');
    if ((trv.res.dust || 0) < cost.dust) return app.pushToast(`Yetersiz Altın Tozu (${cost.dust})`, 'warn');

    app.state.zen -= cost.zen;
    trv.res.ore -= cost.ore;
    trv.res.dust -= cost.dust;

    const spd = Math.max(1, Number(app.state.rates?.speedMult) || 1);
    const durSec = Math.max(15, Math.round((30 + lv * 45) / spd));
    const now = Date.now();
    trv.fieldQueue = { key, targetLv: lv + 1, startAt: now, endAt: now + durSec * 1000 };

    const def = RES_DEFS.find(r => r.key === key);
    notifyScheduled('field_upg', `⛏️ ${def.name} Sv.${lv + 1} Başladı`, durSec * 1000, 'Üretim artışı seni bekliyor.');
    app.pushToast(`${def.name} yükseltmesi başladı (${fmtRem(durSec * 1000)})`, 'ok');
    app.save();
    renderAllTrvUI(app);
  }

  function craftRecipe(app, recipeId) {
    const trv = ensureTrvState(app);
    const rec = CRAFT_RECIPES.find(r => r.id === recipeId);
    if (!rec) return;
    for (const [k, need] of Object.entries(rec.cost)) {
      if ((trv.res[k] || 0) < need) {
        const nm = RES_DEFS.find(x => x.key === k)?.short || k;
        return app.pushToast(`Yetersiz ${nm} (Gerekli: ${need})`, 'warn');
      }
    }
    const isExc = rec.excChance ? (Math.random() < rec.excChance) : false;
    const item = app.makeItem(rec.itemId, {
      qty: rec.qty || 1,
      plus: 0,
      luck: isExc && Math.random() < 0.5,
      exc: isExc
    });
    if (!app.addItemToInv(item)) return app.pushToast('Çanta dolu (40/40)!', 'warn');

    for (const [k, need] of Object.entries(rec.cost)) {
      trv.res[k] -= need;
    }
    const label = app.fmtItem(item);
    app.addReport(isExc ? 'golden' : 'win', `⚒️ Üretildi: ${label}`, `Atölyede elementlerden işlendi.`, isExc ? 'mob_golden_dragon' : 'mob_skeleton', [`[Atölye] ${label} üretildi.`]);
    app.pushToast(`Üretildi: ${label}`, 'ok');
    app.save();
    app.renderAll();
    renderAllTrvUI(app);
  }

  function startAdventure(app, advId) {
    const trv = ensureTrvState(app);
    if (trv.adventure) return app.pushToast('Kahraman zaten bir macerada!', 'warn');
    const def = ADVENTURE_DEFS.find(a => a.id === advId);
    if (!def) return;
    const wingMult = app.getWingSpeedMult ? app.getWingSpeedMult() : 1;
    const spd = Math.max(1, Number(app.state.rates?.speedMult) || 1);
    const durMs = Math.max(20000, Math.round((def.baseMin * 60000) / (wingMult * spd)));
    const now = Date.now();
    trv.adventure = { id: def.id, name: def.name, icon: def.icon, startAt: now, endAt: now + durMs, durMs };

    notifyScheduled('hero_adv', `${def.icon} Kahraman Macerası: ${def.name}`, durMs, 'Ganimetini toplamayı unutma!');
    app.addReport('win', `${def.icon} Macera Başladı: ${def.name}`, `Tahmini dönüş: <strong>Saat ${fmtClock(now + durMs)}</strong> (${fmtRem(durMs)})`, 'mob_skeleton', [`[Macera] ${def.name} başlatıldı.`]);
    app.pushToast(`${def.name} başladı! Dönüş: ${fmtClock(now + durMs)}`, 'ok');
    app.save();
    renderAllTrvUI(app);
  }

  function claimAdventure(app) {
    const trv = ensureTrvState(app);
    const adv = trv.adventure;
    if (!adv || Date.now() < adv.endAt) return;
    const def = ADVENTURE_DEFS.find(a => a.id === adv.id) || ADVENTURE_DEFS[0];
    const lv = app.state.level || 1;
    const kd = app.state.resets || 0;
    const mult = def.id === 'adv_long' ? 5 : (def.id === 'adv_mid' ? 2.2 : 1);

    const gZen = Math.round((2800 + lv * 180) * mult * (1 + kd * 0.15));
    const gExp = Math.round((950 + lv * 140) * mult * (1 + kd * 0.15));
    const cap = getResCap(app);

    const gHerb = Math.round((12 + Math.random() * 14) * mult);
    const gMana = Math.round((10 + Math.random() * 14) * mult);
    const gOre  = Math.round((8 + Math.random() * 12) * mult);
    const gDust = Math.round((6 + Math.random() * 10) * mult);

    trv.res.herb = Math.min(cap, (trv.res.herb || 0) + gHerb);
    trv.res.mana = Math.min(cap, (trv.res.mana || 0) + gMana);
    trv.res.ore  = Math.min(cap, (trv.res.ore  || 0) + gOre);
    trv.res.dust = Math.min(cap, (trv.res.dust || 0) + gDust);

    app.state.zen += gZen;
    app.addExp(gExp);

    const hpLoss = Math.min(Math.max(0, app.state.hp - 10), Math.round(app.state.maxHp * def.hpRisk));
    app.state.hp = Math.max(10, app.state.hp - hpLoss);

    const drops = [];
    if ((def.id === 'adv_mid' && Math.random() < 0.35) || (def.id === 'adv_long' && Math.random() < 0.55)) {
      const jIds = ['jewel_bless', 'jewel_soul', 'jewel_life', 'jewel_chaos'];
      const j = app.makeItem(jIds[Math.floor(Math.random() * jIds.length)], { qty: 1 });
      if (app.addItemToInv(j)) drops.push(j.name);
    }
    if (def.id === 'adv_long' && Math.random() < 0.25) {
      const tIds = ['ring_ice', 'ring_poison', 'ring_fire', 'pendant_fire'];
      const t = app.makeItem(tIds[Math.floor(Math.random() * tIds.length)], { exc: true, luck: true });
      if (app.addItemToInv(t)) drops.push(app.fmtItem(t));
    }

    trv.adventure = null;
    const dropTxt = drops.length ? `<br>Nadir Ganimet: <strong class="exc">${drops.join(', ')}</strong>` : '';
    const summary = `+${gExp.toLocaleString()} TP • +${gZen.toLocaleString()} Akçe<br>🌿+${gHerb} 💧+${gMana} 💎+${gOre} ✨+${gDust}${dropTxt}`;
    app.addReport(drops.length ? 'golden' : 'win', `${def.icon} Macera Raporu: ${def.name}`, summary, drops.length ? 'mob_golden_dragon' : 'mob_skeleton', [`[Macera] ${def.name} tamamlandı.`]);
    app.pushToast(`${def.name} ganimeti toplandı!`, 'ok');
    app.save();
    app.renderAll();
    renderAllTrvUI(app);
  }

  /* ==================== UI ENJEKSİYON & RENDER ==================== */
  function ensureContainers() {
    // 1. Üst Kaynak Çubuğu (Body başına, header sonrasına)
    if (!document.getElementById('trvResBar')) {
      const hdr = document.querySelector('header') || document.querySelector('.top-hud') || document.body.firstElementChild;
      const bar = document.createElement('div');
      bar.id = 'trvResBar';
      bar.className = 'trv-res-bar';
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
      else document.body.prepend(bar);
    }
    // 2. Süreli Kahraman Macerası Paneli (tabSefer içine, afkPanelWrap üstüne)
    const afkWrap = document.getElementById('afkPanelWrap');
    if (afkWrap && !document.getElementById('trvAdvPanel')) {
      const advDiv = document.createElement('div');
      advDiv.id = 'trvAdvPanel';
      afkWrap.parentNode.insertBefore(advDiv, afkWrap);
    }
    // 3. Oba Kaynak Alanları + Simya/Kuyumcu Atölyesi (kPane_hq içine)
    const hqPane = document.getElementById('kPane_hq');
    if (hqPane && !document.getElementById('trvVillageModules')) {
      const vDiv = document.createElement('div');
      vDiv.id = 'trvVillageModules';
      vDiv.style.display = 'flex';
      vDiv.style.flexDirection = 'column';
      vDiv.style.gap = '8px';
      vDiv.style.marginTop = '8px';
      hqPane.appendChild(vDiv);
    }
  }

  function renderAllTrvUI(app) {
    if (!app || !app.state) return;
    ensureContainers();
    const trv = ensureTrvState(app);
    const cap = getResCap(app);
    const now = Date.now();

    // 1. Üst Kaynak Çubuğu
    const bar = document.getElementById('trvResBar');
    if (bar) {
      bar.innerHTML = RES_DEFS.map(r => {
        const val = Math.floor(trv.res[r.key] || 0);
        const rate = getHourlyRate(app, r.key);
        const pct = Math.min(100, Math.round((val / cap) * 100));
        return `<div class="trv-res-chip" data-trv-jump="koy" title="${r.short}: ${val}/${cap} (+${rate}/sa)">
          <div class="trv-res-top"><span>${r.icon}</span><span>${val}</span></div>
          <div class="trv-res-rate">+${rate}/sa</div>
          <div class="trv-res-mini-bar"><div class="trv-res-mini-fill" style="width:${pct}%"></div></div>
        </div>`;
      }).join('');
      bar.querySelectorAll('[data-trv-jump]').forEach(el => {
        el.onclick = () => app.setTab('koy');
      });
    }

    // 2. Süreli Kahraman Macerası Paneli
    const advEl = document.getElementById('trvAdvPanel');
    if (advEl) {
      const adv = trv.adventure;
      let inner = '';
      if (adv) {
        const rem = Math.max(0, adv.endAt - now);
        const done = rem <= 0;
        const pct = Math.min(100, Math.round(((now - adv.startAt) / Math.max(1, adv.durMs)) * 100));
        inner = `<div class="trv-adv-active">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:900;">
            <span>${adv.icon} ${adv.name}</span>
            <span class="${done ? 'exc' : 'gold'}">${done ? '✔ TAMAMLANDI' : ('⏱ ' + fmtRem(rem) + ' (Saat ' + fmtClock(adv.endAt) + ')')}</span>
          </div>
          <div class="exp-prog-wrap"><div class="exp-prog-fill" style="width:${pct}%"></div><div class="exp-prog-pct">${pct}%</div></div>
          ${done
            ? `<button class="g-btn gold-cta full" id="btnTrvClaimAdv">🎁 Macerayı Tamamla &amp; Raporu Aç</button>`
            : `<div class="muted" style="font-size:9.5px;text-align:center;">Oyunu kapatsan da süre akar. Saat <strong>${fmtClock(adv.endAt)}</strong>'de dönüp toplayabilirsin.</div>`}
        </div>`;
      } else {
        const wingMult = app.getWingSpeedMult ? app.getWingSpeedMult() : 1;
        inner = `<div class="trv-adv-grid">` + ADVENTURE_DEFS.map(a => {
          const effMin = Math.max(1, Math.round(a.baseMin / wingMult));
          return `<div class="trv-adv-card">
            <div>
              <h4>${a.icon} ${a.name}</h4>
              <div class="gold" style="font-size:10px;margin:2px 0;">⏳ ${effMin} dk</div>
              <div class="trv-adv-desc">${a.desc}</div>
            </div>
            <button class="g-btn sm gold-cta full" data-start-adv="${a.id}">Gönder</button>
          </div>`;
        }).join('') + `</div>`;
      }
      advEl.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;">
        <div class="panel-head"><span>🧭 KAHRAMAN MACERASI (Tıkla &amp; Bekle)</span><small>Kanat Hızı: ${app.getWingSpeedMult ? app.getWingSpeedMult() : 1}x</small></div>
        ${inner}
      </div>`;
      if (document.getElementById('btnTrvClaimAdv')) {
        document.getElementById('btnTrvClaimAdv').onclick = () => claimAdventure(app);
      }
      advEl.querySelectorAll('[data-start-adv]').forEach(btn => {
        btn.onclick = () => startAdventure(app, btn.dataset.startAdv);
      });
    }

    // 3. Oba Kaynak Alanları + Simya/Kuyumcu Atölyesi
    const vEl = document.getElementById('trvVillageModules');
    if (vEl) {
      const fq = trv.fieldQueue;
      const fieldsHtml = RES_DEFS.map(r => {
        const lv = trv.fields[r.key] || 1;
        const rate = getHourlyRate(app, r.key);
        const cost = getFieldUpgradeCost(lv);
        const isUpgrading = fq && fq.key === r.key;
        const remTxt = isUpgrading ? `⏱ ${fmtRem(fq.endAt - now)}` : (lv >= 15 ? 'MAX' : `Sv.${lv + 1}`);
        return `<div class="trv-field-card">
          <div class="trv-field-head">
            <span class="trv-field-name">${r.icon} ${r.name}</span>
            <span class="trv-field-badge">Sv.${lv}</span>
          </div>
          <div class="trv-field-meta">Üretim: <strong class="exc">+${rate}/sa</strong> • Depo: ${Math.floor(trv.res[r.key] || 0)}/${cap}</div>
          <div class="trv-field-meta" style="font-size:8.5px;">Bedel: ${cost.zen.toLocaleString()} Akçe • 💎${cost.ore} • ✨${cost.dust}</div>
          <button class="g-btn sm ${isUpgrading ? '' : 'gold-cta'} full" data-upg-field="${r.key}" ${fq || lv >= 15 ? 'disabled' : ''}>${isUpgrading ? remTxt : (lv >= 15 ? '★ MAX' : `⬆️ Yükselt (${remTxt})`)}</button>
        </div>`;
      }).join('');

      const filteredRecipes = CRAFT_RECIPES.filter(r => r.cat === activeCraftTab);
      const recipesHtml = filteredRecipes.map(rec => {
        const costStr = Object.entries(rec.cost).map(([k, v]) => {
          const def = RES_DEFS.find(x => x.key === k);
          const have = Math.floor(trv.res[k] || 0);
          return `<span class="${have >= v ? 'exc' : 'red'}">${def.icon}${v}</span>`;
        }).join(' • ');
        const canCraft = Object.entries(rec.cost).every(([k, v]) => (trv.res[k] || 0) >= v);
        return `<div class="trv-craft-row">
          <div class="trv-craft-info">
            <div class="trv-craft-title">${rec.title}</div>
            <div class="trv-craft-cost">${costStr} <span class="muted">(${rec.note})</span></div>
          </div>
          <button class="g-btn sm ${canCraft ? 'gold-cta' : ''}" data-craft-rec="${rec.id}" ${canCraft ? '' : 'disabled'}>Üret</button>
        </div>`;
      }).join('');

      vEl.innerHTML = `
        <div class="ornate-panel">
          <div class="panel-head"><span>⛏️ OBA KAYNAK ALANLARI (Element &amp; Cevher)</span><small>Depo Tavanı: ${cap}</small></div>
          <div class="trv-fields-grid">${fieldsHtml}</div>
        </div>
        <div class="ornate-panel">
          <div class="panel-head"><span>⚗️ SİMYA &amp; KUYUMCU ATÖLYESİ</span><small>Elementlerden Üret</small></div>
          <div class="trv-craft-tabs">
            <button class="tab-pill ${activeCraftTab === 'potion' ? 'active' : ''}" data-ctab="potion" style="flex:1;">🧪 İksir</button>
            <button class="tab-pill ${activeCraftTab === 'jewel' ? 'active' : ''}" data-ctab="jewel" style="flex:1;">💎 Cevher</button>
            <button class="tab-pill ${activeCraftTab === 'jewelry' ? 'active' : ''}" data-ctab="jewelry" style="flex:1;">💍 Takı</button>
          </div>
          <div class="trv-craft-list">${recipesHtml}</div>
        </div>
      `;

      vEl.querySelectorAll('[data-upg-field]').forEach(btn => {
        btn.onclick = () => startFieldUpgrade(app, btn.dataset.upgField);
      });
      vEl.querySelectorAll('[data-ctab]').forEach(btn => {
        btn.onclick = () => { activeCraftTab = btn.dataset.ctab; renderAllTrvUI(app); };
      });
      vEl.querySelectorAll('[data-craft-rec]').forEach(btn => {
        btn.onclick = () => craftRecipe(app, btn.dataset.craftRec);
      });
    }
  }

  /* ==================== MEVCUT OYUNA KANCALAMA (HOOK) ==================== */
  function attachToGame() {
    const app = global.muApp;
    if (!app) {
      setTimeout(attachToGame, 250);
      return;
    }

    // 1. Nöbet başlatıldığında "Saat XX:XX'de burada ol" Telegram ajanda bildirimi
    const origToggleAfk = app.toggleAfkMode.bind(app);
    app.toggleAfkMode = function () {
      const wasActive = Boolean(this.state && this.state.afk && this.state.afk.active);
      origToggleAfk();
      if (!wasActive && this.state && this.state.afk && this.state.afk.active) {
        const mins = Math.min(60, this.state.afk.budgetMin || 0);
        if (mins >= 1) {
          const mpObj = (typeof MAPS !== 'undefined' && Array.isArray(MAPS)) ? MAPS.find(m => m.id === this.state.currentMapId) : null;
          notifyScheduled('afk_start', `🌙 Nöbet Başladı (${mpObj ? mpObj.name : this.state.currentMapId})`, mins * 60000, 'Ganimetini toplamayı unutma!');
        }
      }
    };

    // 2. Kervan gönderildiğinde 1 dk+ ise Telegram ajanda bildirimi
    const origSendCaravan = app.sendCaravan.bind(app);
    app.sendCaravan = function (desc, zenCost, payloadObj) {
      const prevLen = (this.state && this.state.caravans) ? this.state.caravans.length : 0;
      origSendCaravan(desc, zenCost, payloadObj);
      if (this.state && this.state.caravans && this.state.caravans.length > prevLen) {
        const last = this.state.caravans[this.state.caravans.length - 1];
        if (last && last.durMs >= 60000) {
          notifyScheduled('caravan_start', `🐎 Kervan Yola Çıktı: ${desc}`, last.durMs, 'Teslimat raporunu kontrol et.');
        }
      }
    };

    // 3. renderAll kancası
    const origRenderAll = app.renderAll.bind(app);
    app.renderAll = function () {
      origRenderAll();
      accrueResources(this);
      renderAllTrvUI(this);
    };

    // 4. Canlı 1 sn döngü
    setInterval(() => {
      if (!app.state) return;
      accrueResources(app);
      renderAllTrvUI(app);
    }, 1000);

    if (app.state) {
      accrueResources(app);
      renderAllTrvUI(app);
    }
  }

  global.addEventListener('DOMContentLoaded', attachToGame);
})(window);
