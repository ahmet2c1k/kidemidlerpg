const ITEM_SPRITES = {};

const MOB_BETIMLEME = {
  'Kormos Örümceği': { sym: '🕷️', desc: 'Karanlık bozkır çukurlarından çıkan, zehirli ağ ören kara örümcek.' },
  'Yavru Evren': { sym: '🐉', desc: 'Pulları henüz sertleşmemiş, ağzından kıvılcım saçan genç ejderha.' },
  'Kara İtbarak': { sym: '🐺', desc: 'Kızıl gözlü, gece avında sürüyle dolaşan vahşi bozkır yaratığı.' },
  'Tamu Boğası': { sym: '🐂', desc: 'Siyah boynuzlarıyla toprağı yaran, öfkeli yeraltı boğası.' },
  'Kara Börü': { sym: '🐺', desc: 'Ayazda iz süren, keskin dişli ve çevik kara kurt.' },
  'Demir Boğa': { sym: '🦬', desc: 'Zırh gibi kalın derisiyle darbelere direnen ağır cüsseli boğa.' },
  'Ölü Çeri': { sym: '💀', desc: 'Paslı kılıcıyla eski kurganları bekleyen kadim iskelet savaşçı.' },
  'Kara Kam': { sym: '🕯️', desc: 'Karanlık ruhları çağıran, kemik asalı lanetli şaman.' },
  'Ulu Kemik Çeri': { sym: '☠️', desc: 'Kırık zırhlı, ağır baltasıyla kurgan girişini tutan kemik komutan.' },
  'Arçura': { sym: '🌿', desc: 'Kutlu Orman\'ın gölgelerinde gizlenen, dal ve yosun bedenli orman ruhu.' },
  'Tamu Akrebi': { sym: '🦂', desc: 'Kuyruğundan kara ağı damlayan, sert kabuklu dev akrep.' },
  'Ulu Arçura': { sym: '🌳', desc: 'Kökleriyle yeri sarsan, kadim korunun öfkeli koruyucusu.' },
  'Taş Golem': { sym: '🗿', desc: 'Rünlerle mühürlenmiş kayalardan doğan ağır ve sarsılmaz dev.' },
  'Buz Solucanı': { sym: '❄️', desc: 'Kar tabakasının altından aniden fırlayan soğuk nefesli yaratık.' },
  'Kar Suikastçısı': { sym: '🗡️', desc: 'Tipide görünmeden yaklaşan, buz hançerli gölge avcı.' },
  'Yeti': { sym: '🐻‍❄️', desc: 'Altay geçitlerinde yankılanan kükremesiyle bilinen koca kar devi.' },
  'Elit Yeti': { sym: '❄️', desc: 'Ayazdan sertleşmiş kürkü ve buz gürzüyle geçidi kapatan lider yeti.' },
  'Buz Kraliçesi': { sym: '👑', desc: 'Dondurucu fırtınalar çağıran, buzdan taçlı soğuk hükümdar.' },
  'Ayaz Şövalyesi': { sym: '🛡️', desc: 'Donmuş çelik zırhı içinde acımasızca saldıran buzul muhafızı.' },
  'Mahzen Larvası': { sym: '🐛', desc: 'Tamu kapısındaki nemli taşların arasında çoğalan zehirli yaratık.' },
  'Tepegöz': { sym: '👁️', desc: 'Tek gözüyle avını süzen, dev gürzlü kadim dağ canavarı.' },
  'Kara Şövalye': { sym: '⚔️', desc: 'Karanlık yeminle bağlı, ağır zırhlı ve soğukkanlı kılıç ustası.' },
  'Gorgon': { sym: '🐍', desc: 'Yılan saçları ve taş kesen bakışlarıyla mahzenin korkulu bekçisi.' },
  'Bahamut': { sym: '🐋', desc: 'Yayık sularının derinliğinde dolaşan, zırhlı pullu deniz canavarı.' },
  'Vepar': { sym: '🔱', desc: 'Dalgaları yaran, üç dişli mızrağıyla gemileri batıran su ruhu.' },
  'Gümüş Valkür': { sym: '🪽', desc: 'Derin çukurda parıldayan zırhıyla hızlı ve keskin vuruşlar yapan savaşçı.' },
  'Deniz Hidrası': { sym: '🐍', desc: 'Çok başlı gövdesiyle suları kaynatan efsanevi deniz ejderi.' },
  'Zehirli Gölge': { sym: '👤', desc: 'Demirdağ küllerinin içinden süzülen, zehirli sis yayan karaltı.' },
  'Lanetli Bilge Kam': { sym: '🔮', desc: 'Yasak büyülerin esiri olmuş, alevli rünler savuran eski kam.' },
  'Ölüm Şövalyesi': { sym: '☠️', desc: 'Obsidyen zırhından közler dökülen, yenilmezlik yemini etmiş savaşçı.' },
  'Balrog': { sym: '🔥', desc: 'Alev kırbacıyla Demirdağ zirvesini yakan kadim ateş iblisi.' },
  'Çöl Mutantı': { sym: '🏜️', desc: 'Kızılkum sıcağında sertleşmiş, kemik zırhlı vahşi çöl avcısı.' },
  'Kanlı Kurt': { sym: '🐺', desc: 'Kızıl kum fırtınasında avının kokusunu kilometrelerce öteden alan kurt.' },
  'Işın Şövalyesi': { sym: '✨', desc: 'Güneş ışığını kılıcında toplayan, göz kamaştıran çöl muhafızı.' },
  'Tantallos': { sym: '⚡', desc: 'Kızıl Vaha\'nın en kudretli varlığı; tek darbesiyle kumları savurur.' },
  'Altın Yavru Evren': { sym: '👑', desc: 'Altın pulları parlayan, nadir hazine sandığı taşıyan efsanevi ejder yavrusu.' },
  'Altın Boğa Han': { sym: '👑', desc: 'Altın boynuzlarıyla bozkırı titreten, zengin ganimetli kadim boğa.' },
  'Altın Kemik Han': { sym: '👑', desc: 'Altın taçlı iskelet beyi; eski kurgan hazinesinin koruyucusu.' },
  'Altın Arçura': { sym: '👑', desc: 'Yaprakları altın gibi ışıldayan, ormanın en nadir koruyucu ruhu.' },
  'Altın Taş Ata': { sym: '👑', desc: 'Damarlarından saf altın geçen, dev kaya bedenli kadim ata.' },
  'Altın Buz Kurdu': { sym: '👑', desc: 'Altın ayaz rüzgarlarıyla çevrili, buz dişli efsanevi bozkır kurdu.' },
  'Altın Yeti': { sym: '👑', desc: 'Kar fırtınasında altın parıltıyla beliren, koca cüsseli dağ beyi.' },
  'Altın Buz Kraliçesi': { sym: '👑', desc: 'Ayazdan örülmüş altın tacıyla buz kalesine hükmeden kraliçe.' },
  'Altın Hayalet': { sym: '👑', desc: 'Karanlık mahzende altın ışık saçarak süzülen kadim ruh.' },
  'Altın Gorgon': { sym: '👑', desc: 'Altın pullu yılanlarıyla derin mahzenin hazinesini koruyan canavar.' },
  'Altın Bahamut': { sym: '👑', desc: 'Yayık sularında altın iz bırakarak yüzen efsanevi deniz devi.' },
  'Altın Hidra': { sym: '👑', desc: 'Çok başlı gövdesi altın alevlerle parlayan nadir su ejderi.' },
  'Altın Gölge': { sym: '👑', desc: 'Kül bulutları arasında altın kıvılcımlar saçan kadim gölge.' },
  'Altın Balrog': { sym: '👑', desc: 'Erimiş altın ve lavdan zırhıyla zirveyi yakan kudretli iblis.' },
  'Altın Çöl Kurdu': { sym: '👑', desc: 'Altın kumullarda güneş gibi parlayan, hızlı ve ölümcül bozkır kurdu.' },
  'Altın Tantallos': { sym: '👑', desc: 'Kızıl Vaha\'nın altın zırhlı efendisi; en değerli sandıkları taşır.' },
  'Kara Han': { sym: '👹', desc: 'Karanlık orduların başbuğu; ağır kara zırhı ve uğursuz sancağıyla diyarı sarsar.' },
  'Yelbegene': { sym: '👹', desc: 'Çok başlı kadim afet; fırtına ve karanlık getirerek ovaları yutar.' },
  'Erlik Han': { sym: '👹', desc: 'Yeraltı diyarı Tamu\'nun hükümdarı; kudretiyle en cesur alpleri sınar.' },
  'Kule Muhafızı': { sym: '🗼', desc: 'Demir Kazık Kulesi\'nin geçidini tutan, her katta daha da güçlenen demir zırhlı bekçi.' }
};

const OUTPOST_MAX_LV = 20;
const DOCTRINES = [
  { id:'caravan', name:'Kervan Muhafızı', desc:'Kervan/Elçi baskın riski -%15, Haraç +%15' },
  { id:'hunter',  name:'Akın Avcısı',     desc:'Altın & Diyar Başbuğu hasarı +%20' },
  { id:'crafter', name:'Zanaat Ustası',   desc:'+Basma & Köz Simyası şansı +%10' }
];
const NPC_QUEST_DEFS = [
  { id:'q_hanzo', npc:"Demirci Kırgız",      title:'25 Canavar Avla',          type:'kills',    goal:25, zen:35000, rewardCat:'weapon', rewardText:'Sınıfa Uyumlu Kutlu Silah + 35k Akçe' },
  { id:'q_amy',   npc:"Otacı Umay",      title:'2 Altın/Başbuğ İndir',      type:'boss',     goal:2,  zen:45000, rewardItem:'afk_scroll', rewardQty:2, rewardText:'2x Nöbet Tomarı + 45k Akçe' },
  { id:'q_pasi',  npc:"Bilge Kam Otağı", title:'100 Canavar Avla',         type:'kills',    goal:100,zen:85000, rewardItem:'jewel_soul', rewardQty:2, rewardText:'2x Ruh Cevheri + 85k Akçe' },
  { id:'q_lumen', npc:"Şölen Çadırı",      title:'İleri Karakol Sv.5+ Yap',  type:'outpost',  goal:5,  zen:60000, rewardCat:'armor',  rewardText:'Sınıfa Uyumlu Kutlu Zırh + 60k Akçe' },
  { id:'q_camp',  npc:"Gözcü Otağı",        title:'3 Kervan / Elçi Tamamla',  type:'caravan',  goal:3,  zen:50000, rewardItem:'afk_scroll', rewardQty:1, rewardText:'1x Nöbet Tomarı + 50k Akçe' }
];

const CLASSES = {
  DK:  { id:'DK',  avatar:'🛡️', name:'Alperen',     evo:'Börü Alp', tag:'DK', dual:true,  questItem:'broken_sword', base:{str:28,agi:20,vit:25,ene:10}, grBuff:'+10% Hasar / GR' },
  DW:  { id:'DW',  avatar:'🔮', name:'Kam',     evo:'Ulu Kam',  tag:'DW', dual:false, questItem:'soul_wizard',  base:{str:18,agi:18,vit:15,ene:30}, grBuff:'+10% TP / GR' },
  ELF: { id:'ELF', avatar:'🏹', name:'Umay Okçusu',       evo:'Gökbörü Okçusu',     tag:'ELF',dual:false, questItem:'tear_elf',     base:{str:22,agi:25,vit:20,ene:15}, grBuff:'+10% Defans / GR' },
  MG:  { id:'MG',  avatar:'⚔️', name:'Demir Kam', evo:'Kızıl Tuğ',  tag:'MG', dual:true,  questItem:'broken_sword', base:{str:26,agi:26,vit:26,ene:26}, grBuff:'+4% Ganimet / GR' }
};
const ALL_CLS = ['DW','DK','ELF','MG'];
const STAT_CAP = 32767;
const LEVEL_CAP = 100;
const BLDG_MAX_LV = 25;

const SKILLS_DB = {
  twisting:  { id:'twisting',  name:'Döner Kılıç',    classes:['DK','MG'], reqLv:40,  mp:10, mult:1.45, ico:'sk_twisting' },
  deathstab: { id:'deathstab', name:'Börü Darbesi',        classes:['DK'],      reqLv:85, mp:16, mult:1.85, ico:'sk_deathstab' },
  fortitude: { id:'fortitude', name:'Kalkan Duvarı', classes:['DK'],      reqLv:60, mp:22, mult:1.25, hpBonus:0.25, ico:'sk_fortitude' },
  evilspirit:{ id:'evilspirit',name:'Kara Ruh',       classes:['DW','MG'], reqLv:40,  mp:15, mult:1.60, ico:'sk_twisting' },
  hellfire:  { id:'hellfire',  name:'Tamu Ateşi',          classes:['DW'],      reqLv:60, mp:25, mult:1.85, ico:'sk_deathstab' },
  aquabeam:  { id:'aquabeam',  name:'Yayık Dalgası',         classes:['DW'],      reqLv:85, mp:30, mult:2.10, ico:'sk_fortitude' },
  tripleshot:{ id:'tripleshot',name:'Üçlü Ok',       classes:['ELF'],     reqLv:10,  mp:8,  mult:1.38, ico:'sk_twisting' },
  penetration:{id:'penetration',name:'Delici Ok',      classes:['ELF'],     reqLv:75, mp:18, mult:1.78, ico:'sk_deathstab' },
  gdefense:  { id:'gdefense',  name:'Umay Kalkanı',   classes:['ELF'],     reqLv:45,  mp:18, mult:1.20, defBonus:0.30, ico:'sk_fortitude' }
};

const EXC_WEAPON_POOL = [
  { id:'edr',  text:'Kutlu Hasar Şansı +%10' },
  { id:'dmg2', text:'Hasar Artışı +%2' },
  { id:'lv20', text:'Hasar Artışı +Sv/20' },
  { id:'spd',  text:'Saldırı/Büyü Hızı +7' },
  { id:'hp8',  text:'Av Sonrası Can Yenileme +Can/8' },
  { id:'mp8',  text:'Av Sonrası Ruh Yenileme +Ruh/8' }
];
const EXC_ARMOR_POOL = [
  { id:'hp4',  text:'Azami Can +%4' },
  { id:'mp4',  text:'Azami Ruh +%4' },
  { id:'dd',   text:'Hasar Azaltma +%4' },
  { id:'ref',  text:'Hasar Yansıtma +%5' },
  { id:'dsr',  text:'Savunma Başarısı +%10' },
  { id:'zen40',text:'Akçe Kazanımı +%40' }
];

const ITEMS_DB = {};
const reg = o => { ITEMS_DB[o.id] = o; };

reg({ id:'jewel_bless', name:'Kut Cevheri', img:'ico_bless', type:'jewel', stackable:true, price:45000, desc:"Eşyayı +6'ya kadar %100 başarıyla yükseltir." });
reg({ id:'jewel_soul',  name:'Ruh Cevheri',  img:'ico_soul',  type:'jewel', stackable:true, price:65000, desc:"Eşyayı +6'dan +9'a yükseltir (Talih +%25)." });
reg({ id:'jewel_chaos', name:'Köz Cevheri', img:'ico_chaos', type:'jewel', stackable:true, price:80000, desc:"Köz Ocağı'nda +10/+11 ve Kanat üretimi sağlar." });
reg({ id:'jewel_life',  name:'Can Cevheri',  img:'ico_life',  type:'jewel', stackable:true, price:70000, desc:'Adds +4 Ek Özellik (max +28).' });
reg({ id:'pot_hp',      name:'Can İksiri', img:'ico_hp_pot',type:'potion',stackable:true, price:600,   desc:"Savaşta Can %55'in altına inince otomatik kullanılır." });
reg({ id:'pot_mp',      name:'Ruh İksiri',    img:'ico_mp_pot',type:'potion',stackable:true, price:750,   desc:"Savaşta Ruh %40'ın altına inince otomatik kullanılır." });
reg({ id:'tp_scroll',   name:'Işınlanma Tomarı',img:'ico_tp_scroll',type:'tp', stackable:true, price:25000, desc:'Açık olan herhangi bir bölgeye pususuz anında ışınlar.' });
reg({ id:'afk_scroll',  name:'Nöbet Tomarı',     img:'ico_scroll',   type:'afk_scroll', stackable:true, price:75000, desc:'Nöbet süresine +15 dk ekler (Gözcü Otağı tavanını aşamaz).' });

