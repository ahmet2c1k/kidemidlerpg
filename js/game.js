const ITEM_SPRITES = {};

const MOB_BETIMLEME = {
  'Spider': { sym: '', desc: 'Lorencia kapılarının dışında dolaşan zehirli bozkır örümceği.' },
  'Budge Dragon': { sym: '', desc: 'Lorencia ovalarında alev kıvılcımları saçan genç ejderha.' },
  'Hound': { sym: '', desc: 'Kızıl gözlü, hızlı saldıran vahşi Lorencia av köpeği.' },
  'Bull Fighter': { sym: '', desc: 'Ağır baltasıyla Lorencia kuzeyini tutan öfkeli boğa savaşçı.' },
  'Lich': { sym: '', desc: 'Karanlık alev büyüleri savuran ölümsüz büyücü.' },
  'Giant': { sym: '', desc: 'Devasa baltasıyla yeri sarsan Lorencia devi.' },
  'Skeleton Warrior': { sym: '', desc: 'Eski mezarlıklardan kalkmış, kılıç ve kalkanlı iskelet savaşçı.' },
  'Skeleton Archer': { sym: '', desc: 'Uzak mesafeden kemik oklar yağdıran lanetli okçu.' },
  'Elite Bull Fighter': { sym: '', desc: 'Zırhlı derisi ve güçlü baltasıyla deneyimli boğa savaşçı.' },
  'Goblin': { sym: '', desc: 'Noria ormanlarında pusuya yatan kurnaz ve çevik yaratık.' },
  'Chain Scorpion': { sym: '', desc: 'Zehirli kuyruğuyla Noria patikalarını tehdit eden dev akrep.' },
  'Beetle Monster': { sym: '', desc: 'Sert kabuğuyla darbelere direnen orman böceği devi.' },
  'Stone Golem': { sym: '', desc: 'Kadim taşlardan can bulmuş ağır ve dayanıklı Noria golemi.' },
  'Ice Monster': { sym: '', desc: 'Devias karlarının altından saldıran dondurucu buz yaratığı.' },
  'Assassin': { sym: '', desc: 'Tipide gölge gibi yaklaşan çift hançerli soğuk suikastçı.' },
  'Yeti': { sym: '', desc: 'Devias dağ geçitlerinin korkulan beyaz kürklü devi.' },
  'Elite Yeti': { sym: '', desc: 'Buz gürzüyle geçidi kapatan lider Devias yetisi.' },
  'Ice Queen': { sym: '', desc: 'Dondurucu fırtınalar çağıran Devias Kalesi hükümdarı.' },
  'Frost Knight': { sym: '', desc: 'Donmuş zırhı içinde acımasızca saldıran buzul şövalyesi.' },
  'Larva': { sym: '', desc: 'Dungeon koridorlarında sürüyle gezen zehirli mahzen yaratığı.' },
  'Cyclops': { sym: '', desc: 'Tek gözlü, ağır gürzlü kadim zindan canavarı.' },
  'Dark Knight Mob': { sym: '', desc: 'Dungeon derinliklerinde kara zırhıyla nöbet tutan lanetli şövalye.' },
  'Gorgon': { sym: '', desc: 'Dungeon 3 efendisi; zehirli bakışlarıyla avını taş keser.' },
  'Bahamut': { sym: '', desc: 'Atlans sularında süzülen pullu deniz canavarı.' },
  'Vepar': { sym: '', desc: 'Üç dişli mızrağıyla akıntılara hükmeden su ruhu.' },
  'Silver Valkyrie': { sym: '', desc: 'Atlans derinliklerinde parıldayan zırhlı hızlı savaşçı.' },
  'Great Bahamut': { sym: '', desc: 'Atlans çukurunun kadim çok başlı deniz ejderi.' },
  'Poison Shadow': { sym: '', desc: 'Lost Tower katlarında zehirli sis yayan gölge varlık.' },
  'Cursed Wizard': { sym: '', desc: 'Yasak büyüler kullanan lanetli kule büyücüsü.' },
  'Death Knight': { sym: '', desc: 'Alevli kılıcıyla Lost Tower üst katlarını koruyan ölüm şövalyesi.' },
  'Balrog': { sym: '', desc: 'Lost Tower 7 efendisi; alev kırbacıyla zirveyi yakar.' },
  'Mutant': { sym: '', desc: 'Tarkan çöllerinde kavrulmuş kemik zırhlı vahşi avcı.' },
  'Bloody Wolf': { sym: '', desc: 'Tarkan kum fırtınalarında sürüyle saldıran kızıl kurt.' },
  'Beam Knight': { sym: '', desc: 'Işın mızrağıyla çöl geçitlerini tutan elit muhafız.' },
  'Tantallos': { sym: '', desc: 'Tarkan 2 efendisi; tek darbesiyle kumları savuran dev savaşçı.' },
  'Golden Budge Dragon': { sym: '', desc: 'Altın pulları parlayan, Box of Kundun +1 taşıyan efsanevi ejderha.' },
  'Golden Goblin': { sym: '', desc: 'Altın zırhlı kurnaz goblin; nadir Box of Kundun +1 koruyucusu.' },
  'Golden Titan': { sym: '', desc: 'Devias karlarında parlayan dev altın titan; Box of Kundun +2 düşürür.' },
  'Golden Soldier': { sym: '', desc: 'Altın zırhlı elit muhafız; güçlü savunmasıyla zorlu bir rakip.' },
  'Golden Dragon': { sym: '', desc: 'Kıtayı titreten efsanevi Altın Ejderha; Box of Kundun +3 düşürür.' },
  'Golden Lizard King': { sym: '', desc: 'Atlans sularının altın kralı; Box of Kundun +4 hazinesini taşır.' },
  'Golden Vepar': { sym: '', desc: 'Derin suların altın mızraklı koruyucusu; Box of Kundun +4 düşürür.' },
  'Golden Wheel': { sym: '', desc: 'Lost Tower katlarında alev saçarak dönen altın çark; Box of Kundun +4/+5 düşürür.' },
  'Golden Tantallos': { sym: '', desc: 'Tarkan çölünün yenilmez altın lordu; Box of Kundun +5 düşürür.' },
  'White Wizard': { sym: '', desc: 'Lorencia ve Noria kıyılarına saldıran kadim Ak Büyücü!' },
  'Red Dragon': { sym: '', desc: 'Gökyüzünü kızıla boyayan efsanevi Kızıl Ejderha!' },
  'Lord Kundun': { sym: '', desc: 'MU kıtasının karanlık hükümdarı; en yüksek Excellent ödülleri taşır!' },
  'Kundun Tower Guardian': { sym: '', desc: 'Kalima Kulesi geçidini tutan, her katta güçlenen kadim muhafız.' }
};

const OUEXPOST_MAX_LV = 20;
const DOCTRINES = [
  { id:'caravan', name:'Lorencia Tüccar Loncası', desc:'Kervan baskın riski -%15, Karakol Zen Haracı +%15' },
  { id:'hunter',  name:'Golden & Boss Avcısı',    desc:'Golden Mob & World Boss hasarı +%20' },
  { id:'crafter', name:'Chaos Goblin Ustası',     desc:'Soul/Life & Chaos Machine (+10/+11) şansı +%10' }
];
const NPC_QUEST_DEFS = [
  { id:'q_hanzo', npc:"Hanzo the Blacksmith", title:'Canavar Avla',            type:'kills',   baseGoal:25,  baseZen:40000,  rewardCat:'weapon', rewardText:'Sınıfa Uyumlu Excellent Silah + Zen' },
  { id:'q_amy',   npc:"Amy the Potion Girl",  title:'Golden / Boss İndir',     type:'boss',    baseGoal:2,   baseZen:55000,  rewardItem:'afk_scroll', rewardQty:2, rewardText:'2x AFK Scroll + Zen' },
  { id:'q_pasi',  npc:"Pasi the Mage",        title:'Kıta Temizliği',          type:'kills',   baseGoal:100, baseZen:95000,  rewardItem:'jewel_soul', rewardQty:2, rewardText:'2x Jewel of Soul + Zen' },
  { id:'q_lumen', npc:"Lumen the Barmaid",    title:'İleri Karakol Geliştir',  type:'outpost', baseGoal:3,   baseZen:75000,  rewardCat:'armor',  rewardText:'Sınıfa Uyumlu Excellent Zırh + Zen' },
  { id:'q_camp',  npc:"Vault Keeper",         title:'Tüccar Kervanı Tamamla',  type:'caravan', baseGoal:3,   baseZen:65000,  rewardItem:'jewel_bless', rewardQty:2, rewardText:'2x Jewel of Bless + Zen' },
  { id:'q_chaos', npc:"Chaos Goblin",         title:'Box of Kundun / Boss Avı',type:'boss',    baseGoal:5,   baseZen:120000, rewardItem:'jewel_chaos', rewardQty:2, rewardText:'2x Jewel of Chaos + Zen' }
];

const CLASSES = {
  DK:  { id:'DK',  avatar:'🛡️', name:'Dark Knight',     evo:'Blade Knight', tag:'DK',  dual:true,  questItem:'broken_sword', base:{str:28,agi:20,vit:25,ene:10}, grBuff:'+10% Damage / GR' },
  DW:  { id:'DW',  avatar:'🔮', name:'Dark Wizard',     evo:'Soul Master',  tag:'DW',  dual:false, questItem:'soul_wizard',  base:{str:18,agi:18,vit:15,ene:30}, grBuff:'+10% EXP / GR' },
  ELF: { id:'ELF', avatar:'🏹', name:'Fairy Elf',       evo:'Muse Elf',     tag:'ELF', dual:false, questItem:'tear_elf',     base:{str:22,agi:25,vit:20,ene:15}, grBuff:'+10% Defense / GR' },
  MG:  { id:'MG',  avatar:'⚔️', name:'Magic Gladiator', evo:'Duel Master',  tag:'MG',  dual:true,  questItem:'broken_sword', base:{str:26,agi:26,vit:26,ene:26}, grBuff:'+4% Drop / GR' }
};
const ALL_CLS = ['DW','DK','ELF','MG'];
const STAT_CAP = 32767;
const LEVEL_CAP = 400;
const BLDG_MAX_LV = 25;

const SKILLS_DB = {
  twisting:   { id:'twisting',   name:'Twisting Slash',    classes:['DK','MG'], reqLv:80,  mp:10, mult:1.45, ico:'sk_twisting' },
  deathstab:  { id:'deathstab',  name:'Death Stab',        classes:['DK'],      reqLv:160, mp:16, mult:1.85, ico:'sk_deathstab' },
  fortitude:  { id:'fortitude',  name:'Greater Fortitude', classes:['DK'],      reqLv:120, mp:22, mult:1.25, hpBonus:0.25, ico:'sk_fortitude' },
  evilspirit: { id:'evilspirit', name:'Evil Spirit',       classes:['DW','MG'], reqLv:80,  mp:15, mult:1.60, ico:'sk_twisting' },
  hellfire:   { id:'hellfire',   name:'Hellfire',          classes:['DW'],      reqLv:130, mp:25, mult:1.85, ico:'sk_deathstab' },
  aquabeam:   { id:'aquabeam',   name:'Aqua Beam',         classes:['DW'],      reqLv:190, mp:30, mult:2.10, ico:'sk_fortitude' },
  tripleshot: { id:'tripleshot', name:'Triple Shot',       classes:['ELF'],     reqLv:15,  mp:8,  mult:1.38, ico:'sk_twisting' },
  penetration:{ id:'penetration',name:'Penetration',       classes:['ELF'],     reqLv:150, mp:18, mult:1.78, ico:'sk_deathstab' },
  gdefense:   { id:'gdefense',   name:'Greater Defense',   classes:['ELF'],     reqLv:90,  mp:18, mult:1.20, defBonus:0.30, ico:'sk_fortitude' }
};

const EXC_WEAPON_POOL = [
  { id:'edr',  text:'Excellent Damage Rate +10%' },
  { id:'dmg2', text:'Increase Damage +2%' },
  { id:'lv20', text:'Increase Damage +Level/20' },
  { id:'spd',  text:'Increase Attacking (Wizardry) Speed +7' },
  { id:'hp8',  text:'Increase Life after hunting +Life/8' },
  { id:'mp8',  text:'Increase Mana after hunting +Mana/8' }
];
const EXC_ARMOR_POOL = [
  { id:'hp4',  text:'Increase Max HP +4%' },
  { id:'mp4',  text:'Increase Max Mana +4%' },
  { id:'dd',   text:'Damage Decrease +4%' },
  { id:'ref',  text:'Reflect Damage +5%' },
  { id:'dsr',  text:'Defense Success Rate +10%' },
  { id:'zen40',text:'Increase Zen after hunting +40%' }
];

const ITEMS_DB = {};
const reg = o => { ITEMS_DB[o.id] = o; };

reg({ id:'jewel_bless', name:'Jewel of Bless', img:'ico_bless', type:'jewel', stackable:true, price:45000, desc:"Eşyayı +6'ya kadar %100 başarıyla yükseltir." });
reg({ id:'jewel_soul',  name:'Jewel of Soul',  img:'ico_soul',  type:'jewel', stackable:true, price:65000, desc:"Eşyayı +6'dan +9'a yükseltir (Luck +%25)." });
reg({ id:'jewel_chaos', name:'Jewel of Chaos', img:'ico_chaos', type:'jewel', stackable:true, price:80000, desc:"Chaos Goblin'de +10/+11 ve Kanat üretimi sağlar." });
reg({ id:'jewel_life',  name:'Jewel of Life',  img:'ico_life',  type:'jewel', stackable:true, price:70000, desc:'Ekipmana +4 Additional Option ekler (maks +28).' });
reg({ id:'pot_hp',      name:'Health Potion',  img:'ico_hp_pot',type:'potion',stackable:true, price:600,   desc:"Savaşta HP %55'in altına inince otomatik içilir." });
reg({ id:'pot_mp',      name:'Mana Potion',    img:'ico_mp_pot',type:'potion',stackable:true, price:750,   desc:"Savaşta MP %40'ın altına inince otomatik içilir." });
reg({ id:'tp_scroll',   name:'Town Portal Scroll', img:'ico_tp_scroll',type:'tp', stackable:true, price:25000, desc:'Açık herhangi bir haritaya pususuz anında ışınlar.' });
reg({ id:'afk_scroll',  name:'AFK Training Scroll', img:'ico_scroll', type:'afk_scroll', stackable:true, price:75000, desc:'AFK süresine +15 dk ekler (Kamp tavanını aşamaz).' });

reg({ id:'pet_angel', name:'Guardian Angel', img:'ico_angel', slot:'pet', classes:ALL_CLS, reqLv:1, reqStr:0, reqAgi:0, def:15, absorb:0.20, hpFlat:50, maxDur:255, price:28000, desc:"Gelen hasarın %20'sini emer, Max HP +50 verir." });
reg({ id:'pet_satan', name:'Imp',            img:'ico_satan', slot:'pet', classes:ALL_CLS, reqLv:1, reqStr:0, reqAgi:0, def:0,  hasarPct:0.30, maxDur:255, price:32000, desc:'Saldırı ve Büyü Hasarını +%30 artırır.' });

[
  [1,'short_sword','Short Sword','ico_bsword',['DK','MG'],1,20,10,8,14,1800],
  [1,'kris','Kris','ico_kris',['DK','ELF','MG'],4,26,20,12,18,2800],
  [1,'skull_staff','Skull Staff','ico_staff',['DW','MG'],1,15,10,11,17,2000],
  [1,'short_bow','Short Bow','ico_bow',['ELF'],1,18,24,10,16,2000],
  [2,'katana','Katana','ico_kris',['DK','MG'],25,52,28,24,35,9500],
  [2,'light_saber','Light Saber','ico_saber',['DK','MG'],45,74,38,36,49,16000],
  [2,'angelic_staff','Angelic Staff','ico_staff',['DW','MG'],35,26,18,30,44,12000],
  [2,'bow','Elven Short Bow','ico_bow',['ELF'],30,28,58,28,42,11500],
  [3,'blade','Blade','ico_kris',['DK','MG'],80,108,52,52,68,28000],
  [3,'gorgon_staff','Gorgon Staff','ico_staff',['DW','MG'],85,36,24,54,72,30000],
  [3,'elven_bow','Elven Bow','ico_bow',['ELF'],80,38,100,50,68,27000],
  [4,'lightning_sword','Lightning Sword','ico_saber',['DK','MG'],140,152,68,74,95,55000],
  [4,'legendary_staff','Legendary Staff','ico_staff',['DW','MG'],145,48,30,76,98,58000],
  [4,'silver_bow','Silver Bow','ico_bow',['ELF'],135,48,140,70,92,52000],
  [5,'blade_destruction','Blade of Destruction','ico_weapon',['DK'],220,205,85,102,130,125000],
  [5,'dark_breaker','Dark Breaker','ico_weapon',['DK'],250,225,95,116,148,160000],
  [5,'thunder_blade','Thunder Blade','ico_saber',['MG'],250,210,95,118,152,165000],
  [5,'mace_of_king','Mace of King','ico_weapon',['DK'],280,245,100,132,168,210000],
  [5,'mace_of_gimli','Archangel Mace','ico_weapon',['DK','MG'],310,260,110,148,188,250000],
  [5,'dragon_soul_staff','Dragon Soul Staff','ico_staff',['DW'],260,65,40,114,146,170000],
  [5,'saint_crossbow','Saint Crossbow','ico_bow',['ELF'],245,62,210,110,140,155000]
].forEach(([tier,id,name,img,classes,reqLv,reqStr,reqAgi,minDmg,maxDmg,price]) =>
  reg({ id,name,img,slot:'weapon',tier,classes,reqLv,reqStr,reqAgi,minDmg,maxDmg,def:0,maxDur:86+tier*10,price })
);

[
  [1,'small_shield','Small Shield','ico_shield',['DK','DW','ELF','MG'],1,20,10,8,2000],
  [2,'horn_shield','Horn Shield','ico_shield',['DK','MG'],35,52,22,16,8500],
  [3,'tower_shield','Tower Shield','ico_shield',['DK','MG'],85,92,35,24,22000],
  [3,'elven_shield','Elven Shield','ico_shield',['ELF'],75,34,74,22,20000],
  [4,'serpent_shield','Serpent Shield','ico_shield',['DK','DW','MG'],140,130,48,32,48000],
  [5,'dragon_shield','Dragon Shield','ico_shield',['DK','MG'],220,185,68,46,110000]
].forEach(([tier,id,name,img,classes,reqLv,reqStr,reqAgi,def,price]) =>
  reg({ id,name,img,slot:'shield',tier,classes,reqLv,reqStr,reqAgi,def,minDmg:0,maxDmg:0,maxDur:72+tier*10,price })
);

