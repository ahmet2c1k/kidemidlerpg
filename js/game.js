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
        duel.logs.push(`💀 YENİLGİ! ${r.name} kazandı (Kalan HP: ${duel.rHp