reg({ id:'pet_angel', name:'Umay Kuşu', img:'ico_angel', slot:'pet', classes:ALL_CLS, reqLv:1, reqStr:0, reqAgi:0, def:15, absorb:0.20, hpFlat:50, maxDur:255, price:28000, desc:"Gelen hasarın %20'sini emer, Azami Can +50 verir." });
reg({ id:'pet_satan', name:'Kuzgun Yoldaş',    img:'ico_satan', slot:'pet', classes:ALL_CLS, reqLv:1, reqStr:0, reqAgi:0, def:0,  hasarPct:0.30, maxDur:255, price:32000, desc:'Saldırı ve Büyü Hasarını +%30 artırır.' });

[
  [1,'short_sword','Kısa Kılıç','ico_bsword',['DK','MG'],1,20,10,8,14,1800],
  [1,'kris','Kama','ico_kris',['DK','ELF','MG'],4,26,20,12,18,2800],
  [1,'skull_staff','Kemik Asa','ico_staff',['DW','MG'],1,15,10,11,17,2000],
  [1,'short_bow','Kısa Yay','ico_bow',['ELF'],1,18,24,10,16,2000],
  [2,'katana','Eğri Kılıç','ico_kris',['DK','MG'],18,52,28,24,35,9500],
  [2,'light_saber','Işık Kılıcı','ico_saber',['DK','MG'],28,74,38,36,49,16000],
  [2,'angelic_staff','Umay Asası','ico_staff',['DW','MG'],22,26,18,30,44,12000],
  [2,'bow','Akçaağaç Yay','ico_bow',['ELF'],20,28,58,28,42,11500],
  [3,'blade','Yatağan','ico_kris',['DK','MG'],42,108,52,52,68,28000],
  [3,'gorgon_staff','Şahmeran Asası','ico_staff',['DW','MG'],44,36,24,54,72,30000],
  [3,'elven_bow','Gök Yay','ico_bow',['ELF'],40,38,100,50,68,27000],
  [4,'lightning_sword','Yıldırım Kılıcı','ico_saber',['DK','MG'],60,152,68,74,95,55000],
  [4,'legendary_staff','Bilge Asası','ico_staff',['DW','MG'],62,48,30,76,98,58000],
  [4,'silver_bow','Gümüş Yay','ico_bow',['ELF'],58,48,140,70,92,52000],
  [5,'blade_destruction','Yıkım Kılıcı','ico_weapon',['DK'],78,205,85,102,130,125000],
  [5,'dark_breaker','Tamu Kıran','ico_weapon',['DK'],84,225,95,116,148,160000],
  [5,'thunder_blade','Gök Gürültüsü Kılıcı','ico_saber',['MG'],84,210,95,118,152,165000],
  [5,'mace_of_king','Hakan Gürzü','ico_weapon',['DK'],90,245,100,132,168,210000],
  [5,'mace_of_gimli','Demirdağ Gürzü','ico_weapon',['DK','MG'],95,260,110,148,188,250000],
  [5,'dragon_soul_staff','Evren Ruhu Asası','ico_staff',['DW'],86,65,40,114,146,170000],
  [5,'saint_crossbow','Kutlu Arbalet','ico_bow',['ELF'],82,62,210,110,140,155000]
].forEach(([tier,id,name,img,classes,reqLv,reqStr,reqAgi,minDmg,maxDmg,price]) =>
  reg({ id,name,img,slot:'weapon',tier,classes,reqLv,reqStr,reqAgi,minDmg,maxDmg,def:0,maxDur:86+tier*10,price })
);

[
  [1,'small_shield','Küçük Kalkan','ico_shield',['DK','DW','ELF','MG'],1,20,10,8,2000],
  [2,'horn_shield','Boynuz Kalkan','ico_shield',['DK','MG'],20,52,22,16,8500],
  [3,'tower_shield','Kule Kalkanı','ico_shield',['DK','MG'],40,92,35,24,22000],
  [3,'elven_shield','Umay Kalkanı','ico_shield',['ELF'],36,34,74,22,20000],
  [4,'serpent_shield','Şahmeran Kalkanı','ico_shield',['DK','DW','MG'],58,130,48,32,48000],
  [5,'dragon_shield','Evren Kalkanı','ico_shield',['DK','MG'],75,185,68,46,110000]
].forEach(([tier,id,name,img,classes,reqLv,reqStr,reqAgi,def,price]) =>
  reg({ id,name,img,slot:'shield',tier,classes,reqLv,reqStr,reqAgi,def,minDmg:0,maxDmg:0,maxDur:72+tier*10,price })
);

// Wings with Travel Speed Multiplier (2.5x for 1st, 5x for 2nd)
reg({ id:'wings_satan',  name:'Kuzgun Kanadı',  img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['DK','MG'], reqLv:60, reqStr:0, reqAgi:0, def:24, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_heaven', name:'Gök Tengri Kanadı', img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['DW','MG'], reqLv:60, reqStr:0, reqAgi:0, def:22, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_elf',    name:'Umay Kanadı',    img:'ico_wings', slot:'wings', tier:0, wingSpeed:2.5, classes:['ELF'],     reqLv:60, reqStr:0, reqAgi:0, def:22, hasarBonus:0.24, maxDur:200, price:180000, desc:'Seyahat & Kervan Hızı: 2.5x' });
reg({ id:'wings_dragon', name:'Evren Kanadı', img:'ico_wings', slot:'wings', tier:0, wingSpeed:5.0, classes:ALL_CLS,     reqLv:90, reqStr:0, reqAgi:0, def:48, hasarBonus:0.42, maxDur:220, price:550000, desc:'Seyahat & Kervan Hızı: 5.0x' });

reg({ id:'pendant_fire', name:'Od Kolyesi', img:'ico_pendant', slot:'pendant', tier:2, classes:ALL_CLS, reqLv:20, reqStr:0, reqAgi:0, def:2, hasarBonus:0.05, elemRes:'Ateş Direnci', resVal:10, maxDur:112, price:18000 });
reg({ id:'ring_ice',     name:'Ayaz Yüzüğü',     img:'ico_ring_i',  slot:'ring',    tier:2, classes:ALL_CLS, reqLv:20, reqStr:0, reqAgi:0, def:4, elemRes:'Buz Direnci',  resVal:12, maxDur:112, price:18000 });
reg({ id:'ring_poison',  name:'Ağı Yüzüğü',  img:'ico_ring_p',  slot:'ring',    tier:3, classes:ALL_CLS, reqLv:35, reqStr:0, reqAgi:0, def:5, elemRes:'Zehir Direnci',resVal:14,maxDur:112, price:28000 });
reg({ id:'ring_fire',    name:'Od Yüzüğü',    img:'ico_ring_f',  slot:'ring',    tier:4, classes:ALL_CLS, reqLv:55, reqStr:0, reqAgi:0, def:6, elemRes:'Ateş Direnci', resVal:16, maxDur:112, price:42000 });

[
  [1,'leather','Deri',['DK','MG'],4,28,15,12],[1,'pad','Keçe',['DW','MG'],4,18,12,10],[1,'vine','Sarmaşık',['ELF'],4,20,25,11],
  [2,'bronze','Tunç',['DK','MG'],18,58,25,22],[2,'bone','Kemik',['DW','MG'],18,26,18,19],[2,'silk','İpek',['ELF'],18,28,54,20],
  [3,'scale','Pullu',['DK','MG'],32,90,36,34],[3,'sphinx','Sfenks',['DW','MG'],34,36,24,30],[3,'wind','Yel',['ELF'],32,38,84,32],
  [4,'brass','Pirinç',['DK','MG'],46,125,46,46],[4,'plate','Çelik',['DK','MG'],54,148,54,56],[4,'legendary','Efsanevi',['DW','MG'],52,48,32,48],
  [4,'spirit','Ruh',['ELF'],46,46,112,46],[4,'guardian','Muhafız',['ELF'],58,54,136,54],
  [5,'dragon','Evren',['DK','MG'],68,180,66,72],[5,'black_dragon','Kara Evren',['DK'],80,210,76,88],
  [5,'phoenix','Kızıl Anka',['DK'],92,235,86,104],[5,'grand_soul','Ulu Ruh',['DW'],82,66,42,80],[5,'divine','Kutlu',['ELF'],82,66,195,82]
].forEach(([tier,pre,lbl,classes,reqLv,reqStr,reqAgi,d]) => {
  [['helm','Miğfer','ico_helm',0.9],['armor','Zırh','ico_armor',1.15],['pants','Pantolon','ico_pants',1.02],['gloves','Eldiven','ico_gloves',0.85],['boots','Çizme','ico_boots',0.85]]
  .forEach(([pk,pl,img,m]) =>
    reg({ id:`${pre}_${pk}`, name:`${lbl} ${pl}`, img, slot:pk, tier, classes, reqLv, reqStr:Math.round(reqStr*m), reqAgi:Math.round(reqAgi*m), def:Math.round(d*m), minDmg:0, maxDmg:0, maxDur:78+tier*12, price: tier*tier*3500 })
  );
});

[1,2,3,4,5].forEach(t => reg({ id:`box_kundun_${t}`, name:`Erlik Sandığı +${t}`, img:t===1?'ico_box1':(t<=3?'ico_box2':'ico_box5'), type:'box', boxTier:t, price:t*28000, desc:`Açıldığında +0 Kutlu Kademe ${t} item.` }));
reg({ id:'scroll_emperor', name:'Hakan Fermanı', img:'ico_scroll', type:'quest', price:55000, desc:'Sv.70 2nd Class Evolution item.' });
reg({ id:'broken_sword',   name:'Kırık Pusat',      img:'ico_bsword', type:'quest', price:65000, desc:'Börü Alp / Kızıl Tuğ yükseltme parçası.' });
reg({ id:'soul_wizard',    name:'Kam Ruhu',    img:'ico_orb',    type:'quest', price:65000, desc:'Ulu Kam yükseltme parçası.' });
reg({ id:'tear_elf',       name:'Umay Gözyaşı',       img:'ico_orb',    type:'quest', price:65000, desc:'Gökbörü Okçusu yükseltme parçası.' });

[
  ['orb_twisting','Döner Kılıç Küresi','ico_orb','twisting',15000],
  ['orb_fortitude','Kalkan Duvarı Küresi','ico_orb','fortitude',32000],
  ['orb_deathstab','Börü Darbesi Küresi','ico_orb','deathstab',52000],
  ['scr_evilspirit','Kara Ruh Tomarı','ico_scroll','evilspirit',18000],
  ['scr_hellfire','Tamu Ateşi Tomarı','ico_scroll','hellfire',30000],
  ['scr_aquabeam','Yayık Dalgası Tomarı','ico_scroll','aquabeam',48000],
  ['orb_tripleshot','Üçlü Ok Küresi','ico_orb','tripleshot',6500],
  ['orb_gdefense','Umay Kalkanı Küresi','ico_orb','gdefense',18000],
  ['orb_penetration','Delici Ok Küresi','ico_orb','penetration',40000]
].forEach(([id,name,img,skillId,price]) => reg({ id, name, img, type:'skillbook', skillId, price }));

// Original Lorencia NPCs (No Barracks!) with expanded grid shop inventories
const BUILDINGS = {
  forge:   { id:'forge',   name:"Demirci Kırgız",      tr:'Demirci',      buffDesc:'+3% Hasar & +2% +Basma Şansı / Lv', baseCost:12000,
    shop:['short_sword','kris','katana','light_saber','small_shield','horn_shield','leather_helm','leather_armor','leather_pants','leather_gloves','leather_boots','bronze_helm','bronze_armor','bronze_pants','bronze_gloves','bronze_boots'] },
  alchemy: { id:'alchemy', name:"Otacı Umay",      tr:'İksirci',      buffDesc:'+5% Max Can/Ruh & İksir Verimi / Lv', baseCost:10000,
    shop:['pot_hp','pot_mp','tp_scroll','short_bow','bow','vine_helm','vine_armor','vine_pants','vine_gloves','vine_boots','silk_helm','silk_armor','silk_pants','silk_gloves','silk_boots'] },
  tower:   { id:'tower',   name:"Bilge Kam Otağı", tr:'Büyü Kulesi',  buffDesc:'+6% TP Kazancı / Lv',              baseCost:14000,
    shop:['skull_staff','angelic_staff','pad_helm','pad_armor','pad_pants','pad_gloves','pad_boots','bone_helm','bone_armor','bone_pants','bone_gloves','bone_boots','ring_ice','pendant_fire'] },
  barmaid: { id:'barmaid', name:"Şölen Çadırı",  tr:'Ötüken Şöleni', buffDesc:'Yetenek Orbları, Petler & 2. Sınıf Malzemeleri', baseCost:0,
    shop:['pot_hp','pot_mp','afk_scroll','pet_angel','pet_satan','orb_twisting','orb_fortitude','orb_deathstab','scr_evilspirit','scr_hellfire','scr_aquabeam','orb_tripleshot','orb_gdefense','orb_penetration','scroll_emperor','broken_sword','soul_wizard','tear_elf'] },
  chaos:   { id:'chaos',   name:"Köz Ocağı",      tr:'Köz Ocağı',buffDesc:'+4% Köz Simyası Şansı / Lv (Valeria & Sylvaria)', baseCost:18000, shop:[] },
  depot:   { id:'depot',   name:"Hazine Ambarı",       tr:'Depo',         buffDesc:'80 Slot Hesap Deposu & -%5 Kervan Baskın Riski / Lv', baseCost:9000, shop:[] },
  camp:    { id:'camp',    name:"Gözcü Otağı",        tr:'Nöbet Kampı',    buffDesc:'Maks. Nöbet Kapasitesi: 24 dk + 4 dk/Lv (Sv.25 = 120 dk)', baseCost:15000, shop:[] }
};