reg({ id:'wings_satan',  name:'Wings of Satan',  img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['DK','MG'], reqLv:180, reqStr:0, reqAgi:0, def:24, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_heaven', name:'Wings of Heaven', img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['DW','MG'], reqLv:180, reqStr:0, reqAgi:0, def:22, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_elf',    name:'Wings of Elf',    img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['ELF'],     reqLv:180, reqStr:0, reqAgi:0, def:22, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_dragon', name:'Wings of Dragon', img:'ico_wings', slot:'wings', tier:0, wingSpeed:5.0, classes:ALL_CLS,     reqLv:280, reqStr:0, reqAgi:0, def:48, hasarBonus:0.42, maxDur:220, price:550000, desc:'Seyahat & Kervan Hızı: 5.0x' });

reg({ id:'pendant_fire', name:'Pendant of Fire', img:'ico_pendant', slot:'pendant', tier:2, classes:ALL_CLS, reqLv:30,  reqStr:0, reqAgi:0, def:2, hasarBonus:0.05, elemRes:'Fire Resistance',   resVal:10, maxDur:112, price:18000 });
reg({ id:'ring_ice',     name:'Ring of Ice',     img:'ico_ring_i',  slot:'ring',    tier:2, classes:ALL_CLS, reqLv:30,  reqStr:0, reqAgi:0, def:4, elemRes:'Ice Resistance',    resVal:12, maxDur:112, price:18000 });
reg({ id:'ring_poison',  name:'Ring of Poison',  img:'ico_ring_p',  slot:'ring',    tier:3, classes:ALL_CLS, reqLv:80,  reqStr:0, reqAgi:0, def:5, elemRes:'Poison Resistance', resVal:14, maxDur:112, price:28000 });
reg({ id:'ring_fire',    name:'Ring of Fire',    img:'ico_ring_f',  slot:'ring',    tier:4, classes:ALL_CLS, reqLv:140, reqStr:0, reqAgi:0, def:6, elemRes:'Fire Resistance',   resVal:16, maxDur:112, price:42000 });

[
  [1,'leather','Leather',['DK','MG'],5,28,15,12],[1,'pad','Pad',['DW','MG'],5,18,12,10],[1,'vine','Vine',['ELF'],5,20,25,11],
  [2,'bronze','Bronze',['DK','MG'],35,58,25,22],[2,'bone','Bone',['DW','MG'],35,26,18,19],[2,'silk','Silk',['ELF'],35,28,54,20],
  [3,'scale','Scale',['DK','MG'],75,90,36,34],[3,'sphinx','Sphinx',['DW','MG'],80,36,24,30],[3,'wind','Wind',['ELF'],75,38,84,32],
  [4,'brass','Brass',['DK','MG'],115,125,46,46],[4,'plate','Plate',['DK','MG'],145,148,54,56],[4,'legendary','Legendary',['DW','MG'],140,48,32,48],
  [4,'spirit','Spirit',['ELF'],120,46,112,46],[4,'guardian','Guardian',['ELF'],155,54,136,54],
  [5,'dragon','Dragon',['DK','MG'],200,180,66,72],[5,'black_dragon','Black Dragon',['DK'],250,210,76,88],
  [5,'phoenix','Phoenix',['DK'],300,235,86,104],[5,'grand_soul','Grand Soul',['DW'],250,66,42,80],[5,'divine','Divine',['ELF'],250,66,195,82]
].forEach(([tier,pre,lbl,classes,reqLv,reqStr,reqAgi,d]) => {
  [['helm','Helm','ico_helm',0.9],['armor','Armor','ico_armor',1.15],['pants','Pants','ico_pants',1.02],['gloves','Gloves','ico_gloves',0.85],['boots','Boots','ico_boots',0.85]]
  .forEach(([pk,pl,img,m]) =>
    reg({ id:`${pre}_${pk}`, name:`${lbl} ${pl}`, img, slot:pk, tier, classes, reqLv, reqStr:Math.round(reqStr*m), reqAgi:Math.round(reqAgi*m), def:Math.round(d*m), minDmg:0, maxDmg:0, maxDur:78+tier*12, price: tier*tier*3500 })
  );
});

[1,2,3,4,5].forEach(t => reg({ id:`box_kundun_${t}`, name:`Box of Kundun +${t}`, img:t===1?'ico_box1':(t<=3?'ico_box2':'ico_box5'), type:'box', boxTier:t, price:t*28000, desc:`Açıldığında +0 Excellent Tier ${t} MU ekipmanı düşürür.` }));
reg({ id:'scroll_emperor', name:'Scroll of Emperor', img:'ico_scroll', type:'quest', price:55000, desc:'Lv.150 2nd Class Quest (Evo) eşyası.' });
reg({ id:'broken_sword',   name:'Broken Sword',      img:'ico_bsword', type:'quest', price:65000, desc:'Blade Knight / Duel Master 2. sınıf görevi parçası.' });
reg({ id:'soul_wizard',    name:'Soul of Wizard',    img:'ico_orb',    type:'quest', price:65000, desc:'Soul Master 2. sınıf görevi parçası.' });
reg({ id:'tear_elf',       name:'Tear of Elf',       img:'ico_orb',    type:'quest', price:65000, desc:'Muse Elf 2. sınıf görevi parçası.' });

[
  ['orb_twisting','Orb of Twisting Slash','ico_orb','twisting',15000],
  ['orb_fortitude','Orb of Greater Fortitude','ico_orb','fortitude',32000],
  ['orb_deathstab','Orb of Death Stab','ico_orb','deathstab',52000],
  ['scr_evilspirit','Scroll of Evil Spirit','ico_scroll','evilspirit',18000],
  ['scr_hellfire','Scroll of Hellfire','ico_scroll','hellfire',30000],
  ['scr_aquabeam','Scroll of Aqua Beam','ico_scroll','aquabeam',48000],
  ['orb_tripleshot','Orb of Triple Shot','ico_orb','tripleshot',6500],
  ['orb_gdefense','Orb of Greater Defense','ico_orb','gdefense',18000],
  ['orb_penetration','Orb of Penetration','ico_orb','penetration',40000]
].forEach(([id,name,img,skillId,price]) => reg({ id, name, img, type:'skillbook', skillId, price }));

const BUILDINGS = {
  forge:   { id:'forge',   name:"Hanzo the Blacksmith", tr:'Blacksmith',    buffDesc:'+3% Damage & +2% Soul Şansı / Lv', baseCost:12000,
    shop:['short_sword','kris','katana','light_saber','small_shield','horn_shield','leather_helm','leather_armor','leather_pants','leather_gloves','leather_boots','bronze_helm','bronze_armor','bronze_pants','bronze_gloves','bronze_boots'] },
  alchemy: { id:'alchemy', name:"Amy the Potion Girl",  tr:'Potion Girl',   buffDesc:'+5% Max HP/MP & İksir Verimi / Lv', baseCost:10000,
    shop:['pot_hp','pot_mp','tp_scroll','short_bow','bow','vine_helm','vine_armor','vine_pants','vine_gloves','vine_boots','silk_helm','silk_armor','silk_pants','silk_gloves','silk_boots'] },
  tower:   { id:'tower',   name:"Pasi the Mage",        tr:'Mage Tower',    buffDesc:'+6% EXP Kazancı / Lv',              baseCost:14000,
    shop:['skull_staff','angelic_staff','pad_helm','pad_armor','pad_pants','pad_gloves','pad_boots','bone_helm','bone_armor','bone_pants','bone_gloves','bone_boots','ring_ice','pendant_fire'] },
  barmaid: { id:'barmaid', name:"Lumen the Barmaid",    tr:'Lorencia Bar',  buffDesc:'Skill Orbs, Pets & 2nd Class Quest Eşyaları', baseCost:0,
    shop:['pot_hp','pot_mp','afk_scroll','pet_angel','pet_satan','orb_twisting','orb_fortitude','orb_deathstab','scr_evilspirit','scr_hellfire','scr_aquabeam','orb_tripleshot','orb_gdefense','orb_penetration','scroll_emperor','broken_sword','soul_wizard','tear_elf'] },
  chaos:   { id:'chaos',   name:"Chaos Goblin",         tr:'Chaos Machine', buffDesc:'+4% Chaos Mix (+10/+11 & Kanat) Şansı / Lv', baseCost:18000, shop:[] },
  depot:   { id:'depot',   name:"Vault Keeper",         tr:'Vault',         buffDesc:'80 Slot Hesap Kasası & -%5 Kervan Baskın Riski / Lv', baseCost:9000, shop:[] },
  camp:    { id:'camp',    name:"Training Camp",        tr:'AFK Camp',      buffDesc:'Maks. AFK Kapasitesi: 24 dk + 4 dk/Lv (Lv.25 = 120 dk)', baseCost:15000, shop:[] }
};

const MAPS = [
  { id:'abyss_tower', name:'Kundun Tower',    minLv:100, x: 334, y: 128, biome:'Sonsuz Kule',    biomeGroup:'tower',  col:'#c084fc', bg:'#2e1045', tier:4, isTower:true, golden:null, mobs:[] },
  { id:'arena',       name:'Stadium',         minLv:1,   x: 472, y: 58,  biome:'Pazar & Arena',  biomeGroup:'arena',  col:'#f0d38c', bg:'#4a3d24', tier:1, isMarket:true, golden:null, mobs:[] },

  // Lorencia (3 Bölge)
  { id:'valeria_1',   name:'Lorencia I',      minLv:1,   x:210, y:696, biome:'Safe Zone & Ovalar', biomeGroup:'plains', col:'#4ade80', bg:'#23421e', tier:1, isTown:true,
    golden:{ name:'Golden Budge Dragon', box:1, hp:1150, atk:42, def:16, exp:5500, zen:6500, port:'golden_0' },
    mobs:[
      { name:'Spider',       lv:2,  hp:95,  atk:12, def:2, exp:240, zen:150, port:'mob_0' },
      { name:'Budge Dragon', lv:5,  hp:170, atk:18, def:4, exp:420, zen:240, port:'mob_1' },
      { name:'Hound',        lv:10, hp:245, atk:24, def:6, exp:660, zen:350, port:'mob_2' }
    ]
  },
  { id:'valeria_2',   name:'Lorencia II',     minLv:15,  x:246, y:594, biome:'Kuzey Kapısı',   biomeGroup:'plains', col:'#4ade80', bg:'#1f3d1b', tier:1,
    golden:{ name:'Golden Budge Dragon', box:1, hp:2100, atk:60, def:22, exp:9200, zen:8800, port:'golden_1' },
    mobs:[
      { name:'Bull Fighter', lv:15, hp:340, atk:31, def:9,  exp:1100, zen:520, port:'mob_3' },
      { name:'Lich',         lv:20, hp:440, atk:37, def:11, exp:1480, zen:690, port:'mob_4' },
      { name:'Giant',        lv:25, hp:540, atk:43, def:14, exp:1950, zen:880, port:'mob_5' }
    ]
  },
  { id:'valeria_3',   name:'Lorencia III',    minLv:30,  x:126, y:396, biome:'Skeleton Field', biomeGroup:'plains', col:'#86efac', bg:'#1d331d', tier:2,
    golden:{ name:'Golden Soldier', box:2, hp:3600, atk:86, def:34, exp:16500, zen:12500, port:'golden_2' },
    mobs:[
      { name:'Skeleton Warrior',   lv:30, hp:680,  atk:50, def:16, exp:2600, zen:1120, port:'mob_6' },
      { name:'Skeleton Archer',    lv:36, hp:890,  atk:61, def:20, exp:3500, zen:1480, port:'mob_7' },
      { name:'Elite Bull Fighter', lv:42, hp:1150, atk:71, def:25, exp:4600, zen:1850, port:'mob_8' }
    ]
  },

  // Noria (2 Bölge — Chaos Goblin)
  { id:'sylvaria_1',  name:'Noria I',         minLv:15,  x:448, y:648, biome:'Fairy Forest',   biomeGroup:'forest', col:'#34d399', bg:'#154d30', tier:1, hasChaos:true,
    golden:{ name:'Golden Goblin', box:1, hp:2400, atk:68, def:26, exp:11500, zen:9200, port:'golden_3' },
    mobs:[
      { name:'Goblin',         lv:16, hp:380, atk:33, def:10, exp:1350, zen:620, port:'mob_9' },
      { name:'Chain Scorpion', lv:24, hp:590, atk:45, def:14, exp:2150, zen:960, port:'mob_10' }
    ]
  },
  { id:'sylvaria_2',  name:'Noria II',        minLv:35,  x:334, y:582, biome:'Chaos Glade',    biomeGroup:'forest', col:'#10b981', bg:'#0f3b25', tier:2, hasChaos:true,
    golden:{ name:'Golden Goblin', box:2, hp:4200, atk:96, def:38, exp:21000, zen:14500, port:'golden_4' },
    mobs:[
      { name:'Beetle Monster', lv:35, hp:960,  atk:63, def:21, exp:3900, zen:1650, port:'mob_11' },
      { name:'Stone Golem',    lv:45, hp:1320, atk:76, def:27, exp:5400, zen:2250, port:'mob_12' }
    ]
  },

  // Devias (3 Bölge)
  { id:'frost_1',     name:'Devias I',        minLv:50,  x:78,  y:234, biome:'Snow Plains',    biomeGroup:'snow',   col:'#7dd3fc', bg:'#1b4b70', tier:2,
    golden:{ name:'Golden Titan', box:2, hp:5600, atk:118, def:44, exp:28000, zen:18500, port:'golden_5' },
    mobs:[
      { name:'Ice Monster', lv:52, hp:1450, atk:82, def:29, exp:6800,  zen:2680, port:'mob_13' },
      { name:'Assassin',    lv:62, hp:1850, atk:94, def:34, exp:8800,  zen:3250, port:'mob_14' }
    ]
  },
  { id:'frost_2',     name:'Devias II',       minLv:75,  x:174, y:162, biome:'Ice Pass',       biomeGroup:'snow',   col:'#38bdf8', bg:'#163d5c', tier:2,
    golden:{ name:'Golden Titan', box:2, hp:7400, atk:140, def:56, exp:39000, zen:23500, port:'golden_6' },
    mobs:[
      { name:'Yeti',       lv:76, hp:2350, atk:108, def:39, exp:12000, zen:4100, port:'mob_15' },
      { name:'Elite Yeti', lv:88, hp:2900, atk:122, def:45, exp:15500, zen:5100, port:'mob_16' }
    ]
  },
  { id:'frost_3',     name:'Devias III',      minLv:100, x:114, y:114, biome:'Devias Castle',  biomeGroup:'snow',   col:'#bae6fd', bg:'#11314d', tier:3,
    golden:{ name:'Golden Dragon', box:3, hp:10500, atk:174, def:72, exp:56000, zen:29500, port:'golden_7' },
    mobs:[
      { name:'Ice Queen',    lv:102, hp:3550, atk:138, def:52, exp:20500, zen:6400, port:'mob_17' },
      { name:'Frost Knight', lv:112, hp:4300, atk:154, def:58, exp:25500, zen:7600, port:'mob_18' }
    ]
  },

  // Dungeon (2 Bölge)
  { id:'crypt_1',     name:'Dungeon I',       minLv:120, x:98,  y:536, biome:'Dungeon 1',      biomeGroup:'crypt',  col:'#a78bfa', bg:'#371d52', tier:3,
    golden:{ name:'Golden Dragon', box:3, hp:13200, atk:196, def:82, exp:72000, zen:35000, port:'golden_8' },
    mobs:[
      { name:'Larva',   lv:122, hp:4500, atk:155, def:58, exp:29000, zen:8500,  port:'mob_19' },
      { name:'Cyclops', lv:136, hp:5400, atk:172, def:65, exp:36000, zen:10200, port:'mob_20' }
    ]
  },
  { id:'crypt_2',     name:'Dungeon II',      minLv:150, x:264, y:366, biome:'Dungeon 3',      biomeGroup:'crypt',  col:'#8b5cf6', bg:'#28123d', tier:3,
    golden:{ name:'Golden Dragon', box:3, hp:17500, atk:226, def:96, exp:96000, zen:44000, port:'golden_9' },
    mobs:[
      { name:'Dark Knight Mob', lv:152, hp:6600, atk:192, def:74, exp:46000, zen:12500, port:'mob_21' },
      { name:'Gorgon',          lv:168, hp:8200, atk:216, def:84, exp:58000, zen:15500, port:'mob_22' }
    ]
  },

  // Atlans (2 Bölge)
  { id:'thalassa_1',  name:'Atlans I',        minLv:180, x:422, y:452, biome:'Atlans 1',       biomeGroup:'sea',    col:'#22d3ee', bg:'#0a4f66', tier:3,
    golden:{ name:'Golden Lizard King', box:4, hp:24000, atk:274, def:114, exp:135000, zen:56000, port:'golden_10' },
    mobs:[
      { name:'Bahamut', lv:182, hp:9600,  atk:228, def:88, exp:72000, zen:18500, port:'mob_23' },
      { name:'Vepar',   lv:198, hp:11800, atk:248, def:96, exp:88000, zen:22000, port:'mob_24' }
    ]
  },
  { id:'thalassa_2',  name:'Atlans II',       minLv:210, x:466, y:522, biome:'Atlans 3',       biomeGroup:'sea',    col:'#06b6d4', bg:'#063a4d', tier:4,
    golden:{ name:'Golden Vepar', box:4, hp:34000, atk:318, def:134, exp:185000, zen:72000, port:'golden_11' },
    mobs:[
      { name:'Silver Valkyrie', lv:212, hp:14400, atk:268, def:106, exp:108000, zen:26500, port:'mob_25' },
      { name:'Great Bahamut',   lv:228, hp:17500, atk:290, def:116, exp:132000, zen:31500, port:'mob_26' }
    ]
  },

  // Lost Tower (2 Bölge)
  { id:'ashen_1',     name:'Lost Tower I',    minLv:240, x:358, y:204, biome:'Lost Tower 3',   biomeGroup:'lava',   col:'#fb923c', bg:'#572415', tier:4,
    golden:{ name:'Golden Wheel', box:4, hp:46000, atk:362, def:154, exp:245000, zen:88000, port:'golden_12' },
    mobs:[
      { name:'Poison Shadow', lv:242, hp:20500, atk:310, def:126, exp:158000, zen:36500, port:'mob_27' },
      { name:'Cursed Wizard', lv:260, hp:25000, atk:335, def:138, exp:192000, zen:43000, port:'mob_28' }
    ]
  },
  { id:'ashen_2',     name:'Lost Tower II',   minLv:275, x:412, y:138, biome:'Lost Tower 7',   biomeGroup:'lava',   col:'#f97316', bg:'#45190d', tier:4,
    golden:{ name:'Golden Wheel', box:5, hp:66000, atk:425, def:185, exp:340000, zen:115000, port:'golden_13' },
    mobs:[
      { name:'Death Knight', lv:276, hp:31000, atk:362, def:150, exp:240000, zen:52000, port:'mob_29' },
      { name:'Balrog',       lv:295, hp:39500, atk:395, def:166, exp:305000, zen:64000, port:'mob_30' }
    ]
  },

  // Tarkan (2 Bölge)
  { id:'solara_1',    name:'Tarkan I',        minLv:310, x:378, y:318, biome:'Tarkan 1',       biomeGroup:'desert', col:'#fbbf24', bg:'#734c15', tier:5,
    golden:{ name:'Golden Tantallos', box:5, hp:92000, atk:495, def:218, exp:460000, zen:145000, port:'golden_14' },
    mobs:[
      { name:'Mutant',      lv:312, hp:48000, atk:425, def:182, exp:385000, zen:78000, port:'mob_31' },
      { name:'Bloody Wolf', lv:335, hp:58000, atk:458, def:198, exp:470000, zen:92000, port:'mob_32' }
    ]
  },
  { id:'solara_2',    name:'Tarkan II',       minLv:350, x:422, y:246, biome:'Tarkan 2',       biomeGroup:'desert', col:'#f59e0b', bg:'#5c3a0d', tier:5,
    golden:{ name:'Golden Tantallos', box:5, hp:128000, atk:580, def:258, exp:640000, zen:185000, port:'golden_15' },
    mobs:[
      { name:'Beam Knight', lv:355, hp:68000, atk:485, def:210, exp:580000, zen:112000, port:'mob_33' },
      { name:'Tantallos',   lv:380, hp:86000, atk:530, def:232, exp:740000, zen:138000, port:'mob_34' }
    ]
  }
];

const LEGACY_MAP_REMAP = {
  lorencia:'valeria_1', noria:'sylvaria_1', devias:'frost_1', dungeon:'crypt_1',
  atlans:'thalassa_1', losttower:'ashen_1', tarkan:'solara_1', stadium:'arena', ktower:'abyss_tower'
};

const ROUTES = [
  ['arena','valeria_1',55],
  ['valeria_1','valeria_2',50], ['valeria_1','sylvaria_1',60],
  ['valeria_2','crypt_1',55], ['valeria_2','sylvaria_2',50], ['valeria_2','valeria_3',60],
  ['sylvaria_1','sylvaria_2',50], ['sylvaria_2','thalassa_1',55], ['sylvaria_2','crypt_2',60],
  ['crypt_1','valeria_3',55], ['crypt_1','crypt_2',60],
  ['valeria_3','frost_1',55], ['valeria_3','crypt_2',55],
  ['frost_1','frost_2',55], ['frost_2','frost_3',55], ['frost_3','abyss_tower',65], ['frost_2','ashen_1',65],
  ['crypt_2','solara_1',55], ['crypt_2','ashen_1',65],
  ['thalassa_1','thalassa_2',50], ['thalassa_2','solara_1',55], ['thalassa_2','solara_2',60],
  ['solara_1','solara_2',50], ['solara_1','ashen_1',55], ['solara_2','ashen_1',55],
  ['ashen_1','ashen_2',55], ['ashen_1','abyss_tower',60], ['ashen_2','abyss_tower',60]
];

const WORLD_HAN_AKIN = [
  { name:'White Wizard', port:'wb_0', hp:18000, atk:240, def:105, exp:120000, zen:55000,  box:3 },
  { name:'Red Dragon',   port:'wb_1', hp:48000, atk:380, def:165, exp:280000, zen:110000, box:4 },
  { name:'Lord Kundun',  port:'wb_2', hp:115000,atk:570, def:250, exp:620000, zen:220000, box:5 }
];

const GHOST_RIVALS = [
  { id:'g1', name:'BladeKing',   cls:'DK',  rr:5,  tower:18, wins:44, hp:48000,  atk:980,  def:520,  gear:'Black Dragon +11 Exc • Harmony' },
  { id:'g2', name:'SoulMaster',  cls:'DW',  rr:10, tower:28, wins:59, hp:36000,  atk:1420, def:440,  gear:'Grand Soul +11 Full Opt' },
  { id:'g3', name:'MuseElfTR',   cls:'ELF', rr:16, tower:36, wins:72, hp:52000,  atk:1580, def:680,  gear:'Divine Set +11 • Defense' },
  { id:'g4', name:'ThunderMG',   cls:'MG',  rr:24, tower:48, wins:95, hp:74000,  atk:2150, def:820,  gear:'Thunder Blade +11 • Exc' },
  { id:'g5', name:'KundunSlayer',cls:'DK',  rr:40, tower:65, wins:140,hp:125000, atk:3400, def:1250, gear:'Phoenix +11 • Full Harmony' }
];

class IdleCommanderV5 {
  constructor() {
    this.saveKey = 'kidem_idle_rpg_v21';
    this.tab = 'sefer';
    this.heroSubTab = 'gear'; // 'gear' | 'stats'
    this.koySubTab = 'hq'; // 'hq' | 'world'
    this.worldZoom = 0.55;
    this._worldCentered = false;
    this._hqCentered = false;
    this.stadiumTab = 'market';
    this.selectedCreateCls = 'DK';

    // Account-level persistent store
    this.account = {
      activeCharId: null,
      characters: [],
      storage: [],
      storageZen: 0,
      customImgs: {},
      stadiumNpcStalls: [],
      myStadiumListings: [],
      adminGiftCodes: {}
    };

    this.state = null; // Active character reference

    this.invasionMapId = null;
    this.goldenInvasionMapIds = [];
    this.invasionEndAt = 0;
    this.nextInvasionAt = Date.now() + 30 * 60 * 1000;

    this.bossEvent = null; // { mapId, boss, endAt }
    this.nextBossAt = Date.now() + 110000;

    this.loadAccount();
    try { this.initStaticImages(); } catch (e) { console.warn('initStaticImages:', e); }
    try { this.bindEvents(); } catch (e) { console.warn('bindEvents:', e); }
    try { this.renderCharScreen(); } catch (e) {
      const cg = document.getElementById('csClsGrid');
      if (cg) {
        cg.innerHTML = Object.values(CLASSES).map(c => `<div class="cls-pick ${this.selectedCreateCls===c.id?'sel':''}" data-pick-cls="${c.id}"><div style="font-weight:900;color:var(--gold-hi);font-size:11px;">${c.avatar} ${c.name}</div><div class="muted" style="font-size:8.5px;margin-top:2px;">STR:${c.base.str} AGI:${c.base.agi} VIT:${c.base.vit} ENE:${c.base.ene}</div></div>`).join('');
      }
    }

    setInterval(() => this.tick(), 1000);
    setInterval(() => this.save(), 10000);
  }

  makeFreshChar(name, classId) {
    const cls = CLASSES[classId] || CLASSES.DK;
    const ch = {
      id: `ch_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
      name: (name || 'Savaşçı').trim().slice(0, 16),
      classId: cls.id,
      evolved: false,
      currentMapId: 'valeria_1',
      level: 1, exp: 0, nextExp: 500, resets: 0, grandResets: 0, freePts: 5,
      stats: { ...cls.base },
      hp: 260, maxHp: 260, mp: 85, maxMp: 85,
      zen: 15000,
      bldgs: { forge: 1, alchemy: 1, tower: 1, chaos: 1, depot: 1, camp: 1 },
      afk: { active: false, budgetMin: 0, lastTs: Date.now() },
      outposts: {},
      dominance: { valeria_1: 60 },
      outpostTribute: 0,
      learnedYeteneks: [],
      activeYetenek: null,
      autoChain: false,
      lootFilter: { normal: false, exc: true, jewel: true, pot: true },
      towerBest: 0,
      duelWins: 0,
      constQueue: [],
      travel: null,
      caravans: [],
      expeditions: [],
      reports: [],
      unreadReports: 0,
      equipped: {
        pet:null, helm:null, wings:null,
        pendant:null, weapon:null, armor:null, shield:null,
        gloves:null, ring1:null, ring2:null, pants:null, boots:null
      },
      inventory: [],
      rates: { expRate: 1.0, zenRate: 1.0, itemGanimetPct: 24, jewelGanimetPct: 14, tpGanimetPct: 4, afkGanimetPct: 1.5, ptsPerLevel: 5, speedMult: 1, mobHpMult: 1.0, mobAtkMult: 0.85, mobDefMult: 0.85, playerDmgMult: 1.15, playerDefMult: 1.15, ambushMult: 1.0 }
    };
    const wId = cls.id === 'DW' ? 'skull_staff' : (cls.id === 'ELF' ? 'short_bow' : 'short_sword');
    const aId = cls.id === 'DW' ? 'pad_armor' : (cls.id === 'ELF' ? 'vine_armor' : 'leather_armor');
    ch.equipped.weapon = this.makeItem(wId, { plus: 0 });
    ch.equipped.armor  = this.makeItem(aId, { plus: 0 });
    ch.inventory.push(this.makeItem('pot_hp', { qty: 15 }));
    ch.inventory.push(this.makeItem('pot_mp', { qty: 10 }));
    ch.inventory.push(this.makeItem('jewel_bless', { qty: 1 }));
    ch.reports.push({
      id: Date.now(), kind:'win',
      title:`🏰 Hoş Geldin ${ch.name} (${cls.name})`,
      body:'MU Online 97d Idle Commander başladı! Harita merkezinde Kundun Tower, uzak bölgelerde Kervan/Elçi ve Boss Akını aktif.',
      portraitKey:'mob_skeleton', logs:["Sistem: Lorencia'ya hoş geldin."], createdAt: Date.now()
    });
    return ch;
  }

  loadAccount() {
    try {
      const r = localStorage.getItem(this.saveKey) || localStorage.getItem('kidem_idle_rpg_v20') || localStorage.getItem('mu_idle_commander_v19') || localStorage.getItem('mu_idle_commander_v18') || localStorage.getItem('mu_idle_commander_v17') || localStorage.getItem('mu_idle_commander_v16') || localStorage.getItem('mu_idle_commander_v15') || localStorage.getItem('mu_idle_commander_v14') || localStorage.getItem('mu_idle_commander_v13') || localStorage.getItem('mu_idle_commander_v12') || localStorage.getItem('mu_idle_commander_v11') || localStorage.getItem('mu_idle_commander_v10_1') || localStorage.getItem('mu_idle_commander_v10') || localStorage.getItem('mu_idle_commander_v9') || localStorage.getItem('mu_idle_commander_v8');
      if (r) {
        const p = JSON.parse(r);
        Object.assign(this.account, p);
      }
    } catch {}
    if (!Array.isArray(this.account.characters)) this.account.characters = [];
    if (!Array.isArray(this.account.storage)) this.account.storage = [];
    if (!this.account.customImgs) this.account.customImgs = {};
    if (!Array.isArray(this.account.stadiumNpcStalls) || !this.account.stadiumNpcStalls.length) this.refreshStadiumNpcStalls();
    if (!Array.isArray(this.account.myStadiumListings)) this.account.myStadiumListings = [];
    if (!this.account.adminGiftCodes || typeof this.account.adminGiftCodes !== 'object') this.account.adminGiftCodes = {};
  }

  save() {
    try { localStorage.setItem(this.saveKey, JSON.stringify(this.account)); } catch {}
  }

  enterCharacter(charId) {
    const ch = this.account.characters.find(c => c.id === charId);
    if (!ch) return;
    this.account.activeCharId = ch.id;
    this.state = ch;
    if (!this.state.lootFilter) this.state.lootFilter = { normal: false, exc: true, jewel: true, pot: true };
    if (!Array.isArray(this.state.caravans)) this.state.caravans = [];
    if (LEGACY_MAP_REMAP[this.state.currentMapId]) this.state.currentMapId = LEGACY_MAP_REMAP[this.state.currentMapId];
    if (!MAPS.some(m => m.id === this.state.currentMapId)) this.state.currentMapId = 'valeria_1';
    if (!this.state.outposts) this.state.outposts = {};
    if (!this.state.dominance) this.state.dominance = { valeria_1: 60 };
    if (typeof this.state.outpostTribute !== 'number') this.state.outpostTribute = 0;
    if (!this.state._v15PtsMigrated) { this.state._v15PtsMigrated = true; if (this.state.rates && this.state.rates.ptsPerLevel === 20) this.state.rates.ptsPerLevel = 5; }
    if (!this.state.bldgs.camp) this.state.bldgs.camp = 1;
    if (!this.state.afk) this.state.afk = { active: false, budgetMin: 0, lastTs: Date.now() };
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (!this.state.doctrine) this.state.doctrine = null;
    if (!this.state.questProg) this.state.questProg = { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    if (!this.state.crisis) this.state.crisis = null;
    this.state.rates = Object.assign({ expRate: 1.0, zenRate: 1.0, itemGanimetPct: 24, jewelGanimetPct: 14, tpGanimetPct: 4, afkGanimetPct: 1.5, ptsPerLevel: 5, speedMult: 1, mobHpMult: 1.0, mobAtkMult: 0.85, mobDefMult: 0.85, playerDmgMult: 1.15, playerDefMult: 1.15, ambushMult: 1.0 }, this.state.rates || {});
    if (!this.state._mu400Migrated) {
      this.state._mu400Migrated = true;
      this.state.nextExp = this.calcNextExp(this.state.level || 1);
      if (this.state.exp >= this.state.nextExp && this.state.level < LEVEL_CAP) {
        this.state.exp = Math.floor(this.state.nextExp * 0.5);
      }
    }
    // v25: Oyuna girişte sefer otomatik başlamaz (manuel başlatma kuralı)
    this.state.autoChain = false;
    if (Array.isArray(this.state.expeditions) && this.state.expeditions.length > 0) {
      this.state.expeditions = [];
    }
    this.recalcStats(false);
    document.getElementById('charScreen').classList.add('hidden');
    this.processOfflineAfk();
    this.renderAll();
    this.save();
  }

  renderCharScreen() {
    document.getElementById('charScreen').classList.remove('hidden');
    document.getElementById('csCount').textContent = `${this.account.characters.length}/4`;
    const listEl = document.getElementById('csCharList');
    if (!this.account.characters.length) {
      listEl.innerHTML = `<div class="muted" style="text-align:center;padding:8px;font-size:10.5px;">Henüz kayıtlı karakter yok. Aşağıdan ilk savaşçını oluştur!</div>`;
    } else {
      listEl.innerHTML = this.account.characters.map(c => {
        const cls = CLASSES[c.classId] || CLASSES.DK;
        return `<div class="char-card" data-enter-ch="${c.id}">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <div class="char-av" style="padding:0;overflow:hidden;"><img src="${c.evolved?ART['evo_'+c.classId]:ART['cls_'+c.classId]}" style="width:100%;height:100%;object-fit:cover;" /></div>
            <div>
              <strong class="gold" style="font-size:12px;">${c.name}</strong> <span class="rr-pill">${c.resets}RR</span>
              <div class="muted" style="font-size:9.5px;">${c.evolved ? cls.evo : cls.name} • Lv.${c.level} • ${c.grandResets||0}BK</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="g-btn sm gold-cta" data-enter-ch="${c.id}">Gir</button>
            <button class="g-btn sm danger" data-del-ch="${c.id}">Sil</button>
          </div>
        </div>`;
      }).join('');
      listEl.querySelectorAll('[data-enter-ch]').forEach(el => el.onclick = (e) => {
        if (e.target.dataset.delCh) return;
        this.enterCharacter(el.dataset.enterCh);
      });
      listEl.querySelectorAll('[data-del-ch]').forEach(el => el.onclick = (e) => {
        e.stopPropagation();
        if (!confirm('Bu karakter silinsin mi? (Hesap Vaultsu korunur)')) return;
        this.account.characters = this.account.characters.filter(x => x.id !== el.dataset.delCh);
        this.save(); this.renderCharScreen();
      });
    }

    const cg = document.getElementById('csClsGrid');
    cg.innerHTML = Object.values(CLASSES).map(c => `
      <div class="cls-pick ${this.selectedCreateCls === c.id ? 'sel' : ''}" data-pick-cls="${c.id}">
        <div style="font-weight:900;color:var(--gold-hi);font-size:11px;">${c.avatar} ${c.name}</div>
        <div class="muted" style="font-size:8.5px;margin-top:2px;">STR:${c.base.str} AGI:${c.base.agi} VIT:${c.base.vit} ENE:${c.base.ene}</div>
        <div class="exc" style="font-size:8.5px;margin-top:1px;">${c.grBuff}</div>
      </div>`).join('');
    cg.onclick = (e) => {
      const card = e.target.closest('[data-pick-cls]');
      if (!card) return;
      this.selectedCreateCls = card.dataset.pickCls;
      cg.querySelectorAll('[data-pick-cls]').forEach(el => el.classList.toggle('sel', el.dataset.pickCls === this.selectedCreateCls));
    };
  }

  initStaticImages() {
    const vb = document.getElementById('imgVillageBg');
    if (vb && ASSETS.village_bg) vb.src = ASSETS.village_bg;
    ['koy','sefer','kahraman','rapor'].forEach(k => {
      const el = document.getElementById(`navIco_${k}`);
      if (el && ASSETS[`nav_${k}`]) el.src = ASSETS[`nav_${k}`];
    });
  }

  getItemImg(itemOrId) {
    const id = typeof itemOrId === 'string' ? itemOrId : itemOrId.id;
    if (this.account.customImgs && this.account.customImgs[id]) return this.account.customImgs[id];
    return '';
  }

  getItemSym(itemOrId) {
    const it = typeof itemOrId === 'string' ? ITEMS_DB[itemOrId] : itemOrId;
    if (!it) return '📦';
    if (it.id === 'pot_hp') return '🧪';
    if (it.id === 'pot_mp') return '💧';
    if (it.id === 'tp_scroll') return '⚡';
    if (it.id === 'afk_scroll') return '🌙';
    if (it.type === 'jewel') return '💎';
    if (it.type === 'box') return '🎁';
    if (it.type === 'skillbook') return '📖';
    if (it.type === 'quest') return '📜';
    const map = {
      weapon: '⚔️', shield: '🛡️', helm: '🪖', armor: '🦺',
      pants: '👖', gloves: '🧤', boots: '🥾', wings: '🪽',
      pendant: '📿', ring: '💍', pet: '🐾'
    };
    return map[it.slot] || '✨';
  }

  getItemShortLabel(itemOrId) {
    const it = typeof itemOrId === 'string' ? ITEMS_DB[itemOrId] : itemOrId;
    if (!it || !it.name) return '';
    const words = it.name.split(' ');
    if (words.length <= 2) return it.name;
    return words.slice(0, 2).join(' ');
  }

  getItemBetimleme(itemOrId) {
    const it = typeof itemOrId === 'string' ? ITEMS_DB[itemOrId] : itemOrId;
    if (!it) return 'Bozkırın eski sandıklarından çıkmış gizemli bir eşya.';
    if (it.desc) return it.desc;
    const t = it.tier || 1;
    const kademe = t >= 5 ? 'kadim ve efsanevi' : (t === 4 ? 'ustalıkla dövülmüş seçkin' : (t === 3 ? 'savaş görmüş sağlam' : (t === 2 ? 'dengeli ve güvenilir' : 'sade bozkır')));
    const slotDesc = {
      weapon: `${kademe} bir silah; ${it.minDmg}~${it.maxDmg} hasar gücüyle düşman saflarını yarar.`,
      shield: `${kademe} bir kalkan; +${it.def} savunma ile ağır darbeleri göğüsler.`,
      helm: `${kademe} bir miğfer; başı koruyarak +${it.def} savunma sağlar.`,
      armor: `${kademe} bir zırh; gövdeyi sararak +${it.def} savunma kazandırır.`,
      pants: `${kademe} bir pantolon; uzun seferlerde hareket özgürlüğü ve +${it.def} savunma sunar.`,
      gloves: `${kademe} bir eldiven; kavrayışı güçlendirir ve +${it.def} savunma ekler.`,
      boots: `${kademe} bir çizme; bozkır yollarında dayanıklılık ve +${it.def} savunma verir.`,
      wings: `Göklerin rüzgarını taşıyan kanat; sefer ve kervan yolculuklarını hızlandırır.`,
      pendant: `Kadim rünlerle işlenmiş muska; sahibine direnç ve güç katar.`,
      ring: `Usta elinden çıkmış yüzük; büyüsel direnç ve savunma sağlar.`,
      pet: `Sefer boyunca sahibinin yanından ayrılmayan sadık yoldaş.`
    };
    if (it.type === 'skillbook') return `Kadim savaş tekniklerini barındıran öğreti; okunduğunda yeni bir yetenek açar.`;
    return slotDesc[it.slot] || `${it.name}; bozkır seferlerinde işine yarayacak özel bir eşya.`;
  }

  getPlusGlowClass(it) {
    if (!it) return '';
    const p = it.plus || 0;
    const isExc = Boolean(it.excOpts && it.excOpts.length);
    let cls = isExc ? 'mu-exc-name' : 'mu-norm-name';
    if (p >= 11) cls += ' mu-p11';
    else if (p >= 10) cls += ' mu-p10';
    else if (p >= 9) cls += ' mu-p9';
    else if (p >= 7) cls += ' mu-p7';
    else if (p >= 3) cls += ' mu-p3';
    return cls;
  }

  renderItemTile(itemOrId, compact = false) {
    const it = typeof itemOrId === 'string' ? ITEMS_DB[itemOrId] : itemOrId;
    if (!it) return '';
    const isExc = it.excOpts && it.excOpts.length > 0;
    const plusTxt = it.plus ? ` +${it.plus}` : '';
    const qtyTxt = (it.stackable && (it.qty || 1) > 1) ? ` x${it.qty}` : '';
    const glowCls = this.getPlusGlowClass(it);
    return `<div class="item-text-only ${compact ? 'compact' : ''}">
      <span class="mu-it-name ${glowCls}">${isExc ? 'Exc ' : ''}${it.name}${plusTxt}</span>
      ${qtyTxt ? `<span class="mu-it-qty">${qtyTxt}</span>` : ''}
    </div>`;
  }

  getMobBetimleme(mob) {
    if (!mob || !mob.name) return { sym: '⚔️', desc: 'Bozkırın karanlığından çıkan vahşi bir düşman.' };
    const clean = mob.name.replace(/\s*\[\d+KD\]/g, '').replace(/\s*\(Kat \d+\)/g, '').trim();
    if (MOB_BETIMLEME[clean]) return MOB_BETIMLEME[clean];
    if (mob.isTowerBoss) return MOB_BETIMLEME['Kule Muhafızı'];
    if (mob.isAltınBoss) return { sym: '👑', desc: 'Altın parıltılar saçan, nadir sandık koruyucusu efsanevi bölge bossu.' };
    if (mob.isWorldBoss) return { sym: '👹', desc: 'Bütün diyarı titreten, kadim kudrete sahip başbuğ.' };
    return { sym: '⚔️', desc: 'Bölge topraklarını savunan tehlikeli bozkır canavarı.' };
  }

  renderMobDescBox(mob, kind = 'normal') {
    const info = this.getMobBetimleme(mob);
    const tag = kind === 'ambush' ? 'PUSU' : (mob?.isWorldBoss ? 'WORLD BOSS' : (mob?.isTowerBoss ? 'KULE BOSSU' : (mob?.isAltınBoss ? 'ALTIN BOSSU' : 'CANAVAR')));
    return `<div class="mob-desc-box ${kind}">
      <div class="mob-desc-txt">
        <div class="mob-desc-tag">${tag}</div>
        <div class="mob-desc-line">« ${info.desc} »</div>
      </div>
    </div>`;
  }

  refreshStadiumNpcStalls() {
    const sellers = ['DarkLord99','ElfQueenTR','WizMaster','KundunHunter','BladeKing','AtlansDiver'];
    const picks = [
      { id:'dragon_armor', opts:{ plus:7, luck:true, opt:12, exc:true, excCount:2 }, price:320000 },
      { id:'ring_fire', opts:{ plus:0, opt:4, exc:true, excCount:3 }, price:185000 },
      { id:'blade_destruction', opts:{ plus:5, luck:true, exc:true, excCount:2 }, price:420000 },
      { id:'dragon_soul_staff', opts:{ plus:6, luck:true, exc:true, excCount:2 }, price:380000 },
      { id:'box_kundun_3', opts:{}, price:125000 },
      { id:'tp_scroll', opts:{ qty:1 }, price:32000 },
      { id:'jewel_bless', opts:{ qty:2 }, price:95000 }
    ];
    this.account.stadiumNpcStalls = picks.map((p, i) => ({
      uid: `npc_${Date.now()}_${i}`, seller: sellers[i % sellers.length], item: this.makeItem(p.id, p.opts), price: p.price
    }));
  }

  makeItem(id, opts = {}) {
    const tpl = ITEMS_DB[id];
    if (!tpl) return null;
    const plus = Math.min(11, Math.max(0, opts.plus || 0));
    const it = {
      ...tpl,
      uid: `${id}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,
      plus, opt: opts.opt || 0, luck: Boolean(opts.luck),
      dur: tpl.maxDur || 100, maxDur: tpl.maxDur || 100,
      excOpts: [], harmony: null,
      qty: tpl.stackable ? (opts.qty || 1) : 1
    };
    if (tpl.slot && tpl.slot !== 'pet') {
      const pool = (tpl.slot === 'weapon' || tpl.slot === 'pendant') ? EXC_WEAPON_POOL : EXC_ARMOR_POOL;
      if (Array.isArray(opts.excIds) && opts.excIds.length) {
        it.excOpts = pool.filter(o => opts.excIds.includes(o.id));
      } else if (opts.exc) {
        const cnt = opts.excCount || (Math.random() < 0.15 ? 3 : (Math.random() < 0.45 ? 2 : 1));
        it.excOpts = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(pool.length, cnt));
      }
      if (opts.harmony || (it.excOpts.length && plus >= 9 && opts.harmony !== false && Math.random() < 0.5)) {
        it.harmony = tpl.slot === 'weapon'
          ? { text: `Kritik Hasar Artışı +${4 + Math.floor(plus/2)}%`, val: 4 + Math.floor(plus/2) }
          : { text: `Hasar Azaltma +${3 + Math.floor(plus/2)}%`, val: 3 + Math.floor(plus/2) };
      }
    }
    return it;
  }

  addItemToInv(item) {
    if (!item || !this.state) return false;
    if (item.stackable) {
      const ex = this.state.inventory.find(x => x.id === item.id);
      if (ex) { ex.qty = (ex.qty || 1) + (item.qty || 1); return true; }
    }
    if (this.state.inventory.length >= 40) return false;
    this.state.inventory.push(item);
    return true;
  }
  getInvQty(id) { return this.state ? this.state.inventory.filter(x => x.id === id).reduce((s, x) => s + (x.qty || 1), 0) : 0; }
  consumeInvQty(id, n = 1) {
    if (!this.state || this.getInvQty(id) < n) return false;
    let rem = n;
    for (let i = this.state.inventory.length - 1; i >= 0 && rem > 0; i--) {
      const it = this.state.inventory[i];
      if (it.id !== id) continue;
      const take = Math.min(rem, it.qty || 1);
      it.qty = (it.qty || 1) - take; rem -= take;
      if (it.qty <= 0) this.state.inventory.splice(i, 1);
    }
    return true;
  }
  fmtItem(it) {
    const exc = it.excOpts && it.excOpts.length ? 'Excellent ' : '';
    const pl = it.plus ? ` +${it.plus}` : '';
    const q = it.stackable && it.qty > 1 ? ` x${it.qty}` : '';
    return `${exc}${it.name}${pl}${q}`;
  }
  canClassEquip(item) { return !item.classes || item.classes.includes(this.state.classId); }
  maxExps() { return Math.min(3, 1 + Math.floor((this.state.resets || 0) / 3) + (this.state.grandResets > 0 ? 1 : 0)); }
  getWingSpeedMult() {
    const w = this.state && this.state.equipped ? this.state.equipped.wings : null;
    return (w && w.wingSpeed) ? w.wingSpeed : 1.0;
  }

  parseNum(val, fallback) {
    const n = parseFloat(String(val ?? '').replace(',', '.'));
    return Number.isFinite(n) ? n : fallback;
  }

  getRRScaledMob(baseMob, rr = this.state.resets) {
    const r = this.state.rates || {};
    const hpMult  = Math.max(0.1, Number(r.mobHpMult)  || 1);
    const atkMult = Math.max(0.1, Number(r.mobAtkMult) || 0.85);
    const defMult = Math.max(0.1, Number(r.mobDefMult) || 0.85);
    const rrHp = 1 + rr * 0.22, rrAtk = 1 + rr * 0.16, rrDef = 1 + rr * 0.12, rrRew = 1 + rr * 0.18;
    const label = rr > 0 ? `${baseMob.name} [${rr}RR]` : baseMob.name;
    return {
      ...baseMob, name: label,
      hp: Math.max(10, Math.round(baseMob.hp * hpMult * rrHp)),
      maxHp: Math.max(10, Math.round(baseMob.hp * hpMult * rrHp)),
      atk: Math.max(2, Math.round(baseMob.atk * atkMult * rrAtk)),
      def: Math.max(0, Math.round(baseMob.def * defMult * rrDef)),
      exp: Math.round(baseMob.exp * rrRew),
      zen: Math.round(baseMob.zen * (1 + rr * 0.12))
    };
  }

  getEquipBonuses() {
    let hasarMin = 0, hasarMax = 0, def = 0, hasarPct = 0, hpPct = 0, mpPct = 0, hpFlat = 0;
    let ddPct = 0, refPct = 0, dsrPct = 0, zenPct = 0, edrPct = 0, critPct = 0, spd = 0;
    Object.values(this.state.equipped).forEach(it => {
      if (!it || !this.canClassEquip(it) || (it.dur !== undefined && it.dur <= 0)) return;
      const pB = (it.plus || 0) * 6;
      if (it.maxDmg) { hasarMin += it.minDmg + pB + (it.opt || 0); hasarMax += it.maxDmg + pB + (it.opt || 0); }
      if (it.def) def += it.def + pB + (it.opt || 0);
      if (it.hasarBonus) hasarPct += it.hasarBonus;
      if (it.hasarPct) hasarPct += it.hasarPct;
      if (it.absorb) ddPct += it.absorb;
      if (it.hpFlat) hpFlat += it.hpFlat;
      if (it.luck) critPct += 0.05;
      if (it.harmony && it.harmony.text.includes('decrement')) ddPct += it.harmony.val / 100;
      (it.excOpts || []).forEach(o => {
        if (o.id === 'hp4') hpPct += 0.04;
        if (o.id === 'mp4') mpPct += 0.04;
        if (o.id === 'dd')  ddPct += 0.04;
        if (o.id === 'ref') refPct += 0.05;
        if (o.id === 'dsr') dsrPct += 0.10;
        if (o.id === 'zen40') zenPct += 0.40;
        if (o.id === 'edr') edrPct += 0.10;
        if (o.id === 'dmg2') hasarPct += 0.02;
        if (o.id === 'lv20') { const b = Math.floor(this.state.level / 20); hasarMin += b; hasarMax += b; }
        if (o.id === 'spd') spd += 7;
      });
    });
    return { hasarMin, hasarMax, def, hasarPct, hpPct, mpPct, hpFlat, ddPct: Math.min(0.70, ddPct), refPct: Math.min(0.45, refPct), dsrPct: Math.min(0.50, dsrPct), zenPct, edrPct: Math.min(0.55, edrPct), critPct: Math.min(0.45, critPct), spd };
  }

  recalcStats(full = false) {
    if (!this.state) return;
    const { vit, ene } = this.state.stats;
    const eq = this.getEquipBonuses();
    const alchBuff = 1 + ((this.state.bldgs.alchemy || 1) - 1) * 0.05;
    const sk = this.state.activeYetenek ? SKILLS_DB[this.state.activeYetenek] : null;
    const fortB = (sk && sk.hpBonus) ? (1 + sk.hpBonus) : 1;
    this.state.maxHp = Math.round((150 + this.state.level * 11 + vit * 4 + eq.hpFlat) * (1 + eq.hpPct) * alchBuff * fortB);
    this.state.maxMp = Math.round((60 + this.state.level * 4 + ene * 3) * (1 + eq.mpPct) * alchBuff);
    if (full) { this.state.hp = this.state.maxHp; this.state.mp = this.state.maxMp; }
    else { this.state.hp = Math.min(this.state.hp, this.state.maxHp); this.state.mp = Math.min(this.state.mp, this.state.maxMp); }
  }

  getCombatProfile() {
    const { str, agi, ene } = this.state.stats;
    const eq = this.getEquipBonuses();
    const cls = this.state.classId;
    const forgeBuff = 1 + ((this.state.bldgs.forge || 1) - 1) * 0.03;
    const grDmgMult = 1 + (this.state.grandResets || 0) * 0.10;
    const grDefMult = 1 + (this.state.grandResets || 0) * 0.10;
    const sk = this.state.activeYetenek ? SKILLS_DB[this.state.activeYetenek] : null;
    const defSkB = (sk && sk.defBonus) ? (1 + sk.defBonus) : 1;

    let statDmg = cls==='DK' ? (str*0.55+agi*0.15) : (cls==='DW' ? (ene*0.65+agi*0.12) : (cls==='ELF' ? (agi*0.60+str*0.15) : (str*0.42+ene*0.42+agi*0.15)));
    const kidemMult = 1 + (this.state.resets || 0) * 0.08;
    const pDmgM = Math.max(0.2, Number(this.state.rates.playerDmgMult) || 1.15);
    const pDefM = Math.max(0.2, Number(this.state.rates.playerDefMult) || 1.15);
    const minD = Math.max(8, Math.round((10 + statDmg + eq.hasarMin) * (1 + eq.hasarPct) * forgeBuff * kidemMult * grDmgMult * pDmgM));
    const maxD = Math.max(minD + 4, Math.round((16 + statDmg * 1.15 + eq.hasarMax) * (1 + eq.hasarPct) * forgeBuff * kidemMult * grDmgMult * pDmgM));
    const def = Math.round((5 + agi * 0.32 + eq.def) * defSkB * kidemMult * grDefMult * pDefM);
    const atkSpeed = Math.round(15 + agi * 0.08 + eq.spd);
    const skillDmgPct = Math.round(200 + ene * 0.25);
    return { minD, maxD, def, eq, sk, atkSpeed, skillDmgPct };
  }

  calcNextExp(lv) {
    const L = Math.max(1, Number(lv) || 1);
    return Math.round(320 + L * L * 16 + Math.pow(L, 2.55) * 0.65);
  }

  getKidemReq() {
    const rr = this.state ? (this.state.resets || 0) : 0;
    return {
      reqLv: LEVEL_CAP,
      reqTower: 0,
      reqZen: 1000000 * (rr + 1)
    };
  }

  canAscendKidem() {
    if (!this.state) return false;
    const q = this.getKidemReq();
    return this.state.level >= q.reqLv && this.state.zen >= q.reqZen;
  }

  addExp(amount) {
    if (this.state.level >= LEVEL_CAP) {
      this.state.exp = this.state.nextExp;
      return;
    }
    this.state.exp += amount;
    while (this.state.exp >= this.state.nextExp && this.state.level < LEVEL_CAP) {
      this.state.exp -= this.state.nextExp;
      this.state.level += 1;
      this.state.nextExp = this.calcNextExp(this.state.level);
      const clsPts = this.state.classId === 'MG' ? 7 : (this.state.evolved ? 6 : 5);
      this.state.freePts += Math.max(clsPts, Number(this.state.rates.ptsPerLevel) || clsPts);
      this.recalcStats(true);
      if (this.state.level >= LEVEL_CAP) {
        this.state.exp = this.state.nextExp;
        break;
      }
    }
  }

  addReport(kind, title, body, portraitKey = 'mob_skeleton', logs = []) {
    if (!this.state) return;
    this.state.reports.unshift({ id: Date.now() + Math.random(), kind, title, body, portraitKey, logs: logs.slice(-26), createdAt: Date.now() });
    if (this.state.reports.length > 35) this.state.reports.pop();
    if (this.tab !== 'rapor') this.state.unreadReports++;
  }
  timeAgo(ts) { const s = Math.max(0, Math.floor((Date.now() - ts)/1000)); return s<60?`${s} sn Önce`:`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')} Önce`; }
  fmtTime(ms) { const s = Math.max(0, Math.ceil(ms/1000)); return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }

  /* ==================== TRAVEL (WITH WING SPEED 2.5x–5x) & CARAVAN ==================== */
  getOutpostLv(mapId) {
    return (this.state && this.state.outposts && this.state.outposts[mapId]) ? this.state.outposts[mapId] : 0;
  }
  getDominance(mapId) {
    if (!this.state || !this.state.dominance) return 25;
    return typeof this.state.dominance[mapId] === 'number' ? this.state.dominance[mapId] : (mapId === 'valeria_1' ? 60 : 25);
  }
  addDominance(mapId, delta) {
    if (!this.state) return;
    if (!this.state.dominance) this.state.dominance = {};
    const cur = this.getDominance(mapId);
    this.state.dominance[mapId] = Math.max(0, Math.min(100, cur + delta));
  }
  getDominanceMod(mapId) {
    const d = this.getDominance(mapId);
    if (d >= 80) return { label: 'Güvenli Bölge', cls: 'exc', ambushMult: 0.70, rewMult: 1.10 };
    if (d < 25)  return { label: 'Tehlikeli Bölge', cls: 'red', ambushMult: 1.25, rewMult: 1.0 };
    return { label: 'Çekişmeli', cls: 'gold', ambushMult: 1.0, rewMult: 1.0 };
  }
  getTotalOutpostLv() {
    if (!this.state || !this.state.outposts) return 0;
    return Object.values(this.state.outposts).reduce((s, v) => s + (v || 0), 0);
  }
  getTributeCap() {
    return 15000 + this.getTotalOutpostLv() * 8000;
  }
  getOutpostRoleText(lv) {
    const roles = [];
    if (lv >= 5) roles.push('Lv.5 Kervan Zırhı');
    if (lv >= 10) roles.push('Lv.10 +12% EXP/Ganimet');
    if (lv >= 15) roles.push('Lv.15 Oto-Tamir');
    if (lv >= 20) roles.push('🚩 Bölge Sancağı (+20% Altın)');
    return roles.length ? roles.join(' • ') : 'Lv.5/10/15/20 rol eşikleri';
  }
  upgradeOutpost(mapId) {
    const mp = MAPS.find(m => m.id === mapId);
    if (!mp || mp.isTown || mp.isMarket || mp.isTower) return;
    const lv = this.getOutpostLv(mapId);
    if (lv >= OUEXPOST_MAX_LV) return alert(`Karakol zaten maksimum seviyede (Lv.${OUEXPOST_MAX_LV})!`);
    const cost = Math.round(25000 * Math.pow(1.32, lv));
    if (this.state.zen < cost) return alert(`Yetersiz Zen! Gerekli: ${cost.toLocaleString()} Zen`);
    this.state.zen -= cost;
    this.state.outposts[mapId] = lv + 1;
    if (this.state.questProg) this.state.questProg.outpost = Math.max(this.state.questProg.outpost || 0, lv + 1);
    this.addDominance(mapId, 8);
    this.addReport('win', `🏰 ${mp.name} İleri Karakolu → Lv.${lv+1}/${OUEXPOST_MAX_LV}`, `${this.getOutpostRoleText(lv+1)}`, 'mob_skeleton', [`[4X] Outpost ${mp.name} upgraded to Lv.${lv+1}`]);
    this.renderAll(); this.save();
  }
  claimOutpostTribute() {
    const amt = Math.floor(this.state.outpostTribute || 0);
    if (amt <= 0) return;
    const mult = this.state.doctrine === 'caravan' ? 1.15 : 1.0;
    const finalAmt = Math.round(amt * mult);
    this.state.zen += finalAmt;
    this.state.outpostTribute = 0;
    let extra = '';
    if (Math.random() < 0.18 && this.addItemToInv(this.makeItem('afk_scroll', { qty: 1 }))) {
      extra = ' + 1x AFK Scroll sızdı!';
    }
    this.addReport('win', `💰 Karakol Haracı Toplandı`, `+${finalAmt.toLocaleString()} Zen kasana aktarıldı.${extra}`, 'mob_skeleton', [`[4X] Claimed ${finalAmt.toLocaleString()} Zen tribute.${extra}`]);
    this.renderAll(); this.save();
  }
  scoutRegion(mapId) {
    const mp = MAPS.find(m => m.id === mapId); if (!mp) return;
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (this.state.scoutedMaps[mapId]) return;
    if (this.state.zen < 2500) return alert('Gözetleme için 2,500 Zen gerekli!');
    this.state.zen -= 2500;
    this.state.scoutedMaps[mapId] = true;
    this.addDominance(mapId, 5);
    this.addReport('win', `🔭 ${mp.name} Gözetlendi`, `Keşif sisi kalktı! Bu bölgede Golden Invasion ilk vuruş avantajı (+10% hasar) açıldı.`, 'mob_skeleton', [`[4X] Scouted ${mp.name}`]);
    this.renderAll(); this.save();
  }
  pickDoctrine(docId) {
    const d = DOCTRINES.find(x => x.id === docId);
    if (!d) return;
    if (!this.state.doctrine) {
      this.state.doctrine = docId;
      this.state.doctrineLv = 1;
      this.state.doctrineLockKd = this.state.resets || 0;
      this.addReport('golden', `📜 Konsey Doktrini Seçildi: ${d.name} (Kademe 1/5)`, d.desc, 'mob_golden_dragon', [`[Miras] ${d.name} K1 mühürlendi.`]);
      this.renderAll(); this.save();
      return;
    }
    if (this.state.doctrine === docId) return;
    const curLv = this.state.doctrineLv || 1;
    const chaosIdx = this.state.inventory.findIndex(x => x.id === 'jewel_chaos');
    const fee = 250000;
    if ((this.state.resets || 0) <= (this.state.doctrineLockKd || 0)) {
      return alert('Miras değiştirmek için son seçimden sonra en az 1 Kıdem (RR) tamamlamalısın!');
    }
    if (this.state.zen < fee || chaosIdx === -1) {
      return alert(`Nadir Miras Değişimi için ${fee.toLocaleString()} Zen + 1x Jewel of Chaos gerekir!`);
    }
    if (!confirm(`⚠️ NADİR MİRAS DEĞİŞİMİ\nMevcut Kademe ${curLv} mirasından vazgeçip "${d.name}" (Kademe 1) yoluna geçmek üzeresin.\nBedel: ${fee.toLocaleString()} Zen + 1x Jewel of Chaos + Kademe Sıfırlanması.\nOnaylıyor musun?`)) return;
    this.state.zen -= fee;
    if (this.state.inventory[chaosIdx].qty > 1) this.state.inventory[chaosIdx].qty--;
    else this.state.inventory.splice(chaosIdx, 1);
    this.state.doctrine = docId;
    this.state.doctrineLv = 1;
    this.state.doctrineLockKd = this.state.resets || 0;
    this.addReport('flee', `🔄 Miras Değiştirildi: ${d.name} (K1)`, `Eski kademe (${curLv}) yakıldı, 250k Zen ve 1 Chaos harcandı.`, 'mob_golden_dragon', [`[Miras] Yeni yol: ${d.name} (K1)`]);
    this.renderAll(); this.save();
  }

  upgradeDoctrine() {
    if (!this.state.doctrine) return;
    const lv = this.state.doctrineLv || 1;
    if (lv >= 5) return;
    const cost = lv * 65000;
    if ((this.state.resets || 0) < lv) return alert(`Kademe ${lv+1} için en az ${lv} Kıdem (RR) gerekir!`);
    if (this.state.zen < cost) return alert(`Yetersiz Zen! Gerekli: ${cost.toLocaleString()} Zen`);
    this.state.zen -= cost;
    this.state.doctrineLv = lv + 1;
    const d = DOCTRINES.find(x => x.id === this.state.doctrine);
    this.addReport('golden', `⬆️ Miras Yükseltildi: ${d.name} (K${lv+1}/5)`, `Kalıcı miras etkisi güçlendi!`, 'mob_golden_dragon', [`[Miras] ${d.name} K${lv+1}`]);
    this.renderAll(); this.save();
  }
  resolveCrisis(mode) {
    const cr = this.state.crisis; if (!cr) return;
    if (mode === 'zen') {
      if (this.state.zen < cr.cost) return alert('Yetersiz Zen!');
      this.state.zen -= cr.cost;
      this.addReport('win', `✅ Tedarik Krizi Çözüldü`, `${cr.cost.toLocaleString()} Zen ödenerek kervan yolu açıldı.`, 'mob_skeleton', ['[Kriz] Zen ile çözüldü.']);
    } else {
      const oLv = this.getOutpostLv(this.state.currentMapId);
      const winChance = Math.min(0.92, 0.55 + oLv * 0.04);
      if (Math.random() < winChance) {
        const bonus = 3500 + oLv * 800;
        this.state.outpostTribute = Math.min(this.getTributeCap(), (this.state.outpostTribute || 0) + bonus);
        this.addReport('golden', `⚔️ Pusu Yarıldı!`, `Karakol gücüyle haydutlar dağıtıldı (+${bonus.toLocaleString()} Haraç).`, 'mob_golden_dragon', ['[Kriz] Karakol gücüyle pusu yarıldı!']); this.pushToast(`Pusu yardın! +${bonus.toLocaleString()} Haraç`, 'ok');
      } else {
        const lost = Math.round(this.state.zen * 0.03);
        this.state.zen = Math.max(0, this.state.zen - lost);
        this.addReport('flee', `⚠️ Krizde Kayıp`, `Yol kesildi (-${lost.toLocaleString()} Zen).`, 'mob_hound', ['[Kriz] Pusu yarılamadı.']); this.pushToast(`Pusu yarılamadı (-${lost.toLocaleString()} Zen)`, 'warn');
      }
    }
    this.state.crisis = null;
    this.renderAll(); this.save();
  }
  getQuestTier(qId) {
    const qp = this.state.questProg || {};
    if (!qp.tiers) qp.tiers = {};
    if (qp.claimed && qp.claimed[qId] && !qp.tiers[qId]) qp.tiers[qId] = 2;
    return qp.tiers[qId] || 1;
  }
  getQuestGoal(q, tier) {
    if (q.type === 'outpost') return Math.min(OUEXPOST_MAX_LV, q.baseGoal + (tier - 1) * 3);
    return Math.round(q.baseGoal * Math.pow(1.75, tier - 1));
  }
  openNpcQuestsModal() {
    if (!this.state.questProg) this.state.questProg = { kills:0, boss:0, outpost:0, caravan:0, claimed:{}, tiers:{} };
    const qp = this.state.questProg;
    const rows = NPC_QUEST_DEFS.map(q => {
      const tier = this.getQuestTier(q.id);
      const goal = this.getQuestGoal(q, tier);
      const zenRew = Math.round(q.baseZen * Math.pow(1.45, tier - 1));
      const cur = qp[q.type] || 0;
      const ready = cur >= goal;
      return `<div class="market-row">
        <div style="min-width:0;">
          <strong class="gold" style="font-size:10.5px;">${q.npc}</strong> <small class="luck">[Kademe ${tier}]</small> • <span style="font-size:10px;">${q.title} (${goal})</span>
          <div class="muted" style="font-size:9px;">İlerleme: <strong class="${ready?'exc':'gold'}">${Math.min(cur,goal)} / ${goal}</strong> • ${q.rewardText} (${zenRew.toLocaleString()} Zen)</div>
        </div>
        <button class="g-btn sm ${ready?'exc-btn':''}" data-claim-q="${q.id}" ${ready?'':'disabled'}>${ready?'Teslim Al':'Devam'}</button>
      </div>`;
    }).join('');
    this.openModal(`
      <div class="m-head"><h3>📜 Lorencia NPC Görevleri (Kademeli)</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div class="muted" style="font-size:9.5px;">Her görevi tamamladığında bir sonraki Kademe açılır! Görevler sınıfına uyumlu Excellent ekipman, Jewel ve Zen verir.</div>
      <div style="display:flex;flex-direction:column;gap:5px;">${rows}</div>
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-claim-q]').forEach(btn => btn.onclick = () => this.claimNpcQuest(btn.dataset.claimQ));
  }
  claimNpcQuest(qId) {
    const q = NPC_QUEST_DEFS.find(x => x.id === qId); if (!q) return;
    if (!this.state.questProg) this.state.questProg = { kills:0, boss:0, outpost:0, caravan:0, claimed:{}, tiers:{} };
    const qp = this.state.questProg;
    if (!qp.tiers) qp.tiers = {};
    const tier = this.getQuestTier(qId);
    const goal = this.getQuestGoal(q, tier);
    if ((qp[q.type] || 0) < goal) return;

    const zenRew = Math.round(q.baseZen * Math.pow(1.45, tier - 1));
    qp.tiers[qId] = tier + 1;
    this.state.zen += zenRew;
    let rwTxt = `+${zenRew.toLocaleString()} Zen`;
    if (q.rewardItem) {
      const qty = Math.max(1, (q.rewardQty || 1) + Math.floor((tier - 1) / 2));
      const it = this.makeItem(q.rewardItem, { qty });
      this.addItemToInv(it);
      rwTxt += ` + ${this.fmtItem(it)}`;
    } else if (q.rewardCat) {
      const itemTier = Math.min(5, Math.max(1, Math.ceil((this.state.level || 1) / 70)));
      const slots = q.rewardCat === 'weapon' ? ['weapon'] : ['helm','armor','pants','gloves','boots'];
      const pool = Object.values(ITEMS_DB).filter(it => slots.includes(it.slot) && it.tier <= itemTier && this.canClassEquip(it));
      const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
      if (pick) {
        const it = this.makeItem(pick.id, { plus: Math.min(6, 2 + tier), luck: true, exc: true, excCount: Math.min(3, 1 + Math.floor(tier / 2)) });
        this.addItemToInv(it);
        rwTxt += ` + ${this.fmtItem(it)}`;
      }
    }
    this.addReport('golden', `📜 NPC Görevi (K${tier}): ${q.npc}`, `${q.title} → ${rwTxt}`, 'mob_golden_dragon', [`[Quest] ${q.npc} Tier ${tier}: ${rwTxt}`]);
    this.pushToast(`${q.npc} görevi tamamlandı! (K${tier+1} açıldı)`, 'ok');
    this.openNpcQuestsModal(); this.renderAll(); this.save();
  }

  getTravelSeconds(fromId, toId) {
    if (fromId === toId) return 0;
    const direct = ROUTES.find(([a,b]) => (a===fromId && b===toId) || (a===toId && b===fromId));
    const baseSec = direct ? direct[2] : Math.max(120, Math.round(Math.hypot(MAPS.find(m=>m.id===fromId).x - MAPS.find(m=>m.id===toId).x, MAPS.find(m=>m.id===fromId).y - MAPS.find(m=>m.id===toId).y) * 1.1));
    const outLv = Math.max(this.getOutpostLv(fromId), this.getOutpostLv(toId));
    const outDisc = Math.max(0.60, 1 - outLv * 0.08);
    const eff = (baseSec * outDisc) / (Math.max(1, this.state.rates.speedMult || 1) * this.getWingSpeedMult());
    return Math.max(3, Math.round(eff));
  }

  sendCaravan(desc, zenCost, payloadObj) {
    if (this.state.zen < zenCost) return alert('Yetersiz Zen!');
    this.state.zen -= zenCost;
    const kdSpd = 1 + (this.state.resets || 0) * 0.10;
    const sec = Math.max(5, Math.round((this.getTravelSeconds(this.state.currentMapId, 'valeria_1') * 0.75) / kdSpd));
    this.state.caravans.push({
      id: `crv_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
      desc, zenCost, payload: payloadObj,
      elapsedMs: 0, durMs: sec * 1000
    });
    this.addReport('win', `🐎 Kervan/Elçi Yola Çıktı: ${desc}`, `${this.fmtTime(sec*1000)} içinde teslim edilecek (Yolda baskın riski var!).`, 'mob_skeleton', [`[Caravan] Dispatched: ${desc} (${zenCost.toLocaleString()} Zen)`]);
    this.renderAll(); this.save();
  }

  openMapActionModal(mapId) {
    const mp = MAPS.find(m => m.id === mapId); if (!mp) return;
    const locked = this.state.level < mp.minLv, isHere = this.state.currentMapId === mp.id;
    const isGold = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.includes(mp.id), isBoss = this.bossEvent && this.bossEvent.mapId === mp.id;
    const effSec = this.getTravelSeconds(this.state.currentMapId, mp.id);
    const tpQty = this.getInvQty('tp_scroll');

    let actions = '';
    if (locked) actions = `<div class="red" style="text-align:center;font-weight:800;">Bu bölge için Lv.${mp.minLv} gerekli!</div>`;
    else if (isHere) {
      if (mp.isMarket) actions = `<button class="g-btn gold-cta full" id="mGoHere">⚖️ Stadium Pazar / Düello / Zirve</button>`;
      else if (mp.isTower) actions = `<button class="g-btn boss-cta full" id="mStartTower">🗼 Kundun Tower Kat ${(this.state.towerBest||0)+1} Başlat</button>`;
      else actions = `<button class="g-btn gold-cta full" id="mStartExp">⚔️ ${mp.name} Seferine Çık${isGold?' • 👑 GOLDEN!':''}</button>` + (isBoss ? `<button class="g-btn boss-cta full" id="mBossBtn">👹 BOSS'LA DÖVÜŞ (${this.bossEvent.boss.name})</button>` : '');
    } else {
      const hasExp = this.state.expeditions.length > 0;
      const expWarn = hasExp ? `<div class="red" style="font-size:9.5px;text-align:center;font-weight:800;">⚔️ Aktif sefer var (${this.state.expeditions[0].mapName})</div>
        <button class="g-btn danger full" id="mCancelExp">✖ Seferi İptal Et</button>` : '';
      actions = `${expWarn}
        <div class="muted" style="font-size:10px;text-align:center;">Yol Süresi: <strong class="gold">${this.fmtTime(effSec*1000)}</strong> (Kanat Hızı: ${this.getWingSpeedMult()}x)</div>
        <button class="g-btn gold-cta full" id="mWalk" ${this.state.travel?'disabled':''}>🚶 ${hasExp?'Seferi İptal Et &amp; ':''}Yürüyerek Git (${this.fmtTime(effSec*1000)})</button>
        <button class="g-btn cyan full" id="mTeleport" ${tpQty>0?'':'disabled'}>⚡ ${hasExp?'Seferi İptal Et &amp; ':''}Işınlan (Scroll: ${tpQty})</button>`;
    }

    this.openModal(`
      <div class="m-head"><h3>🗺️ ${mp.name} <small>(${mp.biome})</small></h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div style="font-size:10.5px;">Gerekli: <strong class="gold">Lv.${mp.minLv}+</strong> • Reset Ölçeği: <strong class="red">${this.state.resets}KD</strong></div>
      ${(!mp.isMarket && !mp.isTower) ? (() => { const dm = this.getDominanceMod(mp.id); const dp = this.getDominance(mp.id); const ol = this.getOutpostLv(mp.id); return `<div style="font-size:9.5px;display:flex;justify-content:space-between;background:#120f0c;border:1px solid var(--bronze-d);padding:4px 6px;border-radius:3px;"><span>🚩 Hakimiyet: <strong class="${dm.cls}">${dp}% (${dm.label})</strong></span>${!mp.isTown?`<span>🏰 Karakol: <strong class="gold">Lv.${ol}/${OUEXPOST_MAX_LV}</strong></span>`:''}</div>`; })() : ''}
      ${(!mp.isMarket && !mp.isTower && !(this.state.scoutedMaps && this.state.scoutedMaps[mp.id])) ? `<button class="g-btn sm cyan full" id="mScoutBtn">🔭 Keşif Sisini Dağıt / Gözetle (2,500 Zen • +10% Altın Hasarı)</button>` : ''}
      ${isGold ? `<div style="color:var(--golden);font-size:10.5px;font-weight:800;">👑 GOLDEN INVASION: ${mp.golden.name}</div>` : ''}
      ${isBoss ? `<div class="boss-c" style="font-size:10.5px;font-weight:800;">👹 WORLD BOSS INVASION: ${this.bossEvent.boss.name}</div>` : ''}
      <div class="tt-sep"></div>${actions}
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    if (document.getElementById('mGoHere')) document.getElementById('mGoHere').onclick = () => { this.closeModal(); this.setTab('koy'); };
    if (document.getElementById('mStartExp')) document.getElementById('mStartExp').onclick = () => { this.closeModal(); this.startExpedition(mp.id); };
    if (document.getElementById('mStartTower')) document.getElementById('mStartTower').onclick = () => { this.closeModal(); this.startTowerExpedition(); };
    if (document.getElementById('mBossBtn')) document.getElementById('mBossBtn').onclick = () => { this.closeModal(); this.startBossFight(); };
    if (document.getElementById('mCancelExp')) document.getElementById('mCancelExp').onclick = () => {
      if (this.state.expeditions.length) this.fleeExpedition(this.state.expeditions[0].id);
      this.openMapActionModal(mp.id);
    };
    if (document.getElementById('mWalk')) document.getElementById('mWalk').onclick = () => {
      if (this.state.expeditions.length) this.fleeExpedition(this.state.expeditions[0].id);
      this.state.travel = { fromId:this.state.currentMapId, toId:mp.id, elapsedMs:0, durMs:effSec*1000, lastAmbushCheck:0, ambush:null, logs:[`[Yol] ${mp.name} yönüne yola çıkıldı (${this.fmtTime(effSec*1000)}).`] };
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('mTeleport')) document.getElementById('mTeleport').onclick = () => {
      if (this.state.expeditions.length) this.fleeExpedition(this.state.expeditions[0].id);
      if (!this.consumeInvQty('tp_scroll', 1)) return;
      this.state.travel = null; this.state.currentMapId = mp.id;
      this.addReport('win', `⚡ ${mp.name} Bölgesine Işınlandın`, '1x Town Portal Scroll kullanıldı.', 'mob_skeleton', [`${mp.name} bölgesine ışınlanıldı.`]);
      this.closeModal(); this.renderAll(); this.save();
    };
  }

  fleeAmbush(toSafeZone) {
    const tr = this.state.travel; if (!tr) return;
    const destId = toSafeZone ? 'valeria_1' : tr.fromId;
    this.addReport('flee', `🏃 Pusu Kaçışı`, `${MAPS.find(x=>x.id===destId).name} konumuna dönüldü.`, 'mob_hound', tr.logs);
    this.state.currentMapId = destId; this.state.travel = null; this.renderAll(); this.save();
  }

  /* ==================== EXPEDITIONS, LIVE KUNDUN TOWER & BOSS FIGHT ==================== */
  startExpedition(mapId = this.state.currentMapId, opts = {}) {
    const mp = MAPS.find(m => m.id === mapId);
    if (!mp) return;
    if (mp.isTower) return this.startTowerExpedition();
    if (mp.isMarket) return alert('Stadium pazar/düello bölgesidir!');
    if (this.state.currentMapId !== mapId) return this.openMapActionModal(mapId);
    if (this.state.travel) return alert('Önce seyahatini tamamla!');
    if (this.state.expeditions.length >= this.maxExps()) return alert(`Maksimum ${this.maxExps()} aktif sefer!`);
    if (this.state.level < mp.minLv) return alert(`Lv.${mp.minLv} gerekli!`);

    const isAltın = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.includes(mp.id);
    const expObj = {
      id: `exp_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
      kind: 'normal', mapId: mp.id, mapName: mp.name, isAltın,
      kills: 0, targetKills: 7, totalExp: 0, totalZen: 0, drops: [], mob: null,
      logs: [`[Sefer] ${mp.name} bölgesine girildi [${this.state.resets}RR].${isAltın ? ' (GOLDEN INVASION!)' : ''}`]
    };
    this.spawnNextMob(expObj);
    this.state.expeditions.push(expObj);
    if (opts.switchTab !== false) this.setTab('sefer');
    else this.renderAll();
    this.save();
  }

  startTowerExpedition() {
    if (this.state.currentMapId !== 'abyss_tower') return this.openMapActionModal('abyss_tower');
    if (this.state.expeditions.length >= this.maxExps()) return alert('Aktif sefer devam ediyor!');
    const floor = (this.state.towerBest || 0) + 1;
    const boss = {
      name: `Kule Muhafızı (Kat ${floor})`,
      hp: Math.round(2800 * Math.pow(1.22, floor - 1)),
      maxHp: Math.round(2800 * Math.pow(1.22, floor - 1)),
      atk: Math.round(80 * Math.pow(1.16, floor - 1)),
      def: Math.round(28 * Math.pow(1.14, floor - 1)),
      exp: 4000 * floor, zen: 6000 * floor, port: 'tower_boss', isTowerBoss: true, floor
    };
    this.state.expeditions.push({
      id: `tw_${Date.now()}`, kind: 'tower', mapId: 'abyss_tower', mapName: `Kundun Tower Kat ${floor}`,
      kills: 0, targetKills: 1, totalExp: 0, totalZen: 0, drops: [], mob: boss,
      logs: [`[Kule] Kat ${floor}: ${boss.name} (Can: ${boss.maxHp.toLocaleString()})`]
    });
    this.setTab('sefer'); this.save();
  }

  startBossFight() {
    if (!this.bossEvent || this.bossEvent.mapId !== this.state.currentMapId) return alert('Boss şu an bulunduğun haritada değil!');
    if (this.state.expeditions.length >= this.maxExps()) return alert('Önce aktif seferini bitir veya çık!');
    const b = { ...this.bossEvent.boss, isWorldBoss: true };
    this.state.expeditions.push({
      id: `wb_${Date.now()}`, kind: 'boss', mapId: this.state.currentMapId, mapName: `WORLD BOSS: ${b.name}`,
      kills: 0, targetKills: 1, totalExp: 0, totalZen: 0, drops: [], mob: b,
      logs: [`★ WORLD BOSS SAVAŞI: ${b.name} (Can: ${b.maxHp.toLocaleString()})`]
    });
    this.setTab('sefer'); this.save();
  }

  spawnNextMob(expObj) {
    const mp = MAPS.find(m => m.id === expObj.mapId) || MAPS.find(m=>m.isTown)||MAPS[0];
    const goldenChance = expObj.isAltın ? 0.45 : 0.12;
    const forceLastGolden = expObj.isAltın && expObj.kills === expObj.targetKills - 1;
    if (mp.golden && (forceLastGolden || Math.random() < goldenChance)) {
      const avgHp  = mp.mobs.length ? mp.mobs.reduce((s, x) => s + x.hp, 0) / mp.mobs.length : mp.golden.hp;
      const avgAtk = mp.mobs.length ? mp.mobs.reduce((s, x) => s + x.atk, 0) / mp.mobs.length : mp.golden.atk;
      const avgDef = mp.mobs.length ? mp.mobs.reduce((s, x) => s + x.def, 0) / mp.mobs.length : mp.golden.def;
      const toughGolden = {
        ...mp.golden,
        hp:  Math.max(mp.golden.hp,  Math.round(avgHp * 2.8)),
        atk: Math.max(mp.golden.atk, Math.round(avgAtk * 1.55)),
        def: Math.max(mp.golden.def, Math.round(avgDef * 1.65))
      };
      expObj.mob = { ...this.getRRScaledMob(toughGolden), isAltınBoss: true, port: 'mob_golden_dragon' };
      expObj.logs.push(`★ GOLDEN MONSTER: ${expObj.mob.name} belirdi! (HP: ${expObj.mob.maxHp.toLocaleString()})`);
    } else {
      const m = mp.mobs[Math.floor(Math.random() * mp.mobs.length)];
      expObj.mob = { ...this.getRRScaledMob(m), isAltınBoss: false };
      expObj.logs.push(`Karşılaşıldı: ${expObj.mob.name} (HP: ${expObj.mob.maxHp.toLocaleString()})`);
    }
    if (expObj.logs.length > 36) expObj.logs = expObj.logs.slice(-36);
  }

  runCombatRound(mob, logsArr) {
    const prof = this.getCombatProfile();
    const spdMult = Math.max(1, Number(this.state.rates.speedMult) || 1);
    const hitsThisTick = Math.min(6, Math.max(1, Math.round(spdMult * (1 + prof.eq.spd / 55))));

    for (let h = 0; h < hitsThisTick; h++) {
      let mult = 1, atkLabel = 'Saldırı';
      if (prof.sk && this.state.mp >= prof.sk.mp) {
        this.state.mp -= prof.sk.mp; mult = prof.sk.mult; atkLabel = prof.sk.name;
      } else {
        this.state.mp = Math.min(this.state.maxMp, this.state.mp + Math.max(2, Math.round(this.state.maxMp * 0.03)));
      }
      let raw = prof.minD + Math.random() * (prof.maxD - prof.minD);
      let hasar = Math.max(3, Math.round((raw * mult) - mob.def * 0.48));
      if (mob.isAltınBoss || mob.isWorldBoss) {
        let gMult = 1;
        if (this.state.doctrine === 'hunter') gMult += 0.20;
        if (this.state.scoutedMaps && this.state.scoutedMaps[this.state.currentMapId]) gMult += 0.10;
        if (this.getOutpostLv(this.state.currentMapId) >= 20) gMult += 0.20;
        hasar = Math.round(hasar * gMult);
      }
      let tag = '';
      if (Math.random() < prof.eq.edrPct) { hasar = Math.round(hasar * 1.35); tag = ' [KUTLU!]'; }
      else if (Math.random() < prof.eq.critPct) { hasar = Math.round(hasar * 1.20); tag = ' [KRİTİK]'; }

      mob.hp = Math.max(0, mob.hp - hasar);
      if (h === 0 || mob.hp === 0) logsArr.push(`> ${atkLabel}: ${hasar} hasar${tag} → ${mob.name} (${mob.hp}/${mob.maxHp})`);
      if (mob.hp <= 0) return 'WIN';

      // Balanced monster damage & gentle durability wear
      if (Math.random() < (0.08 + prof.eq.dsrPct)) {
        if (h === 0) logsArr.push(`< ${mob.name} saldırdı: ISKA`);
      } else {
        const armorPen = Math.max(1, Math.round(mob.atk * 0.07));
        let taken = Math.max(armorPen, Math.round((mob.atk - prof.def * 0.62) * (1 - prof.eq.ddPct)));
        this.state.hp = Math.max(0, this.state.hp - taken);
        mob._lastDealt = taken;
        if (h === 0) logsArr.push(`< ${mob.name} sana ${taken} hasar vurdu.`);
        if (Math.random() < 0.03) {
          const worn = Object.values(this.state.equipped).filter(x => x && x.dur > 0);
          if (worn.length) { const pick = worn[Math.floor(Math.random()*worn.length)]; pick.dur = Math.max(0, pick.dur - 1); }
        }
        if (prof.eq.refPct > 0 && taken > 0) {
          mob.hp = Math.max(0, mob.hp - Math.max(1, Math.round(taken * prof.eq.refPct)));
          if (mob.hp <= 0) return 'WIN';
        }
      }

      // Comfortable AFK potion threshold (55% HP / 40% MP)
      const alchBoost = 1 + ((this.state.bldgs.alchemy || 1) - 1) * 0.05;
      if (this.state.hp > 0 && this.state.hp < this.state.maxHp * 0.55) {
        if (this.consumeInvQty('pot_hp', 1)) {
          const heal = Math.max(120, Math.round(this.state.maxHp * 0.38 * alchBoost));
          this.state.hp = Math.min(this.state.maxHp, this.state.hp + heal);
          logsArr.push(`+ Health Potion (+${heal} Can) [Kalan: ${this.getInvQty('pot_hp')}]`);
        } else if (h === 0) logsArr.push(`! UYARI: Health Potion tükendi!`);
      }
      if (prof.sk && this.state.mp < this.state.maxMp * 0.40) {
        if (this.consumeInvQty('pot_mp', 1)) {
          const mHeal = Math.max(60, Math.round(this.state.maxMp * 0.45 * alchBoost));
          this.state.mp = Math.min(this.state.maxMp, this.state.mp + mHeal);
          logsArr.push(`+ Mana Potion (+${mHeal} Ruh)`);
        }
      }
      if (this.state.hp <= 0) return 'DEAD';
    }
    return 'FIGHT';
  }

  grantMobRewards(expObj, mob) {
    const prof = this.getCombatProfile();
    const towerMult = 1 + ((this.state.bldgs.tower || 1) - 1) * 0.06;
    const grExpMult = 1 + (this.state.grandResets || 0) * 0.10;
    const domRew = this.getDominanceMod(expObj.mapId).rewMult * (this.getOutpostLv(expObj.mapId) >= 10 ? 1.12 : 1.0);
    if (this.state.questProg) {
      this.state.questProg.kills = (this.state.questProg.kills || 0) + 1;
      if (mob.isAltınBoss || mob.isWorldBoss) this.state.questProg.boss = (this.state.questProg.boss || 0) + 1;
    }
    if (this.getOutpostLv(expObj.mapId) >= 15) {
      Object.values(this.state.equipped).forEach(it => { if (it && it.maxDur) it.dur = it.maxDur; });
    }
    if (!this.state.crisis && Math.random() < 0.03) {
      this.state.crisis = { title:'Tedarik Hattı Krizi: Yol Kesildi!', cost: 2500 };
    }
    const gainedExp = Math.round(mob.exp * (Number(this.state.rates.expRate) || 1) * towerMult * grExpMult * domRew);
    const gainedZen = Math.round(mob.zen * (1 + prof.eq.zenPct) * (Number(this.state.rates.zenRate) || 1) * domRew);

    this.state.zen += gainedZen; this.addExp(gainedExp);
    expObj.totalExp += gainedExp; expObj.totalZen += gainedZen;
    expObj.logs.push(`Kazanıldı: +${gainedExp.toLocaleString()} EXP • +${gainedZen.toLocaleString()} Zen`);

    const lf = this.state.lootFilter || { normal:false, exc:true, jewel:true, pot:true };
    const mp = MAPS.find(m => m.id === expObj.mapId) || MAPS.find(m=>m.isTown)||MAPS[0];
    const grGanimetBonus = (this.state.grandResets || 0) * 2;

    if ((mob.isAltınBoss || mob.isWorldBoss) && mob.box && lf.jewel) {
      const box = this.makeItem(`box_kundun_${mob.box}`);
      if (this.addItemToInv(box)) { expObj.drops.push(box.name); expObj.logs.push(`★ Düştü: ${box.name}`); }
    }
    if (lf.pot && Math.random() * 100 < (Number(this.state.rates.tpGanimetPct) || 3)) {
      if (this.addItemToInv(this.makeItem('tp_scroll', { qty: 1 }))) { expObj.drops.push('Town Portal Scroll'); expObj.logs.push(`★ Düştü: Town Portal Scroll`); }
    }
    const afkChance = (mob.isAltınBoss || mob.isWorldBoss) ? Math.max(8, (Number(this.state.rates.afkGanimetPct) || 1.5) * 5) : (Number(this.state.rates.afkGanimetPct) || 1.5);
    if (lf.pot && Math.random() * 100 < afkChance) {
      if (this.addItemToInv(this.makeItem('afk_scroll', { qty: 1 }))) { expObj.drops.push('AFK Scroll'); expObj.logs.push(`★ Düştü: AFK Scroll (+15 dk)`); }
    }
    if (lf.jewel && Math.random() * 100 < (Number(this.state.rates.jewelGanimetPct) || 12) + grGanimetBonus) {
      const jIds = ['jewel_bless','jewel_soul','jewel_chaos','jewel_life'];
      const j = this.makeItem(jIds[Math.floor(Math.random()*jIds.length)], { qty: 1 });
      if (this.addItemToInv(j)) { expObj.drops.push(j.name); expObj.logs.push(`★ Düştü: ${j.name}`); }
    }
    if (!mob.isAltınBoss && !mob.isWorldBoss && !mob.isTowerBoss && Math.random() * 100 < (Number(this.state.rates.itemGanimetPct) || 22) + grGanimetBonus) {
      const cands = Object.values(ITEMS_DB).filter(it => it.slot && it.slot !== 'wings' && it.slot !== 'pet' && it.tier === mp.tier);
      if (cands.length) {
        const pick = cands[Math.floor(Math.random() * cands.length)];
        const isExc = Math.random() < 0.18;
        if (isExc && lf.exc) {
          const it = this.makeItem(pick.id, { plus:0, luck:Math.random()<0.35, exc:true });
          if (this.addItemToInv(it)) { expObj.drops.push(this.fmtItem(it)); expObj.logs.push(`★ Düştü: ${this.fmtItem(it)}`); }
        } else if (!isExc && lf.normal) {
          const it = this.makeItem(pick.id, { plus:0, luck:Math.random()<0.2, exc:false });
          if (this.addItemToInv(it)) { expObj.drops.push(`${it.name} +0`); expObj.logs.push(`Düştü: ${it.name} +0`); }
        } else if (!isExc && !lf.normal) {
          const autoSell = Math.round((pick.price || 1500) * 0.25);
          this.state.zen += autoSell;
          expObj.totalZen += autoSell;
        }
      }
    }
    if (expObj.logs.length > 38) expObj.logs = expObj.logs.slice(-38);
  }

  fleeExpedition(expId) {
    const idx = this.state.expeditions.findIndex(e => e.id === expId); if (idx === -1) return;
    const e = this.state.expeditions.splice(idx, 1)[0];
    this.addReport('flee', `🏃 ${e.mapName} - Çıkıldı`, `+${e.totalExp.toLocaleString()} EXP • +${e.totalZen.toLocaleString()} Zen`, 'mob_hound', e.logs);
    this.renderAll(); this.save();
  }


  openSettingsModal() {
    const box = document.getElementById('modalBox');
    box.innerHTML = `
      <div class="m-head">
        <h3>⚙️ AYARLAR &amp; HEDİYE KODU</h3>
        <button class="g-btn sm danger" id="btnSetClose">Kapat</button>
      </div>
      <div style="background:var(--inset-bg);border:1px solid var(--gold-dim);border-radius:4px;padding:9px;display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="gold" style="font-size:12px;">🎁 Hediye Kodu (Gift Code)</strong>
          <small id="giftStatusMsg" class="muted">Kodlar yakında eklenecek</small>
        </div>
        <div class="gift-inline-row">
          <input id="giftCodeInput" maxlength="24" placeholder="Hediye kodunu buraya gir..." />
          <button id="btnRedeemGift" class="g-btn gold-cta sm">Kullan</button>
        </div>
        <small class="muted" style="font-size:10px;">Ödüller doğrudan çantana veya Zen bakiyene eklenir.</small>
      </div>
      <div style="background:var(--inset-bg);border:1px solid var(--gold-dim);border-radius:4px;padding:9px;display:flex;flex-direction:column;gap:6px;">
        <label style="display:flex;align-items:center;gap:7px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="chkTgNotify" ${window.__isTgNotifyEnabled && window.__isTgNotifyEnabled() ? 'checked' : ''} />
          <span>🔔 <strong>Telegram Bot Bildirimleri</strong> (AFK, Kervan, Kadim Han)</span>
        </label>
      </div>
      <div style="background:var(--inset-bg);border:1px solid var(--gold-dim);border-radius:4px;padding:9px;display:flex;flex-direction:column;gap:6px;">
        <strong class="gold" style="font-size:11.5px;">💾 Kayıt &amp; Hesap</strong>
        <div class="row-2"><button class="g-btn sm" id="btnForceSave" style="flex:1;">💾 Yerel Kaydet</button><button class="g-btn sm danger" id="btnLogoutChar" style="flex:1;">🚪 Çıkış Yap</button></div>
        <div class="row-2">
          <button class="g-btn cyan sm" id="btnTgBackup" style="flex:1;">☁️ Telegram Buluta Yedekle</button>
          <button class="g-btn exc-btn sm" id="btnTgRestore" style="flex:1;">♻️ Buluttan Geri Yükle</button>
        </div>
        <small id="tgCloudMsg" class="muted" style="font-size:10px;"></small>
      </div>
    `;
    document.getElementById('modalBg').classList.remove('hidden');
    document.getElementById('btnSetClose').onclick = () => document.getElementById('modalBg').classList.add('hidden');
    const chkN = document.getElementById('chkTgNotify');
    if (chkN) chkN.onchange = () => { if (window.__setTgNotifyEnabled) window.__setTgNotifyEnabled(chkN.checked); };
    document.getElementById('btnForceSave').onclick = () => { this.save(); const m = document.getElementById('tgCloudMsg'); if (m) { m.textContent = 'Yerel kayıt güncellendi.'; m.className = 'exc'; } };
    const bLogout = document.getElementById('btnLogoutChar');
    if (bLogout) bLogout.onclick = () => {
      this.save();
      document.getElementById('modalBg').classList.add('hidden');
      this.renderCharScreen();
    };
    const bUp = document.getElementById('btnTgBackup');
    const bRs = document.getElementById('btnTgRestore');
    const tgM = document.getElementById('tgCloudMsg');
    if (bUp) bUp.onclick = () => {
      this.save();
      const res = window.__tgCloudSaveNow ? window.__tgCloudSaveNow() : { ok:false, msg:'Hazır değil.' };
      if (tgM) { tgM.textContent = res.msg; tgM.className = res.ok ? 'exc' : 'muted'; }
    };
    if (bRs) bRs.onclick = () => {
      if (window.__tgCloudRestore) window.__tgCloudRestore((ok, msg) => {
        if (tgM) { tgM.textContent = msg; tgM.className = ok ? 'exc' : 'red'; }
      });
    };
    const btnGift = document.getElementById('btnRedeemGift');
    const inpGift = document.getElementById('giftCodeInput');
    const msgGift = document.getElementById('giftStatusMsg');
    btnGift.onclick = async () => {
      const code = (inpGift.value || '').trim().toUpperCase();
      if (!code) return;
      this.state.claimedGifts = this.state.claimedGifts || [];
      if (this.state.claimedGifts.includes(code)) {
        msgGift.textContent = 'Bu kod zaten kullanıldı!'; msgGift.className = 'red';
        return;
      }
      let reward = null;
      if (window.TelegramBridge && typeof window.TelegramBridge.claimGift === 'function') {
        msgGift.textContent = 'Kod kontrol ediliyor...'; msgGift.className = 'muted';
        const res = await window.TelegramBridge.claimGift(code);
        if (res && res.ok && res.reward) {
          reward = res.reward;
        } else if (res && !res.offline && res.error === 'already_claimed') {
          this.state.claimedGifts.push(code); this.save();
          msgGift.textContent = 'Bu kod sunucuda zaten kullanılmış!'; msgGift.className = 'red';
          return;
        }
      }
      if (!reward) {
        const GIFT_CODES = Object.assign({}, this.account.adminGiftCodes || {});
        reward = GIFT_CODES[code] || null;
      }
      if (!reward) {
        msgGift.textContent = 'Geçersiz veya henüz aktif olmayan kod.'; msgGift.className = 'red';
        return;
      }
      this.state.claimedGifts.push(code);
      if (reward.zen) this.state.zen += Number(reward.zen) || 0;
      if (reward.itemId && ITEMS_DB[reward.itemId]) {
        const it = this.makeItem(reward.itemId, { qty: Math.max(1, Number(reward.qty) || 1) });
        if (!this.addItemToInv(it) && this.account.storage.length < 80) this.account.storage.push(it);
      }
      this.addReport('golden', '🎁 Hediye Kodu: ' + code, reward.msg || 'Ödül alındı.', 'mob_golden_dragon', ['[Hediye] ' + code]);
      this.save(); this.renderAll();
      inpGift.value = '';
      msgGift.textContent = 'Ödül alındı!'; msgGift.className = 'exc';
    };
  }

  runStadiumDuel(rivalId) {
    const r = GHOST_RIVALS.find(x => x.id === rivalId); if (!r) return;
    if (this._duelTimer) { clearInterval(this._duelTimer); this._duelTimer = null; }
    const prof = this.getCombatProfile();
    const cls = CLASSES[this.state.classId] || CLASSES.DK;
    const rIdx = GHOST_RIVALS.indexOf(r);
    const myImg = this.state.evolved ? ART['evo_'+cls.id] : ART['cls_'+cls.id];
    const rImg = ART['rival_'+rIdx] || ART['cls_'+r.cls] || ART.cls_DK;

    const duel = {
      rival: r,
      myHp: this.state.maxHp, myMaxHp: this.state.maxHp,
      myMp: this.state.maxMp, myMaxMp: this.state.maxMp,
      rHp: r.hp, rMaxHp: r.hp,
      rMp: 250 + r.rr * 15, rMaxMp: 250 + r.rr * 15,
      rPots: 3, rounds: 0, speed: 1, done: false,
      logs: [`[Arena] ${this.state.name} [${this.state.resets}RR] vs ${r.name} [${r.rr}RR] düellosu başladı!`, `📤 ${r.name} oyuncusuna düello bildirimi iletildi.`]
    };
    this._activeDuel = duel;

    const renderDuelUI = () => {
      const myPct = Math.max(0, Math.round((duel.myHp / Math.max(1, duel.myMaxHp)) * 100));
      const rPct  = Math.max(0, Math.round((duel.rHp / Math.max(1, duel.rMaxHp)) * 100));
      const logHtml = duel.logs.slice(-26).map(l => {
        const c = l.startsWith('>') ? 'lg-dmg' : l.startsWith('<') ? 'lg-hit' : l.includes('İksir') ? 'lg-pot' : 'lg-drop';
        return `<div class="${c}">${l}</div>`;
      }).join('');
      const box = document.getElementById('modalBox');
      box.innerHTML = `
        <div class="m-head">
          <h3>⚔️ TOY MEYDANI DÜELLOSU (Tur ${duel.rounds})</h3>
          <button class="g-btn sm danger" id="btnDuelClose">${duel.done ? 'Kapat' : 'Pes Et'}</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <div style="background:#13100d;border:1px solid var(--gold);border-radius:4px;padding:5px;text-align:center;">
            <img src="${myImg}" style="width:42px;height:42px;border-radius:4px;object-fit:cover;object-position:top center;border:1px solid var(--gold);" />
            <div style="font-size:10px;font-weight:900;color:var(--gold-hi);">${this.state.name} [${this.state.resets}RR]</div>
            <div class="exp-prog-wrap" style="margin-top:3px;"><div class="exp-prog-fill mobhp" style="width:${myPct}%"></div><div class="exp-prog-pct">${duel.myHp}/${duel.myMaxHp}</div></div>
            <div style="font-size:8.5px;color:#60a5fa;margin-top:2px;">MP: ${duel.myMp}/${duel.myMaxMp}</div>
          </div>
          <div style="background:#13100d;border:1px solid #dc2626;border-radius:4px;padding:5px;text-align:center;">
            <img src="${rImg}" style="width:42px;height:42px;border-radius:4px;object-fit:cover;object-position:top center;border:1px solid #dc2626;" />
            <div style="font-size:10px;font-weight:900;color:#fca5a5;">${r.name} [${r.rr}RR]</div>
            <div class="exp-prog-wrap" style="margin-top:3px;"><div class="exp-prog-fill mobhp" style="width:${rPct}%"></div><div class="exp-prog-pct">${duel.rHp}/${duel.rMaxHp}</div></div>
            <div style="font-size:8.5px;color:#60a5fa;margin-top:2px;">MP: ${duel.rMp}/${duel.rMaxMp} • İksir: ${duel.rPots}</div>
          </div>
        </div>
        <div class="row-2">
          <button class="g-btn sm" id="btnDuelSpd" style="flex:1;">⏩ Hız: ${duel.speed}x</button>
          <button class="g-btn sm cyan" id="btnDuelPot" style="flex:1;" ${duel.done?'disabled':''}>🧪 HP İksir İç</button>
        </div>
        <div class="mu-blue-log" id="duelLogBox" style="max-height:165px;">${logHtml}</div>
      `;
      const lb = document.getElementById('duelLogBox');
      if (lb) lb.scrollTop = lb.scrollHeight;
      document.getElementById('btnDuelSpd').onclick = () => {
        duel.speed = duel.speed === 1 ? 2 : 1;
        if (!duel.done) {
          clearInterval(this._duelTimer);
          this._duelTimer = setInterval(stepDuel, duel.speed === 2 ? 360 : 720);
        }
        renderDuelUI();
      };
      document.getElementById('btnDuelPot').onclick = () => {
        if (duel.done) return;
        const pIdx = this.state.inventory.findIndex(x => x.id === 'pot_hp');
        if (pIdx === -1) return alert('Çantada HP İksiri yok!');
        if (this.state.inventory[pIdx].qty > 1) this.state.inventory[pIdx].qty--;
        else this.state.inventory.splice(pIdx, 1);
        const heal = Math.round(duel.myMaxHp * 0.35);
        duel.myHp = Math.min(duel.myMaxHp, duel.myHp + heal);
        duel.logs.push(`🧪 İksir kullandın (+${heal} HP).`);
        renderDuelUI();
      };
      document.getElementById('btnDuelClose').onclick = () => {
        if (this._duelTimer) { clearInterval(this._duelTimer); this._duelTimer = null; }
        if (!duel.done) {
          duel.done = true;
          duel.logs.push(`🏃 Arenadan çekildin. ${r.name} hükmen kazandı.`);
          this.addReport('flee', `⚔️ Arena Düellosu (Çekildin): ${r.name}`, `Tur ${duel.rounds} • Rakip bildirimi iletildi.`, 'mob_skeleton', duel.logs);
          this.renderAll(); this.save();
        }
        document.getElementById('modalBg').classList.add('hidden');
      };
    };

    const finishDuel = (won) => {
      duel.done = true;
      if (this._duelTimer) { clearInterval(this._duelTimer); this._duelTimer = null; }
      if (won) {
        this.state.duelWins = (this.state.duelWins || 0) + 1;
        const prize = 25000 + r.rr * 2500;
        this.state.zen += prize;
        duel.logs.push(`🏆 ZAFER! ${r.name} yenildi. +${prize.toLocaleString()} Zen kazanıldı!`);
        duel.logs.push(`📩 ${r.name} posta kutusuna yenilgi bildirimi bırakıldı.`);
        this.addReport('golden', `🏆 Arena Düello Zaferi: ${r.name} [${r.rr}RR]`, `${duel.rounds} tur • +${prize.toLocaleString()} Zen • Karşı tarafa bildirim gönderildi.`, 'mob_golden_dragon', duel.logs);
      } else {
        duel.logs.push(`💀 YENİLGİ! ${r.name} kazandı (Kalan HP: ${duel.rHp.toLocaleString()}).`);
        duel.logs.push(`📩 ${r.name} posta kutusuna savunma zaferi bildirimi bırakıldı.`);
        this.addReport('flee', `⚔️ Arena Düello Yenilgisi: ${r.name} [${r.rr}RR]`, `${duel.rounds} tur • Rakipte ${duel.rHp.toLocaleString()} HP kaldı.`, 'mob_skeleton', duel.logs);
      }
      this.renderAll(); this.save();
      renderDuelUI();
    };

    const stepDuel = () => {
      if (duel.done) return;
      duel.rounds++;
      // Player turn
      const useSk = prof.sk && duel.myMp >= prof.sk.mp;
      if (useSk) duel.myMp -= prof.sk.mp;
      else duel.myMp = Math.min(duel.myMaxMp, duel.myMp + 8);
      const isCrit = Math.random() < 0.18;
      const baseDmg = prof.minD + Math.random() * Math.max(1, prof.maxD - prof.minD);
      const rawMy = Math.max(8, Math.round(baseDmg * (useSk ? prof.sk.mult : 1) * (isCrit ? 1.35 : 1) - r.def * 0.4));
      duel.rHp = Math.max(0, duel.rHp - rawMy);
      duel.logs.push(`> ${useSk ? prof.sk.name : 'Saldırı'}: ${rawMy} hasar${isCrit?' [KRİTİK]':''} -> ${r.name} (${duel.rHp}/${duel.rMaxHp})`);
      if (duel.rHp <= 0) return finishDuel(true);

      // Rival AI potion check
      if (duel.rPots > 0 && duel.rHp < duel.rMaxHp * 0.35) {
        duel.rPots--;
        const rHeal = Math.round(duel.rMaxHp * 0.28);
        duel.rHp = Math.min(duel.rMaxHp, duel.rHp + rHeal);
        duel.logs.push(`< 🧪 ${r.name} İksir kullandı (+${rHeal} HP).`);
      }

      // Rival turn
      const rUseSk = duel.rMp >= 18;
      if (rUseSk) duel.rMp -= 18;
      else duel.rMp = Math.min(duel.rMaxMp, duel.rMp + 10);
      const rMiss = Math.random() < 0.10;
      if (rMiss) {
        duel.logs.push(`< ${r.name} saldırdı: ISKA`);
      } else {
        const rCrit = Math.random() < 0.14;
        const rDmg = Math.max(5, Math.round((r.atk * (rUseSk ? 1.25 : 1) * (rCrit ? 1.3 : 1) - prof.def * 0.45) * (1 - prof.eq.ddPct)));
        duel.myHp = Math.max(0, duel.myHp - rDmg);
        duel.logs.push(`< ${r.name} ${rUseSk ? 'Yetenek' : 'Vuruş'}: ${rDmg} hasar${rCrit?' [KRİTİK]':''} (${duel.myHp}/${duel.myMaxHp})`);
      }

      if (duel.myHp <= 0) return finishDuel(false);
      if (duel.rounds >= 45) return finishDuel(duel.myHp / duel.myMaxHp >= duel.rHp / duel.rMaxHp);
      renderDuelUI();
    };

    document.getElementById('modalBg').classList.remove('hidden');
    renderDuelUI();
    this._duelTimer = setInterval(stepDuel, 720);
  }

  /* ==================== AFK CAMP & OFFLINE FARM SYSTEM ==================== */
  getMaxAfkMin() {
    const lv = Math.min(BLDG_MAX_LV, (this.state && this.state.bldgs && this.state.bldgs.camp) ? this.state.bldgs.camp : 1);
    return Math.min(120, 24 + (lv - 1) * 4);
  }

  useAfkScroll() {
    if (!this.state) return;
    if (!this.state.afk) this.state.afk = { active: false, budgetMin: 0, lastTs: Date.now() };
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (!this.state.doctrine) this.state.doctrine = null;
    if (!this.state.questProg) this.state.questProg = { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    if (!this.state.crisis) this.state.crisis = null;
    const cap = this.getMaxAfkMin();
    if (this.state.afk.budgetMin >= cap) return alert(`AFK süren zaten Training Camp tavanında (${cap} dk)! Daha fazlası için Training Camp'nı yükselt.`);
    if (!this.consumeInvQty('afk_scroll', 1)) return alert('Çantanda AFK Scroll yok! Lumen the Barmaid\'den (75,000 Zen) alabilir veya canavarlardan düşürebilirsin.');
    const added = Math.min(15, cap - this.state.afk.budgetMin);
    this.state.afk.budgetMin += added;
    this.renderAll(); this.save();
  }

  toggleAfkMode() {
    if (!this.state) return;
    if (!this.state.afk) this.state.afk = { active: false, budgetMin: 0, lastTs: Date.now() };
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (!this.state.doctrine) this.state.doctrine = null;
    if (!this.state.questProg) this.state.questProg = { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    if (!this.state.crisis) this.state.crisis = null;
    if (this.state.afk.active) {
      const elapsedMin = Math.floor((Date.now() - (this.state.afk.lastTs || Date.now())) / 60000);
      if (elapsedMin >= 1) {
        this.processOfflineAfk(elapsedMin);
      }
      this.state.afk.active = false;
      this.state.afk.lastTs = Date.now();
      this.renderAll(); this.save();
      return;
    }
    const mp = MAPS.find(m => m.id === this.state.currentMapId);
    if (!mp || !mp.mobs || !mp.mobs.length) return alert('AFK farm için canavar bulunan bir haritada olmalısın (Stadium veya Kundun Tower\'de çalışmaz)!');
    if (this.state.travel) return alert('Seyahat halindeyken AFK başlatamazsın!');
    if (this.state.afk.budgetMin <= 0) return alert('Önce AFK Scroll (+15 dk) kullanarak süre yüklemelisin!');
    this.state.afk.active = true;
    this.state.afk.lastTs = Date.now();
    this.renderAll(); this.save();
  }

  processOfflineAfk(forcedMin = null) {
    if (!this.state || !this.state.afk) return;
    if (!this.state.afk.active && forcedMin === null) {
      this.state.afk.lastTs = Date.now();
      return;
    }
    const elapsedMin = forcedMin !== null ? forcedMin : Math.floor((Date.now() - (this.state.afk.lastTs || Date.now())) / 60000);
    if (elapsedMin < 1) return;

    const cap = this.getMaxAfkMin();
    const budget = Math.min(cap, this.state.afk.budgetMin || 0);
    const simMin = Math.min(elapsedMin, budget, 60); // v25: Arka plan EXP tavanı (maks 60 dk)
    if (simMin <= 0) {
      this.state.afk.active = false;
      this.state.afk.lastTs = Date.now();
      return;
    }

    const mp = MAPS.find(m => m.id === this.state.currentMapId);
    if (!mp || !mp.mobs || !mp.mobs.length) {
      this.state.afk.active = false;
      this.state.afk.lastTs = Date.now();
      return;
    }

    const prof = this.getCombatProfile();
    const towerMult = 1 + ((this.state.bldgs.tower || 1) - 1) * 0.06;
    const grExpMult = 1 + (this.state.grandResets || 0) * 0.10;
    const domRew = this.getDominanceMod(mp.id).rewMult;
    const alchBoost = 1 + ((this.state.bldgs.alchemy || 1) - 1) * 0.05;
    const lf = this.state.lootFilter || { normal:false, exc:true, jewel:true, pot:true };
    const grGanimetBonus = (this.state.grandResets || 0) * 2;
    const afkEff = 0.65;

    let minutesDone = 0, kills = 0, totalExp = 0, totalZen = 0, hpUsed = 0, mpUsed = 0;
    let died = false, killedBy = '', zenLost = 0;
    const drops = [];
    const logs = [`[AFK] Started offline farm in ${mp.name} (Planned: ${simMin} dk).`];

    for (let m = 0; m < simMin; m++) {
      minutesDone = m + 1;
      const mobsThisMin = 3 + (m % 2); // ~3.5 mobs per minute
      for (let k = 0; k < mobsThisMin; k++) {
        const baseM = mp.mobs[Math.floor(Math.random() * mp.mobs.length)];
        const mob = this.getRRScaledMob(baseM);
        let rounds = 0;
        while (mob.hp > 0 && this.state.hp > 0 && rounds < 40) {
          rounds++;
          let mult = 1;
          if (prof.sk && this.state.mp >= prof.sk.mp) {
            this.state.mp -= prof.sk.mp; mult = prof.sk.mult;
          } else {
            this.state.mp = Math.min(this.state.maxMp, this.state.mp + Math.max(2, Math.round(this.state.maxMp * 0.03)));
          }
          let raw = prof.minD + Math.random() * (prof.maxD - prof.minD);
          let hasar = Math.max(3, Math.round((raw * mult) - mob.def * 0.48));
      if (mob.isAltınBoss || mob.isWorldBoss) {
        let gMult = 1;
        if (this.state.doctrine === 'hunter') gMult += 0.20;
        if (this.state.scoutedMaps && this.state.scoutedMaps[this.state.currentMapId]) gMult += 0.10;
        if (this.getOutpostLv(this.state.currentMapId) >= 20) gMult += 0.20;
        hasar = Math.round(hasar * gMult);
      }
          if (Math.random() < prof.eq.edrPct) hasar = Math.round(hasar * 1.35);
          else if (Math.random() < prof.eq.critPct) hasar = Math.round(hasar * 1.20);
          mob.hp = Math.max(0, mob.hp - hasar);
          if (mob.hp <= 0) break;

          if (Math.random() >= (0.08 + prof.eq.dsrPct)) {
            const armorPen = Math.max(1, Math.round(mob.atk * 0.07));
            const taken = Math.max(armorPen, Math.round((mob.atk - prof.def * 0.62) * (1 - prof.eq.ddPct)));
            this.state.hp = Math.max(0, this.state.hp - taken);
            if (prof.eq.refPct > 0 && taken > 0) mob.hp = Math.max(0, mob.hp - Math.max(1, Math.round(taken * prof.eq.refPct)));
          }

          if (this.state.hp > 0 && this.state.hp < this.state.maxHp * 0.55) {
            if (this.consumeInvQty('pot_hp', 1)) {
              hpUsed++;
              this.state.hp = Math.min(this.state.maxHp, this.state.hp + Math.max(120, Math.round(this.state.maxHp * 0.38 * alchBoost)));
            }
          }
          if (prof.sk && this.state.mp < this.state.maxMp * 0.40) {
            if (this.consumeInvQty('pot_mp', 1)) {
              mpUsed++;
              this.state.mp = Math.min(this.state.maxMp, this.state.mp + Math.max(60, Math.round(this.state.maxMp * 0.45 * alchBoost)));
            }
          }
        }

        if (this.state.hp <= 0) {
          died = true;
          killedBy = mob.name;
          break;
        }
        if (mob.hp <= 0) {
          kills++;
          const gExp = Math.round(mob.exp * (Number(this.state.rates.expRate) || 1) * towerMult * grExpMult * domRew * afkEff);
          const gZen = Math.round(mob.zen * (1 + prof.eq.zenPct) * (Number(this.state.rates.zenRate) || 1) * domRew * afkEff);
          totalExp += gExp; totalZen += gZen;

          if (lf.pot && Math.random() * 100 < (Number(this.state.rates.tpGanimetPct) || 4) * afkEff) {
            if (this.addItemToInv(this.makeItem('tp_scroll', { qty: 1 }))) drops.push('Town Portal Scroll');
          }
          if (lf.pot && Math.random() * 100 < (Number(this.state.rates.afkGanimetPct) || 1.5) * afkEff) {
            if (this.addItemToInv(this.makeItem('afk_scroll', { qty: 1 }))) drops.push('AFK Scroll');
          }
          if (lf.jewel && Math.random() * 100 < ((Number(this.state.rates.jewelGanimetPct) || 14) + grGanimetBonus) * afkEff) {
            const jIds = ['jewel_bless','jewel_soul','jewel_chaos','jewel_life'];
            const j = this.makeItem(jIds[Math.floor(Math.random()*jIds.length)], { qty: 1 });
            if (this.addItemToInv(j)) drops.push(j.name);
          }
          if (Math.random() * 100 < ((Number(this.state.rates.itemGanimetPct) || 24) + grGanimetBonus) * afkEff) {
            const cands = Object.values(ITEMS_DB).filter(it => it.slot && it.slot !== 'wings' && it.slot !== 'pet' && it.tier === mp.tier);
            if (cands.length) {
              const pick = cands[Math.floor(Math.random() * cands.length)];
              const isExc = Math.random() < 0.16;
              if (isExc && lf.exc) {
                const it = this.makeItem(pick.id, { plus:0, luck:Math.random()<0.35, exc:true });
                if (this.addItemToInv(it)) drops.push(this.fmtItem(it));
              } else if (!isExc && lf.normal) {
                const it = this.makeItem(pick.id, { plus:0, luck:Math.random()<0.2, exc:false });
                if (this.addItemToInv(it)) drops.push(`${it.name} +0`);
              } else if (!isExc && !lf.normal) {
                totalZen += Math.round((pick.price || 1500) * 0.25);
              }
            }
          }
        }
      }
      if (died) break;
    }

    if (died) {
      zenLost = Math.round(totalZen * 0.30);
      totalZen = Math.max(0, totalZen - zenLost);
      this.state.hp = Math.max(15, Math.round(this.state.maxHp * 0.25));
      this.state.currentMapId = 'valeria_1';
      this.addDominance(mp.id, -8);
      this.state.afk.active = false;
      logs.push(`! DIED at minute ${minutesDone}: Killed by ${killedBy} (Out of HP Potions).`);
      logs.push(`! Lost ${zenLost.toLocaleString()} temporary AFK Zen (30%). Returned to Valeria.`);
    } else {
      this.addDominance(mp.id, Math.min(12, Math.floor(minutesDone / 5)));
    }

    this.state.zen += totalZen;
    this.addExp(totalExp);
    this.state.afk.budgetMin = Math.max(0, (this.state.afk.budgetMin || 0) - minutesDone);
    if (this.state.afk.budgetMin <= 0) this.state.afk.active = false;
    this.state.afk.lastTs = Date.now();

    logs.push(`Summary: ${minutesDone} dk • ${kills} kills • +${totalExp.toLocaleString()} EXP • +${totalZen.toLocaleString()} Zen`);
    logs.push(`Potions used: ${hpUsed} HP / ${mpUsed} MP • Ganimets: ${drops.length}`);

    const dropTxt = drops.length ? `<br>Ganimet: <strong class="exc">${drops.slice(0,8).join(', ')}${drops.length>8?` (+${drops.length-8})`:''}</strong>` : '';
    const deathTxt = died ? `<br><strong class="red">☠️ İksir bitti! ${killedBy} tarafından öldürüldün (-${zenLost.toLocaleString()} geçici Zen, Lorencia'ya dönüldü).</strong>` : '';
    const repTitle = died ? `☠️ AFK Sonlandı (${minutesDone} dk • ${mp.name})` : `🌙 AFK Kazancı (${minutesDone} dk • ${mp.name})`;
    const repBody = `${kills} canavar kesildi • +${totalExp.toLocaleString()} EXP • +${totalZen.toLocaleString()} Zen • İksir: -${hpUsed} HP / -${mpUsed} MP${dropTxt}${deathTxt}`;

    this.addReport(died ? 'flee' : 'golden', repTitle, repBody, died ? 'mob_hound' : 'mob_golden_dragon', logs);
    if (window.__tgNotify) window.__tgNotify('afk_done', repTitle, repBody);
    this.openModal(`
      <div class="m-head"><h3>${repTitle}</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div style="font-size:10.5px;line-height:1.45;">${repBody}</div>
      <div class="muted" style="font-size:9.5px;margin-top:4px;">Kalan AFK Süresi: <strong class="gold">${this.state.afk.budgetMin} / ${cap} dk</strong></div>
      <button class="g-btn gold-cta full" id="mAfkOk">Tamam</button>
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.getElementById('mAfkOk').onclick = () => this.closeModal();
  }

  pushToast(msg, kind = 'ok') {
    const host = document.getElementById('toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'rpg-toast ' + (kind === 'warn' ? 'warn' : (kind === 'info' ? 'info' : ''));
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch (e) {} }, 2800);
  }

  /* ==================== TICK LOOP ==================== */
  tick() {
    if (!this.state) return;
    const now = Date.now();
    let fullRender = false;

    // Passive 4X Outpost Tribute trickle
    if (this.state.outposts) {
      let tribTick = 0;
      MAPS.forEach(m => {
        const ol = this.state.outposts[m.id] || 0;
        if (ol > 0) tribTick += ol * (m.tier || 1) * 18;
      });
      if (tribTick > 0) this.state.outpostTribute = Math.min(this.getTributeCap(), (this.state.outpostTribute || 0) + tribTick);
    }

    if (!this.state.expeditions.length && (!this.state.travel || !this.state.travel.ambush)) {
      this.state.hp = Math.min(this.state.maxHp, this.state.hp + Math.max(4, Math.round(this.state.maxHp * 0.06)));
      this.state.mp = Math.min(this.state.maxMp, this.state.mp + Math.max(3, Math.round(this.state.maxMp * 0.06)));
    }

    // Altın Invasion (All maps simultaneously every 30 minutes)
    const hasAltın = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.length > 0;
    if (!hasAltın && now >= this.nextInvasionAt) {
      const cm = MAPS.filter(m => m.golden);
      this.goldenInvasionMapIds = cm.map(m => m.id);
      this.invasionMapId = this.goldenInvasionMapIds[0] || null;
      this.invasionEndAt = now + 5 * 60 * 1000;
      this.addReport('golden', `👑 TÜM KİTADA GOLDEN INVASION!`, `${cm.length} bölgede aynı anda Altın Bosslar ortaya çıktı! (5 dk sürer)`, 'mob_golden_dragon', [`[EVENT] Global Altın Invasion started across ${cm.length} maps!`]);
      if (window.__tgNotify) window.__tgNotify('golden_spawn', '👑 Golden Invasion Başladı!', `${cm.length} bölgede Altın Bosslar belirdi (5 dk)!`);
      fullRender = true;
    } else if (hasAltın && now >= this.invasionEndAt) {
      this.goldenInvasionMapIds = [];
      this.invasionMapId = null;
      this.nextInvasionAt = now + 30 * 60 * 1000;
      fullRender = true;
    }

    // Diyar Bossu Invasion
    if (!this.bossEvent && now >= this.nextBossAt) {
      const cm = MAPS.filter(m => !m.isMarket && !m.isTower);
      const m = cm[Math.floor(Math.random()*cm.length)];
      const baseB = WORLD_HAN_AKIN[Math.floor(Math.random()*WORLD_HAN_AKIN.length)];
      this.bossEvent = { mapId: m.id, boss: this.getRRScaledMob(baseB), endAt: now + 120000 };
      this.addReport('golden', `👹 WORLD BOSS INVASION: ${this.bossEvent.boss.name} (${m.name})`, `${m.name} bölgesine git ve "Boss'la Dövüş" butonuna tıkla!`, 'mob_golden_dragon', [`[WORLD BOSS] ${this.bossEvent.boss.name} bölgesinde belirdi: ${m.name}!`]);
      if (window.__tgNotify) window.__tgNotify('boss_spawn', `👹 Kadim Han Düştü: ${this.bossEvent.boss.name}`, `${m.name} bölgesinde belirdi!`);
      fullRender = true;
    } else if (this.bossEvent && now >= this.bossEvent.endAt) {
      this.bossEvent = null; this.nextBossAt = now + 160000; fullRender = true;
    }

    // Caravans (Remote NPC orders / upgrades)
    for (let i = this.state.caravans.length - 1; i >= 0; i--) {
      const c = this.state.caravans[i];
      c.elapsedMs += 1000;
      if (c.elapsedMs >= c.durMs) {
        this.state.caravans.splice(i, 1);
        const outProt = this.getOutpostLv(this.state.currentMapId) * 0.05;
        const domAmb = this.getDominanceMod(this.state.currentMapId).ambushMult;
        if (this.state.questProg) this.state.questProg.caravan = (this.state.questProg.caravan || 0) + 1;
        const docProt = this.state.doctrine === 'caravan' ? 0.15 : 0;
        const o5Prot = this.getOutpostLv(this.state.currentMapId) >= 5 ? 0.10 : 0;
        const depotProtect = Math.min(0.65, ((this.state.bldgs.depot || 1) - 1) * 0.05 + (this.state.resets || 0) * 0.03 + outProt + docProt + o5Prot);
        const ambMult = Math.max(0, Number(this.state.rates.ambushMult ?? 1)) * domAmb;
        const ambushed = Math.random() < Math.max(0, (0.26 - depotProtect) * ambMult);
        if (c.payload.type === 'item_upgrade') {
          const targetIt = this.state.equipped[c.payload.slot];
          if (targetIt) delete targetIt.inCourier;
          if (!targetIt) {
            this.addReport('flee', `⚠️ Elçi Döndü (${c.desc})`, 'Hedef ekipman bulunamadı.', 'mob_hound', ['[Courier] Target slot empty.']);
          } else if (ambushed) {
            this.addReport('flee', `⚠️ +Basma Elçisi Baskına Uğradı (${c.desc})`, 'Taş yolda kaybedildi, eşya güvenle geri döndü.', 'mob_hound', [`[Courier] Jewel lost in ambush during ${c.desc}.`]);
          } else {
            const jId = c.payload.jewelId;
            const fB = ((this.state.bldgs.forge||1)-1)*0.02, cB = ((this.state.bldgs.chaos||1)-1)*0.04;
            let ok = false;
            if (jId==='jewel_bless' && targetIt.plus<6) { targetIt.plus++; ok = true; }
            else if (jId==='jewel_soul' && targetIt.plus>=6 && targetIt.plus<9) { if(Math.random()<(targetIt.luck?0.75:0.5)+fB) { targetIt.plus++; ok=true; } else targetIt.plus=Math.max(0,targetIt.plus-2); }
            else if (jId==='jewel_chaos' && targetIt.plus>=9 && targetIt.plus<11) { if(Math.random()<(targetIt.luck?0.7:0.45)+cB) { targetIt.plus++; ok=true; } else targetIt.plus=7; }
            else if (jId==='jewel_life' && (targetIt.opt||0)<28) { if(Math.random()<0.75) { targetIt.opt=Math.min(28,(targetIt.opt||0)+4); ok=true; } }
            this.recalcStats(false);
            this.addReport(ok?'golden':'flee', `${ok?'✨':'💥'} Elçi +Basma ${ok?'Başarılı':'Başarısız'}: ${this.fmtItem(targetIt)}`, `Lorencia demircisinden elçi döndü.`, ok?'mob_golden_dragon':'mob_hound', [`[Courier] ${c.desc} -> ${ok?'SUCCESS':'FAIL'}`]);
          }
        } else if (ambushed) {
          const lossPct = 15 + Math.floor(Math.random() * 26); // 15-40%
          if (c.payload.type === 'buy') {
            if (Math.random() < 0.45) {
              this.addReport('flee', `⚠️ Kervan Baskını! (${c.desc})`, `Haydutlar kervanı yağmaladı, sipariş yolda kayboldu!`, 'mob_hound', [`[Caravan] Ambush! ${c.desc} lost on the road.`]);
              if (window.__tgNotify) window.__tgNotify('caravan_ambush', `⚠️ Kervan Kesildi (${c.desc})`, 'Haydutlar kervanı yağmaladı!');
            } else {
              const it = this.makeItem(c.payload.itemId, { plus:0, qty: Math.max(1, Math.round(c.payload.qty * (1 - lossPct/100))) });
              if (it.slot) it.dur = Math.max(10, Math.round(it.maxDur * 0.5));
              this.addItemToInv(it);
              this.addReport('flee', `⚠️ Kervan Hasarlı Ulaştı (${c.desc})`, `Baskında %${lossPct} kayıp yaşandı, kalan kısım teslim edildi.`, 'mob_hound', [`[Caravan] Partial delivery after ambush (-${lossPct}%).`]);
            }
          } else if (c.payload.type === 'upgrade') {
            this.state.bldgs[c.payload.bldgId] = c.payload.targetLv;
            this.recalcStats(false);
            const extraFee = Math.round(c.zenCost * (lossPct / 100));
            this.state.zen = Math.max(0, this.state.zen - extraFee);
            this.addReport('flee', `⚠️ Elçi Baskını (${c.desc})`, `Yükseltme tamamlandı ama baskın yüzünden ek ${extraFee.toLocaleString()} Zen kaybedildi.`, 'mob_hound', [`[Courier] Ambushed, lost extra ${extraFee} Zen.`]);
          }
        } else {
          if (c.payload.type === 'buy') {
            this.addItemToInv(this.makeItem(c.payload.itemId, { plus:0, qty:c.payload.qty }));
            this.addReport('win', `🐎 Kervan Teslim Edildi: ${c.desc}`, 'Siparişin güvenle çantana ulaştı.', 'mob_skeleton', [`[Caravan] Safely delivered: ${c.desc}`]);
          } else if (c.payload.type === 'upgrade') {
            this.state.bldgs[c.payload.bldgId] = c.payload.targetLv;
            this.recalcStats(false);
            this.addReport('win', `🏗️ Uzaktan Yükseltme: ${c.desc}`, 'Elçi parayı ulaştırdı, NPC seviyesi arttı!', 'mob_skeleton', [`[Courier] Upgraded ${c.desc}.`]);
          }
        }
        fullRender = true;
      }
    }

    // Construction Queue
    for (let i = this.state.constQueue.length - 1; i >= 0; i--) {
      if (now >= this.state.constQueue[i].end) {
        const q = this.state.constQueue.splice(i, 1)[0];
        this.state.bldgs[q.bldgId] = q.targetLv;
        this.recalcStats(false);
        this.addReport('win', `🏗️ ${q.tr} → Seviye ${q.targetLv}`, 'Kalıcı pozitif buff aktif!', 'mob_skeleton', [`Upgrade complete: ${q.tr} Lv.${q.targetLv}`]);
        fullRender = true;
      }
    }

    // Travel
    if (this.state.travel) {
      const tr = this.state.travel;
      if (tr.ambush) {
        const res = this.runCombatRound(tr.ambush, tr.logs);
        if (res === 'WIN') { this.addExp(tr.ambush.exp); this.state.zen += tr.ambush.zen; tr.ambush = null; fullRender = true; }
        else if (res === 'DEAD') { this.state.hp = Math.max(10, Math.round(this.state.maxHp*0.25)); this.fleeAmbush(true); fullRender = true; }
      } else {
        tr.elapsedMs += 1000;
        if (tr.elapsedMs - tr.lastAmbushCheck >= 14000 && tr.elapsedMs < tr.durMs - 2000) {
          tr.lastAmbushCheck = tr.elapsedMs;
          const rOut = Math.max(this.getOutpostLv(tr.fromId), this.getOutpostLv(tr.toId));
          const rDom = this.getDominanceMod(tr.toId).ambushMult;
          if (Math.random() < Math.max(0.02, (0.20 - rOut * 0.03)) * rDom * Math.max(0, Number(this.state.rates.ambushMult ?? 1))) {
            const mp = MAPS.find(m => m.id === tr.toId && m.mobs.length) || MAPS.find(m=>m.isTown)||MAPS[0];
            const m = this.getRRScaledMob(mp.mobs[Math.floor(Math.random()*mp.mobs.length)]);
            tr.ambush = { ...m, hp: Math.round(m.hp*0.8), maxHp: Math.round(m.hp*0.8) };
            tr.logs.push(`⚠ PUSU! ${m.name} saldırdı!`); fullRender = true;
          }
        }
        if (tr.elapsedMs >= tr.durMs) {
          const dest = MAPS.find(m => m.id === tr.toId);
          this.state.currentMapId = dest.id;
          this.addReport('win', `🧭 ${dest.name} Bölgesine Varıldı`, 'Vault (80 slot) erişilebilir.', 'mob_skeleton', tr.logs);
          this.state.travel = null; fullRender = true;
        }
      }
    }

    // Active Expeditions (Normal / Tower / Diyar Bossu)
    for (let i = this.state.expeditions.length - 1; i >= 0; i--) {
      const e = this.state.expeditions[i];
      if (!e.mob) this.spawnNextMob(e);
      const res = this.runCombatRound(e.mob, e.logs);
      if (res === 'WIN') {
        e.kills += 1;
        this.grantMobRewards(e, e.mob);
        if (e.kind === 'tower') {
          this.state.towerBest = e.mob.floor;
          this.state.expeditions.splice(i, 1);
          if (e.mob.floor % 5 === 0) this.addItemToInv(this.makeItem(`box_kundun_${Math.min(5, Math.ceil(e.mob.floor/10))}`));
          this.addReport('golden', `🗼 Kundun Tower Kat ${e.mob.floor} Geçildi!`, `+${e.totalExp.toLocaleString()} EXP • +${e.totalZen.toLocaleString()} Zen`, 'mob_golden_dragon', e.logs);
        } else if (e.kind === 'boss') {
          this.bossEvent = null;
          this.addDominance(e.mapId, 20);
          this.state.expeditions.splice(i, 1);
          this.addReport('golden', `👹 WORLD BOSS YENİLDİ: ${e.mob.name}!`, `+${e.totalExp.toLocaleString()} EXP • +${e.totalZen.toLocaleString()} Zen`, 'mob_golden_dragon', e.logs);
        } else if (e.kills >= e.targetKills) {
          this.addDominance(e.mapId, e.isAltın ? 20 : 8);
          this.state.expeditions.splice(i, 1);
          const dropStr = e.drops.length ? `<br>Ganimet: <strong class="exc">${e.drops.join(', ')}</strong>` : '';
          this.addReport(e.isAltın?'golden':'win', `${e.isAltın?'🔥':'💀'} ${e.mapName} Seferi Tamamlandı`, `+${e.totalExp.toLocaleString()} EXP • +${e.totalZen.toLocaleString()} Zen${dropStr}`, e.isAltın?'mob_golden_dragon':(e.mob.port||'mob_skeleton'), e.logs);
          if (this.state.autoChain && !this.state.travel) {
            if (this.getInvQty('pot_hp') <= 0) this.addReport('flee', '⏹ Otomatik Zincirleme Durdu', 'Health Potion tükendi!', 'mob_hound', ['Auto-Chain stopped: No HP potions.']);
            else if (this.state.inventory.length >= 40) this.addReport('flee', '⏹ Otomatik Zincirleme Durdu', 'Çanta (40/40) doldu!', 'mob_hound', ['Auto-Chain stopped: Bag full.']);
            else this.startExpedition(e.mapId, { switchTab: false });
          }
        } else this.spawnNextMob(e);
        fullRender = true;
      } else if (res === 'DEAD') {
        this.state.expeditions.splice(i, 1);
        this.addDominance(e.mapId, -10);
        this.state.hp = Math.max(15, Math.round(this.state.maxHp*0.25));
        this.state.currentMapId = 'valeria_1';
        const lastDmg = e.mob && e.mob._lastDealt ? e.mob._lastDealt : 0;
        const killer = e.mob ? e.mob.name : 'Canavar';
        let penTxt = '';
        if (e.kind === 'boss' || (this.state.resets || 0) >= 1) {
          const loss = Math.min(this.state.zen, Math.round((e.totalZen || 0) * 0.30));
          if (loss > 0) { this.state.zen -= loss; penTxt = `<br><span class="red">Ganimet Riski: -${loss.toLocaleString()} geçici Zen kaybedildi (Eşyalar ve Kasa güvende).</span>`; }
        }
        const potTxt = `Kalan İksir: ${this.getInvQty('pot_hp')} HP / ${this.getInvQty('pot_mp')} MP`;
        this.addReport('flee', `☠️ ${e.mapName} - Yenilgi`, `Son Vuruş: <strong class="red">${killer} (${lastDmg} hasar)</strong> • ${potTxt}${penTxt}<br>Lorencia güvenli bölgesine çekildin (Hakimiyet -%10).`, 'mob_hound', e.logs);
        if (window.__tgNotify) {
          window.__tgNotify('exp_dead', `☠️ ${e.mapName} - Yenilgi`, `${killer} (${lastDmg} hasar) tarafından öldürüldün. Lorencia'ya dönüldü.`);
        }
        fullRender = true;
      }
    }

    if (fullRender) { this.renderAll(); this.save(); }
    else this.renderDynamicVitalsAndActive();
  }

  /* ==================== MODALS (ITEM, GRID NPC + CARAVAN, DEPO, ADMIN WITH REAL RESET) ==================== */
  openItemModal(item, source, idxOrSlot) {
    const isExc = item.excOpts && item.excOpts.length > 0, plus = item.plus || 0;
    const titleCls = isExc ? 'exc-title' : (plus >= 7 ? 'high-title' : 'norm-title');
    const curMpTmp = MAPS.find(m => m.id === this.state.currentMapId); const canUpgradeHere = Boolean(curMpTmp && (curMpTmp.isTown || curMpTmp.hasChaos));

    let tt = `<div class="mu-tooltip-card">
      <div class="item-desc-box"><span class="item-desc-sym">${this.getItemSym(item)}</span><div class="item-desc-text">« ${this.getItemBetimleme(item)} »</div></div>
      <div class="mu-tt-title ${titleCls}">${this.fmtItem(item)}</div>
      ${item.maxDmg?`<div class="mu-tt-base">Saldırı Gücü: ${item.minDmg+plus*6+(item.opt||0)} ~ ${item.maxDmg+plus*6+(item.opt||0)}</div>`:''}
      ${item.def?`<div class="mu-tt-base">Savunma: ${item.def+plus*6+(item.opt||0)}</div>`:''}
      ${item.maxDur && item.slot?`<div class="mu-tt-white">Dayanıklılık: [${item.dur}/${item.maxDur}]</div>`:''}
      ${item.reqLv?`<div class="${this.state.level<item.reqLv?'mu-tt-cls-bad':'mu-tt-white'}">Gerekli Seviye: ${item.reqLv}</div>`:''}
      ${item.reqStr?`<div class="${this.state.stats.str<item.reqStr?'mu-tt-cls-bad':'mu-tt-white'}">Gerekli Güç: ${item.reqStr}</div>`:''}
      ${item.reqAgi?`<div class="${this.state.stats.agi<item.reqAgi?'mu-tt-cls-bad':'mu-tt-white'}">Gerekli Çeviklik: ${item.reqAgi}</div>`:''}
      ${item.classes && !this.canClassEquip(item)?`<div class="mu-tt-cls-bad">${item.classes.map(c=>CLASSES[c]?.name||c).join(', ')} kullanabilir.</div>`:''}
      ${item.harmony?`<div class="mu-tt-harmony">${item.harmony.text}</div>`:''}
      ${item.luck?`<div class="mu-tt-blue">Talih (Ruh +%25 / Kritik +%5)</div>`:''}
      ${item.opt>0 && item.slot?`<div class="mu-tt-blue">Ek Özellik +${item.opt}</div>`:''}
      ${isExc ? item.excOpts.map(o=>`<div class="mu-tt-blue">${o.text}</div>`).join('') : ''}
      ${item.desc?`<div class="mu-tt-blue" style="margin-top:4px;">${item.desc}</div>`:''}
    </div>`;

    let btns = '';
    const lockedC = Boolean(item.inCourier);
    const addJewelBtns = () => {
      if (!item.slot || item.slot === 'pet') return '';
      const bQ = this.getInvQty('jewel_bless'), sQ = this.getInvQty('jewel_soul'), lQ = this.getInvQty('jewel_life');
      let h = '';
      if (plus < 6) h += `<button class="g-btn sm cyan" id="itBless" ${!lockedC && bQ > 0 ? '' : 'disabled'}>Bless +${plus+1} (${bQ})</button>`;
      else if (plus < 9) h += `<button class="g-btn sm cyan" id="itSoul" ${!lockedC && sQ > 0 ? '' : 'disabled'}>Soul +${plus+1} (${sQ})</button>`;
      else if (plus < 11) h += `<button class="g-btn sm gold-cta" id="itGoChaos">Chaos Goblin (+${plus+1})</button>`;
      if ((item.opt || 0) < 28) h += `<button class="g-btn sm" id="itLife" ${!lockedC && lQ > 0 ? '' : 'disabled'}>Life +4 (${lQ})</button>`;
      return h;
    };
    if (source === 'inv') {
      if (item.slot) {
        const ok = this.canClassEquip(item);
        btns += `<button class="g-btn gold-cta" id="itEq" ${ok?'':'disabled'}>Kuşan</button>`;
        if (item.slot === 'weapon' && CLASSES[this.state.classId].dual && ok) btns += `<button class="g-btn" id="itEqL">Sol Ele</button>`;
        btns += addJewelBtns();
      }
      if (item.type === 'box') btns += `<button class="g-btn gold-cta" id="itBox">Kutuyu Aç</button>`;
      if (item.type === 'skillbook') btns += `<button class="g-btn gold-cta" id="itLearn">Öğren</button>`;
      if (item.type === 'afk_scroll') btns += `<button class="g-btn gold-cta" id="itUseAfk">Kullan (+15 dk)</button>`;
      btns += `<button class="g-btn" id="itToVault">Kasaya</button>`;
      if (this.state.currentMapId === 'arena') btns += `<button class="g-btn gold-cta" id="itListMarket">Tezgah</button>`;
      btns += `<button class="g-btn danger" id="itSell">Sat (+${Math.round((item.price||1500)*0.3).toLocaleString()})</button>`;
    } else if (source === 'equip') {
      btns += `<button class="g-btn" id="itUneq" ${lockedC?'disabled':''}>${lockedC?'Kervanda':'Çıkar'}</button>`;
      if (item.dur < item.maxDur) btns += `<button class="g-btn sm" id="itRepair">Tamir (1.5k)</button>`;
      btns += addJewelBtns();
    } else if (source === 'storage') {
      btns += `<button class="g-btn gold-cta" id="itFromVault">Çantaya Al</button>`;
    }

    this.openModal(`${tt}<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;">${btns}<button class="g-btn sm" id="mClose">Kapat</button></div>`);
    document.getElementById('mClose').onclick = () => this.closeModal();

    const doEquip = (forced) => {
      if (this.state.level < (item.reqLv || 1)) return alert(`Lv.${item.reqLv} gerekli!`);
      if (item.reqStr && this.state.stats.str < item.reqStr) return alert(`Yetersiz STR! Gerekli: ${item.reqStr} (Şu an: ${this.state.stats.str})`);
      if (item.reqAgi && this.state.stats.agi < item.reqAgi) return alert(`Yetersiz AGI! Gerekli: ${item.reqAgi} (Şu an: ${this.state.stats.agi})`);
      let sl = forced || item.slot;
      if (sl === 'ring') sl = !this.state.equipped.ring1 ? 'ring1' : 'ring2';
      const prev = this.state.equipped[sl];
      this.state.equipped[sl] = item; this.state.inventory.splice(idxOrSlot, 1);
      if (prev) this.addItemToInv(prev);
      this.recalcStats(false); this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itEq')) document.getElementById('itEq').onclick = () => doEquip();
    if (document.getElementById('itEqL')) document.getElementById('itEqL').onclick = () => doEquip('shield');
    if (document.getElementById('itUneq')) document.getElementById('itUneq').onclick = () => {
      if (!this.addItemToInv(this.state.equipped[idxOrSlot])) return alert('Çanta dolu!');
      this.state.equipped[idxOrSlot] = null; this.recalcStats(false); this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itRepair')) document.getElementById('itRepair').onclick = () => {
      if (this.state.zen < 1500) return alert('Yetersiz Zen!');
      this.state.zen -= 1500; item.dur = item.maxDur; this.recalcStats(false); this.openItemModal(item, source, idxOrSlot); this.renderAll(); this.save();
    };
    if (document.getElementById('itUseAfk')) document.getElementById('itUseAfk').onclick = () => {
      this.closeModal(); this.useAfkScroll();
    };
    if (document.getElementById('itSell')) document.getElementById('itSell').onclick = () => {
      const val = Math.round((item.price || 1500) * 0.3);
      if (item.stackable && item.qty > 1) item.qty--; else this.state.inventory.splice(idxOrSlot, 1);
      this.state.zen += val; this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itToVault')) document.getElementById('itToVault').onclick = () => {
      if (this.account.storage.length >= 80) return alert('Vault dolu (80/80)!');
      this.account.storage.push(this.state.inventory.splice(idxOrSlot, 1)[0]);
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itFromVault')) document.getElementById('itFromVault').onclick = () => {
      if (!this.addItemToInv(this.account.storage[idxOrSlot])) return alert('Çanta dolu!');
      this.account.storage.splice(idxOrSlot, 1); this.closeModal(); this.openStorageModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itListMarket')) document.getElementById('itListMarket').onclick = () => {
      const price = parseInt(prompt('Satış fiyatı (Zen):', String(Math.max(10000, item.price||25000))), 10);
      if (!price || price < 1000) return;
      this.account.myStadiumListings.push({ uid:`my_${Date.now()}`, item:this.state.inventory.splice(idxOrSlot,1)[0], price });
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itLearn')) document.getElementById('itLearn').onclick = () => {
      const sk = SKILLS_DB[item.skillId];
      if (!sk) return this.pushToast('Beceri tanımı bulunamadı!', 'warn');
      if (!sk.classes.includes(this.state.classId)) return this.pushToast('Bu beceri sınıfına uygun değil!', 'warn');
      if (this.state.level < sk.reqLv) return this.pushToast(`Bu beceri için Lv.${sk.reqLv} gerekli!`, 'warn');
      this.state.learnedYeteneks = this.state.learnedYeteneks || [];
      if (!this.state.learnedYeteneks.includes(sk.id)) this.state.learnedYeteneks.push(sk.id);
      this.state.activeYetenek = sk.id;
      const invIdx = this.state.inventory.findIndex(x => x && x.uid === item.uid);
      if (invIdx !== -1) this.state.inventory.splice(invIdx, 1);
      else if (typeof idxOrSlot === 'number' && this.state.inventory[idxOrSlot]) this.state.inventory.splice(idxOrSlot, 1);
      this.recalcStats(false); this.closeModal(); this.renderAll(); this.save();
      this.pushToast(`Beceri öğrenildi: ${sk.name}`, 'ok');
    };
    if (document.getElementById('itBox')) document.getElementById('itBox').onclick = () => {
      const tier = item.boxTier || 1;
      const pool = Object.values(ITEMS_DB).filter(x => x.slot && x.slot !== 'wings' && x.slot !== 'pet' && x.tier === tier);
      this.state.inventory.splice(idxOrSlot, 1);
      if (pool.length) {
        const rew = this.makeItem(pool[Math.floor(Math.random()*pool.length)].id, { plus:0, luck:Math.random()<0.45, opt:Math.random()<0.5?8:0, exc:true });
        this.addItemToInv(rew);
        this.addReport('golden', `🎁 ${item.name} Açıldı!`, `Çıkan: <strong class="exc">${this.fmtItem(rew)}</strong>`, 'mob_golden_dragon', [`Opened ${item.name}`]);
      }
      this.closeModal(); this.renderAll(); this.save();
    };
    const applyJ = (jId) => {
      if (item.inCourier) return;
      if (!this.consumeInvQty(jId, 1)) return;
      const fB = ((this.state.bldgs.forge || 1) - 1) * 0.02 + (this.state.doctrine === 'crafter' ? 0.10 : 0);
      let ok = false;
      if (jId === 'jewel_bless' && item.plus < 6) {
        item.plus++; ok = true;
      } else if (jId === 'jewel_soul' && item.plus >= 6 && item.plus < 9) {
        const rate = Math.min(0.95, (item.luck ? 0.75 : 0.50) + fB);
        if (Math.random() < rate) { item.plus++; ok = true; }
        else { item.plus = Math.max(0, item.plus - 1); }
      } else if (jId === 'jewel_life' && (item.opt || 0) < 28) {
        if (Math.random() < Math.min(0.95, 0.75 + fB)) { item.opt = Math.min(28, (item.opt || 0) + 4); ok = true; }
      }
      this.recalcStats(false);
      this.pushToast(ok ? `Başarılı: ${this.fmtItem(item)}` : `Başarısız! (${this.fmtItem(item)})`, ok ? 'ok' : 'warn');
      this.openItemModal(item, source, idxOrSlot);
      this.renderAll(); this.save();
    };
    if (document.getElementById('itBless')) document.getElementById('itBless').onclick = () => applyJ('jewel_bless');
    if (document.getElementById('itSoul'))  document.getElementById('itSoul').onclick = () => applyJ('jewel_soul');
    if (document.getElementById('itLife'))  document.getElementById('itLife').onclick = () => applyJ('jewel_life');
    if (document.getElementById('itGoChaos')) document.getElementById('itGoChaos').onclick = () => {
      this.closeModal();
      this.openBuildingModal('chaos');
    };
  }

  // Universal NPC Modal with Square Grid Inventory + Caravan/Courier when away from Lorencia!
  openBuildingModal(bId) {
    if (bId === 'depot') return this.openStorageModal(true);
    const b = BUILDINGS[bId], lv = this.state.bldgs[bId] || 1;
    const isMax = lv >= BLDG_MAX_LV;
    const curMpB = MAPS.find(m => m.id === this.state.currentMapId); const isLocal = Boolean(curMpB && (curMpB.isTown || (bId === 'chaos' && curMpB.hasChaos)));
    const cost = b.baseCost ? Math.round(b.baseCost * Math.pow(1.22, lv - 1)) : 0;
    const inQ = this.state.constQueue.some(q => q.bldgId === bId);
    const durSec = Math.max(5, Math.round((15 + lv * 8) / Math.max(1, this.state.rates.speedMult || 1)));

    let bodyHtml = '';
    if (b.shop && b.shop.length) {
      bodyHtml = `<div class="npc-shop-grid">` + b.shop.map(id => {
        const it = ITEMS_DB[id]; if (!it) return '';
        const pack = it.type === 'potion' ? 10 : 1, p = (it.price || 1500) * pack;
        return `<div class="npc-shop-cell" data-buy="${id}" data-pack="${pack}" data-price="${p}" title="${it.name}">
          <div class="shop-text-ico">${this.getItemSym(it)}</div>
          <div class="n-nm">${it.name}${pack>1?' x10':''}</div>
          <div class="n-pr">${p.toLocaleString()}</div>
        </div>`;
      }).join('') + `</div>`;
    } else if (bId === 'chaos') {
      const cBonus = ((this.state.bldgs.chaos || 1) - 1) * 4 + (this.state.doctrine === 'crafter' ? 10 : 0);
      const upgList = [];
      Object.entries(this.state.equipped).forEach(([sl, it]) => {
        if (it && it.slot && it.slot !== 'pet' && (it.plus === 9 || it.plus === 10)) upgList.push({ src:'equip', key:sl, it });
      });
      this.state.inventory.forEach((it, idx) => {
        if (it && it.slot && it.slot !== 'pet' && (it.plus === 9 || it.plus === 10)) upgList.push({ src:'inv', key:idx, it });
      });
      const bQ = this.getInvQty('jewel_bless'), sQ = this.getInvQty('jewel_soul'), cQ = this.getInvQty('jewel_chaos');
      const mixRows = upgList.length ? upgList.map((entry, idx) => {
        const it = entry.it, nextP = it.plus + 1;
        const needBS = nextP === 10 ? 1 : 2, needZen = nextP === 10 ? 150000 : 300000;
        const rate = Math.min(95, (nextP === 10 ? 60 : 50) + (it.luck ? 20 : 0) + cBonus);
        const canMix = bQ >= needBS && sQ >= needBS && cQ >= 1 && this.state.zen >= needZen;
        return `<div class="market-row">
          <div style="min-width:0;">
            <strong class="${this.getPlusGlowClass(it)}">${this.fmtItem(it)} → +${nextP}</strong>
            <div class="muted" style="font-size:9px;">${needBS}x Bless + ${needBS}x Soul + 1x Chaos + ${(needZen/1000)}k Zen • Şans: <strong class="exc">%${rate}</strong> (Yanarsa +7)</div>
          </div>
          <button class="g-btn sm gold-cta" data-chaos-mix="${idx}" ${canMix ? '' : 'disabled'}>+${nextP} Bas</button>
        </div>`;
      }).join('') : `<div class="muted" style="font-size:9.5px;text-align:center;padding:6px;">+9 veya +10 ekipman yok. Önce çantandan Bless/Soul ile +9'a bas!</div>`;

      this._chaosUpgList = upgList;
      bodyHtml = `
        <div style="font-size:10px;font-weight:900;color:var(--gold-hi);">🔥 +10 / +11 CHAOS COMBINATION (Bless:${bQ} • Soul:${sQ} • Chaos:${cQ})</div>
        <div style="display:flex;flex-direction:column;gap:4px;">${mixRows}</div>
        <div class="tt-sep"></div>
        <div style="font-size:10px;font-weight:900;color:var(--gold-hi);">🪽 KANAT ÜRETİMİ (Chaos Machine)</div>
        <div class="market-row"><div><strong class="gold">1st Level Wings (2.5x Hız)</strong><div class="muted" style="font-size:9px;">1x Jewel of Chaos + 120k Zen (%${Math.min(95, 70 + cBonus)})</div></div><button class="g-btn sm gold-cta" id="mkW1">Üret</button></div>
        <div class="market-row"><div><strong class="exc">Wings of Dragon (5.0x Hız)</strong><div class="muted" style="font-size:9px;">2x Jewel of Chaos + 450k Zen (%${Math.min(95, 65 + cBonus)})</div></div><button class="g-btn sm gold-cta" id="mkW2">Üret</button></div>`;
    } else if (bId === 'camp') {
      const cap = this.getMaxAfkMin();
      const bud = this.state.afk ? (this.state.afk.budgetMin || 0) : 0;
      const scr = this.getInvQty('afk_scroll');
      bodyHtml = `<div style="background:#120f0c;border:1px solid var(--bronze);border-radius:4px;padding:7px;font-size:10px;display:flex;flex-direction:column;gap:5px;">
        <div>🌙 Mevcut AFK Tavanı: <strong class="gold">${cap} dk</strong> <small class="muted">(Maks Lv.25 = 120 dk)</small></div>
        <div>⏳ Yüklü AFK Süresi: <strong class="exc">${bud} / ${cap} dk</strong> • 📜 Scroll: <strong class="gold">${scr}</strong></div>
        <div class="row-2">
          <button class="g-btn sm gold-cta" style="flex:1;" id="cUseScr" ${scr>0&&bud<cap?'':'disabled'}>📜 +15 dk Yükle</button>
          <button class="g-btn sm cyan" style="flex:1;" id="cGoSefer">⚔️ Sefer'e Git</button>
        </div>
      </div>`;
    }

    this.openModal(`
      <div class="m-head"><h3>${b.name} (${b.tr})</h3><button class="g-btn sm" id="mClose">✕</button></div>
      ${!isLocal ? `<div class="red" style="font-size:9.5px;text-align:center;font-weight:800;">🐎 Uzaktasın: Satın alma &amp; yükseltme Kervan/Elçi ile yapılır (Baskın riski var!)</div>` : ''}
      ${bodyHtml}
      ${b.baseCost > 0 ? `<div class="tt-sep"></div><div style="font-size:10px;"><strong>Buff:</strong> <span class="gold">Lv.${lv}/${BLDG_MAX_LV}</span> (${b.buffDesc})</div>
      <button class="g-btn gold-cta full" id="bUpgBtn" ${inQ || isMax ? 'disabled' : ''}>${isMax ? '★ MAX SEVİYE (Lv.25)' : (inQ ? 'Yükseliyor...' : `${isLocal ? 'Yükselt' : '🐎 Elçi Gönder'}: Lv.${lv+1} (${cost.toLocaleString()} Zen)`)}</button>` : ''}
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();

    document.querySelectorAll('[data-buy]').forEach(cell => cell.onclick = () => {
      const id = cell.dataset.buy, pack = parseInt(cell.dataset.pack, 10);
      this.openNpcBuyPreview(bId, id, pack, isLocal);
    });

    if (document.getElementById('cUseScr')) document.getElementById('cUseScr').onclick = () => { this.useAfkScroll(); this.openBuildingModal('camp'); };
    if (document.getElementById('cGoSefer')) document.getElementById('cGoSefer').onclick = () => { this.closeModal(); this.setTab('sefer'); };
    if (document.getElementById('bUpgBtn') && !document.getElementById('bUpgBtn').disabled) {
      document.getElementById('bUpgBtn').onclick = () => {
        if (lv >= BLDG_MAX_LV) return;
        if (this.state.zen < cost) return alert('Yetersiz Zen!');
        if (isLocal) {
          this.state.zen -= cost; const now = Date.now();
          this.state.constQueue.push({ bldgId:bId, tr:b.tr, targetLv:lv+1, start:now, end:now+durSec*1000 });
          this.closeModal(); this.renderAll(); this.save();
        } else {
          this.sendCaravan(`${b.tr} Lv.${lv+1}`, cost, { type:'upgrade', bldgId:bId, targetLv:lv+1 });
          this.closeModal();
        }
      };
    }

    const craftWing = (t) => {
      if (!isLocal) return alert('Chaos Machine için Valeria veya Sylvaria\'da olmalısın!');
      const cN = t===1?1:2, zN = t===1?120000:450000;
      if (this.getInvQty('jewel_chaos') < cN || this.state.zen < zN) return alert('Yetersiz Jewel of Chaos veya Zen!');
      this.consumeInvQty('jewel_chaos', cN); this.state.zen -= zN;
      if (Math.random() < (t===1?0.7:0.65)+((this.state.bldgs.chaos||1)-1)*0.04) {
        const wId = t===2?'wings_dragon':(this.state.classId==='DW'?'wings_heaven':(this.state.classId==='ELF'?'wings_elf':'wings_satan'));
        const w = this.makeItem(wId, { plus:0, luck:Math.random()<0.5, exc:t===2 });
        this.addItemToInv(w); this.addReport('golden', `🪽 Chaos Başarılı: ${w.name}`, 'Çantana eklendi!', 'mob_golden_dragon', [`Crafted ${w.name}`]);
      } else this.addReport('flee', '👺 Chaos Machine Yandı', 'Başarısız oldu.', 'mob_hound', ['Mix failed.']);
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('mkW1')) document.getElementById('mkW1').onclick = () => craftWing(1);
    if (document.getElementById('mkW2')) document.getElementById('mkW2').onclick = () => craftWing(2);
    document.querySelectorAll('[data-chaos-mix]').forEach(btn => btn.onclick = () => {
      if (!isLocal) return alert('Chaos Machine (+10/+11) için Lorencia veya Noria\'da olmalısın!');
      const entry = (this._chaosUpgList || [])[parseInt(btn.dataset.chaosMix, 10)];
      if (!entry || !entry.it) return;
      const it = entry.it, nextP = it.plus + 1;
      const needBS = nextP === 10 ? 1 : 2, needZen = nextP === 10 ? 150000 : 300000;
      const cBonus = ((this.state.bldgs.chaos || 1) - 1) * 4 + (this.state.doctrine === 'crafter' ? 10 : 0);
      const rate = Math.min(95, (nextP === 10 ? 60 : 50) + (it.luck ? 20 : 0) + cBonus);
      if (this.getInvQty('jewel_bless') < needBS || this.getInvQty('jewel_soul') < needBS || this.getInvQty('jewel_chaos') < 1 || this.state.zen < needZen) {
        return alert('Yetersiz Jewel veya Zen!');
      }
      this.consumeInvQty('jewel_bless', needBS);
      this.consumeInvQty('jewel_soul', needBS);
      this.consumeInvQty('jewel_chaos', 1);
      this.state.zen -= needZen;
      if (Math.random() * 100 < rate) {
        it.plus = nextP;
        this.recalcStats(false);
        this.addReport('golden', `🔥 Chaos Goblin Başarılı: ${this.fmtItem(it)}`, `+${nextP} parıltısı mühürlendi!`, 'mob_golden_dragon', [`[Chaos] ${this.fmtItem(it)} SUCCESS`]);
        this.pushToast(`TEBRİKLER! ${this.fmtItem(it)}`, 'ok');
      } else {
        it.plus = 7;
        this.recalcStats(false);
        this.addReport('flee', `💥 Chaos Goblin Yandı: ${this.fmtItem(it)}`, `Kombinasyon başarısız oldu, eşya +7'ye düştü.`, 'mob_hound', [`[Chaos] ${it.name} FAIL -> +7`]);
        this.pushToast(`Yandı! ${it.name} +7'ye düştü.`, 'warn');
      }
      this.renderAll(); this.save();
      this.openBuildingModal('chaos');
    });
  }


  openNpcBuyPreview(bId, itemId, defaultQty, isLocal) {
    const it = ITEMS_DB[itemId];
    if (!it) return;
    let qty = defaultQty || 1;
    const clsOk = this.canClassEquip(it);
    const unitPrice = it.price || 1500;
    const renderPrev = () => {
      const total = unitPrice * qty;
      const clsNames = it.classes ? it.classes.map(c => CLASSES[c]?.tag || c).join(', ') : 'Tüm Sınıflar';
      this.openModal(`
        <div class="m-head"><h3>🛍️ Eşya İncele</h3><button class="g-btn sm" id="npBack">← Tezgah</button></div>
        <div class="mu-tooltip-card">
          <div class="item-desc-box"><span class="item-desc-sym">${this.getItemSym(it)}</span><div class="item-desc-text">« ${this.getItemBetimleme(it)} »</div></div>
          <div class="mu-tt-title norm-title">${it.name}${qty>1?` x${qty}`:''}</div>
          ${it.maxDmg ? `<div class="mu-tt-base">Saldırı Gücü: ${it.minDmg} ~ ${it.maxDmg}</div>` : ''}
          ${it.def ? `<div class="mu-tt-base">Savunma: ${it.def}</div>` : ''}
          ${it.reqLv ? `<div class="mu-tt-white">Gerekli Seviye: ${it.reqLv}</div>` : ''}
          ${it.reqStr ? `<div class="mu-tt-white">STR required: ${it.reqStr}</div>` : ''}
          ${it.reqAgi ? `<div class="mu-tt-white">AGI required: ${it.reqAgi}</div>` : ''}
          ${it.classes ? `<div class="${clsOk?'mu-tt-cls-ok':'mu-tt-cls-bad'}">Sınıflar: ${clsNames}</div>` : ''}
          ${it.desc ? `<div class="mu-tt-blue" style="margin-top:4px;">${it.desc}</div>` : ''}
          <div class="mu-tt-harmony" style="margin-top:6px;">Fiyat: ${total.toLocaleString()} Zen</div>
        </div>
        ${it.stackable ? `<div class="row-2" style="justify-content:center;">
          <button class="g-btn sm ${qty===1?'gold-cta':''}" data-npq="1">x1</button>
          <button class="g-btn sm ${qty===5?'gold-cta':''}" data-npq="5">x5</button>
          <button class="g-btn sm ${qty===10?'gold-cta':''}" data-npq="10">x10</button>
          <button class="g-btn sm ${qty===25?'gold-cta':''}" data-npq="25">x25</button>
        </div>` : ''}
        ${!isLocal ? `<div class="red" style="font-size:9px;text-align:center;">🐎 Kervan süresi: ${this.fmtTime(Math.max(6, Math.round(this.getTravelSeconds(this.state.currentMapId, 'valeria_1') * 0.75))*1000)}</div>` : ''}
        <div class="row-2">
          <button class="g-btn gold-cta" style="flex:1;" id="npConfirmBuy">${isLocal ? '🛒 Satın Al' : '🐎 Kervanla Al'} (${total.toLocaleString()})</button>
          <button class="g-btn sm" id="npCancel">Kapat</button>
        </div>
      `);
      document.getElementById('npBack').onclick = () => this.openBuildingModal(bId);
      document.getElementById('npCancel').onclick = () => this.closeModal();
      document.querySelectorAll('[data-npq]').forEach(btn => btn.onclick = () => {
        qty = parseInt(btn.dataset.npq, 10);
        renderPrev();
      });
      document.getElementById('npConfirmBuy').onclick = () => {
        if (this.state.zen < total) return alert('Yetersiz Zen!');
        if (isLocal) {
          if (!this.addItemToInv(this.makeItem(itemId, { plus:0, qty }))) return alert('Çanta dolu!');
          this.state.zen -= total; this.renderAll(); this.save();
          this.openBuildingModal(bId);
        } else {
          this.sendCaravan(`${it.name}${qty>1?' x'+qty:''}`, total, { type:'buy', itemId, qty });
          this.closeModal();
        }
      };
    };
    renderPrev();
  }

  openStorageModal(allowUpgrade = false) {
    const lv = this.state.bldgs.depot || 1, isMax = lv >= BLDG_MAX_LV, cost = Math.round(BUILDINGS.depot.baseCost * Math.pow(1.22, lv - 1));
    let cells = '';
    for (let i = 0; i < 80; i++) {
      const it = this.account.storage[i];
      cells += it ? `<div class="inv-cell has-it${it.excOpts?.length?' exc-glow':''}" data-stidx="${i}" title="${this.fmtItem(it)}">${this.renderItemTile(it)}${it.plus?`<span class="plus-tag">+${it.plus}</span>`:''}${it.stackable&&it.qty>1?`<span class="qty-tag">${it.qty}</span>`:''}</div>` : `<div class="inv-cell"></div>`;
    }
    this.openModal(`
      <div class="m-head"><h3>📦 DEPO (${this.account.storage.length}/80)</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div style="display:flex;justify-content:space-between;font-size:10.5px;"><span>Çanta: <strong class="gold">${this.state.zen.toLocaleString()}</strong></span><span>Vault: <strong class="exc">${this.account.storageZen.toLocaleString()}</strong></span></div>
      <div class="row-2"><input type="number" id="stZenAmt" class="g-input" value="10000" /><button class="g-btn sm gold-cta" id="stDep">Yatır</button><button class="g-btn sm" id="stWith">Çek</button></div>
      <div class="storage-grid">${cells}</div>
      ${allowUpgrade ? `<button class="g-btn gold-cta full" id="stUpg" ${isMax?'disabled':''}>${isMax ? '★ DEPO MAX SEVİYE (Lv.25)' : `Vault Lv.${lv+1}/${BLDG_MAX_LV} (${cost.toLocaleString()} Zen • -%5 Baskın Riski)`}</button>` : ''}
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-stidx]').forEach(el => el.onclick = () => this.openItemModal(this.account.storage[parseInt(el.dataset.stidx,10)], 'storage', parseInt(el.dataset.stidx,10)));
    document.getElementById('stDep').onclick = () => { const a = Math.max(0, parseInt(document.getElementById('stZenAmt').value,10)||0); if(a>this.state.zen) return; this.state.zen-=a; this.account.storageZen+=a; this.openStorageModal(allowUpgrade); this.renderAll(); this.save(); };
    document.getElementById('stWith').onclick = () => { const a = Math.max(0, parseInt(document.getElementById('stZenAmt').value,10)||0); if(a>this.account.storageZen) return; this.account.storageZen-=a; this.state.zen+=a; this.openStorageModal(allowUpgrade); this.renderAll(); this.save(); };
    if (document.getElementById('stUpg')) document.getElementById('stUpg').onclick = () => {
      if (lv >= BLDG_MAX_LV) return;
      if (this.state.zen < cost) return alert('Yetersiz Zen!');
      this.state.zen -= cost; const now = Date.now();
      this.state.constQueue.push({ bldgId:'depot', tr:'Vault', targetLv:lv+1, start:now, end:now+15000 });
      this.closeModal(); this.renderAll(); this.save();
    };
  }

  // WORKING Admin Panel with real Character Reset & Full Account Wipe!
  openAdminModal() {
    const itemOpts = Object.values(ITEMS_DB).map(it => `<option value="${it.id}">${it.name}</option>`).join('');
    const mapOpts = MAPS.filter(m => !m.isMarket && !m.isTower).map(m => `<option value="${m.id}">${m.name}</option>`).join('');
    const r = this.state.rates || {};
    const plusOpts = Array.from({length:12}, (_,i) => `<option value="${i}" ${i===11?'selected':''}>+${i}</option>`).join('');
    const optOpts = [0,4,8,12,16,20,24,28].map(v => `<option value="${v}" ${v===28?'selected':''}>+${v} Opt</option>`).join('');

    this.openModal(`
      <div class="m-head"><h3>👑 ADMIN PANEL (v19 • Kıtasal Golden Invasion (30 dk))</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div class="tab-pills">
        <div class="tab-pill active" data-atab="rates">⚙️ Ayar</div>
        <div class="tab-pill" data-atab="items">🗡️ Eşya</div>
        <div class="tab-pill" data-atab="gifts">🎁 Kod Üret</div>
        <div class="tab-pill" data-atab="db">💾 DB</div>
      </div>

      <div id="aPane_rates" style="display:flex;flex-direction:column;gap:4px;">
        <div class="rate-row"><span>Level Başı Stat Puanı:</span><input type="text" inputmode="numeric" id="aPts" value="${r.ptsPerLevel??20}"></div>
        <div class="rate-row"><span>EXP Çarpanı (x):</span><input type="text" inputmode="decimal" id="aExp" value="${r.expRate??1}"></div>
        <div class="rate-row"><span>Zen Çarpanı (x):</span><input type="text" inputmode="decimal" id="aZenR" value="${r.zenRate??1}"></div>
        <div class="rate-row"><span>Oyun/Sefer Hızı (x):</span><input type="text" inputmode="decimal" id="aSpd" value="${r.speedMult??1}"></div>
        <div class="tt-sep"></div>
        <div class="rate-row"><span>Canavar HP Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobHp" value="${r.mobHpMult??1}"></div>
        <div class="rate-row"><span>Canavar Hasar Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobAtk" value="${r.mobAtkMult??0.85}"></div>
        <div class="rate-row"><span>Canavar Defans Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobDef" value="${r.mobDefMult??0.85}"></div>
        <div class="rate-row"><span>Oyuncu Hasar Çarpanı (x):</span><input type="text" inputmode="decimal" id="aPlDmg" value="${r.playerDmgMult??1.15}"></div>
        <div class="rate-row"><span>Oyuncu Defans Çarpanı (x):</span><input type="text" inputmode="decimal" id="aPlDef" value="${r.playerDefMult??1.15}"></div>
        <div class="tt-sep"></div>
        <div class="rate-row"><span>Eşya / Jewel / EXP Ganimet (%):</span>
          <div style="display:flex;gap:3px;">
            <input type="text" style="width:42px;" id="aDrItem" value="${r.itemGanimetPct??24}">
            <input type="text" style="width:42px;" id="aDrJwl" value="${r.jewelGanimetPct??14}">
            <input type="text" style="width:42px;" id="aDrTp" value="${r.tpGanimetPct??4}">
          </div>
        </div>
        <div class="rate-row"><span>Baskın Riski (0=Kapalı, 1=Normal):</span><input type="text" inputmode="decimal" id="aAmb" value="${r.ambushMult??1}"></div>
        <button class="g-btn gold-cta full" id="aSaveRates">💾 Tüm Oranları Kaydet</button>
        <div class="row-2">
          <select id="aEvMap" class="g-input">${mapOpts}</select>
          <button class="g-btn gold-cta sm" id="aTrigGold">Altın</button>
          <button class="g-btn boss-cta sm" id="aTrigBoss">Boss</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          <button class="g-btn sm exc-btn" id="aHealFix">❤️ Full HP/Tamir</button>
          <button class="g-btn sm" id="aStatReset">🔄 Stat Sıfırla</button>
          <button class="g-btn sm" id="aLv50">+50 Lv</button>
          <button class="g-btn sm" id="aRR5">+1 Kıdem</button>
          <button class="g-btn sm" id="aTw3">+3 Kule Katı</button>
          <button class="g-btn sm" id="aZen500k">+500k Zen</button>
          <button class="g-btn sm" id="aPots">+50 İksir</button>
          <button class="g-btn sm" id="aTps">+5 EXP</button>
          <button class="g-btn sm" id="aJewels">+10 Jewel</button>
          <button class="g-btn sm" id="aAfkScr">+5 AFK Scroll</button>
          <button class="g-btn sm cyan" id="aSimAfk">⏱️ +15dk AFK Test</button>
        </div>
      </div>

      <div id="aPane_items" class="hidden" style="display:flex;flex-direction:column;gap:6px;">
        <div class="row-2">
          <select id="aTarget" class="g-input" style="flex:1;">
            <option value="storage" selected>📦 Hedef: Kasa (Vault)</option>
            <option value="inv">🎒 Hedef: Çanta</option>
          </select>
          <input type="number" id="aQty" class="g-input" style="width:62px;" min="1" max="99" value="1" title="Adet" />
        </div>
        <select id="aItemSel" class="g-input">${itemOpts}</select>
        <div class="row-2">
          <select id="aPlus" class="g-input">${plusOpts}</select>
          <select id="aAddOpt" class="g-input">${optOpts}</select>
        </div>
        <div style="display:flex;gap:10px;font-size:10px;align-items:center;flex-wrap:wrap;">
          <label class="luck" style="display:flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="aLuckChk" checked> Luck</label>
          <label class="gold" style="display:flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" id="aHarmChk" checked> Harmony</label>
          <button class="g-btn sm exc-btn" id="aFullOptBtn" style="margin-left:auto;">✨ Full Option</button>
          <button class="g-btn sm" id="aClrOptBtn">Temizle</button>
        </div>
        <div id="aExcBox" class="exc-opt-list"></div>
        <button class="g-btn gold-cta full" id="aGive">➕ Eşyayı Ekle</button>
        <button class="g-btn exc-btn full hidden" id="aGiveSet">🛡️ 5 Parça Tam Set Ekle (Seçili Opsiyonlarla)</button>
      </div>

      <div id="aPane_gifts" class="hidden" style="display:flex;flex-direction:column;gap:6px;">
        <div class="muted" style="font-size:9.5px;">Her kullanıcı kodu yalnızca 1 kez kullanabilir.</div>
        <div class="row-2">
          <input type="text" id="agCode" class="g-input" placeholder="Kod (ör: OTUKEN27)" style="text-transform:uppercase;" />
          <input type="number" id="agZen" class="g-input" placeholder="Zen" value="25000" style="width:95px;" />
        </div>
        <div class="row-2">
          <select id="agItem" class="g-input" style="flex:1;"><option value="">-- Eşya Yok --</option>${itemOpts}</select>
          <input type="number" id="agQty" class="g-input" min="1" max="99" value="1" style="width:58px;" />
        </div>
        <input type="text" id="agMsg" class="g-input" placeholder="Ödül açıklaması (opsiyonel)" />
        <button class="g-btn gold-cta full" id="agCreateBtn">🎁 Hediye Kodu Oluştur</button>
        <div id="agList" style="display:flex;flex-direction:column;gap:4px;max-height:140px;overflow-y:auto;"></div>
      </div>

      <div id="aPane_db" class="hidden" style="display:flex;flex-direction:column;gap:6px;">
        <button class="g-btn danger full" id="aResetChar">♻️ Sadece Bu Karakteri Sıfırla (Lv.1)</button>
        <button class="g-btn danger full" id="aWipeAll">💣 TÜM HESABI &amp; DEPOYU SİL (Tam Sıfırlama)</button>
        <div class="tt-sep"></div>
        <button class="g-btn gold-cta full" id="aExportJson">💾 JSON Yedek İndir</button>
      </div>
    `);

    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-atab]').forEach(t => t.onclick = () => {
      document.querySelectorAll('[data-atab]').forEach(x => x.classList.remove('active')); t.classList.add('active');
      ['rates','items','gifts','db'].forEach(k => document.getElementById(`aPane_${k}`).classList.toggle('hidden', k !== t.dataset.atab));
    });

    // Dynamic Exc Option list based on selected item
    const getSetPrefix = (id) => {
      const m = id.match(/^(.*)_(helm|armor|pants|gloves|boots)$/);
      return m ? m[1] : null;
    };
    const refreshExcBox = () => {
      const id = document.getElementById('aItemSel').value;
      const tpl = ITEMS_DB[id];
      const box = document.getElementById('aExcBox');
      const setBtn = document.getElementById('aGiveSet');
      const pref = getSetPrefix(id);
      setBtn.classList.toggle('hidden', !pref);
      if (pref) setBtn.textContent = `🛡️ 5 Parça Tam Set Ekle (${pref.replace('_',' ').toUpperCase()})`;
      if (!tpl || !tpl.slot || tpl.slot === 'pet') {
        box.innerHTML = `<div class="muted" style="text-align:center;padding:4px;">Bu eşya için Excellent opsiyonu yok.</div>`;
        return;
      }
      const pool = (tpl.slot === 'weapon' || tpl.slot === 'pendant') ? EXC_WEAPON_POOL : EXC_ARMOR_POOL;
      box.innerHTML = pool.map(o => `<label><input type="checkbox" class="aExcOpt" value="${o.id}" checked> ${o.text}</label>`).join('');
    };
    document.getElementById('aItemSel').onchange = refreshExcBox;
    document.getElementById('aFullOptBtn').onclick = () => document.querySelectorAll('.aExcOpt').forEach(c => c.checked = true);
    document.getElementById('aClrOptBtn').onclick = () => document.querySelectorAll('.aExcOpt').forEach(c => c.checked = false);
    refreshExcBox();

    const renderAdminGifts = () => {
      const box = document.getElementById('agList');
      if (!box) return;
      const codes = this.account.adminGiftCodes || {};
      const keys = Object.keys(codes);
      if (!keys.length) {
        box.innerHTML = '<div class="muted" style="font-size:10px;text-align:center;">Henüz kod oluşturulmadı.</div>';
        return;
      }
      box.innerHTML = keys.map(k => {
        const g = codes[k];
        const itNm = g.itemId && ITEMS_DB[g.itemId] ? ` + ${ITEMS_DB[g.itemId].name} x${g.qty||1}` : '';
        return `<div class="market-row"><div><strong class="gold">${k}</strong><div class="muted" style="font-size:9px;">${(g.zen||0).toLocaleString()} Zen${itNm}</div></div><button class="g-btn sm danger" data-del-ag="${k}">Sil</button></div>`;
      }).join('');
      box.querySelectorAll('[data-del-ag]').forEach(b => b.onclick = () => {
        delete this.account.adminGiftCodes[b.dataset.delAg];
        this.save(); renderAdminGifts();
      });
    };
    renderAdminGifts();
    const agBtn = document.getElementById('agCreateBtn');
    if (agBtn) agBtn.onclick = () => {
      const code = (document.getElementById('agCode').value || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      if (!code) return alert('Geçerli bir kod adı gir!');
      const zen = Math.max(0, parseInt(document.getElementById('agZen').value, 10) || 0);
      const itemId = document.getElementById('agItem').value || '';
      const qty = Math.max(1, parseInt(document.getElementById('agQty').value, 10) || 1);
      const msg = (document.getElementById('agMsg').value || '').trim() || `${zen.toLocaleString()} Zen${itemId && ITEMS_DB[itemId] ? ' + ' + ITEMS_DB[itemId].name : ''} hediye edildi!`;
      if (!this.account.adminGiftCodes) this.account.adminGiftCodes = {};
      this.account.adminGiftCodes[code] = { zen, itemId, qty, msg };
      this.save();
      document.getElementById('agCode').value = '';
      renderAdminGifts();
      this.pushToast('Hediye kodu oluşturuldu: ' + code, 'ok');
    };

    document.getElementById('aSaveRates').onclick = () => {
      this.state.rates.ptsPerLevel   = Math.max(1, Math.round(this.parseNum(document.getElementById('aPts').value, 20)));
      this.state.rates.expRate       = Math.max(0.1, this.parseNum(document.getElementById('aExp').value, 1));
      this.state.rates.zenRate       = Math.max(0.1, this.parseNum(document.getElementById('aZenR').value, 1));
      this.state.rates.speedMult     = Math.max(1, Math.min(50, this.parseNum(document.getElementById('aSpd').value, 1)));
      this.state.rates.mobHpMult     = Math.max(0.1, this.parseNum(document.getElementById('aMobHp').value, 1));
      this.state.rates.mobAtkMult    = Math.max(0.1, this.parseNum(document.getElementById('aMobAtk').value, 0.85));
      this.state.rates.mobDefMult    = Math.max(0.1, this.parseNum(document.getElementById('aMobDef').value, 0.85));
      this.state.rates.playerDmgMult = Math.max(0.2, this.parseNum(document.getElementById('aPlDmg').value, 1.15));
      this.state.rates.playerDefMult = Math.max(0.2, this.parseNum(document.getElementById('aPlDef').value, 1.15));
      this.state.rates.itemGanimetPct   = Math.max(0, Math.min(100, this.parseNum(document.getElementById('aDrItem').value, 24)));
      this.state.rates.jewelGanimetPct  = Math.max(0, Math.min(100, this.parseNum(document.getElementById('aDrJwl').value, 14)));
      this.state.rates.tpGanimetPct     = Math.max(0, Math.min(100, this.parseNum(document.getElementById('aDrTp').value, 4)));
      this.state.rates.ambushMult    = Math.max(0, Math.min(5, this.parseNum(document.getElementById('aAmb').value, 1)));
      this.recalcStats(false); this.save(); this.renderAll(); alert('Tüm oranlar kaydedildi!');
    };

    const buildConfiguredItem = (itemId) => {
      const excIds = [...document.querySelectorAll('.aExcOpt:checked')].map(c => c.value);
      return this.makeItem(itemId, {
        plus: parseInt(document.getElementById('aPlus').value, 10) || 0,
        opt: parseInt(document.getElementById('aAddOpt').value, 10) || 0,
        luck: document.getElementById('aLuckChk').checked,
        harmony: document.getElementById('aHarmChk').checked,
        excIds,
        exc: excIds.length > 0,
        qty: Math.max(1, parseInt(document.getElementById('aQty').value, 10) || 1)
      });
    };
    const deliverItem = (it) => {
      const target = document.getElementById('aTarget').value;
      if (target === 'storage') {
        if (this.account.storage.length >= 80) return false;
        this.account.storage.push(it);
        return true;
      }
      return this.addItemToInv(it);
    };

    document.getElementById('aGive').onclick = () => {
      const it = buildConfiguredItem(document.getElementById('aItemSel').value);
      if (!deliverItem(it)) return alert('Hedef (Kasa/Çanta) dolu!');
      this.renderAll(); this.save();
      alert(`${this.fmtItem(it)} → ${document.getElementById('aTarget').value==='storage'?'Kasaya':'Çantaya'} eklendi!`);
    };
    document.getElementById('aGiveSet').onclick = () => {
      const pref = getSetPrefix(document.getElementById('aItemSel').value);
      if (!pref) return;
      let added = 0;
      ['helm','armor','pants','gloves','boots'].forEach(p => {
        const pid = `${pref}_${p}`;
        if (ITEMS_DB[pid] && deliverItem(buildConfiguredItem(pid))) added++;
      });
      this.renderAll(); this.save();
      alert(`${added}/5 parça set ${document.getElementById('aTarget').value==='storage'?'Kasaya':'Çantaya'} eklendi!`);
    };

    document.getElementById('aHealFix').onclick = () => {
      Object.values(this.state.equipped).forEach(it => { if (it && it.maxDur) it.dur = it.maxDur; });
      this.recalcStats(true); this.renderAll(); this.save(); alert('Can/Ruh fullendi ve tüm ekipmanlar tamir edildi!');
    };
    document.getElementById('aStatReset').onclick = () => {
      const base = CLASSES[this.state.classId].base;
      const spent = (this.state.stats.str - base.str) + (this.state.stats.agi - base.agi) + (this.state.stats.vit - base.vit) + (this.state.stats.ene - base.ene);
      this.state.stats = { ...base };
      this.state.freePts += Math.max(0, spent);
      this.recalcStats(true); this.renderAll(); this.save(); alert('Statlar sıfırlandı ve puanlar iade edildi!');
    };

    document.getElementById('aTrigGold').onclick = () => {
      const cm = MAPS.filter(m => m.golden);
      this.goldenInvasionMapIds = cm.map(m => m.id);
      this.invasionMapId = this.goldenInvasionMapIds[0] || null;
      this.invasionEndAt = Date.now() + 5 * 60 * 1000;
      this.closeModal(); this.renderAll();
    };
    document.getElementById('aTrigBoss').onclick = () => {
      const m = MAPS.find(x => x.id === document.getElementById('aEvMap').value) || MAPS.find(m=>m.isTown)||MAPS[0];
      this.bossEvent = { mapId: m.id, boss: this.getRRScaledMob(WORLD_HAN_AKIN[0]), endAt: Date.now() + 120000 };
      this.closeModal(); this.renderAll();
    };
    document.getElementById('aLv50').onclick = () => { for(let i=0;i<50;i++) this.addExp(this.state.nextExp); this.renderAll(); this.save(); };
    document.getElementById('aRR5').onclick = () => { this.state.resets += 1; this.state.freePts += 150; this.recalcStats(true); this.renderAll(); this.save(); };
    document.getElementById('aTw3').onclick = () => { this.state.towerBest = (this.state.towerBest||0) + 3; this.renderAll(); this.save(); };
    document.getElementById('aZen500k').onclick = () => { this.state.zen += 500000; this.renderAll(); this.save(); };
    document.getElementById('aPots').onclick = () => { this.addItemToInv(this.makeItem('pot_hp',{qty:50})); this.addItemToInv(this.makeItem('pot_mp',{qty:50})); this.renderAll(); this.save(); };
    document.getElementById('aTps').onclick = () => { this.addItemToInv(this.makeItem('tp_scroll',{qty:5})); this.renderAll(); this.save(); };
    document.getElementById('aJewels').onclick = () => { ['jewel_bless','jewel_soul','jewel_chaos','jewel_life'].forEach(k => this.addItemToInv(this.makeItem(k,{qty:10}))); this.renderAll(); this.save(); };
    document.getElementById('aAfkScr').onclick = () => { this.addItemToInv(this.makeItem('afk_scroll',{qty:5})); this.renderAll(); this.save(); };
    document.getElementById('aSimAfk').onclick = () => {
      if (!this.state.afk) this.state.afk = { active: false, budgetMin: 0, lastTs: Date.now() };
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (!this.state.doctrine) this.state.doctrine = null;
    if (!this.state.questProg) this.state.questProg = { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    if (!this.state.crisis) this.state.crisis = null;
      if ((this.state.afk.budgetMin||0) < 15) this.state.afk.budgetMin = 15;
      this.state.afk.active = true;
      this.closeModal();
      this.processOfflineAfk(15);
      this.renderAll(); this.save();
    };

    // Real Character Reset
    document.getElementById('aResetChar').onclick = () => {
      if (!confirm(`${this.state.name} karakteri tamamen Lv.1 başlangıç haline sıfırlansın mı?`)) return;
      const fresh = this.makeFreshChar(this.state.name, this.state.classId);
      fresh.id = this.state.id;
      const idx = this.account.characters.findIndex(c => c.id === this.state.id);
      if (idx !== -1) this.account.characters[idx] = fresh;
      this.state = fresh;
      this.recalcStats(true); this.save(); this.closeModal(); this.renderAll();
    };
    // Real Full Account Wipe
    document.getElementById('aWipeAll').onclick = () => {
      if (!confirm('TÜM karakterler, Vault ve eski kayıtlar tamamen silinsin mi?')) return;
      ['mu_idle_commander_v19','mu_idle_commander_v18','mu_idle_commander_v19','mu_idle_commander_v18','mu_idle_commander_v17','mu_idle_commander_v16','mu_idle_commander_v15','mu_idle_commander_v14','mu_idle_commander_v13','mu_idle_commander_v12','mu_idle_commander_v11','mu_idle_commander_v10_1','mu_idle_commander_v10','mu_idle_commander_v9','mu_idle_commander_v8','mu_idle_commander_v6','mu_idle_commander_v5','mu_idle_commander_v4','mu_idle_commander_v3_beta'].forEach(k => localStorage.removeItem(k));
      this.account = { activeCharId:null, characters:[], storage:[], storageZen:0, customImgs:{}, stadiumNpcStalls:[], myStadiumListings:[] };
      this.refreshStadiumNpcStalls();
      this.state = null; this.closeModal(); this.renderCharScreen();
    };
    document.getElementById('aExportJson').onclick = () => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(this.account,null,2)],{type:'application/json'}));
      a.download = `mu97d_v10_account_${new Date().toISOString().slice(0,10)}.json`; a.click();
    };
  }

  /* ==================== EVENTS ==================== */
  bindEvents() {
    document.getElementById('csCreateBtn').onclick = () => {
      if (this.account.characters.length >= 4) return alert('Maksimum 4 karakter oluşturabilirsin!');
      const inp = document.getElementById('csNewName');
      const nm = (inp && inp.value ? inp.value.trim() : '') || `${CLASSES[this.selectedCreateCls]?.tag || 'DK'}_${this.account.characters.length + 1}`;
      const ch = this.makeFreshChar(nm, this.selectedCreateCls);
      this.account.characters.push(ch);
      document.getElementById('csNewName').value = '';
      this.save(); this.enterCharacter(ch.id);
    };
    document.getElementById('hdrAvatar').onclick = () => this.renderCharScreen();
    document.getElementById('btnCharSwitch').onclick = () => this.renderCharScreen();
    document.querySelectorAll('.nav-tab').forEach(b => b.onclick = () => this.setTab(b.dataset.tab));
    document.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => this.setTab(b.dataset.goto));
    document.querySelectorAll('[data-htab]').forEach(t => t.onclick = () => {
      this.heroSubTab = t.dataset.htab;
      document.querySelectorAll('[data-htab]').forEach(x => x.classList.toggle('active', x.dataset.htab === this.heroSubTab));
      document.getElementById('hPane_gear').classList.toggle('hidden', this.heroSubTab !== 'gear');
      document.getElementById('hPane_stats').classList.toggle('hidden', this.heroSubTab !== 'stats');
      this.renderAll();
    });
    document.querySelectorAll('[data-ktab]').forEach(t => t.onclick = () => {
      this.koySubTab = t.dataset.ktab;
      document.querySelectorAll('[data-ktab]').forEach(x => x.classList.toggle('active', x.dataset.ktab === this.koySubTab));
      document.getElementById('kPane_hq').classList.toggle('hidden', this.koySubTab !== 'hq');
      document.getElementById('kPane_world').classList.toggle('hidden', this.koySubTab !== 'world');
      this.renderAll();
    });
    document.querySelectorAll('.bldg-pin').forEach(p => p.onclick = () => this.openBuildingModal(p.dataset.bldg));
    document.getElementById('btnNewExp').onclick = () => this.startExpedition(this.state.currentMapId);
    const btnAdm = document.getElementById('btnAdmin');
    if (btnAdm) btnAdm.onclick = () => { this.openAdminModal(); };
    const btnSet = document.getElementById('btnSettings');
    if (btnSet) btnSet.onclick = () => this.openSettingsModal();
    const btnQst = document.getElementById('btnQuests');
    if (btnQst) btnQst.onclick = () => this.openNpcQuestsModal();
    document.getElementById('btnClearReps').onclick = () => { this.state.reports = []; this.renderAll(); this.save(); };
    document.getElementById('chkAutoChain').onchange = (ev) => { this.state.autoChain = ev.target.checked; this.save(); };
    ['lfNormal','lfExc','lfJewel','lfPot'].forEach(id => {
      document.getElementById(id).onchange = () => {
        this.state.lootFilter = {
          normal: document.getElementById('lfNormal').checked,
          exc: document.getElementById('lfExc').checked,
          jewel: document.getElementById('lfJewel').checked,
          pot: document.getElementById('lfPot').checked
        };
        this.save();
      };
    });
    document.getElementById('btnHeroSafeFlee').onclick = () => {
      if (this.state.travel) this.fleeAmbush(true);
      if (this.state.expeditions.length) this.fleeExpedition(this.state.expeditions[0].id);
      this.state.currentMapId = 'valeria_1'; this.setTab('koy');
    };
    document.getElementById('btnSellAll').onclick = () => {
      let earn = 0;
      this.state.inventory = this.state.inventory.filter(it => {
        if (it.slot && !it.stackable && (!it.excOpts||!it.excOpts.length) && (it.plus||0)===0) { earn += Math.round((it.price||1500)*0.3); return false; }
        return true;
      });
      this.state.zen += earn; this.renderAll(); this.save();
    };
    document.getElementById('btnSortInv').onclick = () => {
      this.state.inventory.sort((a,b) => (b.stackable?1:0)-(a.stackable?1:0) || (b.excOpts?.length||0)-(a.excOpts?.length||0) || (b.plus||0)-(a.plus||0));
      this.renderAll(); this.save();
    };
    document.getElementById('btnEvolve').onclick = () => {
      if (this.state.evolved) return;
      const cls = CLASSES[this.state.classId];
      if (this.state.level < 150) return alert('2nd Class Quest için Lv.150 gerekli!');
      if (!this.getInvQty('scroll_emperor') || !this.getInvQty(cls.questItem)) return alert(`Lumen the Barmaid'den Scroll of Emperor ve ${ITEMS_DB[cls.questItem].name} al!`);
      this.consumeInvQty('scroll_emperor', 1); this.consumeInvQty(cls.questItem, 1);
      this.state.evolved = true; this.state.freePts += 100; this.renderAll(); this.save();
    };
    this.doKidemAscend = () => {
      const q = this.getKidemReq();
      if (!this.canAscendKidem()) {
        return alert(`Reset #${this.state.resets + 1} için şartlar:\n• Level ${q.reqLv} (Şu an: Lv.${this.state.level})\n• ${q.reqZen.toLocaleString()} Zen`);
      }
      if (!confirm(`MU Online Reset #${this.state.resets + 1} (RR) atılsın mı?\n\n• Seviye Lv.1'e döner ve Lorencia'ya ışınlanırsın\n• TÜM STATLARIN (STR/AGI/VIT/ENE) KALICI OLARAK KORUNUR! (Maks 32,767)\n• +250 Bonus Stat Puanı ve kalıcı +8% Hasar/Defans kazanırsın!`)) return;
      this.state.zen -= q.reqZen;
      this.state.resets = (this.state.resets || 0) + 1;
      this.state.level = 1;
      this.state.exp = 0;
      this.state.nextExp = this.calcNextExp(1);
      this.state.currentMapId = 'valeria_1';
      this.state.expeditions = [];
      this.state.freePts += 250;
      this.recalcStats(true);
      this.addReport('golden', `★ RESET #${this.state.resets} (RR) TAMAMLANDI!`, `Lv.1'den devam ediyorsun — tüm statların kalıcı korundu + 250 Bonus Stat Puanı!`, 'mob_golden_dragon', [`[MU Reset] Reset #${this.state.resets} completed (Keep Stats).`]);
      this.renderAll(); this.save();
    };
    document.getElementById('btnReset').onclick = () => this.doKidemAscend();
    document.getElementById('btnGrandReset').onclick = () => {
      if ((this.state.resets || 0) < 10) return alert('Grand Reset (GR) için en az 10 Reset (10RR) gerekli!');
      if (!confirm('Grand Reset (GR) atılsın mı? Reset 0 olur, statların korunur, +1000 Bonus Stat ve kalıcı sınıf buffı artar!')) return;
      this.state.resets = 0;
      this.state.level = 1;
      this.state.exp = 0;
      this.state.nextExp = this.calcNextExp(1);
      this.state.currentMapId = 'valeria_1';
      this.state.grandResets = (this.state.grandResets||0) + 1;
      this.state.freePts += 1000;
      this.recalcStats(true);
      this.addReport('golden', `🏆 GRAND RESET #${this.state.grandResets} (GR)!`, `Kalıcı sınıf buffı arttı + 1,000 Stat Puanı eklendi!`, 'mob_golden_dragon', [`Grand Reset #${this.state.grandResets}`]);
      this.renderAll(); this.save();
    };


    document.getElementById('bpResetZen').onclick = () => {
      if (this.state.zen < 25000) return alert('Stat sıfırlamak için 25,000 Zen gerekli!');
      if (!confirm('25,000 Zen karşılığında tüm stat puanları geri alınsın mı?')) return;
      const base = CLASSES[this.state.classId].base;
      const spent = (this.state.stats.str - base.str) + (this.state.stats.agi - base.agi) + (this.state.stats.vit - base.vit) + (this.state.stats.ene - base.ene);
      this.state.zen -= 25000;
      this.state.stats = { ...base };
      this.state.freePts += Math.max(0, spent);
      this.recalcStats(true); this.renderAll(); this.save();
    };
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && this.state && this.state.afk && this.state.afk.active) {
        this.processOfflineAfk();
        this.renderAll(); this.save();
      } else if (document.hidden && this.state) {
        this.save();
      }
    });
  }

  setTab(t) {
    this.tab = t; if (t === 'rapor' && this.state) this.state.unreadReports = 0;

    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
    ['tabSefer','tabKoy','tabKahraman'].forEach(id => document.getElementById(id).classList.toggle('hidden', id !== `tab${t.charAt(0).toUpperCase()+t.slice(1)}`));
    this.renderAll();
  }
  openModal(html) { document.getElementById('modalBox').innerHTML = html; document.getElementById('modalBg').classList.remove('hidden'); }
  closeModal() { document.getElementById('modalBg').classList.add('hidden'); }

  /* ==================== RENDERING ==================== */
  renderBlueLogHtml(lines) {
    if (!lines || !lines.length) return '';
    return `<div class="mu-blue-log">${lines.slice(-12).map(l => {
      let cls = '';
      if (l.startsWith('>')) cls = 'lg-dmg';
      else if (l.startsWith('<') || l.startsWith('!') || l.startsWith('⚠')) cls = 'lg-hit';
      else if (l.startsWith('★') || l.startsWith('Düştü')) cls = 'lg-drop';
      else if (l.startsWith('+ ')) cls = 'lg-pot';
      return `<div class="${cls}">${l}</div>`;
    }).join('')}</div>`;
  }

  renderPaperdoll() {
    const eqPairs = [
      [['weapon','Silah'],  ['shield','Kalkan']],
      [['helm','Miğfer'],   ['armor','Zırh']],
      [['pants','Pantolon'],['gloves','Eldiven']],
      [['boots','Çizme'],   ['wings','Kanat']],
      [['pendant','Kolye'], ['pet','Pet']],
      [['ring1','Yüzük 1'], ['ring2','Yüzük 2']]
    ];
    const renderTd = ([key, lbl]) => {
      const it = this.state.equipped[key];
      if (!it) {
        return `<td class="mu-eq-td empty" data-eqslot="${key}"><div class="mu-eq-lbl">${lbl}</div><div class="mu-eq-empty">— Boş —</div></td>`;
      }
      const p = it.plus || 0;
      const isExc = it.excOpts && it.excOpts.length > 0;
      const glowCls = this.getPlusGlowClass(it);
      const cellGlow = p >= 11 ? ' cell-p11' : (p >= 9 ? ' cell-p9' : (p >= 7 ? ' cell-p7' : ''));
      return `<td class="mu-eq-td filled${cellGlow}" data-eqslot="${key}" title="${this.fmtItem(it)}">
        <div class="mu-eq-top"><span class="mu-eq-lbl">${lbl}</span>${p > 0 ? `<span class="mu-plus-pill p${p}">+${p}</span>` : ''}</div>
        <div class="mu-eq-val ${glowCls}">${isExc ? 'Exc ' : ''}${it.name}</div>
      </td>`;
    };
    const host = document.getElementById('eqHierGrid');
    host.className = 'mu-eq-table-wrap';
    host.innerHTML = `<table class="mu-eq-table"><tbody>${eqPairs.map(([a, b]) => `<tr>${renderTd(a)}${renderTd(b)}</tr>`).join('')}</tbody></table>`;
    host.querySelectorAll('[data-eqslot]').forEach(el => el.onclick = () => {
      const it = this.state.equipped[el.dataset.eqslot];
      if (it) this.openItemModal(it, 'equip', el.dataset.eqslot);
    });
  }

  // Organic Single-Piece Climate-Colored Fantasy Continent Map
  getOutpostBgStyle(biomeGroup) {
    const filters = {
      plains: 'none',
      forest: 'hue-rotate(14deg) saturate(1.35) brightness(0.92)',
      snow:   'hue-rotate(165deg) saturate(0.72) brightness(1.18) contrast(1.06)',
      sea:    'hue-rotate(145deg) saturate(1.45) brightness(0.78) contrast(1.12)',
      desert: 'sepia(0.72) hue-rotate(-14deg) saturate(1.45) brightness(0.98)',
      lava:   'hue-rotate(-38deg) saturate(1.55) brightness(0.68) contrast(1.22)',
      crypt:  'grayscale(0.45) brightness(0.58) contrast(1.25)',
      arena:  'saturate(1.05) brightness(0.95)',
      tower:  'hue-rotate(235deg) saturate(1.35) brightness(0.65) contrast(1.22)'
    };
    return filters[biomeGroup] || 'none';
  }

  getOutpostOverlaySvg(biomeGroup) {
    if (biomeGroup === 'snow') {
      return `<svg viewBox="0 0 600 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="rgba(186,230,253,0.16)"/>
        <g fill="#f0f9ff" opacity="0.78">
          <circle cx="70" cy="60" r="2.5"/><circle cx="170" cy="110" r="3"/><circle cx="290" cy="50" r="2"/><circle cx="440" cy="90" r="3"/><circle cx="530" cy="140" r="2.5"/>
          <circle cx="110" cy="240" r="2.5"/><circle cx="240" cy="210" r="2"/><circle cx="380" cy="260" r="3.5"/><circle cx="510" cy="220" r="2.5"/><circle cx="150" cy="340" r="3"/>
          <circle cx="330" cy="330" r="2"/><circle cx="480" cy="350" r="3"/>
        </g>
      </svg>`;
    }
    if (biomeGroup === 'sea') {
      return `<svg viewBox="0 0 600 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="rgba(6,182,212,0.24)"/>
        <g fill="none" stroke="#a5f3fc" stroke-opacity="0.7" stroke-width="1.8">
          <circle cx="95" cy="120" r="8"/><circle cx="110" cy="92" r="4"/><circle cx="490" cy="140" r="9"/><circle cx="475" cy="108" r="4.5"/>
          <circle cx="190" cy="310" r="7"/><circle cx="440" cy="320" r="8"/>
        </g>
        <path d="M0,150 Q150,120 300,150 T600,140" fill="none" stroke="#67e8f9" stroke-opacity="0.34" stroke-width="3"/>
        <path d="M0,290 Q150,260 300,290 T600,280" fill="none" stroke="#67e8f9" stroke-opacity="0.28" stroke-width="3"/>
      </svg>`;
    }
    if (biomeGroup === 'desert') {
      return `<svg viewBox="0 0 600 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="rgba(245,158,11,0.22)"/>
        <path d="M0,140 Q160,100 320,140 T600,125" fill="none" stroke="#fde68a" stroke-opacity="0.24" stroke-width="10"/>
        <path d="M0,330 Q180,290 360,330 T600,315" fill="none" stroke="#fde68a" stroke-opacity="0.22" stroke-width="12"/>
      </svg>`;
    }
    if (biomeGroup === 'lava') {
      return `<svg viewBox="0 0 600 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="rgba(220,38,38,0.16)"/>
        <g fill="#fb923c" opacity="0.78">
          <circle cx="120" cy="110" r="2.5"/><circle cx="260" cy="150" r="2"/><circle cx="460" cy="100" r="3"/><circle cx="390" cy="280" r="2.5"/><circle cx="170" cy="320" r="2.5"/>
        </g>
      </svg>`;
    }
    return `<svg viewBox="0 0 600 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="400" fill="${biomeGroup==='forest'?'rgba(16,185,129,0.12)':(biomeGroup==='tower'?'rgba(168,85,247,0.18)':'rgba(0,0,0,0.10)')}"/>
    </svg>`;
  }

  renderContinentMap() {
    const curId = this.state.currentMapId;
    document.getElementById('wingSpdLbl').textContent = `Hız: ${this.getWingSpeedMult()}x`;
    const vp = document.getElementById('continentMapWrap');
    const W = 540, H = 780;

    let travelSvg = '';
    if (this.state.travel) {
      const m1 = MAPS.find(m => m.id === this.state.travel.fromId) || MAPS[2];
      const m2 = MAPS.find(m => m.id === this.state.travel.toId)   || MAPS[2];
      const t = Math.min(1, this.state.travel.elapsedMs / Math.max(1, this.state.travel.durMs));
      const cx = m1.x + (m2.x - m1.x)*t, cy = m1.y + (m2.y - m1.y)*t;
      travelSvg = `<line x1="${m1.x}" y1="${m1.y}" x2="${m2.x}" y2="${m2.y}" stroke="#fef08a" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="9" fill="${this.state.travel.ambush?'#ef4444':'#facc15'}" fill-opacity="0.5"/>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4" fill="#fff"/>`;
    }

    const routesSvg = ROUTES.map(([a,b]) => {
      const m1 = MAPS.find(m => m.id === a), m2 = MAPS.find(m => m.id === b);
      if (!m1 || !m2) return '';
      return `<line x1="${m1.x}" y1="${m1.y}" x2="${m2.x}" y2="${m2.y}" stroke="#f0d38c" stroke-opacity="0.42" stroke-width="1.6" stroke-dasharray="4 4"/>`;
    }).join('');

    const symMap = { tower:'🗼', arena:'⚖️', plains:'🏰', forest:'🌲', snow:'❄️', crypt:'💀', sea:'🔱', lava:'🔥', desert:'🏜️' };

    const nodesSvg = MAPS.map(m => {
      const unl = this.state.level >= m.minLv, isHere = curId === m.id;
      const isG = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.includes(m.id), isB = this.bossEvent && this.bossEvent.mapId === m.id;
      const ringCol = isB ? '#c084fc' : (isG ? '#fbbf24' : (isHere ? '#4ade80' : (unl ? m.col : '#6b7280')));
      const sym = symMap[m.biomeGroup] || '⚔️';
      const lvTag = m.isMarket ? 'Pazar' : (m.isTower ? 'Kule' : `Lv.${m.minLv}`);
      const r = (m.isTown || m.isTower) ? 20 : 16.5;
      return `<g class="map-node-g" data-mapnode="${m.id}" opacity="${unl?1:0.58}">
        ${isHere ? `<circle cx="${m.x}" cy="${m.y}" r="${r+6}" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 3"/>` : ''}
        ${isG||isB ? `<circle cx="${m.x}" cy="${m.y}" r="${r+8}" fill="${isB?'#c084fc':'#fbbf24'}" fill-opacity="0.30"/>` : ''}
        <circle class="node-ring" cx="${m.x}" cy="${m.y}" r="${r}" fill="${m.bg}" stroke="${ringCol}" stroke-width="${isHere||isG||isB?2.8:1.8}"/>
        <text x="${m.x}" y="${m.y+5.5}" text-anchor="middle" font-size="${m.isTown||m.isTower?16:13.5}">${sym}</text>
        <rect x="${m.x+12}" y="${m.y-26}" width="35" height="13" rx="3" fill="rgba(10,8,6,0.94)" stroke="${ringCol}" stroke-width="0.9"/>
        <text x="${m.x+29.5}" y="${m.y-16.5}" text-anchor="middle" fill="#fde68a" font-size="8.2" font-weight="bold">${lvTag}</text>
        <rect x="${m.x-42}" y="${m.y+r+3}" width="84" height="15" rx="3" fill="rgba(10,8,6,0.92)" stroke="${ringCol}" stroke-width="0.9"/>
        <text x="${m.x}" y="${m.y+r+13.5}" text-anchor="middle" fill="#fef3c7" font-size="9.2" font-weight="bold">${m.name}</text>
      </g>`;
    }).join('');

    vp.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <image href="${ASSETS.world_map_bg}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>
      <rect width="${W}" height="${H}" fill="rgba(6,10,14,0.22)"/>
      ${routesSvg}${travelSvg}${nodesSvg}
    </svg>`;
    vp.querySelectorAll('[data-mapnode]').forEach(g => g.onclick = () => this.openMapActionModal(g.dataset.mapnode));
  }

  renderDynamicVitalsAndActive() {
    if (!this.state) return;
    document.getElementById('hdrZen').textContent = `${this.state.zen.toLocaleString()} Zen`;
    const hpPct = Math.min(100, (this.state.hp / Math.max(1, this.state.maxHp)) * 100);
    const mpPct = Math.min(100, (this.state.mp / Math.max(1, this.state.maxMp)) * 100);
    const expPct = Math.min(100, (this.state.exp / Math.max(1, this.state.nextExp)) * 100);
    const hpB = document.getElementById('hpBarFill'), mpB = document.getElementById('mpBarFill');
    if (hpB) hpB.style.width = `${hpPct.toFixed(1)}%`;
    if (mpB) mpB.style.width = `${mpPct.toFixed(1)}%`;
    document.getElementById('hpTxt').textContent = `${this.state.hp}/${this.state.maxHp}`;
    document.getElementById('mpTxt').textContent = `${this.state.mp}/${this.state.maxMp}`;
    document.getElementById('expFill').style.width = `${expPct}%`;
    document.getElementById('expTxt').textContent = this.state.level >= LEVEL_CAP ? `★ MAX LEVEL (${LEVEL_CAP}) • Reset: ${this.state.resets||0}RR` : `EXP ${expPct.toFixed(1)}% (${this.state.exp.toLocaleString()} / ${this.state.nextExp.toLocaleString()}) • Lv.${this.state.level}/${LEVEL_CAP}`;

    const hTrWrap = document.getElementById('hudTravelWrap');
    if (hTrWrap) {
      if (this.state.travel) {
        const tr = this.state.travel;
        const fromM = MAPS.find(m=>m.id===tr.fromId), toM = MAPS.find(m=>m.id===tr.toId);
        const pct = Math.min(100, Math.round((tr.elapsedMs / Math.max(1, tr.durMs)) * 100));
        const rem = this.fmtTime(tr.durMs - tr.elapsedMs);
        hTrWrap.classList.remove('hidden');
        const hTxt = document.getElementById('hudTravelTxt');
        const hFill = document.getElementById('hudTravelFill');
        if (tr.ambush) {
          hTxt.className = 'red';
          hTxt.textContent = `⚠️ PUSU: ${tr.ambush.name}`;
          hFill.className = 'exp-prog-fill mobhp';
        } else {
          hTxt.className = 'gold';
          hTxt.textContent = `🚶 ${toM ? toM.name : ''} • ${rem} (${pct}%)`;
          hFill.className = 'exp-prog-fill';
        }
        hFill.style.width = `${pct}%`;
      } else {
        hTrWrap.classList.add('hidden');
      }
    }

    this.renderTravelAndCaravans();
    this.renderExpeditionCards();
    if (this.tab === 'koy') {
      if (this.koySubTab === 'world' && this.state.travel) this.renderContinentMap();
      if (this.state.caravans && this.state.caravans.length) {
        const curMp = MAPS.find(m => m.id === this.state.currentMapId) || MAPS.find(m=>m.isTown)||MAPS[0];
        const qExp = document.getElementById('quickExpSummary');
        const crvTxt = ` • <span class="gold">🐎 ${this.state.caravans.length} Elçi (${this.fmtTime(Math.min(...this.state.caravans.map(c=>c.durMs-c.elapsedMs)))})</span>`;
        const tribAmt = Math.floor(this.state.outpostTribute || 0);
    const tribBtn = tribAmt > 0 ? `<button class="g-btn sm exc-btn" id="qTribBtn">💰 +${tribAmt.toLocaleString()}</button>` : '';
    qExp.innerHTML = `<span class="muted">Konum: <strong class="gold">${curMp.name}</strong>${crvTxt}</span><div style="display:flex;gap:4px;">${tribBtn}<button class="g-btn sm" id="qVaultBtn">📦 Vault (${this.account.storage.length}/80)</button></div>`;
        document.getElementById('qVaultBtn').onclick = () => this.openStorageModal(curMp.isTown);
    if (document.getElementById('qTribBtn')) document.getElementById('qTribBtn').onclick = () => this.claimOutpostTribute();
      }
    }
  }

  renderTravelAndCaravans() {
    const trWrap = document.getElementById('travelCardWrap'), tr = this.state.travel;
    if (!tr) { trWrap.classList.add('hidden'); trWrap.innerHTML = ''; }
    else {
      trWrap.classList.remove('hidden');
      const fromM = MAPS.find(m=>m.id===tr.fromId), toM = MAPS.find(m=>m.id===tr.toId);
      const pct = Math.min(100, Math.round((tr.elapsedMs / Math.max(1, tr.durMs)) * 100));
      if (tr.ambush) {
        const m = tr.ambush, mPct = Math.round((m.hp/Math.max(1,m.maxHp))*100);
        trWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;border-color:#dc2626;">
          <div class="panel-head"><span class="red">⚠️ PUSU! (${fromM.name} → ${toM.name})</span><small>${pct}%</small></div>
          <div class="exp-item-card ambush" style="margin-bottom:0;">${this.renderMobDescBox(m, 'ambush')}<div class="exp-top-flex"><div class="exp-info-col">
            <div class="exp-row-top"><div class="exp-title">${m.name}</div><div class="exp-clock red">PUSU</div></div>
            <div class="exp-prog-wrap"><div class="exp-prog-fill mobhp" style="width:${mPct}%"></div><div class="exp-prog-pct">HP ${m.hp}/${m.maxHp}</div></div>
            <div class="row-2"><button class="g-btn flee-btn" style="flex:1;" id="btnFleeSafe">🏃 KAÇ (Lorencia)</button><button class="g-btn sm" style="flex:1;" id="btnFleeBack">↩️ ${fromM.name}</button></div>
          </div></div>${this.renderBlueLogHtml(tr.logs)}</div></div>`;
        document.getElementById('btnFleeSafe').onclick = () => this.fleeAmbush(true);
        document.getElementById('btnFleeBack').onclick = () => this.fleeAmbush(false);
      } else {
        trWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;"><div class="panel-head"><span>🚶 SEYAHAT: ${fromM.name} → ${toM.name}</span><small>⏱ ${this.fmtTime(tr.durMs-tr.elapsedMs)}</small></div>
          <div class="exp-prog-wrap"><div class="exp-prog-fill" style="width:${pct}%"></div><div class="exp-prog-pct">${pct}%</div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;"><span class="muted" style="font-size:9px;">Kanat hızı: ${this.getWingSpeedMult()}x</span><button class="g-btn sm danger" id="btnCancelTr">İptal</button></div></div>`;
        document.getElementById('btnCancelTr').onclick = () => this.fleeAmbush(false);
      }
    }

    const crWrap = document.getElementById('caravanCardWrap');
    if (!this.state.caravans || !this.state.caravans.length) { crWrap.classList.add('hidden'); crWrap.innerHTML = ''; }
    else {
      crWrap.classList.remove('hidden');
      crWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;"><div class="panel-head"><span>🐎 KERVAN / ELÇİ SEVKİYATI</span><small>${this.state.caravans.length} Yolda</small></div>` +
        this.state.caravans.map(c => {
          const p = Math.min(100, Math.round((c.elapsedMs/Math.max(1,c.durMs))*100));
          return `<div style="margin-bottom:4px;"><div style="display:flex;justify-content:space-between;font-size:9.5px;"><span>${c.desc}</span><span class="gold">${this.fmtTime(c.durMs-c.elapsedMs)}</span></div><div class="exp-prog-wrap"><div class="exp-prog-fill" style="width:${p}%"></div></div></div>`;
        }).join('') + `</div>`;
    }
  }

  renderExpeditionCards() {
    document.getElementById('expSlotInfo').textContent = `${this.state.expeditions.length}/${this.maxExps()} Aktif`;
    const expEl = document.getElementById('activeExpList');
    if (!this.state.expeditions.length) {
      expEl.innerHTML = `<div class="muted" style="text-align:center;padding:8px;font-size:10.5px;">Aktif sefer yok. Konum: <strong>${MAPS.find(m=>m.id===this.state.currentMapId).name}</strong></div>`;
      return;
    }
    expEl.innerHTML = this.state.expeditions.map(e => {
      const m = e.mob, mobPct = m ? Math.round((m.hp / Math.max(1, m.maxHp)) * 100) : 0;
      const isG = Boolean(m && m.isAltınBoss);
      const mobNameHtml = m ? (isG ? `<span class="golden-mob-name">★ ${m.name}</span>` : `<span>${m.name}</span>`) : '...';
      return `<div class="exp-item-card ${e.kind==='boss'||e.kind==='tower'?'boss-fight':(isG?'golden-fight':'')}">
        ${m ? this.renderMobDescBox(m, e.kind==='boss'||e.kind==='tower'?'boss':(isG?'golden':'normal')) : ''}
        <div class="exp-top-flex">
          <div class="exp-info-col">
            <div class="exp-row-top"><div class="exp-title">${isG ? `<span class="golden-mob-name">★ ${m.name}</span>` : `${e.mapName}`}</div><div class="exp-clock ${isG?'golden-mob-name':''}">${isG ? 'GOLDEN' : (e.kind==='normal' ? `Av ${e.kills+1}/${e.targetKills}` : 'BOSS')}</div></div>
            <div class="exp-prog-wrap"><div class="exp-prog-fill ${isG?'goldhp':'mobhp'}" style="width:${mobPct}%"></div><div class="exp-prog-pct">${mobNameHtml} • HP ${m ? `${m.hp.toLocaleString()}/${m.maxHp.toLocaleString()}` : '...'}</div></div>
            <div class="exp-row-bot"><span class="muted">HP Pot: ${this.getInvQty('pot_hp')} • MP Pot: ${this.getInvQty('pot_mp')}</span><button class="g-btn flee-btn" data-flee="${e.id}">KAÇ</button></div>
          </div>
        </div>${this.renderBlueLogHtml(e.logs)}</div>`;
    }).join('');
    expEl.querySelectorAll('[data-flee]').forEach(b => b.onclick = () => this.fleeExpedition(b.dataset.flee));
  }

  renderNonLorenciaPanel() {
    const mp = MAPS.find(m => m.id === this.state.currentMapId);
    const panel = document.getElementById('nonLorenciaPanel'), lorP = document.getElementById('lorenciaPanel'), cqP = document.getElementById('cqPanel');
    if (mp.isTown) { lorP.classList.remove('hidden'); panel.classList.add('hidden'); cqP.classList.remove('hidden'); return; }
    lorP.classList.add('hidden'); cqP.classList.toggle('hidden', this.state.constQueue.length === 0); panel.classList.remove('hidden');

    let extraHtml = '';
    if (mp.isMarket) {
      let body = '';
      if (this.stadiumTab === 'market') {
        const npcList = this.account.stadiumNpcStalls.map(st => `<div class="market-row"><div class="market-l"><div class="shop-text-ico">${this.getItemSym(st.item)}</div><div><strong class="${st.item.excOpts?.length?'exc':'gold'}">${this.fmtItem(st.item)}</strong><div class="muted" style="font-size:8.5px;">« ${this.getItemBetimleme(st.item)} »</div><div class="muted" style="font-size:9px;">${st.seller} • ${st.price.toLocaleString()} Zen</div></div></div><button class="g-btn sm gold-cta" data-buy-st="${st.uid}">Al</button></div>`).join('');
        body = `<div style="display:flex;justify-content:space-between;"><strong class="gold">Oyuncu Tezgahları</strong><button class="g-btn sm" id="btnRefStalls">Yenile</button></div><div style="display:flex;flex-direction:column;gap:4px;max-height:170px;overflow-y:auto;">${npcList}</div>`;
      } else if (this.stadiumTab === 'duel') {
        body = GHOST_RIVALS.map(r => `<div class="market-row"><div style="display:flex;align-items:center;gap:6px;"><img src="${ART['rival_'+GHOST_RIVALS.indexOf(r)]||ART.cls_DK}" style="width:28px;height:28px;border-radius:3px;border:1px solid var(--bronze);object-fit:cover;" /><div><strong class="gold">${r.name}</strong> <small class="red">[${r.rr}RR]</small><div class="muted" style="font-size:8.5px;">${CLASSES[r.cls].name} • ${r.gear}</div></div><button class="g-btn sm cyan" data-duel="${r.id}">Düello</button></div>`).join('');
      } else {
        const myScore = (this.state.resets || 0) * 1000 + (this.state.towerBest || 0) * 20 + (this.state.duelWins || 0) * 10 + (this.state.level || 1);
        const me = { name:`${this.state.name} (SEN)`, rr:this.state.resets, tower:this.state.towerBest, wins:this.state.duelWins, score:myScore, isMe:true };
        const remoteList = Array.isArray(this._remoteRanking) && this._remoteRanking.length ? this._remoteRanking : null;
        let listHtml = '';
        if (remoteList) {
          listHtml = remoteList.map((p, i) => `<div class="lb-row ${String(p.name)===String(this.state.name)?'me':''}"><div style="display:flex;align-items:center;gap:6px;"><span class="lb-rank r${i+1}">${i+1}</span><div><strong>${p.name}</strong></div></div><span class="gold" style="font-weight:900;">${Number(p.score||0).toLocaleString()} Puan</span></div>`).join('');
        } else {
          const board = [...GHOST_RIVALS, me].sort((a,b) => (b.rr*10+b.tower*2+b.wins) - (a.rr*10+a.tower*2+a.wins));
          listHtml = board.map((p,i) => `<div class="lb-row ${p.isMe?'me':''}"><div style="display:flex;align-items:center;gap:6px;"><span class="lb-rank r${i+1}">${i+1}</span><div><strong>${p.name}</strong><div class="muted" style="font-size:8.5px;">Kule: Kat ${p.tower} • Düello: ${p.wins}G</div></div></div><span class="gold" style="font-weight:900;">${p.rr}RR</span></div>`).join('');
        }
        body = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><small class="muted">Senin Puanın: <strong class="gold">${myScore.toLocaleString()}</strong></small><button class="g-btn sm gold-cta" id="btnSyncRank">🔄 Sıralamayı Güncelle</button></div>${listHtml}`;
      }
      extraHtml = `<div class="tt-sep"></div><div class="tab-pills" style="margin-bottom:2px;">
        <div class="tab-pill ${this.stadiumTab==='market'?'active':''}" data-sttab="market">⚖️ Pazar</div>
        <div class="tab-pill ${this.stadiumTab==='duel'?'active':''}" data-sttab="duel">⚔️ Düello</div>
        <div class="tab-pill ${this.stadiumTab==='rank'?'active':''}" data-sttab="rank">🏆 Zirve</div>
      </div><div style="display:flex;flex-direction:column;gap:4px;">${body}</div>`;
    }

    // Remote NPC Caravan Access from ANY map + Noria 2nd Köz Ocağı
    const remoteNpcs = `<div class="tt-sep"></div><div style="font-size:9.5px;color:var(--gold-hi);font-weight:800;">🐎 Uzaktan Lorencia Otağ / Kervan Erişimi:</div>
      <div class="npc-quick-grid">
        <button class="g-btn sm" data-rbldg="forge">Demirci</button>
        <button class="g-btn sm" data-rbldg="alchemy">İksirci</button>
        <button class="g-btn sm" data-rbldg="tower">Bilge Kam</button>
        <button class="g-btn sm" data-rbldg="barmaid">Şölen</button>
        <button class="g-btn sm ${mp.hasChaos?'gold-cta':''}" data-rbldg="chaos">${mp.hasChaos?'★ Noria Chaos Goblin':'Chaos'}</button>
        <button class="g-btn sm" data-rbldg="depot">Vault</button>
        <button class="g-btn sm" data-rbldg="camp" style="grid-column:span 3;">🌙 Training Camp (AFK)</button>
      </div>`;

    let fourXHtml = '';
    if (!mp.isMarket && !mp.isTower) {
      const oLv = this.getOutpostLv(mp.id);
      const oCost = Math.round(25000 * Math.pow(1.32, oLv));
      const dom = this.getDominance(mp.id);
      const dm = this.getDominanceMod(mp.id);
      const trib = Math.floor(this.state.outpostTribute || 0);
      fourXHtml = `<div style="background:rgba(10,8,6,0.72);border:1px solid var(--bronze);border-radius:3px;padding:6px;display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;">
          <span>🚩 Bölge Hakimiyeti: <strong class="${dm.cls}">${dom}% (${dm.label})</strong></span>
          <small class="muted">${dom>=80?'+%10 EXP/Zen • -30% Baskın':(dom<25?'+25% Baskın Riski':'Normal')}</small>
        </div>
        <div class="exp-prog-wrap" style="height:7px;"><div class="exp-prog-fill" style="width:${dom}%;background:${dom>=80?'linear-gradient(90deg,#15803d,#4ade80)':(dom<25?'linear-gradient(90deg,#991b1b,#ef4444)':'linear-gradient(90deg,#9a651d,#eab308)')};"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:5px;margin-top:2px;">
          <div style="font-size:9.5px;"><strong class="gold">🏰 İleri Karakol Lv.${oLv}/${OUEXPOST_MAX_LV}${oLv>=20?' 🚩':''}</strong><div class="muted" style="font-size:8.5px;">${this.getOutpostRoleText(oLv)} • +${oLv*(mp.tier||1)*18} Zen/sn</div></div>
          <button class="g-btn sm gold-cta" id="btnUpgOutpost" ${oLv>=OUEXPOST_MAX_LV?'disabled':''}>${oLv>=OUEXPOST_MAX_LV?'MAX':(oLv===0?'Kur':'Yükselt')+` (${oCost.toLocaleString()})`}</button>
        </div>
        ${trib > 0 ? `<button class="g-btn sm exc-btn full" id="btnClaimTrib">💰 Biriken Karakol Haracını Topla (+${trib.toLocaleString()} Zen)</button>` : ''}
      </div>`;
    }

    const oLvTop = this.getOutpostLv(mp.id);
    const tribTop = Math.floor(this.state.outpostTribute || 0);
    const bg = mp.biomeGroup || 'plains';
    const symMap = { tower:'🗼', arena:'⚖️', plains:'🏰', forest:'🌲', snow:'❄️', crypt:'💀', sea:'🔱', lava:'🔥', desert:'🏜️' };
    const hqSym = symMap[bg] || '🏰';
    const outpostStageHtml = `<div class="outpost-stage-single biome-${bg}">
      <img class="stage-bg" src="${ASSETS.village_bg}" style="filter:${this.getOutpostBgStyle(bg)};" />
      ${this.getOutpostOverlaySvg(bg)}
      ${!mp.isMarket ? `<div class="bldg-pin cta-pin" id="pinOutExp" style="left:50%;top:18%;"><div class="bldg-pin-name">${mp.isTower ? `🗼 Kule Kat ${(this.state.towerBest||0)+1}` : `⚔️ ${mp.name} Seferi`}</div><div class="bldg-pin-lv">Savaşa Çık</div></div>` : ''}
      ${(!mp.isMarket && !mp.isTower) ? `<div class="bldg-pin barmaid" id="pinOutUpg" style="left:50%;top:50%;"><div class="bldg-pin-name">${hqSym} Karargah</div><div class="bldg-pin-lv">Lv.${oLvTop}/${OUEXPOST_MAX_LV}</div></div>` : ''}
      <div class="bldg-pin" id="pinOutVault" style="left:17%;top:50%;"><div class="bldg-pin-name">📦 Vault</div><div class="bldg-pin-lv">${this.account.storage.length}/80 Slot</div></div>
      <div class="bldg-pin" id="pinOutBar" style="left:83%;top:50%;"><div class="bldg-pin-name">🐎 Kervan</div><div class="bldg-pin-lv">Uzaktan</div></div>
      ${mp.hasChaos ? `<div class="bldg-pin barmaid" id="pinOutChaos" style="left:50%;top:80%;"><div class="bldg-pin-name">🌀 Noria Chaos Goblin</div><div class="bldg-pin-lv">Kanat &amp; +Basma</div></div>` : ''}
      ${oLvTop >= 3 && !mp.isMarket && !mp.isTower ? `<div class="bldg-pin" id="pinOutSupply" style="left:78%;top:80%;"><div class="bldg-pin-name">🧪 Hızlı İkmal</div><div class="bldg-pin-lv">İksir Çek</div></div>` : ''}
      ${tribTop > 0 ? `<div class="bldg-pin cta-pin" id="pinOutTrib" style="left:22%;top:80%;"><div class="bldg-pin-name">💰 Haraç Sandığı</div><div class="bldg-pin-lv">+${tribTop.toLocaleString()} Zen</div></div>` : ''}
    </div>`;

    panel.innerHTML = `<div class="outpost-banner biome-${bg}" style="padding:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;"><strong class="gold" style="font-family:Georgia,serif;font-size:12px;">${hqSym} ${mp.name.toUpperCase()} KARARGAHI <small class="muted">(${mp.biome})</small></strong><small class="gold">Lv.${mp.minLv}+</small></div>
      ${outpostStageHtml}
      ${fourXHtml}${remoteNpcs}${extraHtml}</div>`;
    if (document.getElementById('pinOutVault')) document.getElementById('pinOutVault').onclick = () => this.openStorageModal(false);
    if (document.getElementById('pinOutExp')) document.getElementById('pinOutExp').onclick = () => this.startExpedition(mp.id);
    if (document.getElementById('pinOutUpg')) document.getElementById('pinOutUpg').onclick = () => this.upgradeOutpost(mp.id);
    if (document.getElementById('pinOutBar')) document.getElementById('pinOutBar').onclick = () => this.openBuildingModal('barmaid');
    if (document.getElementById('pinOutChaos')) document.getElementById('pinOutChaos').onclick = () => this.openBuildingModal('chaos');
    if (document.getElementById('pinOutTrib')) document.getElementById('pinOutTrib').onclick = () => this.claimOutpostTribute();
    if (document.getElementById('pinOutSupply')) document.getElementById('pinOutSupply').onclick = () => {
      const fee = 12000;
      if (this.state.zen < fee) return alert('Hızlı İkmal (15x HP + 10x MP Potion) için 12,000 Zen gerekli!');
      this.state.zen -= fee;
      this.addItemToInv(this.makeItem('pot_hp', { qty: 15 }));
      this.addItemToInv(this.makeItem('pot_mp', { qty: 10 }));
      this.pushToast('Karakol İkmali: +15 HP Pot, +10 MP Pot!', 'ok');
      this.renderAll(); this.save();
    };
    if (document.getElementById('btnUpgOutpost')) document.getElementById('btnUpgOutpost').onclick = () => this.upgradeOutpost(mp.id);
    if (document.getElementById('btnClaimTrib')) document.getElementById('btnClaimTrib').onclick = () => this.claimOutpostTribute();
    if (document.getElementById('btnRefStalls')) document.getElementById('btnRefStalls').onclick = () => { this.refreshStadiumNpcStalls(); this.renderAll(); this.save(); };
    if (document.getElementById('btnSyncRank')) document.getElementById('btnSyncRank').onclick = async () => {
      const btn = document.getElementById('btnSyncRank');
      btn.disabled = true; btn.textContent = 'Yükleniyor...';
      const myScore = (this.state.resets || 0) * 1000 + (this.state.towerBest || 0) * 20 + (this.state.duelWins || 0) * 10 + (this.state.level || 1);
      if (window.TelegramBridge && typeof window.TelegramBridge.syncRanking === 'function') {
        const res = await window.TelegramBridge.syncRanking(myScore, this.state.name);
        if (res && res.ok && Array.isArray(res.top)) {
          this._remoteRanking = res.top;
          this.pushToast('Sıralama güncellendi!', 'ok');
        } else {
          this.pushToast('Sunucuya ulaşılamadı, yerel liste gösteriliyor.', 'warn');
        }
      }
      this.renderNonLorenciaPanel();
    };
    panel.querySelectorAll('[data-rbldg]').forEach(b => b.onclick = () => this.openBuildingModal(b.dataset.rbldg));
    panel.querySelectorAll('[data-sttab]').forEach(t => t.onclick = () => { this.stadiumTab = t.dataset.sttab; this.renderNonLorenciaPanel(); });
    panel.querySelectorAll('[data-duel]').forEach(b => b.onclick = () => this.runStadiumDuel(b.dataset.duel));
    panel.querySelectorAll('[data-buy-st]').forEach(b => b.onclick = () => {
      const idx = this.account.stadiumNpcStalls.findIndex(x => x.uid === b.dataset.buySt); if (idx === -1) return;
      const st = this.account.stadiumNpcStalls[idx];
      if (this.state.zen < st.price) return alert('Yetersiz Zen!');
      if (!this.addItemToInv(st.item)) return alert('Çanta dolu!');
      this.state.zen -= st.price; this.account.stadiumNpcStalls.splice(idx, 1); this.renderAll(); this.save();
    });
  }

  renderClassicStatsPage() {
    const prof = this.getCombatProfile();
    const s = this.state.stats, fp = this.state.freePts;
    const mkCard = (key, code, title, val, lines) => {
      const maxed = val >= STAT_CAP;
      const dis = (fp <= 0 || maxed) ? 'disabled' : '';
      return `<div class="mu-stat-card">
        <div class="mu-stat-head">
          <div class="mu-stat-label"><span class="mu-stat-code">${code}</span> <span class="mu-stat-title">${title}</span>: <strong class="mu-stat-num">${val.toLocaleString()}</strong> <small class="muted">/ ${STAT_CAP.toLocaleString()}</small></div>
          <div class="mu-stat-btns">
            <span class="st-add mu-red-btn ${dis}" data-add="${key}" data-amt="1">+1</span>
            <span class="st-add mu-red-btn ${dis}" data-add="${key}" data-amt="10">+10</span>
            <span class="st-add mu-red-btn ${dis}" data-add="${key}" data-amt="100">+100</span>
            <span class="st-add mu-red-btn ${dis}" data-add="${key}" data-amt="1000">+1K</span>
          </div>
        </div>
        <div class="mu-stat-derived">${lines}</div>
      </div>`;
    };
    document.getElementById('classicStatCards').innerHTML = `
      ${mkCard('str', 'STR', 'Strength', s.str, `Attack Damage: <strong class="gold">${prof.minD.toLocaleString()} ~ ${prof.maxD.toLocaleString()}</strong>`)}
      ${mkCard('agi', 'AGI', 'Agility',  s.agi, `Defense: <strong class="gold">${prof.def.toLocaleString()}</strong> • Attack Speed: <strong class="gold">${prof.atkSpeed}</strong>`)}
      ${mkCard('vit', 'VIT', 'Vitality', s.vit, `HP: <strong class="red">${this.state.hp.toLocaleString()} / ${this.state.maxHp.toLocaleString()}</strong>`)}
      ${mkCard('ene', 'ENE', 'Energy',   s.ene, `MP: <strong class="luck">${this.state.mp.toLocaleString()} / ${this.state.maxMp.toLocaleString()}</strong> • Skill Dmg: <strong class="gold">${prof.skillDmgPct}%</strong>`)}
    `;
    const addStat = (k, amt) => {
      if (this.state.freePts <= 0 || this.state.stats[k] >= STAT_CAP) return;
      const step = Math.min(amt, this.state.freePts, STAT_CAP - this.state.stats[k]);
      this.state.stats[k] += step; this.state.freePts -= step;
      this.recalcStats(false); this.renderAll(); this.save();
    };
    document.querySelectorAll('[data-add]').forEach(el => el.onclick = () => addStat(el.dataset.add, parseInt(el.dataset.amt, 10) || 1));

    const kBox = document.getElementById('kidemInfoBox');
    if (kBox) {
      const q = this.getKidemReq(), rr = this.state.resets || 0, ready = this.canAscendKidem();
      kBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="gold">★ MU RESET SİSTEMİ: ${rr} RR</strong>
          <small class="exc">Statlar Kalıcı (32,767) • +${rr*8}% Hasar/Def</small>
        </div>
        <div class="muted">Sonraki Reset (${rr+1}RR) Şartı:
          <span class="${this.state.level>=q.reqLv?'exc':'red'}">Lv.${this.state.level}/${q.reqLv}</span> •
          <span class="${this.state.zen>=q.reqZen?'exc':'red'}">${q.reqZen.toLocaleString()} Zen</span>
        </div>
        <button class="g-btn ${ready?'gold-cta':''} sm full" id="btnKidemCard" ${ready?'':'disabled'}>${ready ? `★ RESET #${rr+1} AT (Statlar Kalıcı +250 Puan!)` : `Reset #${rr+1} için Lv.${q.reqLv} Bekleniyor`}</button>
      `;
      if (document.getElementById('btnKidemCard')) document.getElementById('btnKidemCard').onclick = () => this.doKidemAscend();
      const curDoc = this.state.doctrine ? DOCTRINES.find(x=>x.id===this.state.doctrine) : null;
      const dLv = this.state.doctrineLv || 1;
      const upCost = dLv * 65000;
      const docBtns = DOCTRINES.map(d => {
        const isSel = this.state.doctrine === d.id;
        const lbl = isSel ? `★ ${d.name} (K${dLv}/5)` : (curDoc ? `🔒 ${d.name}` : d.name);
        return `<button class="g-btn sm ${isSel?'exc-btn':''}" data-pick-doc="${d.id}" title="${d.desc}">${lbl}</button>`;
      }).join('');
      const upBtn = (curDoc && dLv < 5)
        ? `<button class="g-btn sm gold-cta" id="btnUpDoc">⬆️ Kademe ${dLv+1} (${upCost.toLocaleString()} Zen • ${dLv}RR)</button>`
        : (curDoc ? `<span class="exc" style="font-size:9px;font-weight:800;">✔ Maksimum Kademe (5/5)</span>` : '');
      kBox.insertAdjacentHTML('beforeend', `<div class="tt-sep"></div><div style="font-size:9.5px;color:var(--gold-hi);font-weight:800;">📜 Lorencia Konsey Doktrini <button class="g-btn sm" id="btnMirasInfo" style="padding:1px 6px;font-size:9px;">ⓘ Bilgi</button></div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px;">${docBtns}</div>${upBtn?`<div style="margin-top:4px;">${upBtn}</div>`:''}`);
      kBox.querySelectorAll('[data-pick-doc]').forEach(b => b.onclick = () => this.pickDoctrine(b.dataset.pickDoc));
      if (document.getElementById('btnUpDoc')) document.getElementById('btnUpDoc').onclick = () => this.upgradeDoctrine(); if (document.getElementById('btnMirasInfo')) document.getElementById('btnMirasInfo').onclick = () => alert(DOCTRINES.map(d => `• ${d.name}: ${d.desc}`).join('\n') + '\n\nİlk seçim kalıcıdır; farklı yola geçiş KD, Zen ve Jewel of Chaos ister.');
    }
  }

  renderReportsCompact() {
    const el = document.getElementById('recentReports');
    if (!el || !this.state) return;
    const reps = (this.state.reports || []).slice(0, 12);
    if (!reps.length) {
      el.innerHTML = '<div class="muted" style="font-size:10.5px;padding:6px;">Henüz rapor kaydı yok.</div>';
      return;
    }
    el.innerHTML = reps.map((r, i) => `
      <div class="rep-compact-item" data-rep-idx="${i}">
        <div class="rep-compact-top">
          <span class="${r.kind==='flee'?'red':(r.kind==='golden'?'exc':'gold')}">${r.title}</span>
          <span class="rep-time">${this.timeAgo(r.createdAt || Date.now())}</span>
        </div>
        <div class="rep-compact-body">${r.body || ''}</div>
      </div>`).join('');
  }

    renderAll() {
    if (!this.state) return;
    const cls = CLASSES[this.state.classId] || CLASSES.DK;
    const curMp = MAPS.find(m => m.id === this.state.currentMapId) || MAPS.find(m=>m.isTown)||MAPS[0];

    document.getElementById('hdrAvatar').innerHTML = `<img src="${this.state.evolved?ART['evo_'+cls.id]:ART['cls_'+cls.id]}" style="width:100%;height:100%;object-fit:cover;border-radius:3px;" />`;
    document.getElementById('hdrName').textContent = this.state.name;
    document.getElementById('hdrRR').textContent = `${this.state.resets}RR`;
    document.getElementById('hdrLoc').textContent = curMp.name;
    document.getElementById('hdrClassLv').textContent = `${this.state.evolved ? cls.evo : cls.name} • Lv.${this.state.level}`;
    document.getElementById('btnReset').classList.toggle('hidden', !this.canAscendKidem());
    document.getElementById('repCountTxt').textContent = this.state.unreadReports > 0 ? `(${this.state.unreadReports})` : '';
    document.getElementById('chkAutoChain').checked = Boolean(this.state.autoChain);
    document.getElementById('grLbl').textContent = this.state.grandResets || 0;
    document.getElementById('btnEvolve').innerHTML = `<img src="${ART['badge_'+(cls.id==='DK'?'BK':cls.id)]}" style="width:14px;height:14px;vertical-align:middle;border-radius:2px;margin-right:3px;" />2nd Class (Lv.150)`;
    document.getElementById('grBuffLine').textContent = `KD: ${this.state.resets||0} • BK: ${this.state.grandResets||0} • Kule: Kat ${this.state.towerBest||0} • Düello: ${this.state.duelWins||0}G`;

    const lf = this.state.lootFilter || { normal:false, exc:true, jewel:true, pot:true };
    document.getElementById('lfNormal').checked = Boolean(lf.normal);
    document.getElementById('lfExc').checked = Boolean(lf.exc);
    document.getElementById('lfJewel').checked = Boolean(lf.jewel);
    document.getElementById('lfPot').checked = Boolean(lf.pot);

    // Event Pills (Altın + Boss)
    const evRow = document.getElementById('eventPillsRow');
    let evHtml = '';
    if (Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.length) {
      const rem = this.fmtTime(Math.max(0, this.invasionEndAt - Date.now()));
      evHtml += `<div class="golden-pill" id="evGoldBtn">👑 GOLDEN INVASION (${this.goldenInvasionMapIds.length} Bölge • ${rem})</div>`;
    }
    if (this.bossEvent) evHtml += `<div class="boss-pill" id="evBossBtn">👹 WORLD BOSS: ${this.bossEvent.boss.name} (${MAPS.find(m=>m.id===this.bossEvent.mapId).name})</div>`;
    evRow.innerHTML = evHtml;
    evRow.classList.toggle('hidden', !evHtml);
    if (document.getElementById('evGoldBtn')) document.getElementById('evGoldBtn').onclick = () => { this.koySubTab = 'world'; this.setTab('koy'); };
    if (document.getElementById('evBossBtn')) document.getElementById('evBossBtn').onclick = () => this.openMapActionModal(this.bossEvent.mapId);

    // Dedicated Boss Fight Button in Sefer Tab when in same map
    const bWrap = document.getElementById('bossActionWrap');
    if (this.bossEvent && this.bossEvent.mapId === this.state.currentMapId) {
      bWrap.classList.remove('hidden');
      bWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;border-color:#a855f7;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div><strong class="boss-c">👹 ${this.bossEvent.boss.name}</strong><div class="muted" style="font-size:9px;">Bulunduğun haritada Boss Akını aktif!</div></div>
          <button class="g-btn boss-cta sm" id="btnBossFightNow">⚔️ Boss'la Dövüş</button>
        </div></div>`;
      document.getElementById('btnBossFightNow').onclick = () => this.startBossFight();
    } else { bWrap.classList.add('hidden'); bWrap.innerHTML = ''; }

    // Supply Crisis Banner
    const cWrap = document.getElementById('crisisWrap');
    if (cWrap) {
      if (this.state.crisis) {
        cWrap.classList.remove('hidden');
        cWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;border-color:#dc2626;background:#1e0d0d;">
          <div style="font-size:10.5px;font-weight:900;color:#fca5a5;">⚠️ ${this.state.crisis.title}</div>
          <div class="muted" style="font-size:9px;margin:2px 0 5px;">Kervan/ikmal hattında haydut pususu! Hızlı karar ver:</div>
          <div class="row-2">
            <button class="g-btn sm gold-cta" style="flex:1;" id="btnCrZen">${this.state.crisis.cost.toLocaleString()} Zen Öde</button>
            <button class="g-btn sm exc-btn" style="flex:1;" id="btnCrPush">⚔️ Karakol Gücüyle Yar</button>
          </div>
        </div>`;
        document.getElementById('btnCrZen').onclick = () => this.resolveCrisis('zen');
        document.getElementById('btnCrPush').onclick = () => this.resolveCrisis('push');
      } else { cWrap.classList.add('hidden'); cWrap.innerHTML = ''; }
    }

    // Kıta Nabzı 3-item summary on World Map
    const pulseEl = document.getElementById('continentPulseBar');
    if (pulseEl) {
      const trib = Math.floor(this.state.outpostTribute || 0);
      const tCap = this.getTributeCap();
      const fullWarn = trib >= tCap ? 'red' : 'exc';
      const goldStr = (this.goldenInvasionMapIds && this.goldenInvasionMapIds.length)
        ? `<strong style="color:var(--golden);">AKTİF (${this.fmtTime(Math.max(0,this.invasionEndAt-Date.now()))})</strong>`
        : `<strong class="gold">${this.fmtTime(Math.max(0,this.nextInvasionAt-Date.now()))}</strong>`;
      pulseEl.innerHTML = `<span>💰 Haraç: <strong class="${fullWarn}">${trib.toLocaleString()}/${tCap.toLocaleString()}${trib>=tCap?' !':''}</strong></span><span>🐎 Kervan: <strong class="gold">${this.state.caravans.length}</strong></span><span>👑 Altın: ${goldStr}</span>`;
    }

    this.renderReportsCompact();
    // AFK Camp Panel in Sefer Tab
    const afkWrap = document.getElementById('afkPanelWrap');
    if (afkWrap) {
      const cap = this.getMaxAfkMin();
      const afk = this.state.afk || { active: false, budgetMin: 0, lastTs: Date.now() };
      const scrQty = this.getInvQty('afk_scroll');
      const canAfkMap = Boolean(curMp && curMp.mobs && curMp.mobs.length && !this.state.travel);
      const runMin = afk.active ? Math.floor((Date.now() - (afk.lastTs || Date.now())) / 60000) : 0;
      afkWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;${afk.active?'border-color:#38bdf8;':''}">
        <div class="panel-head">
          <span>🌙 AFK TRAINING CAMP <small>(Gözcü Lv.${this.state.bldgs.camp||1}/${BLDG_MAX_LV} • Maks ${cap} dk)</small></span>
          <small class="${afk.active?'exc':'gold'}">${afk.active ? `AKTİF (${runMin} dk)` : `${afk.budgetMin||0} / ${cap} dk`}</small>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;font-size:9.5px;margin-bottom:5px;">
          <span>📜 AFK Scroll: <strong class="gold">${scrQty}</strong> <small class="muted">(+15 dk • 75k Zen)</small></span>
          <span class="red" style="font-size:8.5px;">☠️ İksir biterse ölürsün (-%30 geçici Zen)</span>
        </div>
        <div class="row-2">
          <button class="g-btn sm gold-cta" style="flex:1;" id="btnUseAfkScr" ${scrQty>0 && (afk.budgetMin||0)<cap ? '' : 'disabled'}>📜 +15 dk Yükle</button>
          <button class="g-btn sm ${afk.active?'danger':'cyan'}" style="flex:1.2;" id="btnToggleAfk" ${!afk.active && (!canAfkMap || (afk.budgetMin||0)<=0) ? 'disabled' : ''}>${afk.active ? '🛑 AFK Bitir &amp; Topla' : '🌙 AFKi Başlat'}</button>
        </div>
      </div>`;
      if (document.getElementById('btnUseAfkScr')) document.getElementById('btnUseAfkScr').onclick = () => this.useAfkScroll();
      if (document.getElementById('btnToggleAfk')) document.getElementById('btnToggleAfk').onclick = () => this.toggleAfkMode();
    }

    document.getElementById('btnNewExp').textContent = curMp.isMarket ? '⚖️ Stadium' : (curMp.isTower ? `🗼 Kundun Tower Kat ${(this.state.towerBest||0)+1} Başlat` : `+ ${curMp.name} Seferi Başlat`);
    document.getElementById('btnNewExp').disabled = curMp.isMarket || Boolean(this.state.travel);

    this.renderDynamicVitalsAndActive();

    const renderReps = (list) => list.length ? list.map(r => `<div class="rep-card ${r.kind}"><div class="rep-head-flex"><div class="rep-body-col"><div class="rep-top"><div class="rep-title">${r.title}</div><div class="rep-time">• ${this.timeAgo(r.createdAt)}</div></div><div class="rep-text">${r.body}</div></div></div>${this.renderBlueLogHtml(r.logs)}</div>`).join('') : `<div class="muted" style="text-align:center;padding:8px;">Henüz rapor yok.</div>`;
    document.getElementById('recentReports').innerHTML = renderReps(this.state.reports.slice(0, 3));
    document.getElementById('allReports').innerHTML = renderReps(this.state.reports);

    this.renderNonLorenciaPanel();
    Object.values(BUILDINGS).forEach(b => {
      const el = document.getElementById(`blv_${b.id}`);
      if (el) el.textContent = `${b.tr} Lv.${this.state.bldgs[b.id]||1}`;
    });
    const now = Date.now();
    document.getElementById('cqList').innerHTML = this.state.constQueue.length
      ? this.state.constQueue.map(q => `<div style="display:flex;justify-content:space-between;background:#120f0c;border:1px solid var(--bronze-d);padding:4px 7px;border-radius:3px;font-size:10px;"><span>⚒️ <strong>${q.tr} → Lv.${q.targetLv}</strong></span><span class="gold">${this.fmtTime(q.end-now)}</span></div>`).join('')
      : `<div class="muted" style="font-size:10px;text-align:center;padding:3px;">Yükseltme kuyruğu boş.</div>`;

    this.renderContinentMap();
    const qExp = document.getElementById('quickExpSummary');
    const crvTxt = (this.state.caravans && this.state.caravans.length)
      ? ` • <span class="gold">🐎 ${this.state.caravans.length} Elçi (${this.fmtTime(Math.min(...this.state.caravans.map(c=>c.durMs-c.elapsedMs)))})</span>`
      : '';
    qExp.innerHTML = `<span class="muted">Konum: <strong class="gold">${curMp.name}</strong>${crvTxt}</span><button class="g-btn sm" id="qVaultBtn">📦 Vault (${this.account.storage.length}/80)</button>`;
    document.getElementById('qVaultBtn').onclick = () => this.openStorageModal(curMp.isTown);

    this.renderPaperdoll();

    // Classic MU Text-Only Inventory (No Symbols, Immediate +X & Glow)
    document.getElementById('invCnt').textContent = this.state.inventory.length;
    const invGridEl = document.getElementById('muInvGrid');
    invGridEl.className = 'mu-inv-text-grid';
    let invHtml = '';
    if (!this.state.inventory.length) {
      invHtml = `<div class="muted" style="grid-column:1/-1;text-align:center;padding:12px;font-size:10.5px;">Çanta boş (0/40).</div>`;
    } else {
      this.state.inventory.forEach((it, i) => {
        if (!it) return;
        const p = it.plus || 0;
        const isExc = it.excOpts && it.excOpts.length > 0;
        const glowCls = this.getPlusGlowClass(it);
        const cardGlow = p >= 11 ? ' cell-p11' : (p >= 9 ? ' cell-p9' : (p >= 7 ? ' cell-p7' : ''));
        invHtml += `<div class="mu-inv-row${cardGlow}" data-invi="${i}" title="${this.fmtItem(it)}">
          <span class="mu-inv-nm ${glowCls}">${isExc ? 'Exc ' : ''}${it.name}</span>
          <span class="mu-inv-badges">
            ${p > 0 ? `<span class="mu-plus-pill p${p}">+${p}</span>` : ''}
            ${it.stackable ? `<span class="mu-qty-pill">x${it.qty || 1}</span>` : ''}
          </span>
        </div>`;
      });
    }
    invGridEl.innerHTML = invHtml;
    document.querySelectorAll('[data-invi]').forEach(el => el.onclick = () => this.openItemModal(this.state.inventory[parseInt(el.dataset.invi,10)], 'inv', parseInt(el.dataset.invi,10)));

    document.getElementById('freePts').textContent = this.state.freePts;
    document.getElementById('ptsPerLvLbl').textContent = this.state.rates.ptsPerLevel || 20;
    document.getElementById('btnEvolve').textContent = this.state.evolved ? `✔ ${cls.evo}` : `✨ 2nd Class (Lv.150)`;
    document.getElementById('btnEvolve').disabled = this.state.evolved;
    this.renderClassicStatsPage();

    const skCol = document.getElementById('skillListCol');
    const usable = this.state.learnedYeteneks.map(id => SKILLS_DB[id]).filter(s => s && s.classes.includes(this.state.classId));
    skCol.innerHTML = usable.length
      ? usable.map(sk => `<div class="skill-item ${this.state.activeYetenek===sk.id?'active':''}" data-sk="${sk.id}"><img src="${(ART['sk_'+sk.id] || ASSETS[sk.ico])}" /><span>${sk.name} <small class="muted">(${sk.mp}MP • x${sk.mult})</small></span></div>`).join('')
      : `<div class="muted" style="font-size:10px;text-align:center;padding:6px;">Henüz skill yok. Lumen the Barmaid'den öğrenebilirsin.</div>`;
    skCol.querySelectorAll('[data-sk]').forEach(el => el.onclick = () => { this.state.activeYetenek = this.state.activeYetenek===el.dataset.sk?null:el.dataset.sk; this.recalcStats(false); this.renderAll(); this.save(); });
  }
}

window.addEventListener('DOMContentLoaded', () => { window.muApp = new IdleCommanderV5(); });

(function() {
  document.addEventListener('click', function(e) {
    const app = window.muApp;
    if (!app || !app.state) return;
    const expBtn = e.target.closest('#btnNewExp');
    if (expBtn && !expBtn.dataset.boundGuard) {
      expBtn.dataset.boundGuard = '1';
      app.startExpedition(app.state.currentMapId);
    }
  }, true);
})();

(function() {
  function ensureCharGrid() {
    const cg = document.getElementById('csClsGrid');
    if (cg && !cg.children.length && typeof CLASSES !== 'undefined') {
      cg.innerHTML = Object.values(CLASSES).map(c =>
        `<div class="cls-pick ${c.id==='DK'?'sel':''}" data-pick-cls="${c.id}">
          <div style="font-weight:900;color:var(--gold-hi);font-size:11px;">${c.avatar} ${c.name}</div>
          <div class="muted" style="font-size:8.5px;margin-top:2px;">GÜÇ:${c.base.str} ÇEV:${c.base.agi} DAY:${c.base.vit} RUH:${c.base.ene}</div>
        </div>`
      ).join('');
    }
  }
  document.addEventListener('DOMContentLoaded', ensureCharGrid);
  setTimeout(ensureCharGrid, 150);

  document.addEventListener('click', function(e) {
    const app = window.muApp;
    const pick = e.target.closest('#csClsGrid [data-pick-cls]');
    if (pick) {
      const clsId = pick.dataset.pickCls;
      if (app) app.selectedCreateCls = clsId;
      document.querySelectorAll('#csClsGrid [data-pick-cls]').forEach(el => el.classList.toggle('sel', el.dataset.pickCls === clsId));
      return;
    }
    const createBtn = e.target.closest('#csCreateBtn');
    if (createBtn && app && (!app.state || document.getElementById('charScreen') && !document.getElementById('charScreen').classList.contains('hidden'))) {
      if (app.account.characters.length >= 4) return;
      const inp = document.getElementById('csNewName');
      const selEl = document.querySelector('#csClsGrid .sel');
      const clsId = (selEl && selEl.dataset.pickCls) || app.selectedCreateCls || 'DK';
      const nm = (inp && inp.value ? inp.value.trim() : '') || `${CLASSES[clsId]?.tag || 'DK'}_${app.account.characters.length + 1}`;
      const ch = app.makeFreshChar(nm, clsId);
      app.account.characters.push(ch);
      if (inp) inp.value = '';
      app.save();
      app.enterCharacter(ch.id);
    }
  });
})();
