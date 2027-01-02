/* ==========================================================================
   MU ONLINE 97d — ELEMENT MADENCİLİĞİ, SİMYA/KUYUMCU, KEŞİF & DOM EŞİTLEYİCİ
   ========================================================================== */
(function (global) {
  const RES_DEFS = [
    { key: 'herb', icon: '🌿', name: 'Lorencia Şifa Bahçesi', short: 'Şifa Otu',   baseRate: 18, perLv: 14 },
    { key: 'mana', icon: '💧', name: 'Noria Mana Pınarı',     short: 'Mana Özü',   baseRate: 16, perLv: 13 },
    { key: 'ore',  icon: '💎', name: 'Devias Cevher Madeni',  short: 'Ham Cevher', baseRate: 10, perLv: 9  },
    { key: 'dust', icon: '✨', name: 'Kanturu Rün Damarı',    short: 'Rün Tozu',   baseRate: 8,  perLv: 7  }
  ];

  const CRAFT_RECIPES = [
    // İksir & Scroll
    { id: 'c_pot_hp',  cat: 'potion',  title: 'Health Potion x5',       itemId: 'pot_hp',       qty: 5, cost: { herb: 20 },                 note: 'Savaşta otomatik HP yeniler.' },
    { id: 'c_pot_mp',  cat: 'potion',  title: 'Mana Potion x5',         itemId: 'pot_mp',       qty: 5, cost: { mana: 20 },                 note: 'Skill kullanımı için MP yeniler.' },
    { id: 'c_tp_scr',  cat: 'potion',  title: 'Town Portal Scroll x1',  itemId: 'tp_scroll',    qty: 1, cost: { mana: 35, dust: 15 },       note: 'Haritada pususuz anında ışınlar.' },
    { id: 'c_afk_scr', cat: 'potion',  title: 'AFK Training Scroll x1', itemId: 'afk_scroll',   qty: 1, cost: { herb: 30, mana: 30, dust: 20 }, note: 'AFK süresine +15 dk ekler.' },
    // Jewel İşleme
    { id: 'c_j_bless', cat: 'jewel',   title: 'Jewel of Bless x1',      itemId: 'jewel_bless',  qty: 1, cost: { ore: 55 },                  note: '+6 seviyesine kadar %100 yükseltir.' },
    { id: 'c_j_life',  cat: 'jewel',   title: 'Jewel of Life x1',       itemId: 'jewel_life',   qty: 1, cost: { ore: 75, herb: 35 },        note: 'Ekipmana +4 Option basar.' },
    { id: 'c_j_soul',  cat: 'jewel',   title: 'Jewel of Soul x1',       itemId: 'jewel_soul',   qty: 1, cost: { ore: 85, mana: 25 },        note: '+6’dan +9’a yükseltir.' },
    { id: 'c_j_chaos', cat: 'jewel',   title: 'Jewel of Chaos x1',      itemId: 'jewel_chaos',  qty: 1, cost: { ore: 110, dust: 45 },       note: 'Chaos Goblin +10/+11 ve Kanat.' },
    // Kuyumcu (Yüzük & Kolye)
    { id: 'c_r_ice',   cat: 'jewelry', title: 'Ring of Ice',            itemId: 'ring_ice',     qty: 1, cost: { dust: 120, ore: 40 },       excChance: 0.35, note: 'Ice Res + %35 Exc şansı!' },
    { id: 'c_p_fire',  cat: 'jewelry', title: 'Pendant of Fire',        itemId: 'pendant_fire', qty: 1, cost: { dust: 150, ore: 50 },       excChance: 0.35, note: '+5% Damage + %35 Exc şansı!' },
    { id: 'c_r_pois',  cat: 'jewelry', title: 'Ring of Poison',         itemId: 'ring_poison',  qty: 1, cost: { dust: 200, ore: 65 },       excChance: 0.40, note: 'Poison Res + %40 Exc şansı!' },
    { id: 'c_r_fire',  cat: 'jewelry', title: 'Ring of Fire',           itemId: 'ring_fire',    qty: 1, cost: { dust: 280, ore: 90 },       excChance: 0.45, note: 'Yüksek Def + %45 Exc şansı!' }
  ];

  const ADVENTURE_DEFS = [
    { id: 'adv_short', icon: '🏰', name: 'Blood Castle Keşfi', baseMin: 5,  hpRisk: 0.08, desc: 'Hızlı sefer: Şifa Otu, Mana Özü, Zen ve EXP.' },
    { id: 'adv_mid',   icon: '⚔️', name: 'Devil Square İzleri',baseMin: 15, hpRisk: 0.16, desc: 'Orta sefer: Ham Cevher, Rün Tozu, %35 Jewel.' },
    { id: 'adv_long',  icon: '🌀', name: 'Kalima Yarığı',      baseMin: 45, hpRisk: 0.25, desc: 'Uzun sefer: Bol Cevher/Rün, %55 Jewel, %25 Exc Takı!' }
  ];

  const STATIC_TEXT_MAP = [
    ['Kıdem RPG', 'MU Online 97d'],
    ['Ötüken\'e Dön', 'Lorencia\'ya Dön'],
    ['Ötüken', 'Lorencia'],
    ['DİVAN • HAKİMİYET & KUZGUN', 'LORENCIA KONSEYİ • DARK RAVEN'],
    ['Tahmini Kuzgun Süresi', 'Dark Raven Süresi'],
    ['Kuzgunlar karargahta hazır.', 'Dark Raven birliği Lorencia\'da hazır.'],
    ['Kuzgun Sal', 'Dark Raven Sal'],
    ['Kuzgun', 'Dark Raven'],
    ['DİVAN', 'KONSEY'],
    ['TEKİL ELÇİ KUYRUĞU', 'LORENCIA ELÇİ KUYRUĞU'],
    ['Ak Sakallı Elçi', 'Lorencia Habercisi'],
    ['KÖY/HARİTA', 'LORENCIA/HARİTA'],
    ['TURAN & ÖTÜKEN DİYARI', 'MU KITA HARİTASI'],
    ['Kıdem', 'Reset'],
    ['Akçe', 'Zen']
  ];

  let activeCraftTab = 'potion';

  function syncMuDomLabels() {
    if (document.title && document.title.includes('Kıdem')) {
      document.title = 'MU Online 97d • Idle Commander';
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const p = node.parentNode;
      if (!p || p.tagName === 'SCRIPT' || p.tagName === 'STYLE') continue;
      let txt = node.nodeValue;
      if (!txt || !txt.trim()) continue;
      let changed = false;
      for (const [from, to] of STATIC_TEXT_MAP) {
        if (txt.includes(from)) {
          txt = txt.split(from).join(to);
          changed = true;
        }
      }
      if (txt.trim() === 'CAN') { txt = 'HP'; changed = true; }
      if (txt.trim() === 'RUH') { txt = 'MP'; changed = true; }
      if (changed) node.nodeValue = txt;
    }
  }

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
    if (!global.__tgNotify || durationMs < 60000) return;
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
        fieldQueue: null,
        adventure: null,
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
    const rrBonus = 1 + ((app.state.resets || 0) * 0.08);
    return Math.round((def.baseRate + (lv - 1) * def.perLv) * rrBonus);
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
      trv.res[r.key] = Math.min(cap, (Number(trv.res[r.key]) || 0) + ratePerSec * dtSec);
    });
    trv.lastTs = now;

    if (trv.fieldQueue && now >= trv.fieldQueue.endAt) {
      const q = trv.fieldQueue;
      trv.fields[q.key] = q.targetLv;
      trv.fieldQueue = null;
      const def = RES_DEFS.find(r => r.key === q.key);
      app.addReport('win', `${def.icon} ${def.name} → Lv.${q.targetLv}`, `Saatlik ${def.short} üretimi +${getHourlyRate(app, q.key)}/sa oldu!`, 'mob_skeleton', [`[Maden] ${def.name} Lv.${q.targetLv}`]);
      app.pushToast(`${def.name} Lv.${q.targetLv} tamamlandı!`, 'ok');
      app.save();
    }
  }

  function getFieldUpgradeCost(lv) {
    return {
      zen:  Math.round(3500 * Math.pow(1.42, lv - 1)),
      ore:  Math.round(12 * Math.pow(1.35, lv - 1)),
      dust: Math.round(8 * Math.pow(1.32, lv - 1))
    };
  }

  function startFieldUpgrade(app, key) {
    const trv = ensureTrvState(app);
    if (trv.fieldQueue) return app.pushToast('Zaten yükselen bir kaynak alanı var!', 'warn');
    const lv = trv.fields[key] || 1;
    if (lv >= 15) return app.pushToast('Maksimum seviye (Lv.15)!', 'info');
    const cost = getFieldUpgradeCost(lv);
    if (app.state.zen < cost.zen) return app.pushToast(`Yetersiz Zen (${cost.zen.toLocaleString()})`, 'warn');
    if ((trv.res.ore || 0) < cost.ore) return app.pushToast(`Yetersiz Ham Cevher (${cost.ore})`, 'warn');
    if ((trv.res.dust || 0) < cost.dust) return app.pushToast(`Yetersiz Rün Tozu (${cost.dust})`, 'warn');

    app.state.zen -= cost.zen;
    trv.res.ore -= cost.ore;
    trv.res.dust -= cost.dust;

    const spd = Math.max(1, Number(app.state.rates?.speedMult) || 1);
    const durSec = Math.max(15, Math.round((30 + lv * 45) / spd));
    const now = Date.now();
    trv.fieldQueue = { key, targetLv: lv + 1, startAt: now, endAt: now + durSec * 1000 };

    const def = RES_DEFS.find(r => r.key === key);
    notifyScheduled('field_upg', `${def.icon} ${def.name} Lv.${lv + 1} Başladı`, durSec * 1000, 'Üretim artışı seni bekliyor.');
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

    for (const [k, need] of Object.entries(rec.cost)) trv.res[k] -= need;
    const label = app.fmtItem(item);
    app.addReport(isExc ? 'golden' : 'win', `⚒️ Üretildi: ${label}`, 'MU Atölyesinde elementlerden işlendi.', isExc ? 'mob_golden_dragon' : 'mob_skeleton', [`[Atölye] ${label}`]);
    app.pushToast(`Üretildi: ${label}`, 'ok');
    app.save();
    app.renderAll();
    renderAllTrvUI(app);
  }

  function startAdventure(app, advId) {
    const trv = ensureTrvState(app);
    if (trv.adventure) return app.pushToast('Kahraman zaten bir keşif seferinde!', 'warn');
    const def = ADVENTURE_DEFS.find(a => a.id === advId);
    if (!def) return;
    const wingMult = app.getWingSpeedMult ? app.getWingSpeedMult() : 1;
    const spd = Math.max(1, Number(app.state.rates?.speedMult) || 1);
    const durMs = Math.max(20000, Math.round((def.baseMin * 60000) / (wingMult * spd)));
    const now = Date.now();
    trv.adventure = { id: def.id, name: def.name, icon: def.icon, startAt: now, endAt: now + durMs, durMs };

    notifyScheduled('hero_adv', `${def.icon} ${def.name} Başladı`, durMs, 'Ganimetini toplamayı unutma!');
    app.addReport('win', `${def.icon} Keşif Başladı: ${def.name}`, `Tahmini dönüş: <strong>Saat ${fmtClock(now + durMs)}</strong> (${fmtRem(durMs)})`, 'mob_skeleton', [`[Keşif] ${def.name} başlatıldı.`]);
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
    const rr = app.state.resets || 0;
    const mult = def.id === 'adv_long' ? 5 : (def.id === 'adv_mid' ? 2.2 : 1);

    const gZen = Math.round((4500 + lv * 220) * mult * (1 + rr * 0.15));
    const gExp = Math.round((2200 + lv * 350) * mult * (1 + rr * 0.15));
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
    const summary = `+${gExp.toLocaleString()} EXP • +${gZen.toLocaleString()} Zen<br>🌿+${gHerb} 💧+${gMana} 💎+${gOre} ✨+${gDust}${dropTxt}`;
    app.addReport(drops.length ? 'golden' : 'win', `${def.icon} Keşif Raporu: ${def.name}`, summary, drops.length ? 'mob_golden_dragon' : 'mob_skeleton', [`[Keşif] ${def.name} tamamlandı.`]);
    app.pushToast(`${def.name} ganimeti toplandı!`, 'ok');
    app.save();
    app.renderAll();
    renderAllTrvUI(app);
  }

  function ensureContainers() {
    if (!document.getElementById('trvResBar')) {
      const hdr = document.querySelector('header') || document.querySelector('.top-hud') || document.body.firstElementChild;
      const bar = document.createElement('div');
      bar.id = 'trvResBar';
      bar.className = 'trv-res-bar';
      if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
      else document.body.prepend(bar);
    }
    const afkWrap = document.getElementById('afkPanelWrap');
    if (afkWrap && !document.getElementById('trvAdvPanel')) {
      const advDiv = document.createElement('div');
      advDiv.id = 'trvAdvPanel';
      afkWrap.parentNode.insertBefore(advDiv, afkWrap);
    }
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
            <span class="gold">${adv.icon} ${adv.name}</span>
            <span class="${done ? 'exc' : 'gold'}">${done ? '✔ TAMAMLANDI' : ('⏱ ' + fmtRem(rem) + ' (Saat ' + fmtClock(adv.endAt) + ')')}</span>
          </div>
          <div class="exp-prog-wrap"><div class="exp-prog-fill" style="width:${pct}%"></div><div class="exp-prog-pct">${pct}%</div></div>
          ${done
            ? `<button class="g-btn gold-cta full" id="btnTrvClaimAdv">🎁 Keşfi Tamamla &amp; Raporu Aç</button>`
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
        <div class="panel-head"><span>🧭 MU KEŞİF SEFERLERİ (Tıkla &amp; Bekle)</span><small>Kanat Hızı: ${app.getWingSpeedMult ? app.getWingSpeedMult() : 1}x</small></div>
        ${inner}
      </div>`;
      if (document.getElementById('btnTrvClaimAdv')) {
        document.getElementById('btnTrvClaimAdv').onclick = () => claimAdventure(app);
      }
      advEl.querySelectorAll('[data-start-adv]').forEach(btn => {
        btn.onclick = () => startAdventure(app, btn.dataset.startAdv);
      });
    }

    const vEl = document.getElementById('trvVillageModules');
    if (vEl) {
      const fq = trv.fieldQueue;
      const fieldsHtml = RES_DEFS.map(r => {
        const lv = trv.fields[r.key] || 1;
        const rate = getHourlyRate(app, r.key);
        const cost = getFieldUpgradeCost(lv);
        const isUpgrading = fq && fq.key === r.key;
        const remTxt = isUpgrading ? ('⏱ ' + fmtRem(fq.endAt - now)) : (lv >= 15 ? 'MAX' : ('Lv.' + (lv + 1)));
        return `<div class="trv-field-card">
          <div class="trv-field-head">
            <span class="trv-field-name">${r.icon} ${r.name}</span>
            <span class="trv-field-badge">Lv.${lv}</span>
          </div>
          <div class="trv-field-meta">Üretim: <strong class="exc">+${rate}/sa</strong> • Vault: ${Math.floor(trv.res[r.key] || 0)}/${cap}</div>
          <div class="trv-field-meta" style="font-size:8.5px;">Bedel: ${cost.zen.toLocaleString()} Zen • 💎${cost.ore} • ✨${cost.dust}</div>
          <button class="g-btn sm ${isUpgrading ? '' : 'gold-cta'} full" data-upg-field="${r.key}" ${fq || lv >= 15 ? 'disabled' : ''}>${isUpgrading ? remTxt : (lv >= 15 ? '★ MAX' : '⬆️ Yükselt (' + remTxt + ')')}</button>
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
          <div class="panel-head"><span>⛏️ MU ELEMENT &amp; CEVHER ALANLARI</span><small>Vault Tavanı: ${cap}</small></div>
          <div class="trv-fields-grid">${fieldsHtml}</div>
        </div>
        <div class="ornate-panel">
          <div class="panel-head"><span>⚗️ SİMYA &amp; KUYUMCU ATÖLYESİ</span><small>Elementlerden Üret</small></div>
          <div class="trv-craft-tabs">
            <button class="tab-pill ${activeCraftTab === 'potion' ? 'active' : ''}" data-ctab="potion" style="flex:1;">İksir</button>
            <button class="tab-pill ${activeCraftTab === 'jewel' ? 'active' : ''}" data-ctab="jewel" style="flex:1;">Jewel</button>
            <button class="tab-pill ${activeCraftTab === 'jewelry' ? 'active' : ''}" data-ctab="jewelry" style="flex:1;">Takı</button>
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

  function attachToGame() {
    syncMuDomLabels();
    const app = global.muApp;
    if (!app) {
      setTimeout(attachToGame, 250);
      return;
    }

    const origToggleAfk = app.toggleAfkMode.bind(app);
    app.toggleAfkMode = function () {
      const wasActive = Boolean(this.state && this.state.afk && this.state.afk.active);
      origToggleAfk();
      if (!wasActive && this.state && this.state.afk && this.state.afk.active) {
        const mins = Math.min(60, this.state.afk.budgetMin || 0);
        if (mins >= 1) {
          const mpObj = (typeof MAPS !== 'undefined' && Array.isArray(MAPS)) ? MAPS.find(m => m.id === this.state.currentMapId) : null;
          notifyScheduled('afk_start', `🌙 AFK Başladı (${mpObj ? mpObj.name : this.state.currentMapId})`, mins * 60000, 'Ganimetini toplamayı unutma!');
        }
      }
    };

    const origSendCaravan = app.sendCaravan.bind(app);
    app.sendCaravan = function (desc, zenCost, payloadObj) {
      const prevLen = (this.state && this.state.caravans) ? this.state.caravans.length : 0;
      origSendCaravan(desc, zenCost, payloadObj);
      if (this.state && this.state.caravans && this.state.caravans.length > prevLen) {
        const last = this.state.caravans[this.state.caravans.length - 1];
        if (last && last.durMs >= 60000) {
          notifyScheduled('caravan_start', `🐎 Lorencia Kervanı: ${desc}`, last.durMs, 'Teslimat raporunu kontrol et.');
        }
      }
    };

    const origRenderAll = app.renderAll.bind(app);
    app.renderAll = function () {
      origRenderAll();
      accrueResources(this);
      renderAllTrvUI(this);
      syncMuDomLabels();
    };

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