// Copyright-Free Original Continent (Aetheria) with Progressive 2-3 Chapter Sub-Zones (540 x 400)
const MAPS = [
  { id:'abyss_tower', name:'Demir Kazık Kulesi',      minLv:50, x: 334, y: 128, biome:'Sonsuz Kule',   biomeGroup:'tower',  col:'#c084fc', bg:'#2e1045', tier:4, isTower:true, golden:null, mobs:[] },
  { id:'arena',       name:'Toy Meydanı',     minLv:1,  x: 472, y: 58, biome:'Pazar & Düello',biomeGroup:'arena',  col:'#f0d38c', bg:'#4a3d24', tier:1, isMarket:true, golden:null, mobs:[] },

  // Valeria (3 Bölüm: Örümcek/Drake -> Boğa/Kurt -> İskelet/Lich)
  { id:'valeria_1',   name:'Ötüken I',       minLv:1,  x:210, y:696, biome:'Başkent Ovası', biomeGroup:'plains', col:'#4ade80', bg:'#23421e', tier:1, isTown:true,
    golden:{ name:'Altın Yavru Evren', box:1, hp:950, atk:36, def:12, exp:3200, zen:3800 , port:'golden_0' },
    mobs:[
      { name:'Kormos Örümceği',    lv:2,  hp:95,  atk:12, def:2, exp:160, zen:110, port:'mob_0' },
      { name:'Yavru Evren',    lv:5,  hp:170, atk:18, def:4, exp:290, zen:190, port:'mob_1' },
      { name:'Kara İtbarak',     lv:8,  hp:245, atk:24, def:6, exp:450, zen:270, port:'mob_2' }
    ]
  },
  { id:'valeria_2',   name:'Ötüken II',      minLv:10, x:246, y:594, biome:'Kuzey Sınırı',  biomeGroup:'plains', col:'#4ade80', bg:'#1f3d1b', tier:1,
    golden:{ name:'Altın Boğa Han', box:1, hp:1650, atk:52, def:18, exp:5400, zen:5200 , port:'golden_1' },
    mobs:[
      { name:'Tamu Boğası',   lv:11, hp:340, atk:31, def:9,  exp:690,  zen:410, port:'mob_3' },
      { name:'Kara Börü',      lv:14, hp:440, atk:37, def:11, exp:920,  zen:540, port:'mob_4' },
      { name:'Demir Boğa',    lv:16, hp:540, atk:43, def:14, exp:1180, zen:680, port:'mob_5' }
    ]
  },
  { id:'valeria_3',   name:'Ötüken III',     minLv:18, x:126, y:396, biome:'Eski Mezarlık', biomeGroup:'plains', col:'#86efac', bg:'#1d331d', tier:2,
    golden:{ name:'Altın Kemik Han', box:2, hp:2800, atk:74, def:28, exp:9600, zen:8200 , port:'golden_2' },
    mobs:[
      { name:'Ölü Çeri',lv:18, hp:680,  atk:50, def:16, exp:1550, zen:840,  port:'mob_6' },
      { name:'Kara Kam',    lv:21, hp:890,  atk:61, def:20, exp:2050, zen:1120, port:'mob_7' },
      { name:'Ulu Kemik Çeri',    lv:24, hp:1150, atk:71, def:25, exp:2650, zen:1420, port:'mob_8' }
    ]
  },

  // Sylvaria (2 Bölüm: Peri Ormanı & Kadim Koru — Köz Ocağı aktif)
  { id:'sylvaria_1',  name:'Kutlu Orman I',      minLv:12, x:448, y:648, biome:'Peri Ormanı',   biomeGroup:'forest', col:'#34d399', bg:'#154d30', tier:1, hasChaos:true,
    golden:{ name:'Altın Arçura', box:1, hp:1950, atk:60, def:22, exp:7400, zen:5800 , port:'golden_3' },
    mobs:[
      { name:'Arçura',  lv:12, hp:380, atk:33, def:10, exp:820,  zen:460, port:'mob_9' },
      { name:'Tamu Akrebi', lv:16, hp:590, atk:45, def:14, exp:1280, zen:720, port:'mob_10' }
    ]
  },
  { id:'sylvaria_2',  name:'Kutlu Orman II',     minLv:22, x:334, y:582, biome:'Kadim Koru',    biomeGroup:'forest', col:'#10b981', bg:'#0f3b25', tier:2, hasChaos:true,
    golden:{ name:'Altın Taş Ata', box:2, hp:3400, atk:88, def:34, exp:13500, zen:9800 , port:'golden_4' },
    mobs:[
      { name:'Ulu Arçura',    lv:22, hp:960,  atk:63, def:21, exp:2250, zen:1180, port:'mob_11' },
      { name:'Taş Golem',      lv:26, hp:1320, atk:76, def:27, exp:3050, zen:1550, port:'mob_12' }
    ]
  },

  // Frosthold (3 Bölüm: Kar Ovası -> Buzul Geçidi -> Buz Kalesi)
  { id:'frost_1',     name:'Altay Buzulu I',     minLv:28, x:78,  y:234,  biome:'Kar Ovası',     biomeGroup:'snow',   col:'#7dd3fc', bg:'#1b4b70', tier:2,
    golden:{ name:'Altın Buz Kurdu', box:2, hp:4200, atk:104, def:38, exp:16500, zen:11500 , port:'golden_5' },
    mobs:[
      { name:'Buz Solucanı',   lv:28, hp:1450, atk:82, def:29, exp:3350, zen:1680, port:'mob_13' },
      { name:'Kar Suikastçısı',lv:32, hp:1850, atk:94, def:34, exp:4200, zen:2050, port:'mob_14' }
    ]
  },
  { id:'frost_2',     name:'Altay Buzulu II',    minLv:36, x:174, y:162,  biome:'Buzul Geçidi',  biomeGroup:'snow',   col:'#38bdf8', bg:'#163d5c', tier:2,
    golden:{ name:'Altın Yeti', box:2, hp:5400, atk:124, def:48, exp:22000, zen:14500 , port:'golden_6' },
    mobs:[
      { name:'Yeti',           lv:36, hp:2350, atk:108, def:39, exp:5300, zen:2550, port:'mob_15' },
      { name:'Elit Yeti',      lv:40, hp:2900, atk:122, def:45, exp:6600, zen:3100, port:'mob_16' }
    ]
  },
  { id:'frost_3',     name:'Altay Buzulu III',   minLv:44, x: 114, y: 114,  biome:'Buz Kalesi',    biomeGroup:'snow',   col:'#bae6fd', bg:'#11314d', tier:3,
    golden:{ name:'Altın Buz Kraliçesi', box:3, hp:7400, atk:152, def:60, exp:30000, zen:17500 , port:'golden_7' },
    mobs:[
      { name:'Buz Kraliçesi',  lv:44, hp:3550, atk:138, def:52, exp:8200,  zen:3750, port:'mob_17' },
      { name:'Ayaz Şövalyesi', lv:48, hp:4300, atk:154, def:58, exp:9800,  zen:4400, port:'mob_18' }
    ]
  },

  // Shadowcrypt (2 Bölüm: Katakomb -> Derin Mahzen)
  { id:'crypt_1',     name:'Tamu Kapısı I',   minLv:48, x:98,  y:536, biome:'Katakomb',      biomeGroup:'crypt',  col:'#a78bfa', bg:'#371d52', tier:3,
    golden:{ name:'Altın Hayalet', box:3, hp:8600, atk:168, def:68, exp:36000, zen:19500 , port:'golden_8' },
    mobs:[
      { name:'Mahzen Larvası', lv:48, hp:4500, atk:155, def:58, exp:10200, zen:4600, port:'mob_19' },
      { name:'Tepegöz',        lv:52, hp:5400, atk:172, def:65, exp:12500, zen:5500, port:'mob_20' }
    ]
  },
  { id:'crypt_2',     name:'Tamu Kapısı II',  minLv:56, x:264, y:366, biome:'Derin Mahzen',  biomeGroup:'crypt',  col:'#8b5cf6', bg:'#28123d', tier:3,
    golden:{ name:'Altın Gorgon', box:3, hp:11500, atk:198, def:82, exp:46000, zen:23500 , port:'golden_9' },
    mobs:[
      { name:'Kara Şövalye',   lv:56, hp:6600, atk:192, def:74, exp:15200, zen:6600, port:'mob_21' },
      { name:'Gorgon',         lv:61, hp:8200, atk:216, def:84, exp:19000, zen:8200, port:'mob_22' }
    ]
  },

  // Thalassa (2 Bölüm: Resif -> Derin Çukur)
  { id:'thalassa_1',  name:'Yayık Suları I',      minLv:64, x: 422, y: 452, biome:'Batık Resif',   biomeGroup:'sea',    col:'#22d3ee', bg:'#0a4f66', tier:3,
    golden:{ name:'Altın Bahamut', box:4, hp:15800, atk:242, def:98, exp:58000, zen:27500 , port:'golden_10' },
    mobs:[
      { name:'Bahamut',        lv:64, hp:9600,  atk:228, def:88, exp:22000, zen:9200,  port:'mob_23' },
      { name:'Vepar',          lv:68, hp:11800, atk:248, def:96, exp:26500, zen:10800, port:'mob_24' }
    ]
  },
  { id:'thalassa_2',  name:'Yayık Suları II',     minLv:72, x: 466, y: 522, biome:'Derin Çukur',   biomeGroup:'sea',    col:'#06b6d4', bg:'#063a4d', tier:4,
    golden:{ name:'Altın Hidra', box:4, hp:22000, atk:278, def:114, exp:74000, zen:34000 , port:'golden_11' },
    mobs:[
      { name:'Gümüş Valkür',   lv:72, hp:14400, atk:268, def:106, exp:31500, zen:12600, port:'mob_25' },
      { name:'Deniz Hidrası',  lv:76, hp:17500, atk:290, def:116, exp:37500, zen:14800, port:'mob_26' }
    ]
  },

  // Ashen Spire (2 Bölüm: Alt Katlar -> Obsidyen Zirve)
  { id:'ashen_1',     name:'Demirdağ I',   minLv:78, x:358, y:204,  biome:'Kül Katları',   biomeGroup:'lava',   col:'#fb923c', bg:'#572415', tier:4,
    golden:{ name:'Altın Gölge', box:4, hp:29000, atk:318, def:132, exp:92000, zen:41000 , port:'golden_12' },
    mobs:[
      { name:'Zehirli Gölge',  lv:78, hp:20500, atk:310, def:126, exp:43000, zen:16800, port:'mob_27' },
      { name:'Lanetli Bilge Kam', lv:82, hp:25000, atk:335, def:138, exp:51000, zen:19500, port:'mob_28' }
    ]
  },
  { id:'ashen_2',     name:'Demirdağ II',  minLv:85, x: 412, y: 138,  biome:'Obsidyen Zirve',biomeGroup:'lava',   col:'#f97316', bg:'#45190d', tier:4,
    golden:{ name:'Altın Balrog', box:5, hp:42000, atk:375, def:160, exp:130000, zen:54000 , port:'golden_13' },
    mobs:[
      { name:'Ölüm Şövalyesi', lv:85, hp:31000, atk:362, def:150, exp:61000, zen:23000, port:'mob_29' },
      { name:'Balrog',         lv:90, hp:39500, atk:395, def:166, exp:76000, zen:28000, port:'mob_30' }
    ]
  },

  // Solara (2 Bölüm: Altın Kumullar -> Kızıl Vaha)
  { id:'solara_1',    name:'Kızılkum I',        minLv:92, x: 378, y: 318, biome:'Altın Kumullar',biomeGroup:'desert', col:'#fbbf24', bg:'#734c15', tier:5,
    golden:{ name:'Altın Çöl Kurdu', box:5, hp:60000, atk:445, def:192, exp:170000, zen:68000 , port:'golden_14' },
    mobs:[
      { name:'Çöl Mutantı',    lv:92, hp:48000, atk:425, def:182, exp:92000,  zen:33000, port:'mob_31' },
      { name:'Kanlı Kurt',     lv:95, hp:58000, atk:458, def:198, exp:110000, zen:38500, port:'mob_32' }
    ]
  },
  { id:'solara_2',    name:'Kızılkum II',       minLv:96, x: 422, y: 246, biome:'Kızıl Vaha',    biomeGroup:'desert', col:'#f59e0b', bg:'#5c3a0d', tier:5,
    golden:{ name:'Altın Tantallos', box:5, hp:82000, atk:520, def:225, exp:220000, zen:82000 , port:'golden_15' },
    mobs:[
      { name:'Işın Şövalyesi', lv:96,  hp:68000, atk:485, def:210, exp:128000, zen:43500, port:'mob_33' },
      { name:'Tantallos',      lv:100, hp:86000, atk:530, def:232, exp:155000, zen:52000, port:'mob_34' }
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
  { name:'Kara Han', port:'wb_0',     hp:14000, atk:220, def:95,  exp:55000,  zen:28000, box:3 },
  { name:'Yelbegene', port:'wb_1',  hp:36000, atk:360, def:155, exp:125000, zen:55000, box:4 },
  { name:'Erlik Han', port:'wb_2', hp:85000, atk:540, def:235, exp:260000, zen:95000, box:5 }
];

const GHOST_RIVALS = [
  { id:'g1', name:'BörüHan',  cls:'DK',  rr:12, tower:28, wins:44, hp:48000, atk:980,  def:520, gear:'Kara Ejder +11 Kutlu • Uyum' },
  { id:'g2', name:'UluKam',   cls:'DW',  rr:18, tower:34, wins:59, hp:36000, atk:1420, def:440, gear:'Ulu Ruh +11 Tam Efsun' },
  { id:'g3', name:'AlmilaOk',    cls:'ELF', rr:24, tower:41, wins:72, hp:52000, atk:1580, def:680, gear:'Umay Zırhı +11 • Savunma' },
  { id:'g4', name:'TuğrulBey',  cls:'MG',  rr:32, tower:52, wins:95, hp:74000, atk:2150, def:820, gear:'Yıldırım Kılıcı +11 • Kutlu' },
  { id:'g5', name:'KürşadAlp',   cls:'DK',  rr:50, tower:68, wins:140,hp:125000,atk:3400, def:1250,gear:'Zümrüdüanka +11 • Tam Uyum' }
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
      body:'Kıdem • Türk Mitolojisi RPG başladı! Harita merkezinde Demir Kazık Kulesi, uzak bölgelerde Kervan/Elçi ve Başbuğ Akını aktif.',
      portraitKey:'mob_skeleton', logs:["Sistem: Ötüken'e hoş geldin."], createdAt: Date.now()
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
    if (!this.state._v18ExpMigrated) {
      this.state._v18ExpMigrated = true;
      if (this.state.level >= 90 && this.state.level < LEVEL_CAP) {
        const bNext = 500 * Math.pow(1.11, this.state.level - 1) + this.state.level * 150;
        this.state.nextExp = Math.round(bNext * 3.0);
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
              <strong class="gold" style="font-size:12px;">${c.name}</strong> <span class="rr-pill">${c.resets}KD</span>
              <div class="muted" style="font-size:9.5px;">${c.evolved ? cls.evo : cls.name} • Sv.${c.level} • ${c.grandResets||0}BK</div>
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
        if (!confirm('Bu karakter silinsin mi? (Hesap Deposu korunur)')) return;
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

  renderItemTile(itemOrId, compact = false) {
    const it = typeof itemOrId === 'string' ? ITEMS_DB[itemOrId] : itemOrId;
    if (!it) return '';
    const sym = this.getItemSym(it);
    const lbl = this.getItemShortLabel(it);
    const isExc = it.excOpts && it.excOpts.length > 0;
    const nmCls = isExc ? 'exc' : ((it.plus || 0) >= 7 ? 'gold' : '');
    return `<div class="item-text-tile ${compact ? 'compact' : ''}">
      <span class="it-sym">${sym}</span>
      <span class="it-nm ${nmCls}">${lbl}</span>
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
    const tag = kind === 'ambush' ? 'PUSU' : (mob?.isWorldBoss ? 'KADİM HAN' : (mob?.isTowerBoss ? 'KULE BOSSU' : (mob?.isAltınBoss ? 'ALTIN BOSSU' : 'CANAVAR')));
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
    const exc = it.excOpts && it.excOpts.length ? 'Kutlu ' : '';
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
    const label = rr > 0 ? `${baseMob.name} [${rr}KD]` : baseMob.name;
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

  getKidemReq() {
    const kd = this.state ? (this.state.resets || 0) : 0;
    return {
      reqLv: LEVEL_CAP,
      reqTower: (kd + 1) * 3,
      reqZen: 500000 * (kd + 1)
    };
  }

  canAscendKidem() {
    if (!this.state) return false;
    const q = this.getKidemReq();
    return this.state.level >= q.reqLv && (this.state.towerBest || 0) >= q.reqTower && this.state.zen >= q.reqZen;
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
      const _bNext = 500 * Math.pow(1.11, this.state.level - 1) + this.state.level * 150;
      this.state.nextExp = Math.round(this.state.level >= 90 ? _bNext * 3.0 : _bNext);
      this.state.freePts += Number(this.state.rates.ptsPerLevel) || 5;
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
    if (lv >= 5) roles.push('Sv.5 Kervan Zırhı');
    if (lv >= 10) roles.push('Sv.10 +12% TP/Ganimet');
    if (lv >= 15) roles.push('Sv.15 Oto-Tamir');
    if (lv >= 20) roles.push('🚩 Bölge Sancağı (+20% Altın)');
    return roles.length ? roles.join(' • ') : 'Sv.5/10/15/20 rol eşikleri';
  }
  upgradeOutpost(mapId) {
    const mp = MAPS.find(m => m.id === mapId);
    if (!mp || mp.isTown || mp.isMarket || mp.isTower) return;
    const lv = this.getOutpostLv(mapId);
    if (lv >= OUTPOST_MAX_LV) return alert(`Karakol zaten maksimum seviyede (Sv.${OUTPOST_MAX_LV})!`);
    const cost = Math.round(25000 * Math.pow(1.32, lv));
    if (this.state.zen < cost) return alert(`Yetersiz Akçe! Gerekli: ${cost.toLocaleString()} Akçe`);
    this.state.zen -= cost;
    this.state.outposts[mapId] = lv + 1;
    if (this.state.questProg) this.state.questProg.outpost = Math.max(this.state.questProg.outpost || 0, lv + 1);
    this.addDominance(mapId, 8);
    this.addReport('win', `🏰 ${mp.name} İleri Karakolu → Sv.${lv+1}/${OUTPOST_MAX_LV}`, `${this.getOutpostRoleText(lv+1)}`, 'mob_skeleton', [`[4X] Outpost ${mp.name} upgraded to Sv.${lv+1}`]);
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
      extra = ' + 1x Nöbet Tomarı sızdı!';
    }
    this.addReport('win', `💰 Karakol Haracı Toplandı`, `+${finalAmt.toLocaleString()} Akçe kasana aktarıldı.${extra}`, 'mob_skeleton', [`[4X] Claimed ${finalAmt.toLocaleString()} Akçe tribute.${extra}`]);
    this.renderAll(); this.save();
  }
  scoutRegion(mapId) {
    const mp = MAPS.find(m => m.id === mapId); if (!mp) return;
    if (!this.state.scoutedMaps) this.state.scoutedMaps = { valeria_1: true };
    if (this.state.scoutedMaps[mapId]) return;
    if (this.state.zen < 2500) return alert('Gözetleme için 2,500 Akçe gerekli!');
    this.state.zen -= 2500;
    this.state.scoutedMaps[mapId] = true;
    this.addDominance(mapId, 5);
    this.addReport('win', `🔭 ${mp.name} Gözetlendi`, `Keşif sisi kalktı! Bu bölgede Altın Akını ilk vuruş avantajı (+10% hasar) açıldı.`, 'mob_skeleton', [`[4X] Scouted ${mp.name}`]);
    this.renderAll(); this.save();
  }
  pickDoctrine(docId) {
    const d = DOCTRINES.find(x => x.id === docId);
    if (!d) return;
    if (!this.state.doctrine) {
      this.state.doctrine = docId;
      this.state.doctrineLv = 1;
      this.state.doctrineLockKd = this.state.resets || 0;
      this.addReport('golden', `📜 Kıdem Mirası Seçildi: ${d.name} (Kademe 1/5)`, d.desc, 'mob_golden_dragon', [`[Miras] ${d.name} K1 mühürlendi.`]);
      this.renderAll(); this.save();
      return;
    }
    if (this.state.doctrine === docId) return;
    const curLv = this.state.doctrineLv || 1;
    const chaosIdx = this.state.inventory.findIndex(x => x.id === 'jewel_chaos');
    const fee = 250000;
    if ((this.state.resets || 0) <= (this.state.doctrineLockKd || 0)) {
      return alert('Miras değiştirmek için son seçimden sonra en az 1 Kıdem (KD) tamamlamalısın!');
    }
    if (this.state.zen < fee || chaosIdx === -1) {
      return alert(`Nadir Miras Değişimi için ${fee.toLocaleString()} Akçe + 1x Köz Cevheri gerekir!`);
    }
    if (!confirm(`⚠️ NADİR MİRAS DEĞİŞİMİ\nMevcut Kademe ${curLv} mirasından vazgeçip "${d.name}" (Kademe 1) yoluna geçmek üzeresin.\nBedel: ${fee.toLocaleString()} Akçe + 1x Köz Cevheri + Kademe Sıfırlanması.\nOnaylıyor musun?`)) return;
    this.state.zen -= fee;
    if (this.state.inventory[chaosIdx].qty > 1) this.state.inventory[chaosIdx].qty--;
    else this.state.inventory.splice(chaosIdx, 1);
    this.state.doctrine = docId;
    this.state.doctrineLv = 1;
    this.state.doctrineLockKd = this.state.resets || 0;
    this.addReport('flee', `🔄 Miras Değiştirildi: ${d.name} (K1)`, `Eski kademe (${curLv}) yakıldı, 250k Akçe ve 1 Chaos harcandı.`, 'mob_golden_dragon', [`[Miras] Yeni yol: ${d.name} (K1)`]);
    this.renderAll(); this.save();
  }

  upgradeDoctrine() {
    if (!this.state.doctrine) return;
    const lv = this.state.doctrineLv || 1;
    if (lv >= 5) return;
    const cost = lv * 65000;
    if ((this.state.resets || 0) < lv) return alert(`Kademe ${lv+1} için en az ${lv} Kıdem (KD) gerekir!`);
    if (this.state.zen < cost) return alert(`Yetersiz Akçe! Gerekli: ${cost.toLocaleString()} Akçe`);
    this.state.zen -= cost;
    this.state.doctrineLv = lv + 1;
    const d = DOCTRINES.find(x => x.id === this.state.doctrine);
    this.addReport('golden', `⬆️ Miras Yükseltildi: ${d.name} (K${lv+1}/5)`, `Kalıcı miras etkisi güçlendi!`, 'mob_golden_dragon', [`[Miras] ${d.name} K${lv+1}`]);
    this.renderAll(); this.save();
  }
  resolveCrisis(mode) {
    const cr = this.state.crisis; if (!cr) return;
    if (mode === 'zen') {
      if (this.state.zen < cr.cost) return alert('Yetersiz Akçe!');
      this.state.zen -= cr.cost;
      this.addReport('win', `✅ Tedarik Krizi Çözüldü`, `${cr.cost.toLocaleString()} Akçe ödenerek kervan yolu açıldı.`, 'mob_skeleton', ['[Kriz] Akçe ile çözüldü.']);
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
        this.addReport('flee', `⚠️ Krizde Kayıp`, `Yol kesildi (-${lost.toLocaleString()} Akçe).`, 'mob_hound', ['[Kriz] Pusu yarılamadı.']); this.pushToast(`Pusu yarılamadı (-${lost.toLocaleString()} Akçe)`, 'warn');
      }
    }
    this.state.crisis = null;
    this.renderAll(); this.save();
  }
  openNpcQuestsModal() {
    const qp = this.state.questProg || { kills:0, boss:0, outpost:0, caravan:0, claimed:{} };
    const rows = NPC_QUEST_DEFS.map(q => {
      const cur = qp[q.type] || 0;
      const done = Boolean(qp.claimed && qp.claimed[q.id]);
      const ready = !done && cur >= q.goal;
      return `<div class="market-row">
        <div style="min-width:0;">
          <strong class="gold" style="font-size:10.5px;">${q.npc}</strong> • <span style="font-size:10px;">${q.title}</span>
          <div class="muted" style="font-size:9px;">İlerleme: <strong class="${ready||done?'exc':'gold'}">${Math.min(cur,q.goal)} / ${q.goal}</strong> • ${q.rewardText}</div>
        </div>
        <button class="g-btn sm ${ready?'exc-btn':''}" data-claim-q="${q.id}" ${ready?'':'disabled'}>${done?'Alındı':(ready?'Teslim Al':'Devam')}</button>
      </div>`;
    }).join('');
    this.openModal(`
      <div class="m-head"><h3>📜 NPC Görevleri (Sınıfa Uyumlu Ödül)</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div class="muted" style="font-size:9.5px;">Yerdeki ve Erlik Sandığı dropları orijinal MU rastgeleliğini korur; NPC görevleri sınıfına uyumlu parça verir.</div>
      <div style="display:flex;flex-direction:column;gap:5px;">${rows}</div>
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    if (document.getElementById('mScoutBtn')) document.getElementById('mScoutBtn').onclick = () => { this.scoutRegion(mp.id); this.openMapActionModal(mp.id); };
    document.querySelectorAll('[data-claim-q]').forEach(btn => btn.onclick = () => this.claimNpcQuest(btn.dataset.claimQ));
  }
  claimNpcQuest(qId) {
    const q = NPC_QUEST_DEFS.find(x => x.id === qId); if (!q) return;
    const qp = this.state.questProg;
    if (!qp || (qp.claimed && qp.claimed[qId]) || (qp[q.type] || 0) < q.goal) return;
    if (!qp.claimed) qp.claimed = {};
    qp.claimed[qId] = true;
    this.state.zen += q.zen;
    let rwTxt = `+${q.zen.toLocaleString()} Akçe`;
    if (q.rewardItem) {
      const it = this.makeItem(q.rewardItem, { qty: q.rewardQty || 1 });
      this.addItemToInv(it);
      rwTxt += ` + ${this.fmtItem(it)}`;
    } else if (q.rewardCat) {
      const tier = Math.min(5, Math.max(1, Math.ceil(this.state.level / 20)));
      const slots = q.rewardCat === 'weapon' ? ['weapon'] : ['helm','armor','pants','gloves','boots'];
      const pool = Object.values(ITEMS_DB).filter(it => slots.includes(it.slot) && it.tier <= tier && this.canClassEquip(it));
      const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
      if (pick) {
        const it = this.makeItem(pick.id, { plus: 3, luck: true, exc: true, excCount: 2 });
        this.addItemToInv(it);
        rwTxt += ` + ${this.fmtItem(it)}`;
      }
    }
    this.addReport('golden', `📜 NPC Görevi Tamamlandı: ${q.npc}`, `${q.title} → ${rwTxt}`, 'mob_golden_dragon', [`[Quest] ${q.npc}: ${rwTxt}`]);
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
    if (this.state.zen < zenCost) return alert('Yetersiz Akçe!');
    this.state.zen -= zenCost;
    const kdSpd = 1 + (this.state.resets || 0) * 0.10;
    const sec = Math.max(5, Math.round((this.getTravelSeconds(this.state.currentMapId, 'valeria_1') * 0.75) / kdSpd));
    this.state.caravans.push({
      id: `crv_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
      desc, zenCost, payload: payloadObj,
      elapsedMs: 0, durMs: sec * 1000
    });
    this.addReport('win', `🐎 Kervan/Elçi Yola Çıktı: ${desc}`, `${this.fmtTime(sec*1000)} içinde teslim edilecek (Yolda baskın riski var!).`, 'mob_skeleton', [`[Caravan] Dispatched: ${desc} (${zenCost.toLocaleString()} Akçe)`]);
    this.renderAll(); this.save();
  }

  openMapActionModal(mapId) {
    const mp = MAPS.find(m => m.id === mapId); if (!mp) return;
    const locked = this.state.level < mp.minLv, isHere = this.state.currentMapId === mp.id;
    const isGold = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.includes(mp.id), isBoss = this.bossEvent && this.bossEvent.mapId === mp.id;
    const effSec = this.getTravelSeconds(this.state.currentMapId, mp.id);
    const tpQty = this.getInvQty('tp_scroll');

    let actions = '';
    if (locked) actions = `<div class="red" style="text-align:center;font-weight:800;">Bu bölge için Sv.${mp.minLv} gerekli!</div>`;
    else if (isHere) {
      if (mp.isMarket) actions = `<button class="g-btn gold-cta full" id="mGoHere">⚖️ Toy Meydanı Pazar / Düello / Zirve</button>`;
      else if (mp.isTower) actions = `<button class="g-btn boss-cta full" id="mStartTower">🗼 Demir Kazık Kulesi Kat ${(this.state.towerBest||0)+1} Başlat</button>`;
      else actions = `<button class="g-btn gold-cta full" id="mStartExp">⚔️ ${mp.name} Seferine Çık${isGold?' • 👑 GOLDEN!':''}</button>` + (isBoss ? `<button class="g-btn boss-cta full" id="mBossBtn">👹 BAŞBUĞ'LA DÖVÜŞ (${this.bossEvent.boss.name})</button>` : '');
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
      <div style="font-size:10.5px;">Gerekli: <strong class="gold">Sv.${mp.minLv}+</strong> • Kıdem Ölçeği: <strong class="red">${this.state.resets}KD</strong></div>
      ${(!mp.isMarket && !mp.isTower) ? (() => { const dm = this.getDominanceMod(mp.id); const dp = this.getDominance(mp.id); const ol = this.getOutpostLv(mp.id); return `<div style="font-size:9.5px;display:flex;justify-content:space-between;background:#120f0c;border:1px solid var(--bronze-d);padding:4px 6px;border-radius:3px;"><span>🚩 Hakimiyet: <strong class="${dm.cls}">${dp}% (${dm.label})</strong></span>${!mp.isTown?`<span>🏰 Karakol: <strong class="gold">Sv.${ol}/${OUTPOST_MAX_LV}</strong></span>`:''}</div>`; })() : ''}
      ${(!mp.isMarket && !mp.isTower && !(this.state.scoutedMaps && this.state.scoutedMaps[mp.id])) ? `<button class="g-btn sm cyan full" id="mScoutBtn">🔭 Keşif Sisini Dağıt / Gözetle (2,500 Akçe • +10% Altın Hasarı)</button>` : ''}
      ${isGold ? `<div style="color:var(--golden);font-size:10.5px;font-weight:800;">👑 ALTIN AKINI: ${mp.golden.name}</div>` : ''}
      ${isBoss ? `<div class="boss-c" style="font-size:10.5px;font-weight:800;">👹 KADİM HAN AKINI: ${this.bossEvent.boss.name}</div>` : ''}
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
      this.addReport('win', `⚡ ${mp.name} Bölgesine Işınlandın`, '1x Işınlanma Tomarı kullanıldı.', 'mob_skeleton', [`${mp.name} bölgesine ışınlanıldı.`]);
      this.closeModal(); this.renderAll(); this.save();
    };
  }

  fleeAmbush(toSafeZone) {
    const tr = this.state.travel; if (!tr) return;
    const destId = toSafeZone ? 'valeria_1' : tr.fromId;
    this.addReport('flee', `🏃 Pusu Kaçışı`, `${MAPS.find(x=>x.id===destId).name} konumuna dönüldü.`, 'mob_hound', tr.logs);
    this.state.currentMapId = destId; this.state.travel = null; this.renderAll(); this.save();
  }

  /* ==================== TPEDITIONS, LIVE KUNDUN TOWER & BAŞBUĞ FIGHT ==================== */
  startExpedition(mapId = this.state.currentMapId, opts = {}) {
    const mp = MAPS.find(m => m.id === mapId);
    if (!mp) return;
    if (mp.isTower) return this.startTowerExpedition();
    if (mp.isMarket) return alert('Toy Meydanı pazar/düello bölgesidir!');
    if (this.state.currentMapId !== mapId) return this.openMapActionModal(mapId);
    if (this.state.travel) return alert('Önce seyahatini tamamla!');
    if (this.state.expeditions.length >= this.maxExps()) return alert(`Maksimum ${this.maxExps()} aktif sefer!`);
    if (this.state.level < mp.minLv) return alert(`Sv.${mp.minLv} gerekli!`);

    const isAltın = Array.isArray(this.goldenInvasionMapIds) && this.goldenInvasionMapIds.includes(mp.id);
    const expObj = {
      id: `exp_${Date.now()}_${Math.random().toString(36).slice(2,5)}`,
      kind: 'normal', mapId: mp.id, mapName: mp.name, isAltın,
      kills: 0, targetKills: 7, totalExp: 0, totalZen: 0, drops: [], mob: null,
      logs: [`[Sefer] ${mp.name} bölgesine girildi [${this.state.resets}KD].${isAltın ? ' (ALTIN AKINI!)' : ''}`]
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
      id: `tw_${Date.now()}`, kind: 'tower', mapId: 'abyss_tower', mapName: `Demir Kazık Kulesi Kat ${floor}`,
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
      id: `wb_${Date.now()}`, kind: 'boss', mapId: this.state.currentMapId, mapName: `KADİM HAN: ${b.name}`,
      kills: 0, targetKills: 1, totalExp: 0, totalZen: 0, drops: [], mob: b,
      logs: [`★ KADİM HAN SAVAŞI: ${b.name} (Can: ${b.maxHp.toLocaleString()})`]
    });
    this.setTab('sefer'); this.save();
  }

  spawnNextMob(expObj) {
    const mp = MAPS.find(m => m.id === expObj.mapId) || MAPS.find(m=>m.isTown)||MAPS[0];
    if (expObj.isAltın && expObj.kills === expObj.targetKills - 1 && mp.golden) {
      expObj.mob = { ...this.getRRScaledMob(mp.golden), isAltınBoss: true, port: 'mob_golden_dragon' };
      expObj.logs.push(`★ ALTIN KADİM HAN: ${expObj.mob.name} (Can: ${expObj.mob.maxHp.toLocaleString()})`);
    } else {
      const m = mp.mobs[Math.floor(Math.random() * mp.mobs.length)];
      expObj.mob = { ...this.getRRScaledMob(m), isAltınBoss: false };
      expObj.logs.push(`Karşılaşıldı: ${expObj.mob.name} (Can: ${expObj.mob.maxHp.toLocaleString()})`);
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

      // Comfortable Nöbet potion threshold (55% HP / 40% MP)
      const alchBoost = 1 + ((this.state.bldgs.alchemy || 1) - 1) * 0.05;
      if (this.state.hp > 0 && this.state.hp < this.state.maxHp * 0.55) {
        if (this.consumeInvQty('pot_hp', 1)) {
          const heal = Math.max(120, Math.round(this.state.maxHp * 0.38 * alchBoost));
          this.state.hp = Math.min(this.state.maxHp, this.state.hp + heal);
          logsArr.push(`+ Can İksiri (+${heal} Can) [Kalan: ${this.getInvQty('pot_hp')}]`);
        } else if (h === 0) logsArr.push(`! UYARI: Can İksiri tükendi!`);
      }
      if (prof.sk && this.state.mp < this.state.maxMp * 0.40) {
        if (this.consumeInvQty('pot_mp', 1)) {
          const mHeal = Math.max(60, Math.round(this.state.maxMp * 0.45 * alchBoost));
          this.state.mp = Math.min(this.state.maxMp, this.state.mp + mHeal);
          logsArr.push(`+ Ruh İksiri (+${mHeal} Ruh)`);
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
    expObj.logs.push(`Kazanıldı: +${gainedExp.toLocaleString()} TP • +${gainedZen.toLocaleString()} Akçe`);

    const lf = this.state.lootFilter || { normal:false, exc:true, jewel:true, pot:true };
    const mp = MAPS.find(m => m.id === expObj.mapId) || MAPS.find(m=>m.isTown)||MAPS[0];
    const grGanimetBonus = (this.state.grandResets || 0) * 2;

    if ((mob.isAltınBoss || mob.isWorldBoss) && mob.box && lf.jewel) {
      const box = this.makeItem(`box_kundun_${mob.box}`);
      if (this.addItemToInv(box)) { expObj.drops.push(box.name); expObj.logs.push(`★ Düştü: ${box.name}`); }
    }
    if (lf.pot && Math.random() * 100 < (Number(this.state.rates.tpGanimetPct) || 3)) {
      if (this.addItemToInv(this.makeItem('tp_scroll', { qty: 1 }))) { expObj.drops.push('Işınlanma Tomarı'); expObj.logs.push(`★ Düştü: Işınlanma Tomarı`); }
    }
    const afkChance = (mob.isAltınBoss || mob.isWorldBoss) ? Math.max(8, (Number(this.state.rates.afkGanimetPct) || 1.5) * 5) : (Number(this.state.rates.afkGanimetPct) || 1.5);
    if (lf.pot && Math.random() * 100 < afkChance) {
      if (this.addItemToInv(this.makeItem('afk_scroll', { qty: 1 }))) { expObj.drops.push('Nöbet Tomarı'); expObj.logs.push(`★ Düştü: Nöbet Tomarı (+15 dk)`); }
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
    this.addReport('flee', `🏃 ${e.mapName} - Çıkıldı`, `+${e.totalExp.toLocaleString()} TP • +${e.totalZen.toLocaleString()} Akçe`, 'mob_hound', e.logs);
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
        <small class="muted" style="font-size:10px;">Ödüller doğrudan çantana veya Akçe bakiyene eklenir.</small>
      </div>
      <div style="background:var(--inset-bg);border:1px solid var(--gold-dim);border-radius:4px;padding:9px;display:flex;flex-direction:column;gap:6px;">
        <label style="display:flex;align-items:center;gap:7px;font-size:11px;cursor:pointer;">
          <input type="checkbox" id="chkTgNotify" ${window.__isTgNotifyEnabled && window.__isTgNotifyEnabled() ? 'checked' : ''} />
          <span>🔔 <strong>Telegram Bot Bildirimleri</strong> (Nöbet, Kervan, Kadim Han)</span>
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
      logs: [`[Arena] ${this.state.name} [${this.state.resets}KD] vs ${r.name} [${r.rr}KD] düellosu başladı!`, `📤 ${r.name} oyuncusuna düello bildirimi iletildi.`]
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
            <div style="font-size:10px;font-weight:900;color:var(--gold-hi);">${this.state.name} [${this.state.resets}KD]</div>
            <div class="exp-prog-wrap" style="margin-top:3px;"><div class="exp-prog-fill mobhp" style="width:${myPct}%"></div><div class="exp-prog-pct">${duel.myHp}/${duel.myMaxHp}</div></div>
            <div style="font-size:8.5px;color:#60a5fa;margin-top:2px;">MP: ${duel.myMp}/${duel.myMaxMp}</div>
          </div>
          <div style="background:#13100d;border:1px solid #dc2626;border-radius:4px;padding:5px;text-align:center;">
            <img src="${rImg}" style="width:42px;height:42px;border-radius:4px;object-fit:cover;object-position:top center;border:1px solid #dc2626;" />
            <div style="font-size:10px;font-weight:900;color:#fca5a5;">${r.name} [${r.rr}KD]</div>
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
        duel.logs.push(`🏆 ZAFER! ${r.name} yenildi. +${prize.toLocaleString()} Akçe kazanıldı!`);
        duel.logs.push(`📩 ${r.name} posta kutusuna yenilgi bildirimi bırakıldı.`);
        this.addReport('golden', `🏆 Arena Düello Zaferi: ${r.name} [${r.rr}KD]`, `${duel.rounds} tur • +${prize.toLocaleString()} Akçe • Karşı tarafa bildirim gönderildi.`, 'mob_golden_dragon', duel.logs);
      } else {
        duel.logs.push(`💀 YENİLGİ! ${r.name} kazandı (Kalan HP: ${duel.rHp.toLocaleString()}).`);
        duel.logs.push(`📩 ${r.name} posta kutusuna savunma zaferi bildirimi bırakıldı.`);
        this.addReport('flee', `⚔️ Arena Düello Yenilgisi: ${r.name} [${r.rr}KD]`, `${duel.rounds} tur • Rakipte ${duel.rHp.toLocaleString()} HP kaldı.`, 'mob_skeleton', duel.logs);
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

  /* ==================== Nöbet CAMP & OFFLINE FARM SYSTEM ==================== */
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
    if (this.state.afk.budgetMin >= cap) return alert(`Nöbet süren zaten Gözcü Otağı tavanında (${cap} dk)! Daha fazlası için Gözcü Otağı'nı yükselt.`);
    if (!this.consumeInvQty('afk_scroll', 1)) return alert('Çantanda Nöbet Tomarı yok! Şölen Çadırı\'den (75,000 Akçe) alabilir veya canavarlardan düşürebilirsin.');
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
    if (!mp || !mp.mobs || !mp.mobs.length) return alert('Nöbet farm için canavar bulunan bir haritada olmalısın (Toy Meydanı veya Demir Kazık Kulesi\'de çalışmaz)!');
    if (this.state.travel) return alert('Seyahat halindeyken Nöbet başlatamazsın!');
    if (this.state.afk.budgetMin <= 0) return alert('Önce Nöbet Tomarı (+15 dk) kullanarak süre yüklemelisin!');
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
    const simMin = Math.min(elapsedMin, budget, 60); // v25: Arka plan TP tavanı (maks 60 dk)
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
    const logs = [`[Nöbet] Started offline farm in ${mp.name} (Planned: ${simMin} dk).`];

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
            if (this.addItemToInv(this.makeItem('tp_scroll', { qty: 1 }))) drops.push('Işınlanma Tomarı');
          }
          if (lf.pot && Math.random() * 100 < (Number(this.state.rates.afkGanimetPct) || 1.5) * afkEff) {
            if (this.addItemToInv(this.makeItem('afk_scroll', { qty: 1 }))) drops.push('Nöbet Tomarı');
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
      logs.push(`! Lost ${zenLost.toLocaleString()} temporary Nöbet Akçe (30%). Returned to Valeria.`);
    } else {
      this.addDominance(mp.id, Math.min(12, Math.floor(minutesDone / 5)));
    }

    this.state.zen += totalZen;
    this.addExp(totalExp);
    this.state.afk.budgetMin = Math.max(0, (this.state.afk.budgetMin || 0) - minutesDone);
    if (this.state.afk.budgetMin <= 0) this.state.afk.active = false;
    this.state.afk.lastTs = Date.now();

    logs.push(`Summary: ${minutesDone} dk • ${kills} kills • +${totalExp.toLocaleString()} TP • +${totalZen.toLocaleString()} Akçe`);
    logs.push(`Potions used: ${hpUsed} HP / ${mpUsed} MP • Ganimets: ${drops.length}`);

    const dropTxt = drops.length ? `<br>Ganimet: <strong class="exc">${drops.slice(0,8).join(', ')}${drops.length>8?` (+${drops.length-8})`:''}</strong>` : '';
    const deathTxt = died ? `<br><strong class="red">☠️ İksir bitti! ${killedBy} tarafından öldürüldün (-${zenLost.toLocaleString()} geçici Akçe, Ötüken'e dönüldü).</strong>` : '';
    const repTitle = died ? `☠️ Nöbet Sonlandı (${minutesDone} dk • ${mp.name})` : `🌙 Nöbet Kazancı (${minutesDone} dk • ${mp.name})`;
    const repBody = `${kills} canavar kesildi • +${totalExp.toLocaleString()} TP • +${totalZen.toLocaleString()} Akçe • İksir: -${hpUsed} HP / -${mpUsed} MP${dropTxt}${deathTxt}`;

    this.addReport(died ? 'flee' : 'golden', repTitle, repBody, died ? 'mob_hound' : 'mob_golden_dragon', logs);
    if (window.__tgNotify) window.__tgNotify('afk_done', repTitle, repBody);
    this.openModal(`
      <div class="m-head"><h3>${repTitle}</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div style="font-size:10.5px;line-height:1.45;">${repBody}</div>
      <div class="muted" style="font-size:9.5px;margin-top:4px;">Kalan Nöbet Süresi: <strong class="gold">${this.state.afk.budgetMin} / ${cap} dk</strong></div>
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
      this.addReport('golden', `👑 TÜM KİTADA ALTIN AKINI!`, `${cm.length} bölgede aynı anda Altın Bosslar ortaya çıktı! (5 dk sürer)`, 'mob_golden_dragon', [`[EVENT] Global Altın Invasion started across ${cm.length} maps!`]);
      if (window.__tgNotify) window.__tgNotify('golden_spawn', '👑 Altın Akını Başladı!', `${cm.length} bölgede Altın Bosslar belirdi (5 dk)!`);
      fullRender = true;
    } else if (hasAltın && now >= this.invasionEndAt) {
      this.goldenInvasionMapIds = [];
      this.invasionMapId = null;
      this.nextInvasionAt = now + 30 * 60 * 1000;
      fullRender = true;
    }

    // Diyar Başbuğu Invasion
    if (!this.bossEvent && now >= this.nextBossAt) {
      const cm = MAPS.filter(m => !m.isMarket && !m.isTower);
      const m = cm[Math.floor(Math.random()*cm.length)];
      const baseB = WORLD_HAN_AKIN[Math.floor(Math.random()*WORLD_HAN_AKIN.length)];
      this.bossEvent = { mapId: m.id, boss: this.getRRScaledMob(baseB), endAt: now + 120000 };
      this.addReport('golden', `👹 KADİM HAN AKINI: ${this.bossEvent.boss.name} (${m.name})`, `${m.name} bölgesine git ve "Başbuğ'la Dövüş" butonuna tıkla!`, 'mob_golden_dragon', [`[KADİM HAN] ${this.bossEvent.boss.name} bölgesinde belirdi: ${m.name}!`]);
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
            this.addReport(ok?'golden':'flee', `${ok?'✨':'💥'} Elçi +Basma ${ok?'Başarılı':'Başarısız'}: ${this.fmtItem(targetIt)}`, `Ötüken demircisinden elçi döndü.`, ok?'mob_golden_dragon':'mob_hound', [`[Courier] ${c.desc} -> ${ok?'SUCCESS':'FAIL'}`]);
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
            this.addReport('flee', `⚠️ Elçi Baskını (${c.desc})`, `Yükseltme tamamlandı ama baskın yüzünden ek ${extraFee.toLocaleString()} Akçe kaybedildi.`, 'mob_hound', [`[Courier] Ambushed, lost extra ${extraFee} Akçe.`]);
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
        this.addReport('win', `🏗️ ${q.tr} → Seviye ${q.targetLv}`, 'Kalıcı pozitif buff aktif!', 'mob_skeleton', [`Upgrade complete: ${q.tr} Sv.${q.targetLv}`]);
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
          this.addReport('win', `🧭 ${dest.name} Bölgesine Varıldı`, 'Depo (80 slot) erişilebilir.', 'mob_skeleton', tr.logs);
          this.state.travel = null; fullRender = true;
        }
      }
    }

    // Active Expeditions (Normal / Tower / Diyar Başbuğu)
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
          this.addReport('golden', `🗼 Demir Kazık Kulesi Kat ${e.mob.floor} Geçildi!`, `+${e.totalExp.toLocaleString()} TP • +${e.totalZen.toLocaleString()} Akçe`, 'mob_golden_dragon', e.logs);
        } else if (e.kind === 'boss') {
          this.bossEvent = null;
          this.addDominance(e.mapId, 20);
          this.state.expeditions.splice(i, 1);
          this.addReport('golden', `👹 KADİM HAN YENİLDİ: ${e.mob.name}!`, `+${e.totalExp.toLocaleString()} TP • +${e.totalZen.toLocaleString()} Akçe`, 'mob_golden_dragon', e.logs);
        } else if (e.kills >= e.targetKills) {
          this.addDominance(e.mapId, e.isAltın ? 20 : 8);
          this.state.expeditions.splice(i, 1);
          const dropStr = e.drops.length ? `<br>Ganimet: <strong class="exc">${e.drops.join(', ')}</strong>` : '';
          this.addReport(e.isAltın?'golden':'win', `${e.isAltın?'🔥':'💀'} ${e.mapName} Seferi Tamamlandı`, `+${e.totalExp.toLocaleString()} TP • +${e.totalZen.toLocaleString()} Akçe${dropStr}`, e.isAltın?'mob_golden_dragon':(e.mob.port||'mob_skeleton'), e.logs);
          if (this.state.autoChain && !this.state.travel) {
            if (this.getInvQty('pot_hp') <= 0) this.addReport('flee', '⏹ Otomatik Zincirleme Durdu', 'Can İksiri tükendi!', 'mob_hound', ['Auto-Chain stopped: No HP potions.']);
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
          if (loss > 0) { this.state.zen -= loss; penTxt = `<br><span class="red">Ganimet Riski: -${loss.toLocaleString()} geçici Akçe kaybedildi (Eşyalar ve Kasa güvende).</span>`; }
        }
        const potTxt = `Kalan İksir: ${this.getInvQty('pot_hp')} HP / ${this.getInvQty('pot_mp')} MP`;
        this.addReport('flee', `☠️ ${e.mapName} - Yenilgi`, `Son Vuruş: <strong class="red">${killer} (${lastDmg} hasar)</strong> • ${potTxt}${penTxt}<br>Ötüken güvenli bölgesine çekildin (Hakimiyet -%10).`, 'mob_hound', e.logs);
        if (window.__tgNotify) {
          window.__tgNotify('exp_dead', `☠️ ${e.mapName} - Yenilgi`, `${killer} (${lastDmg} hasar) tarafından öldürüldün. Ötüken'e dönüldü.`);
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
    if (source === 'inv') {
      if (item.slot) {
        const ok = this.canClassEquip(item);
        btns += `<button class="g-btn gold-cta" id="itEq" ${ok?'':'disabled'}>Kuşan</button>`;
        if (item.slot === 'weapon' && CLASSES[this.state.classId].dual && ok) btns += `<button class="g-btn" id="itEqL">Sol Ele</button>`;
      }
      if (item.type === 'box') btns += `<button class="g-btn gold-cta" id="itBox">🎁 Kutuyu Aç</button>`;
      if (item.type === 'skillbook') btns += `<button class="g-btn gold-cta" id="itLearn">📖 Öğren</button>`;
      if (item.type === 'afk_scroll') btns += `<button class="g-btn gold-cta" id="itUseAfk">🌙 Kullan (+15 dk)</button>`;
      btns += `<button class="g-btn" id="itToVault">📦 Depoya</button>`;
      if (this.state.currentMapId === 'arena') btns += `<button class="g-btn gold-cta" id="itListMarket">⚖️ Tezgah</button>`;
      btns += `<button class="g-btn danger" id="itSell">Sat (+${Math.round((item.price||1500)*0.3).toLocaleString()})</button>`;
    } else if (source === 'equip') {
      const lockedC = Boolean(item.inCourier);
      btns += `<button class="g-btn" id="itUneq" ${lockedC?'disabled':''}>${lockedC?'🐎 Elçide':'Çıkar'}</button>`;
      if (item.dur < item.maxDur) btns += `<button class="g-btn sm" id="itRepair">🔧 Tamir (1.5k)</button>`;
      if (item.slot !== 'pet') {
        const bQ = this.getInvQty('jewel_bless'), sQ = this.getInvQty('jewel_soul'), cQ = this.getInvQty('jewel_chaos'), lQ = this.getInvQty('jewel_life');
        const pfx = canUpgradeHere ? '' : '🐎 ';
        btns += `<button class="g-btn sm" id="itBless" ${!lockedC&&bQ>0&&plus<6?'':'disabled'}>${pfx}Kut(${bQ})</button>`;
        btns += `<button class="g-btn sm" id="itSoul" ${!lockedC&&sQ>0&&plus>=6&&plus<9?'':'disabled'}>${pfx}Ruh(${sQ})</button>`;
        btns += `<button class="g-btn sm gold-cta" id="itChaos" ${!lockedC&&cQ>0&&plus>=9&&plus<11?'':'disabled'}>${pfx}Köz(${cQ})</button>`;
        btns += `<button class="g-btn sm" id="itLife" ${!lockedC&&lQ>0&&(item.opt||0)<28?'':'disabled'}>${pfx}Can(${lQ})</button>`;
      }
    } else if (source === 'storage') {
      btns += `<button class="g-btn gold-cta" id="itFromVault">🎒 Çantaya Al</button>`;
    }

    this.openModal(`${tt}<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;">${btns}<button class="g-btn sm" id="mClose">Kapat</button></div>`);
    document.getElementById('mClose').onclick = () => this.closeModal();

    const doEquip = (forced) => {
      if (this.state.level < (item.reqLv || 1)) return alert(`Sv.${item.reqLv} gerekli!`);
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
      if (this.state.zen < 1500) return alert('Yetersiz Akçe!');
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
      if (this.account.storage.length >= 80) return alert('Depo dolu (80/80)!');
      this.account.storage.push(this.state.inventory.splice(idxOrSlot, 1)[0]);
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itFromVault')) document.getElementById('itFromVault').onclick = () => {
      if (!this.addItemToInv(this.account.storage[idxOrSlot])) return alert('Çanta dolu!');
      this.account.storage.splice(idxOrSlot, 1); this.closeModal(); this.openStorageModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itListMarket')) document.getElementById('itListMarket').onclick = () => {
      const price = parseInt(prompt('Satış fiyatı (Akçe):', String(Math.max(10000, item.price||25000))), 10);
      if (!price || price < 1000) return;
      this.account.myStadiumListings.push({ uid:`my_${Date.now()}`, item:this.state.inventory.splice(idxOrSlot,1)[0], price });
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('itLearn')) document.getElementById('itLearn').onclick = () => {
      const sk = SKILLS_DB[item.skillId];
      if (!sk) return this.pushToast('Beceri tanımı bulunamadı!', 'warn');
      if (!sk.classes.includes(this.state.classId)) return this.pushToast('Bu beceri sınıfına uygun değil!', 'warn');
      if (this.state.level < sk.reqLv) return this.pushToast(`Bu beceri için Sv.${sk.reqLv} gerekli!`, 'warn');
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
      if (!canUpgradeHere) {
        const fee = 2500;
        if (this.state.zen < fee) return alert('Uzaktan elçi +basma ücreti (2,500 Akçe) yetersiz!');
        if (!this.consumeInvQty(jId, 1)) return;
        item.inCourier = true;
        this.sendCaravan(`${ITEMS_DB[jId].name} → ${this.fmtItem(item)}`, fee, { type:'item_upgrade', slot:idxOrSlot, jewelId:jId });
        this.closeModal();
        return;
      }
      if (!this.consumeInvQty(jId, 1)) return;
      const fB = ((this.state.bldgs.forge||1)-1)*0.02, cB = ((this.state.bldgs.chaos||1)-1)*0.04;
      if (jId==='jewel_bless' && item.plus<6) item.plus++;
      else if (jId==='jewel_soul' && item.plus>=6 && item.plus<9) { if(Math.random()<(item.luck?0.75:0.5)+fB) item.plus++; else item.plus=Math.max(0,item.plus-2); }
      else if (jId==='jewel_chaos' && item.plus>=9 && item.plus<11) { if(Math.random()<(item.luck?0.7:0.45)+cB) item.plus++; else item.plus=7; }
      else if (jId==='jewel_life' && (item.opt||0)<28) { if(Math.random()<0.75) item.opt=Math.min(28,(item.opt||0)+4); }
      this.recalcStats(false); this.openItemModal(item, source, idxOrSlot); this.renderAll(); this.save();
    };
    if (document.getElementById('itBless')) document.getElementById('itBless').onclick = () => applyJ('jewel_bless');
    if (document.getElementById('itSoul'))  document.getElementById('itSoul').onclick = () => applyJ('jewel_soul');
    if (document.getElementById('itChaos')) document.getElementById('itChaos').onclick = () => applyJ('jewel_chaos');
    if (document.getElementById('itLife'))  document.getElementById('itLife').onclick = () => applyJ('jewel_life');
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
      bodyHtml = `<div class="market-row"><div class="market-l"><div class="shop-text-ico">🪽</div><div><strong class="gold">1. Kademe Kanat (2.5x Hız)</strong><div class="muted" style="font-size:9px;">1x Köz Cevheri + 120k Akçe (%70) • Bozkır rüzgarıyla hızlı sefer</div></div></div><button class="g-btn sm gold-cta" id="mkW1">Üret</button></div>
        <div class="market-row"><div class="market-l"><div class="shop-text-ico">🪽</div><div><strong class="exc">Evren Kanadı (5x Hız)</strong><div class="muted" style="font-size:9px;">2x Köz Cevheri + 450k Akçe (%65) • Efsanevi ejder kanatları</div></div></div><button class="g-btn sm gold-cta" id="mkW2">Üret</button></div>`;
    } else if (bId === 'camp') {
      const cap = this.getMaxAfkMin();
      const bud = this.state.afk ? (this.state.afk.budgetMin || 0) : 0;
      const scr = this.getInvQty('afk_scroll');
      bodyHtml = `<div style="background:#120f0c;border:1px solid var(--bronze);border-radius:4px;padding:7px;font-size:10px;display:flex;flex-direction:column;gap:5px;">
        <div>🌙 Mevcut Nöbet Tavanı: <strong class="gold">${cap} dk</strong> <small class="muted">(Maks Sv.25 = 120 dk)</small></div>
        <div>⏳ Yüklü Nöbet Süresi: <strong class="exc">${bud} / ${cap} dk</strong> • 📜 Scroll: <strong class="gold">${scr}</strong></div>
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
      ${b.baseCost > 0 ? `<div class="tt-sep"></div><div style="font-size:10px;"><strong>Buff:</strong> <span class="gold">Sv.${lv}/${BLDG_MAX_LV}</span> (${b.buffDesc})</div>
      <button class="g-btn gold-cta full" id="bUpgBtn" ${inQ || isMax ? 'disabled' : ''}>${isMax ? '★ MAX SEVİYE (Sv.25)' : (inQ ? 'Yükseliyor...' : `${isLocal ? 'Yükselt' : '🐎 Elçi Gönder'}: Sv.${lv+1} (${cost.toLocaleString()} Akçe)`)}</button>` : ''}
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
        if (this.state.zen < cost) return alert('Yetersiz Akçe!');
        if (isLocal) {
          this.state.zen -= cost; const now = Date.now();
          this.state.constQueue.push({ bldgId:bId, tr:b.tr, targetLv:lv+1, start:now, end:now+durSec*1000 });
          this.closeModal(); this.renderAll(); this.save();
        } else {
          this.sendCaravan(`${b.tr} Sv.${lv+1}`, cost, { type:'upgrade', bldgId:bId, targetLv:lv+1 });
          this.closeModal();
        }
      };
    }

    const craftWing = (t) => {
      if (!isLocal) return alert('Köz Simyası için Valeria veya Sylvaria\'da olmalısın!');
      const cN = t===1?1:2, zN = t===1?120000:450000;
      if (this.getInvQty('jewel_chaos') < cN || this.state.zen < zN) return alert('Yetersiz Köz Cevheri veya Akçe!');
      this.consumeInvQty('jewel_chaos', cN); this.state.zen -= zN;
      if (Math.random() < (t===1?0.7:0.65)+((this.state.bldgs.chaos||1)-1)*0.04) {
        const wId = t===2?'wings_dragon':(this.state.classId==='DW'?'wings_heaven':(this.state.classId==='ELF'?'wings_elf':'wings_satan'));
        const w = this.makeItem(wId, { plus:0, luck:Math.random()<0.5, exc:t===2 });
        this.addItemToInv(w); this.addReport('golden', `🪽 Chaos Başarılı: ${w.name}`, 'Çantana eklendi!', 'mob_golden_dragon', [`Crafted ${w.name}`]);
      } else this.addReport('flee', '👺 Köz Simyası Yandı', 'Başarısız oldu.', 'mob_hound', ['Mix failed.']);
      this.closeModal(); this.renderAll(); this.save();
    };
    if (document.getElementById('mkW1')) document.getElementById('mkW1').onclick = () => craftWing(1);
    if (document.getElementById('mkW2')) document.getElementById('mkW2').onclick = () => craftWing(2);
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
          <div class="mu-tt-harmony" style="margin-top:6px;">Fiyat: ${total.toLocaleString()} Akçe</div>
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
        if (this.state.zen < total) return alert('Yetersiz Akçe!');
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
      <div style="display:flex;justify-content:space-between;font-size:10.5px;"><span>Çanta: <strong class="gold">${this.state.zen.toLocaleString()}</strong></span><span>Depo: <strong class="exc">${this.account.storageZen.toLocaleString()}</strong></span></div>
      <div class="row-2"><input type="number" id="stZenAmt" class="g-input" value="10000" /><button class="g-btn sm gold-cta" id="stDep">Yatır</button><button class="g-btn sm" id="stWith">Çek</button></div>
      <div class="storage-grid">${cells}</div>
      ${allowUpgrade ? `<button class="g-btn gold-cta full" id="stUpg" ${isMax?'disabled':''}>${isMax ? '★ DEPO MAX SEVİYE (Sv.25)' : `Depo Sv.${lv+1}/${BLDG_MAX_LV} (${cost.toLocaleString()} Akçe • -%5 Baskın Riski)`}</button>` : ''}
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-stidx]').forEach(el => el.onclick = () => this.openItemModal(this.account.storage[parseInt(el.dataset.stidx,10)], 'storage', parseInt(el.dataset.stidx,10)));
    document.getElementById('stDep').onclick = () => { const a = Math.max(0, parseInt(document.getElementById('stZenAmt').value,10)||0); if(a>this.state.zen) return; this.state.zen-=a; this.account.storageZen+=a; this.openStorageModal(allowUpgrade); this.renderAll(); this.save(); };
    document.getElementById('stWith').onclick = () => { const a = Math.max(0, parseInt(document.getElementById('stZenAmt').value,10)||0); if(a>this.account.storageZen) return; this.account.storageZen-=a; this.state.zen+=a; this.openStorageModal(allowUpgrade); this.renderAll(); this.save(); };
    if (document.getElementById('stUpg')) document.getElementById('stUpg').onclick = () => {
      if (lv >= BLDG_MAX_LV) return;
      if (this.state.zen < cost) return alert('Yetersiz Akçe!');
      this.state.zen -= cost; const now = Date.now();
      this.state.constQueue.push({ bldgId:'depot', tr:'Depo', targetLv:lv+1, start:now, end:now+15000 });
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
      <div class="m-head"><h3>👑 ADMIN PANEL (v19 • Kıtasal Altın Akını (30 dk))</h3><button class="g-btn sm" id="mClose">✕</button></div>
      <div class="tab-pills">
        <div class="tab-pill active" data-atab="rates">⚙️ Ayar</div>
        <div class="tab-pill" data-atab="items">🗡️ Eşya</div>
        <div class="tab-pill" data-atab="gifts">🎁 Kod Üret</div>
        <div class="tab-pill" data-atab="db">💾 DB</div>
      </div>

      <div id="aPane_rates" style="display:flex;flex-direction:column;gap:4px;">
        <div class="rate-row"><span>Level Başı Stat Puanı:</span><input type="text" inputmode="numeric" id="aPts" value="${r.ptsPerLevel??20}"></div>
        <div class="rate-row"><span>TP Çarpanı (x):</span><input type="text" inputmode="decimal" id="aExp" value="${r.expRate??1}"></div>
        <div class="rate-row"><span>Zen Çarpanı (x):</span><input type="text" inputmode="decimal" id="aZenR" value="${r.zenRate??1}"></div>
        <div class="rate-row"><span>Oyun/Sefer Hızı (x):</span><input type="text" inputmode="decimal" id="aSpd" value="${r.speedMult??1}"></div>
        <div class="tt-sep"></div>
        <div class="rate-row"><span>Canavar HP Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobHp" value="${r.mobHpMult??1}"></div>
        <div class="rate-row"><span>Canavar Hasar Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobAtk" value="${r.mobAtkMult??0.85}"></div>
        <div class="rate-row"><span>Canavar Defans Çarpanı (x):</span><input type="text" inputmode="decimal" id="aMobDef" value="${r.mobDefMult??0.85}"></div>
        <div class="rate-row"><span>Oyuncu Hasar Çarpanı (x):</span><input type="text" inputmode="decimal" id="aPlDmg" value="${r.playerDmgMult??1.15}"></div>
        <div class="rate-row"><span>Oyuncu Defans Çarpanı (x):</span><input type="text" inputmode="decimal" id="aPlDef" value="${r.playerDefMult??1.15}"></div>
        <div class="tt-sep"></div>
        <div class="rate-row"><span>Eşya / Jewel / TP Ganimet (%):</span>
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
          <button class="g-btn sm" id="aZen500k">+500k Akçe</button>
          <button class="g-btn sm" id="aPots">+50 İksir</button>
          <button class="g-btn sm" id="aTps">+5 TP</button>
          <button class="g-btn sm" id="aJewels">+10 Jewel</button>
          <button class="g-btn sm" id="aAfkScr">+5 Nöbet Tomarı</button>
          <button class="g-btn sm cyan" id="aSimAfk">⏱️ +15dk Nöbet Test</button>
        </div>
      </div>

      <div id="aPane_items" class="hidden" style="display:flex;flex-direction:column;gap:6px;">
        <div class="row-2">
          <select id="aTarget" class="g-input" style="flex:1;">
            <option value="storage" selected>📦 Hedef: Kasa (Depo)</option>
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
          <input type="number" id="agZen" class="g-input" placeholder="Akçe" value="25000" style="width:95px;" />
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
        <button class="g-btn danger full" id="aResetChar">♻️ Sadece Bu Karakteri Sıfırla (Sv.1)</button>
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
        box.innerHTML = `<div class="muted" style="text-align:center;padding:4px;">Bu eşya için Kutlu opsiyonu yok.</div>`;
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
        return `<div class="market-row"><div><strong class="gold">${k}</strong><div class="muted" style="font-size:9px;">${(g.zen||0).toLocaleString()} Akçe${itNm}</div></div><button class="g-btn sm danger" data-del-ag="${k}">Sil</button></div>`;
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
      const msg = (document.getElementById('agMsg').value || '').trim() || `${zen.toLocaleString()} Akçe${itemId && ITEMS_DB[itemId] ? ' + ' + ITEMS_DB[itemId].name : ''} hediye edildi!`;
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
      if (!confirm(`${this.state.name} karakteri tamamen Sv.1 başlangıç haline sıfırlansın mı?`)) return;
      const fresh = this.makeFreshChar(this.state.name, this.state.classId);
      fresh.id = this.state.id;
      const idx = this.account.characters.findIndex(c => c.id === this.state.id);
      if (idx !== -1) this.account.characters[idx] = fresh;
      this.state = fresh;
      this.recalcStats(true); this.save(); this.closeModal(); this.renderAll();
    };
    // Real Full Account Wipe
    document.getElementById('aWipeAll').onclick = () => {
      if (!confirm('TÜM karakterler, Depo ve eski kayıtlar tamamen silinsin mi?')) return;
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
      if (this.state.level < 70) return alert('2. Sınıf için Sv.70 gerekli!');
      if (!this.getInvQty('scroll_emperor') || !this.getInvQty(cls.questItem)) return alert(`Şölen Çadırı'ndan Hakan Fermanı ve ${ITEMS_DB[cls.questItem].name} al!`);
      this.consumeInvQty('scroll_emperor', 1); this.consumeInvQty(cls.questItem, 1);
      this.state.evolved = true; this.state.freePts += 50; this.renderAll(); this.save();
    };
    this.doKidemAscend = () => {
      const q = this.getKidemReq();
      if (!this.canAscendKidem()) {
        return alert(`Kıdem ${this.state.resets + 1} için şartlar:\n• Sv.${q.reqLv} (Şu an: ${this.state.level})\n• Kule Kat ${q.reqTower} (Şu an: ${this.state.towerBest||0})\n• ${q.reqZen.toLocaleString()} Akçe`);
      }
      if (!confirm(`Kıdem ${this.state.resets + 1} (KD) açılsın mı?\n\n• Seviyen Sv.${this.state.level} olarak KALIR (sıfırlanmaz)\n• Sezon Kule Katı sıfırlanır (ödüller yeniden açılır)\n• Kalıcı +8% Hasar/Defans, +10% Elçi Hızı, -%3 Baskın Riski ve +150 Stat Puanı kazanırsın!`)) return;
      this.state.zen -= q.reqZen;
      this.state.resets = (this.state.resets || 0) + 1;
      this.state.towerBest = 0;
      this.state.freePts += 150;
      this.recalcStats(true);
      this.addReport('golden', `🎖️ KIDEM ${this.state.resets} (KD) AÇILDI!`, `Sv.${this.state.level} korundu, sezon kulesi yenilendi! (+8% Hasar/Defans, +10% Elçi Hızı, +150 Stat)`, 'mob_golden_dragon', [`Ascended to Kıdem #${this.state.resets}`]);
      this.renderAll(); this.save();
    };
    document.getElementById('btnReset').onclick = () => this.doKidemAscend();
    document.getElementById('btnGrandReset').onclick = () => {
      if ((this.state.resets || 0) < 5) return alert('Büyük Kıdem (BK) için en az 5 Kıdem (5KD) gerekli!');
      if (!confirm('Büyük Kıdem (BK) açılsın mı? Kıdem 0 olur, seviyen Sv.100 korunur ve sınıfının kalıcı hesap buffı artar!')) return;
      this.state.resets = 0;
      this.state.towerBest = 0;
      this.state.grandResets = (this.state.grandResets||0) + 1;
      this.state.freePts += 300;
      this.recalcStats(true);
      this.addReport('golden', `🏆 BÜYÜK KIDEM ${this.state.grandResets} (BK)!`, `Kalıcı sınıf buffı arttı +300 Stat Puanı eklendi!`, 'mob_golden_dragon', [`Grand Ascension #${this.state.grandResets}`]);
      this.renderAll(); this.save();
    };


    document.getElementById('bpResetZen').onclick = () => {
      if (this.state.zen < 25000) return alert('Stat sıfırlamak için 25,000 Akçe gerekli!');
      if (!confirm('25,000 Akçe karşılığında tüm stat puanları geri alınsın mı?')) return;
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
    const mainSlots = [
      ['pet','Yoldaş'], ['helm','Miğfer'], ['wings','Kanat'],
      ['weapon','Silah'], ['armor','Zırh'], ['shield','Kalkan'],
      ['gloves','Eldiven'], ['pants','Pantolon'], ['boots','Çizme']
    ];
    const takiSlots = [
      ['pendant','Kolye'], ['ring1','Yüzük 1'], ['ring2','Yüzük 2']
    ];
    const renderSlot = ([key, lbl], isTaki = false) => {
      const it = this.state.equipped[key];
      let ex = '';
      if (it) {
        if (it.plus >= 10) ex += ' plus-11'; else if (it.plus >= 9) ex += ' plus-9'; else if (it.plus >= 7) ex += ' plus-7';
        if (it.excOpts && it.excOpts.length) ex += ' exc-glow';
      }
      return `<div class="eq-cell ${isTaki ? 'taki' : ''}" data-eqslot="${key}" title="${it ? this.fmtItem(it) : lbl}">
        <div class="eq-box ${it ? '' : 'empty'}${ex}">
          ${it ? `${this.renderItemTile(it, isTaki)}${it.plus ? `<span class="plus-tag">+${it.plus}</span>` : ''}` : '<span class="eq-plus">+</span>'}
          <span class="eq-slot-badge">${lbl}</span>
        </div>
      </div>`;
    };
    const host = document.getElementById('eqHierGrid');
    host.className = 'eq-layout-v26';
    host.innerHTML =
      `<div class="eq-main-3col">${mainSlots.map(s => renderSlot(s, false)).join('')}</div>` +
      `<div class="eq-taki-col">${takiSlots.map(s => renderSlot(s, true)).join('')}</div>`;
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
      const lvTag = m.isMarket ? 'Pazar' : (m.isTower ? 'Kule' : `Sv.${m.minLv}`);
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
    document.getElementById('hdrZen').textContent = `${this.state.zen.toLocaleString()} Akçe`;
    const hpPct = Math.min(100, (this.state.hp / Math.max(1, this.state.maxHp)) * 100);
    const mpPct = Math.min(100, (this.state.mp / Math.max(1, this.state.maxMp)) * 100);
    const expPct = Math.min(100, (this.state.exp / Math.max(1, this.state.nextExp)) * 100);
    const hpB = document.getElementById('hpBarFill'), mpB = document.getElementById('mpBarFill');
    if (hpB) hpB.style.width = `${hpPct.toFixed(1)}%`;
    if (mpB) mpB.style.width = `${mpPct.toFixed(1)}%`;
    document.getElementById('hpTxt').textContent = `${this.state.hp}/${this.state.maxHp}`;
    document.getElementById('mpTxt').textContent = `${this.state.mp}/${this.state.maxMp}`;
    document.getElementById('expFill').style.width = `${expPct}%`;
    document.getElementById('expTxt').textContent = this.state.level >= LEVEL_CAP ? `★ AZAMİ SEVİYE (${LEVEL_CAP}) • Kıdem: ${this.state.resets||0}KD` : `TP ${expPct.toFixed(1)}% (${this.state.exp.toLocaleString()} / ${this.state.nextExp.toLocaleString()}) • Sv.${this.state.level}/${LEVEL_CAP}`;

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
    qExp.innerHTML = `<span class="muted">Konum: <strong class="gold">${curMp.name}</strong>${crvTxt}</span><div style="display:flex;gap:4px;">${tribBtn}<button class="g-btn sm" id="qVaultBtn">📦 Depo (${this.account.storage.length}/80)</button></div>`;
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
            <div class="row-2"><button class="g-btn flee-btn" style="flex:1;" id="btnFleeSafe">🏃 KAÇ (Ötüken)</button><button class="g-btn sm" style="flex:1;" id="btnFleeBack">↩️ ${fromM.name}</button></div>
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
      return `<div class="exp-item-card ${e.kind==='boss'||e.kind==='tower'?'boss-fight':''}">
        ${m ? this.renderMobDescBox(m, e.kind==='boss'||e.kind==='tower'?'boss':(e.isAltın?'golden':'normal')) : ''}
        <div class="exp-top-flex">
          <div class="exp-info-col">
            <div class="exp-row-top"><div class="exp-title">${e.mapName}${e.isAltın?' 👑':''}</div><div class="exp-clock">${e.kind==='normal'?'Savaşta':'BAŞBUĞ'}</div></div>
            <div class="exp-prog-wrap"><div class="exp-prog-fill mobhp" style="width:${mobPct}%"></div><div class="exp-prog-pct">${m ? `${m.name} HP ${m.hp.toLocaleString()}/${m.maxHp.toLocaleString()}` : '...'}</div></div>
            <div class="exp-row-bot"><span class="muted">Can İksiri: ${this.getInvQty('pot_hp')} • Ruh İksiri: ${this.getInvQty('pot_mp')}</span><button class="g-btn flee-btn" data-flee="${e.id}">KAÇ</button></div>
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
        const npcList = this.account.stadiumNpcStalls.map(st => `<div class="market-row"><div class="market-l"><div class="shop-text-ico">${this.getItemSym(st.item)}</div><div><strong class="${st.item.excOpts?.length?'exc':'gold'}">${this.fmtItem(st.item)}</strong><div class="muted" style="font-size:8.5px;">« ${this.getItemBetimleme(st.item)} »</div><div class="muted" style="font-size:9px;">${st.seller} • ${st.price.toLocaleString()} Akçe</div></div></div><button class="g-btn sm gold-cta" data-buy-st="${st.uid}">Al</button></div>`).join('');
        body = `<div style="display:flex;justify-content:space-between;"><strong class="gold">Oyuncu Tezgahları</strong><button class="g-btn sm" id="btnRefStalls">Yenile</button></div><div style="display:flex;flex-direction:column;gap:4px;max-height:170px;overflow-y:auto;">${npcList}</div>`;
      } else if (this.stadiumTab === 'duel') {
        body = GHOST_RIVALS.map(r => `<div class="market-row"><div style="display:flex;align-items:center;gap:6px;"><img src="${ART['rival_'+GHOST_RIVALS.indexOf(r)]||ART.cls_DK}" style="width:28px;height:28px;border-radius:3px;border:1px solid var(--bronze);object-fit:cover;" /><div><strong class="gold">${r.name}</strong> <small class="red">[${r.rr}KD]</small><div class="muted" style="font-size:8.5px;">${CLASSES[r.cls].name} • ${r.gear}</div></div><button class="g-btn sm cyan" data-duel="${r.id}">Düello</button></div>`).join('');
      } else {
        const myScore = (this.state.resets || 0) * 1000 + (this.state.towerBest || 0) * 20 + (this.state.duelWins || 0) * 10 + (this.state.level || 1);
        const me = { name:`${this.state.name} (SEN)`, rr:this.state.resets, tower:this.state.towerBest, wins:this.state.duelWins, score:myScore, isMe:true };
        const remoteList = Array.isArray(this._remoteRanking) && this._remoteRanking.length ? this._remoteRanking : null;
        let listHtml = '';
        if (remoteList) {
          listHtml = remoteList.map((p, i) => `<div class="lb-row ${String(p.name)===String(this.state.name)?'me':''}"><div style="display:flex;align-items:center;gap:6px;"><span class="lb-rank r${i+1}">${i+1}</span><div><strong>${p.name}</strong></div></div><span class="gold" style="font-weight:900;">${Number(p.score||0).toLocaleString()} Puan</span></div>`).join('');
        } else {
          const board = [...GHOST_RIVALS, me].sort((a,b) => (b.rr*10+b.tower*2+b.wins) - (a.rr*10+a.tower*2+a.wins));
          listHtml = board.map((p,i) => `<div class="lb-row ${p.isMe?'me':''}"><div style="display:flex;align-items:center;gap:6px;"><span class="lb-rank r${i+1}">${i+1}</span><div><strong>${p.name}</strong><div class="muted" style="font-size:8.5px;">Kule: Kat ${p.tower} • Düello: ${p.wins}G</div></div></div><span class="gold" style="font-weight:900;">${p.rr}KD</span></div>`).join('');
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
    const remoteNpcs = `<div class="tt-sep"></div><div style="font-size:9.5px;color:var(--gold-hi);font-weight:800;">🐎 Uzaktan Ötüken Otağ / Kervan Erişimi:</div>
      <div class="npc-quick-grid">
        <button class="g-btn sm" data-rbldg="forge">Demirci</button>
        <button class="g-btn sm" data-rbldg="alchemy">İksirci</button>
        <button class="g-btn sm" data-rbldg="tower">Bilge Kam</button>
        <button class="g-btn sm" data-rbldg="barmaid">Şölen</button>
        <button class="g-btn sm ${mp.hasChaos?'gold-cta':''}" data-rbldg="chaos">${mp.hasChaos?'★ Kutlu Orman Ocağı':'Chaos'}</button>
        <button class="g-btn sm" data-rbldg="depot">Depo</button>
        <button class="g-btn sm" data-rbldg="camp" style="grid-column:span 3;">🌙 Gözcü Otağı (Nöbet)</button>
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
          <small class="muted">${dom>=80?'+%10 TP/Akçe • -30% Baskın':(dom<25?'+25% Baskın Riski':'Normal')}</small>
        </div>
        <div class="exp-prog-wrap" style="height:7px;"><div class="exp-prog-fill" style="width:${dom}%;background:${dom>=80?'linear-gradient(90deg,#15803d,#4ade80)':(dom<25?'linear-gradient(90deg,#991b1b,#ef4444)':'linear-gradient(90deg,#9a651d,#eab308)')};"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:5px;margin-top:2px;">
          <div style="font-size:9.5px;"><strong class="gold">🏰 İleri Karakol Sv.${oLv}/${OUTPOST_MAX_LV}${oLv>=20?' 🚩':''}</strong><div class="muted" style="font-size:8.5px;">${this.getOutpostRoleText(oLv)} • +${oLv*(mp.tier||1)*18} Akçe/sn</div></div>
          <button class="g-btn sm gold-cta" id="btnUpgOutpost" ${oLv>=OUTPOST_MAX_LV?'disabled':''}>${oLv>=OUTPOST_MAX_LV?'MAX':(oLv===0?'Kur':'Yükselt')+` (${oCost.toLocaleString()})`}</button>
        </div>
        ${trib > 0 ? `<button class="g-btn sm exc-btn full" id="btnClaimTrib">💰 Biriken Karakol Haracını Topla (+${trib.toLocaleString()} Akçe)</button>` : ''}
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
      ${(!mp.isMarket && !mp.isTower) ? `<div class="bldg-pin barmaid" id="pinOutUpg" style="left:50%;top:50%;"><div class="bldg-pin-name">${hqSym} Karargah</div><div class="bldg-pin-lv">Sv.${oLvTop}/${OUTPOST_MAX_LV}</div></div>` : ''}
      <div class="bldg-pin" id="pinOutVault" style="left:17%;top:50%;"><div class="bldg-pin-name">📦 Depo</div><div class="bldg-pin-lv">${this.account.storage.length}/80 Slot</div></div>
      <div class="bldg-pin" id="pinOutBar" style="left:83%;top:50%;"><div class="bldg-pin-name">🐎 Kervan</div><div class="bldg-pin-lv">Uzaktan</div></div>
      ${mp.hasChaos ? `<div class="bldg-pin barmaid" id="pinOutChaos" style="left:50%;top:80%;"><div class="bldg-pin-name">🌀 Kutlu Orman Ocağı</div><div class="bldg-pin-lv">Kanat &amp; +Basma</div></div>` : ''}
      ${tribTop > 0 ? `<div class="bldg-pin cta-pin" id="pinOutTrib" style="left:22%;top:80%;"><div class="bldg-pin-name">💰 Haraç Sandığı</div><div class="bldg-pin-lv">+${tribTop.toLocaleString()} Akçe</div></div>` : ''}
    </div>`;

    panel.innerHTML = `<div class="outpost-banner biome-${bg}" style="padding:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;"><strong class="gold" style="font-family:Georgia,serif;font-size:12px;">${hqSym} ${mp.name.toUpperCase()} KARARGAHI <small class="muted">(${mp.biome})</small></strong><small class="gold">Sv.${mp.minLv}+</small></div>
      ${outpostStageHtml}
      ${fourXHtml}${remoteNpcs}${extraHtml}</div>`;
    if (document.getElementById('pinOutVault')) document.getElementById('pinOutVault').onclick = () => this.openStorageModal(false);
    if (document.getElementById('pinOutExp')) document.getElementById('pinOutExp').onclick = () => this.startExpedition(mp.id);
    if (document.getElementById('pinOutUpg')) document.getElementById('pinOutUpg').onclick = () => this.upgradeOutpost(mp.id);
    if (document.getElementById('pinOutBar')) document.getElementById('pinOutBar').onclick = () => this.openBuildingModal('barmaid');
    if (document.getElementById('pinOutChaos')) document.getElementById('pinOutChaos').onclick = () => this.openBuildingModal('chaos');
    if (document.getElementById('pinOutTrib')) document.getElementById('pinOutTrib').onclick = () => this.claimOutpostTribute();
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
      if (this.state.zen < st.price) return alert('Yetersiz Akçe!');
      if (!this.addItemToInv(st.item)) return alert('Çanta dolu!');
      this.state.zen -= st.price; this.account.stadiumNpcStalls.splice(idx, 1); this.renderAll(); this.save();
    });
  }

  renderClassicStatsPage() {
    const prof = this.getCombatProfile();
    const s = this.state.stats, fp = this.state.freePts;
    const mkCard = (key, title, val, lines) => `
      <div class="mu-stat-card">
        <div class="mu-stat-head">
          <span>${title}: <strong style="color:#fff;">${val}</strong></span>
          <div style="display:flex;gap:4px;">
            <span class="st-add ${fp<=0?'disabled':''}" data-add1="${key}">+1</span>
            <span class="st-add ${fp<=0?'disabled':''}" data-add10="${key}">+10</span>
          </div>
        </div>
        <div class="mu-stat-derived">${lines}</div>
      </div>`;
    document.getElementById('classicStatCards').innerHTML = `
      ${mkCard('str', 'Güç', s.str, `Hasar (Min~Maks): <strong class="gold">${prof.minD} ~ ${prof.maxD}</strong>`)}
      ${mkCard('agi', 'Çeviklik',  s.agi, `Savunma: <strong class="gold">${prof.def}</strong> • Saldırı Hızı: <strong class="gold">${prof.atkSpeed}</strong>`)}
      ${mkCard('vit', 'Dayanıklılık', s.vit, `Can: <strong class="red">${this.state.hp} / ${this.state.maxHp}</strong>`)}
      ${mkCard('ene', 'Ruh',   s.ene, `Ruh: <strong class="luck">${this.state.mp} / ${this.state.maxMp}</strong> • Yetenek Hasarı: <strong class="gold">${prof.skillDmgPct}%</strong>`)}
    `;
    const addStat = (k, amt) => {
      if (this.state.freePts <= 0 || this.state.stats[k] >= STAT_CAP) return;
      const step = Math.min(amt, this.state.freePts, STAT_CAP - this.state.stats[k]);
      this.state.stats[k] += step; this.state.freePts -= step;
      this.recalcStats(false); this.renderAll(); this.save();
    };
    document.querySelectorAll('[data-add1]').forEach(el => el.onclick = () => addStat(el.dataset.add1, 1));
    document.querySelectorAll('[data-add10]').forEach(el => el.onclick = () => addStat(el.dataset.add10, 10));

    const kBox = document.getElementById('kidemInfoBox');
    if (kBox) {
      const q = this.getKidemReq(), kd = this.state.resets || 0, ready = this.canAscendKidem();
      kBox.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="gold">🎖️ KIDEM YÜKSELİŞİ: ${kd}KD</strong>
          <small class="exc">+${kd*8}% Hasar/Def • +${kd*10}% Elçi Hızı</small>
        </div>
        <div class="muted">Sonraki Kıdem (${kd+1}KD) Şartı:
          <span class="${this.state.level>=q.reqLv?'exc':'red'}">Sv.${this.state.level}/${q.reqLv}</span> •
          <span class="${(this.state.towerBest||0)>=q.reqTower?'exc':'red'}">Kule ${this.state.towerBest||0}/${q.reqTower}</span> •
          <span class="${this.state.zen>=q.reqZen?'exc':'red'}">${q.reqZen.toLocaleString()} Akçe</span>
        </div>
        <button class="g-btn ${ready?'gold-cta':''} sm full" id="btnKidemCard" ${ready?'':'disabled'}>${ready ? `🎖️ Kıdem ${kd+1} Yükselt (Sv.100 Korunur!)` : `Kıdem ${kd+1} Şartları Bekleniyor`}</button>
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
        ? `<button class="g-btn sm gold-cta" id="btnUpDoc">⬆️ Kademe ${dLv+1} (${upCost.toLocaleString()} Akçe • ${dLv}KD)</button>`
        : (curDoc ? `<span class="exc" style="font-size:9px;font-weight:800;">✔ Maksimum Kademe (5/5)</span>` : '');
      kBox.insertAdjacentHTML('beforeend', `<div class="tt-sep"></div><div style="font-size:9.5px;color:var(--gold-hi);font-weight:800;">📜 Kıdem Mirası Ağacı <button class="g-btn sm" id="btnMirasInfo" style="padding:1px 6px;font-size:9px;">ⓘ Bilgi</button></div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px;">${docBtns}</div>${upBtn?`<div style="margin-top:4px;">${upBtn}</div>`:''}`);
      kBox.querySelectorAll('[data-pick-doc]').forEach(b => b.onclick = () => this.pickDoctrine(b.dataset.pickDoc));
      if (document.getElementById('btnUpDoc')) document.getElementById('btnUpDoc').onclick = () => this.upgradeDoctrine(); if (document.getElementById('btnMirasInfo')) document.getElementById('btnMirasInfo').onclick = () => alert(DOCTRINES.map(d => `• ${d.name}: ${d.desc}`).join('\n') + '\n\nİlk seçim kalıcıdır; farklı yola geçiş KD, Akçe ve Köz Cevheri ister.');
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
    document.getElementById('hdrRR').textContent = `${this.state.resets}KD`;
    document.getElementById('hdrLoc').textContent = curMp.name;
    document.getElementById('hdrClassLv').textContent = `${this.state.evolved ? cls.evo : cls.name} • Sv.${this.state.level}`;
    document.getElementById('btnReset').classList.toggle('hidden', !this.canAscendKidem());
    document.getElementById('repCountTxt').textContent = this.state.unreadReports > 0 ? `(${this.state.unreadReports})` : '';
    document.getElementById('chkAutoChain').checked = Boolean(this.state.autoChain);
    document.getElementById('grLbl').textContent = this.state.grandResets || 0;
    document.getElementById('btnEvolve').innerHTML = `<img src="${ART['badge_'+(cls.id==='DK'?'BK':cls.id)]}" style="width:14px;height:14px;vertical-align:middle;border-radius:2px;margin-right:3px;" />2. Sınıf (Sv.70)`;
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
      evHtml += `<div class="golden-pill" id="evGoldBtn">👑 ALTIN AKINI (${this.goldenInvasionMapIds.length} Bölge • ${rem})</div>`;
    }
    if (this.bossEvent) evHtml += `<div class="boss-pill" id="evBossBtn">👹 KADİM HAN: ${this.bossEvent.boss.name} (${MAPS.find(m=>m.id===this.bossEvent.mapId).name})</div>`;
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
          <div><strong class="boss-c">👹 ${this.bossEvent.boss.name}</strong><div class="muted" style="font-size:9px;">Bulunduğun haritada Başbuğ Akını aktif!</div></div>
          <button class="g-btn boss-cta sm" id="btnBossFightNow">⚔️ Başbuğ'la Dövüş</button>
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
            <button class="g-btn sm gold-cta" style="flex:1;" id="btnCrZen">${this.state.crisis.cost.toLocaleString()} Akçe Öde</button>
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
    // Nöbet Camp Panel in Sefer Tab
    const afkWrap = document.getElementById('afkPanelWrap');
    if (afkWrap) {
      const cap = this.getMaxAfkMin();
      const afk = this.state.afk || { active: false, budgetMin: 0, lastTs: Date.now() };
      const scrQty = this.getInvQty('afk_scroll');
      const canAfkMap = Boolean(curMp && curMp.mobs && curMp.mobs.length && !this.state.travel);
      const runMin = afk.active ? Math.floor((Date.now() - (afk.lastTs || Date.now())) / 60000) : 0;
      afkWrap.innerHTML = `<div class="ornate-panel" style="margin-bottom:7px;${afk.active?'border-color:#38bdf8;':''}">
        <div class="panel-head">
          <span>🌙 NÖBET OTAĞI <small>(Gözcü Sv.${this.state.bldgs.camp||1}/${BLDG_MAX_LV} • Maks ${cap} dk)</small></span>
          <small class="${afk.active?'exc':'gold'}">${afk.active ? `AKTİF (${runMin} dk)` : `${afk.budgetMin||0} / ${cap} dk`}</small>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;font-size:9.5px;margin-bottom:5px;">
          <span>📜 Nöbet Tomarı: <strong class="gold">${scrQty}</strong> <small class="muted">(+15 dk • 75k Akçe)</small></span>
          <span class="red" style="font-size:8.5px;">☠️ İksir biterse ölürsün (-%30 geçici Akçe)</span>
        </div>
        <div class="row-2">
          <button class="g-btn sm gold-cta" style="flex:1;" id="btnUseAfkScr" ${scrQty>0 && (afk.budgetMin||0)<cap ? '' : 'disabled'}>📜 +15 dk Yükle</button>
          <button class="g-btn sm ${afk.active?'danger':'cyan'}" style="flex:1.2;" id="btnToggleAfk" ${!afk.active && (!canAfkMap || (afk.budgetMin||0)<=0) ? 'disabled' : ''}>${afk.active ? '🛑 Nöbet Bitir &amp; Topla' : '🌙 Nöbeti Başlat'}</button>
        </div>
      </div>`;
      if (document.getElementById('btnUseAfkScr')) document.getElementById('btnUseAfkScr').onclick = () => this.useAfkScroll();
      if (document.getElementById('btnToggleAfk')) document.getElementById('btnToggleAfk').onclick = () => this.toggleAfkMode();
    }

    document.getElementById('btnNewExp').textContent = curMp.isMarket ? '⚖️ Toy Meydanı' : (curMp.isTower ? `🗼 Demir Kazık Kulesi Kat ${(this.state.towerBest||0)+1} Başlat` : `+ ${curMp.name} Seferi Başlat`);
    document.getElementById('btnNewExp').disabled = curMp.isMarket || Boolean(this.state.travel);

    this.renderDynamicVitalsAndActive();

    const renderReps = (list) => list.length ? list.map(r => `<div class="rep-card ${r.kind}"><div class="rep-head-flex"><div class="rep-body-col"><div class="rep-top"><div class="rep-title">${r.title}</div><div class="rep-time">• ${this.timeAgo(r.createdAt)}</div></div><div class="rep-text">${r.body}</div></div></div>${this.renderBlueLogHtml(r.logs)}</div>`).join('') : `<div class="muted" style="text-align:center;padding:8px;">Henüz rapor yok.</div>`;
    document.getElementById('recentReports').innerHTML = renderReps(this.state.reports.slice(0, 3));
    document.getElementById('allReports').innerHTML = renderReps(this.state.reports);

    this.renderNonLorenciaPanel();
    Object.values(BUILDINGS).forEach(b => {
      const el = document.getElementById(`blv_${b.id}`);
      if (el) el.textContent = `${b.tr} Sv.${this.state.bldgs[b.id]||1}`;
    });
    const now = Date.now();
    document.getElementById('cqList').innerHTML = this.state.constQueue.length
      ? this.state.constQueue.map(q => `<div style="display:flex;justify-content:space-between;background:#120f0c;border:1px solid var(--bronze-d);padding:4px 7px;border-radius:3px;font-size:10px;"><span>⚒️ <strong>${q.tr} → Sv.${q.targetLv}</strong></span><span class="gold">${this.fmtTime(q.end-now)}</span></div>`).join('')
      : `<div class="muted" style="font-size:10px;text-align:center;padding:3px;">Yükseltme kuyruğu boş.</div>`;

    this.renderContinentMap();
    const qExp = document.getElementById('quickExpSummary');
    const crvTxt = (this.state.caravans && this.state.caravans.length)
      ? ` • <span class="gold">🐎 ${this.state.caravans.length} Elçi (${this.fmtTime(Math.min(...this.state.caravans.map(c=>c.durMs-c.elapsedMs)))})</span>`
      : '';
    qExp.innerHTML = `<span class="muted">Konum: <strong class="gold">${curMp.name}</strong>${crvTxt}</span><button class="g-btn sm" id="qVaultBtn">📦 Depo (${this.account.storage.length}/80)</button>`;
    document.getElementById('qVaultBtn').onclick = () => this.openStorageModal(curMp.isTown);

    this.renderPaperdoll();

    // Fixed 40-slot inventory grid
    document.getElementById('invCnt').textContent = this.state.inventory.length;
    let invHtml = '';
    for (let i = 0; i < 40; i++) {
      const it = this.state.inventory[i];
      if (it) {
        let ex = it.plus>=10?' plus-11':(it.plus>=9?' plus-9':(it.plus>=7?' plus-7':''));
        if (it.excOpts?.length) ex += ' exc-glow';
        invHtml += `<div class="inv-cell has-it${ex}" data-invi="${i}" title="${this.fmtItem(it)}">${this.renderItemTile(it)}${it.plus?`<span class="plus-tag">+${it.plus}</span>`:''}${it.stackable?`<span class="qty-tag">x${it.qty||1}</span>`:''}</div>`;
      } else invHtml += `<div class="inv-cell"></div>`;
    }
    document.getElementById('muInvGrid').innerHTML = invHtml;
    document.querySelectorAll('[data-invi]').forEach(el => el.onclick = () => this.openItemModal(this.state.inventory[parseInt(el.dataset.invi,10)], 'inv', parseInt(el.dataset.invi,10)));

    document.getElementById('freePts').textContent = this.state.freePts;
    document.getElementById('ptsPerLvLbl').textContent = this.state.rates.ptsPerLevel || 20;
    document.getElementById('btnEvolve').textContent = this.state.evolved ? `✔ ${cls.evo}` : `✨ 2. Sınıf (Sv.70)`;
    document.getElementById('btnEvolve').disabled = this.state.evolved;
    this.renderClassicStatsPage();

    const skCol = document.getElementById('skillListCol');
    const usable = this.state.learnedYeteneks.map(id => SKILLS_DB[id]).filter(s => s && s.classes.includes(this.state.classId));
    skCol.innerHTML = usable.length
      ? usable.map(sk => `<div class="skill-item ${this.state.activeYetenek===sk.id?'active':''}" data-sk="${sk.id}"><img src="${(ART['sk_'+sk.id] || ASSETS[sk.ico])}" /><span>${sk.name} <small class="muted">(${sk.mp}MP • x${sk.mult})</small></span></div>`).join('')
      : `<div class="muted" style="font-size:10px;text-align:center;padding:6px;">Henüz skill yok. Şölen Çadırı'den öğrenebilirsin.</div>`;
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
