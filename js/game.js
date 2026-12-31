const ITEM_SPRITES = {};

const MOB_BETIMLEME = {
  'Kormos Örümceği': { desc: 'Karanlık bozkır çukurlarından çıkan, zehirli ağ ören kara örümcek.' },
  'Yavru Evren': { desc: 'Pulları henüz sertleşmemiş, ağzından kıvılcım saçan genç ejderha.' },
  'Kara İtbarak': { desc: 'Kızıl gözlü, gece avında sürüyle dolaşan vahşi bozkır yaratığı.' },
  'Tamu Boğası': { desc: 'Siyah boynuzlarıyla toprağı yaran, öfkeli yeraltı boğası.' },
  'Kara Börü': { desc: 'Ayazda iz süren, keskin dişli ve çevik kara kurt.' },
  'Demir Boğa': { desc: 'Zırh gibi kalın derisiyle darbelere direnen ağır cüsseli boğa.' },
  'Ölü Çeri': { desc: 'Paslı kılıcıyla eski kurganları bekleyen kadim iskelet savaşçı.' },
  'Kara Kam': { desc: 'Karanlık ruhları çağıran, kemik asalı lanetli şaman.' },
  'Ulu Kemik Çeri': { desc: 'Kırık zırhlı, ağır baltasıyla kurgan girişini tutan kemik komutan.' },
  'Arçura': { desc: 'Kutlu Orman\'ın gölgelerinde gizlenen, dal ve yosun bedenli orman ruhu.' },
  'Tamu Akrebi': { desc: 'Kuyruğundan kara ağı damlayan, sert kabuklu dev akrep.' },
  'Ulu Arçura': { desc: 'Kökleriyle yeri sarsan, kadim korunun öfkeli koruyucusu.' },
  'Taş Golem': { desc: 'Rünlerle mühürlenmiş kayalardan doğan ağır ve sarsılmaz dev.' },
  'Buz Solucanı': { desc: 'Kar tabakasının altından aniden fırlayan soğuk nefesli yaratık.' },
  'Kar Suikastçısı': { desc: 'Tipide görünmeden yaklaşan, buz hançerli gölge avcı.' },
  'Yeti': { desc: 'Altay geçitlerinde yankılanan kükremesiyle bilinen koca kar devi.' },
  'Elit Yeti': { desc: 'Ayazdan sertleşmiş kürkü ve buz gürzüyle geçidi kapatan lider yeti.' },
  'Buz Kraliçesi': { desc: 'Dondurucu fırtınalar çağıran, buzdan taçlı soğuk hükümdar.' },
  'Ayaz Şövalyesi': { desc: 'Donmuş çelik zırhı içinde acımasızca saldıran buzul muhafızı.' },
  'Mahzen Larvası': { desc: 'Tamu kapısındaki nemli taşların arasında çoğalan zehirli yaratık.' },
  'Tepegöz': { desc: 'Tek gözüyle avını süzen, dev gürzlü kadim dağ canavarı.' },
  'Kara Şövalye': { desc: 'Karanlık yeminle bağlı, ağır zırhlı ve soğukkanlı kılıç ustası.' },
  'Gorgon': { desc: 'Yılan saçları ve taş kesen bakışlarıyla mahzenin korkulu bekçisi.' },
  'Bahamut': { desc: 'Yayık sularının derinliğinde dolaşan, zırhlı pullu deniz canavarı.' },
  'Vepar': { desc: 'Dalgaları yaran, üç dişli mızrağıyla gemileri batıran su ruhu.' },
  'Gümüş Valkür': { desc: 'Derin çukurda parıldayan zırhıyla hızlı ve keskin vuruşlar yapan savaşçı.' },
  'Deniz Hidrası': { desc: 'Çok başlı gövdesiyle suları kaynatan efsanevi deniz ejderi.' },
  'Zehirli Gölge': { desc: 'Demirdağ küllerinin içinden süzülen, zehirli sis yayan karaltı.' },
  'Lanetli Bilge Kam': { desc: 'Yasak büyülerin esiri olmuş, alevli rünler savuran eski kam.' },
  'Ölüm Şövalyesi': { desc: 'Obsidyen zırhından közler dökülen, yenilmezlik yemini etmiş savaşçı.' },
  'Balrog': { desc: 'Alev kırbacıyla Demirdağ zirvesini yakan kadim ateş iblisi.' },
  'Çöl Mutantı': { desc: 'Kızılkum sıcağında sertleşmiş, kemik zırhlı vahşi çöl avcısı.' },
  'Kanlı Kurt': { desc: 'Kızıl kum fırtınasında avının kokusunu kilometrelerce öteden alan kurt.' },
  'Işın Şövalyesi': { desc: 'Güneş ışığını kılıcında toplayan, göz kamaştıran çöl muhafızı.' },
  'Tantallos': { desc: 'Kızıl Vaha\'nın en kudretli varlığı; tek darbesiyle kumları savurur.' },
  'Altın Yavru Evren': { desc: 'Altın pulları parlayan, nadir hazine sandığı taşıyan efsanevi ejder yavrusu.' },
  'Altın Boğa Han': { desc: 'Altın boynuzlarıyla bozkırı titreten, zengin ganimetli kadim boğa.' },
  'Altın Kemik Han': { desc: 'Altın taçlı iskelet beyi; eski kurgan hazinesinin koruyucusu.' },
  'Altın Arçura': { desc: 'Yaprakları altın gibi ışıldayan, ormanın en nadir koruyucu ruhu.' },
  'Altın Taş Ata': { desc: 'Damarlarından saf altın geçen, dev kaya bedenli kadim ata.' },
  'Altın Buz Kurdu': { desc: 'Altın ayaz rüzgarlarıyla çevrili, buz dişli efsanevi bozkır kurdu.' },
  'Altın Yeti': { desc: 'Kar fırtınasında altın parıltıyla beliren, koca cüsseli dağ beyi.' },
  'Altın Buz Kraliçesi': { desc: 'Ayazdan örülmüş altın tacıyla buz kalesine hükmeden kraliçe.' },
  'Altın Hayalet': { desc: 'Karanlık mahzende altın ışık saçarak süzülen kadim ruh.' },
  'Altın Gorgon': { desc: 'Altın pullu yılanlarıyla derin mahzenin hazinesini koruyan canavar.' },
  'Altın Bahamut': { desc: 'Yayık sularında altın iz bırakarak yüzen efsanevi deniz devi.' },
  'Altın Hidra': { desc: 'Çok başlı gövdesi altın alevlerle parlayan nadir su ejderi.' },
  'Altın Gölge': { desc: 'Kül bulutları arasında altın kıvılcımlar saçan kadim gölge.' },
  'Altın Balrog': { desc: 'Erimiş altın ve lavdan zırhıyla zirveyi yakan kudretli iblis.' },
  'Altın Çöl Kurdu': { desc: 'Altın kumullarda güneş gibi parlayan, hızlı ve ölümcül bozkır kurdu.' },
  'Altın Tantallos': { desc: 'Kızıl Vaha\'nın altın zırhlı efendisi; en değerli sandıkları taşır.' },
  'Kara Han': { desc: 'Karanlık orduların başbuğu; ağır kara zırhı ve uğursuz sancağıyla diyarı sarsar.' },
  'Yelbegene': { desc: 'Çok başlı kadim afet; fırtına ve karanlık getirerek ovaları yutar.' },
  'Erlik Han': { desc: 'Yeraltı diyarı Tamu\'nun hükümdarı; kudretiyle en cesur alpleri sınar.' },
  'Kule Muhafızı': { desc: 'Demir Kazık Kulesi\'nin geçidini tutan, her katta daha da güçlenen demir zırhlı bekçi.' }
};

const OUTPOST_MAX_LV = 20;
const DOCTRINES = [
  { id: 'caravan', name: 'Kervan Muhafızı', desc: 'Kervan/Elçi baskın riski -%15, Haraç +%15' },
  { id: 'hunter', name: 'Akın Avcısı', desc: 'Altın & Diyar Başbuğu hasarı +%20' },
  { id: 'crafter', name: 'Zanaat Ustası', desc: '+Basma & Köz Simyası şansı +%10' }
];
const NPC_QUEST_DEFS = [
  { id: 'q_hanzo', npc: 'Demirci Kırgız', title: '25 Canavar Avla', type: 'kills', goal: 25, zen: 35000, rewardCat: 'weapon', rewardText: 'Sınıfa Uyumlu Kutlu Silah + 35k Akçe' },
  { id: 'q_amy', npc: 'Otacı Umay', title: '2 Altın/Başbuğ İndir', type: 'boss', goal: 2, zen: 45000, rewardItem: 'afk_scroll', rewardQty: 2, rewardText: '2x Nöbet Tomarı + 45k Akçe' },
  { id: 'q_pasi', npc: 'Bilge Kam Otağı', title: '100 Canavar Avla', type: 'kills', goal: 100, zen: 85000, rewardItem: 'jewel_soul', rewardQty: 2, rewardText: '2x Ruh Cevheri + 85k Akçe' },
  { id: 'q_lumen', npc: 'Şölen Çadırı', title: 'İleri Karakol Sv.5+ Yap', type: 'outpost', goal: 5, zen: 60000, rewardCat: 'armor', rewardText: 'Sınıfa Uyumlu Kutlu Zırh + 60k Akçe' },
  { id: 'q_camp', npc: 'Gözcü Otağı', title: '3 Kervan / Elçi Tamamla', type: 'caravan', goal: 3, zen: 50000, rewardItem: 'afk_scroll', rewardQty: 1, rewardText: '1x Nöbet Tomarı + 50k Akçe' }
];

const CLASSES = {
  DK: { id: 'DK', avatar: '🛡️', name: 'Alperen', evo: 'Börü Alp', tag: 'DK', dual: true, questItem: 'broken_sword', base: { str: 28, agi: 20, vit: 25, ene: 10 }, grBuff: '+10% Hasar / GR' },
  DW: { id: 'DW', avatar: '🔮', name: 'Kam', evo: 'Ulu Kam', tag: 'DW', dual: false, questItem: 'soul_wizard', base: { str: 18, agi: 18, vit: 15, ene: 30 }, grBuff: '+10% TP / GR' },
  ELF: { id: 'ELF', avatar: '🏹', name: 'Umay Okçusu', evo: 'Gökbörü Okçusu', tag: 'ELF', dual: false, questItem: 'tear_elf', base: { str: 22, agi: 25, vit: 20, ene: 15 }, grBuff: '+10% Defans / GR' },
  MG: { id: 'MG', avatar: '⚔️', name: 'Demir Kam', evo: 'Kızıl Tuğ', tag: 'MG', dual: true, questItem: 'broken_sword', base: { str: 26, agi: 26, vit: 26, ene: 26 }, grBuff: '+4% Ganimet / GR' }
};
const ALL_CLS = ['DW', 'DK', 'ELF', 'MG'];
const STAT_CAP = 32767;
const LEVEL_CAP = 100;
const BLDG_MAX_LV = 25;

const SKILLS_DB = {
  twisting: { id: 'twisting', name: 'Döner Kılıç', classes: ['DK', 'MG'], reqLv: 40, mp: 10, mult: 1.45, ico: 'sk_twisting' },
  deathstab: { id: 'deathstab', name: 'Börü Darbesi', classes: ['DK'], reqLv: 85, mp: 16, mult: 1.85, ico: 'sk_deathstab' },
  fortitude: { id: 'fortitude', name: 'Kalkan Duvarı', classes: ['DK'], reqLv: 60, mp: 22, mult: 1.25, hpBonus: 0.25, ico: 'sk_fortitude' },
  evilspirit: { id: 'evilspirit', name: 'Kara Ruh', classes: ['DW', 'MG'], reqLv: 40, mp: 15, mult: 1.60, ico: 'sk_twisting' },
  hellfire: { id: 'hellfire', name: 'Tamu Ateşi', classes: ['DW'], reqLv: 60, mp: 25, mult: 1.85, ico: 'sk_deathstab' },
  aquabeam: { id: 'aquabeam', name: 'Yayık Dalgası', classes: ['DW'], reqLv: 85, mp: 30, mult: 2.10, ico: 'sk_fortitude' },
  tripleshot: { id: 'tripleshot', name: 'Üçlü Ok', classes: ['ELF'], reqLv: 10, mp: 8, mult: 1.38, ico: 'sk_twisting' },
  penetration: { id: 'penetration', name: 'Delici Ok', classes: ['ELF'], reqLv: 75, mp: 18, mult: 1.78, ico: 'sk_deathstab' },
  gdefense: { id: 'gdefense', name: 'Umay Kalkanı', classes: ['ELF'], reqLv: 45, mp: 18, mult: 1.20, defBonus: 0.30, ico: 'sk_fortitude' }
};

const EXC_WEAPON_POOL = [
  { id: 'edr', text: 'Kutlu Hasar Şansı +%10' },
  { id: 'dmg2', text: 'Hasar Artışı +%2' },
  { id: 'lv20', text: 'Hasar Artışı +Sv/20' },
  { id: 'spd', text: 'Saldırı/Büyü Hızı +7' },
  { id: 'hp8', text: 'Av Sonrası Can Yenileme +Can/8' },
  { id: 'mp8', text: 'Av Sonrası Ruh Yenileme +Ruh/8' }
];
const EXC_ARMOR_POOL = [
  { id: 'hp4', text: 'Azami Can +%4' },
  { id: 'mp4', text: 'Azami Ruh +%4' },
  { id: 'dd', text: 'Hasar Azaltma +%4' },
  { id: 'ref', text: 'Hasar Yansıtma +%5' },
  { id: 'dsr', text: 'Savunma Başarısı +%10' },
  { id: 'zen40', text: 'Akçe Kazanımı +%40' }
];

const ITEMS_DB = {};
const reg = (o) => { ITEMS_DB[o.id] = o; };

reg({ id: 'jewel_bless', name: 'Kut Cevheri', img: 'ico_bless', type: 'jewel', stackable: true, price: 45000, desc: "Eşyayı +6'ya kadar %100 başarıyla yükseltir." });
reg({ id: 'jewel_soul', name: 'Ruh Cevheri', img: 'ico_soul', type: 'jewel', stackable: true, price: 65000, desc: "Eşyayı +6'dan +9'a yükseltir (Talih +%25)." });
reg({ id: 'jewel_chaos', name: 'Köz Cevheri', img: 'ico_chaos', type: 'jewel', stackable: true, price: 80000, desc: "Köz Ocağı'nda +10/+11 ve Kanat üretimi sağlar." });
reg({ id: 'jewel_life', name: 'Can Cevheri', img: 'ico_life', type: 'jewel', stackable: true, price: 70000, desc: 'Ek Özellik +4 ekler (en fazla +28).' });
reg({ id: 'pot_hp', name: 'Can İksiri', img: 'ico_hp_pot', type: 'potion', stackable: true, price: 600, desc: "Savaşta Can %55'in altına inince otomatik kullanılır." });
reg({ id: 'pot_mp', name: 'Ruh İksiri', img: 'ico_mp_pot', type: 'potion', stackable: true, price: 750, desc: "Savaşta Ruh %40'ın altına inince otomatik kullanılır." });
reg({ id: 'tp_scroll', name: 'Işınlanma Tomarı', img: 'ico_tp_scroll', type: 'tp', stackable: true, price: 25000, desc: 'Açık olan herhangi bir bölgeye pususuz anında ışınlar.' });
reg({ id: 'afk_scroll', name: 'Nöbet Tomarı', img: 'ico_scroll', type: 'afk_scroll', stackable: true, price: 75000, desc: 'Nöbet süresine +15 dk ekler (Gözcü Otağı tavanını aşamaz).' });

reg({ id: 'pet_angel', name: 'Umay Kuşu', img: 'ico_angel', slot: 'pet', classes: ALL_CLS, reqLv: 1, reqStr: 0, reqAgi: 0, def: 15, absorb: 0.20, hpFlat: 50, maxDur: 255, price: 28000, desc: "Gelen hasarın %20'sini emer, Azami Can +50 verir." });
reg({ id: 'pet_satan', name: 'Kuzgun Yoldaş', img: 'ico_satan', slot: 'pet', classes: ALL_CLS, reqLv: 1, reqStr: 0, reqAgi: 0, def: 0, hasarPct: 0.30, maxDur: 255, price: 32000, desc: 'Saldırı ve Büyü Hasarını +%30 artırır.' });

[
  [1, 'short_sword', 'Kısa Kılıç', 'ico_bsword', ['DK', 'MG'], 1, 20, 10, 8, 14, 1800],
  [1, 'kris', 'Kama', 'ico_kris', ['DK', 'ELF', 'MG'], 4, 26, 20, 12, 18, 2800],
  [1, 'skull_staff', 'Kemik Asa', 'ico_staff', ['DW', 'MG'], 1, 15, 10, 11, 17, 2000],
  [1, 'short_bow', 'Kısa Yay', 'ico_bow', ['ELF'], 1, 18, 24, 10, 16, 2000],
  [2, 'katana', 'Eğri Kılıç', 'ico_kris', ['DK', 'MG'], 18, 52, 28, 24, 35, 9500],
  [2, 'light_saber', 'Işık Kılıcı', 'ico_saber', ['DK', 'MG'], 28, 74, 38, 36, 49, 16000],
  [2, 'angelic_staff', 'Umay Asası', 'ico_staff', ['DW', 'MG'], 22, 26, 18, 30, 44, 12000],
  [2, 'bow', 'Akçaağaç Yay', 'ico_bow', ['ELF'], 20, 28, 58, 28, 42, 11500],
  [3, 'blade', 'Yatağan', 'ico_kris', ['DK', 'MG'], 42, 108, 52, 52, 68, 28000],
  [3, 'gorgon_staff', 'Şahmeran Asası', 'ico_staff', ['DW', 'MG'], 44, 36, 24, 54, 72, 30000],
  [3, 'elven_bow', 'Gök Yay', 'ico_bow', ['ELF'], 40, 38, 100, 50, 68, 27000],
  [4, 'lightning_sword', 'Yıldırım Kılıcı', 'ico_saber', ['DK', 'MG'], 60, 152, 68, 74, 95, 55000],
  [4, 'legendary_staff', 'Bilge Asası', 'ico_staff', ['DW', 'MG'], 62, 48, 30, 76, 98, 58000],
  [4, 'silver_bow', 'Gümüş Yay', 'ico_bow', ['ELF'], 58, 48, 140, 70, 92, 52000],
  [5, 'blade_destruction', 'Yıkım Kılıcı', 'ico_weapon', ['DK'], 78, 205, 85, 102, 130, 125000],
  [5, 'dark_breaker', 'Tamu Kıran', 'ico_weapon', ['DK'], 84, 225, 95, 116, 148, 160000],
  [5, 'thunder_blade', 'Gök Gürültüsü Kılıcı', 'ico_saber', ['MG'], 84, 210, 95, 118, 152, 165000],
  [5, 'mace_of_king', 'Hakan Gürzü', 'ico_weapon', ['DK'], 90, 245, 100, 132, 168, 210000],
  [5, 'mace_of_gimli', 'Demirdağ Gürzü', 'ico_weapon', ['DK', 'MG'], 95, 260, 110, 148, 188, 250000],
  [5, 'dragon_soul_staff', 'Evren Ruhu Asası', 'ico_staff', ['DW'], 86, 65, 40, 114, 146, 170000],
  [5, 'saint_crossbow', 'Kutlu Arbalet', 'ico_bow', ['ELF'], 82, 62, 210, 110, 140, 155000]
].forEach(([tier, id, name, img, classes, reqLv, reqStr, reqAgi, minDmg, maxDmg, price]) =>
  reg({ id, name, img, slot: 'weapon', tier, classes, reqLv, reqStr, reqAgi, minDmg, maxDmg, def: 0, maxDur: 86 + tier * 10, price })
);

[
  [1, 'small_shield', 'Küçük Kalkan', 'ico_shield', ['DK', 'DW', 'ELF', 'MG'], 1, 20, 10, 8, 2000],
  [2, 'horn_shield', 'Boynuz Kalkan', 'ico_shield', ['DK', 'MG'], 20, 52, 22, 16, 8500],
  [3, 'tower_shield', 'Kule Kalkanı', 'ico_shield', ['DK', 'MG'], 40, 92, 35, 24, 22000],
  [3, 'elven_shield', 'Umay Kalkanı', 'ico_shield', ['ELF'], 36, 34, 74, 22, 20000],
  [4, 'serpent_shield', 'Şahmeran Kalkanı', 'ico_shield', ['DK', 'DW', 'MG'], 58, 130, 48, 32, 48000],
  [5, 'dragon_shield', 'Evren Kalkanı', 'ico_shield', ['DK', 'MG'], 75, 185, 68, 46, 110000]
].forEach(([tier, id, name, img, classes, reqLv, reqStr, reqAgi, def, price]) =>
  reg({ id, name, img, slot: 'shield', tier, classes, reqLv, reqStr, reqAgi, def, minDmg: 0, maxDmg: 0, maxDur: 72 + tier * 10, price })
);

reg({ id: 'wings_satan', name: 'Kuzgun Kanadı', img: 'ico_wings', slot: 'wings', tier: 0, wingSpeed: 2.5, classes: ['DK', 'MG'], reqLv: 60, reqStr: 0, reqAgi: 0, def: 24, hasarBonus: 0.24, maxDur: 200, price: 180000, desc: 'Seyahat & Kervan Hızı: 2.5x' });
reg({ id: 'wings_heaven', name: 'Gök Tengri Kanadı', img: 'ico_wings', slot: 'wings', tier: 0, wingSpeed: 2.5, classes: ['DW', 'MG'], reqLv: 60, reqStr: 0, reqAgi: 0, def: 22, hasarBonus: 0.24, maxDur: 200, price: 180000, desc: 'Seyahat & Kervan Hızı: 2.5x' });
reg({ id: 'wings_elf', name: 'Umay Kanadı', img: 'ico_wings', slot: 'wings', tier: 0, wingSpeed: 2.5, classes: ['ELF'], reqLv: 60, reqStr: 0, reqAgi: 0, def: 22, hasarBonus: 0.24, maxDur: 200, price: 180000, desc: 'Seyahat & Kervan Hızı: 2.5x' });
reg({ id: 'wings_dragon', name: 'Evren Kanadı', img: 'ico_wings', slot: 'wings', tier: 0, wingSpeed: 5.0, classes: ALL_CLS, reqLv: 90, reqStr: 0, reqAgi: 0, def: 48, hasarBonus: 0.42, maxDur: 220, price: 550000, desc: 'Seyahat & Kervan Hızı: 5.0x' });

reg({ id: 'pendant_fire', name: 'Od Kolyesi', img: 'ico_pendant', slot: 'pendant', tier: 2, classes: ALL_CLS, reqLv: 20, reqStr: 0, reqAgi: 0, def: 2, hasarBonus: 0.05, elemRes: 'Ateş Direnci', resVal: 10, maxDur: 112, price: 18000 });
reg({ id: 'ring_ice', name: 'Ayaz Yüzüğü', img: 'ico_ring_i', slot: 'ring', tier: 2, classes: ALL_CLS, reqLv: 20, reqStr: 0, reqAgi: 0, def: 4, elemRes: 'Buz Direnci', resVal: 12, maxDur: 112, price: 18000 });
reg({ id: 'ring_poison', name: 'Ağı Yüzüğü', img: 'ico_ring_p', slot: 'ring', tier: 3, classes: ALL_CLS, reqLv: 35, reqStr: 0, reqAgi: 0, def: 5, elemRes: 'Zehir Direnci', resVal: 14, maxDur: 112, price: 28000 });
reg({ id: 'ring_fire', name: 'Od Yüzüğü', img: 'ico_ring_f', slot: 'ring', tier: 4, classes: ALL_CLS, reqLv: 55, reqStr: 0, reqAgi: 0, def: 6, elemRes: 'Ateş Direnci', resVal: 16, maxDur: 112, price: 42000 });

[
  [1, 'leather', 'Deri', ['DK', 'MG'], 4, 28, 15, 12], [1, 'pad', 'Keçe', ['DW', 'MG'], 4, 18, 12, 10], [1, 'vine', 'Sarmaşık', ['ELF'], 4, 20, 25, 11],
  [2, 'bronze', 'Tunç', ['DK', 'MG'], 18, 58, 25, 22], [2, 'bone', 'Kemik', ['DW', 'MG'], 18, 26, 18, 19], [2, 'silk', 'İpek', ['ELF'], 18, 28, 54, 20],
  [3, 'scale', 'Pullu', ['DK', 'MG'], 32, 90, 36, 34], [3, 'sphinx', 'Sfenks', ['DW', 'MG'], 34, 36, 24, 30], [3, 'wind', 'Yel', ['ELF'], 32, 38, 84, 32],
  [4, 'brass', 'Pirinç', ['DK', 'MG'], 46, 125, 46, 46], [4, 'plate', 'Çelik', ['DK', 'MG'], 54, 148, 54, 56], [4, 'legendary', 'Efsanevi', ['DW', 'MG'], 52, 48, 32, 48],
  [4, 'spirit', 'Ruh', ['ELF'], 46, 46, 112, 46], [4, 'guardian', 'Muhafız', ['ELF'], 58, 54, 136, 54],
  [5, 'dragon', 'Evren', ['DK', 'MG'], 68, 180, 66, 72], [5, 'black_dragon', 'Kara Evren', ['DK'], 80, 210, 76, 88],
  [5, 'phoenix', 'Kızıl Anka', ['DK'], 92, 235, 86, 104], [5, 'grand_soul', 'Ulu Ruh', ['DW'], 82, 66, 42, 80], [5, 'divine', 'Kutlu', ['ELF'], 82, 66, 195, 82]
].forEach(([tier, pre, lbl, classes, reqLv, reqStr, reqAgi, d]) => {
  [['helm', 'Miğfer', 'ico_helm', 0.9], ['armor', 'Zırh', 'ico_armor', 1.15], ['pants', 'Pantolon', 'ico_pants', 1.02], ['gloves', 'Eldiven', 'ico_gloves', 0.85], ['boots', 'Çizme', 'ico_boots', 0.85]]
    .forEach(([pk, pl, img, m]) =>
      reg({ id: `${pre}_${pk}`, name: `${lbl} ${pl}`, img, slot: pk, tier, classes, reqLv, reqStr: Math.round(reqStr * m), reqAgi: Math.round(reqAgi * m), def: Math.round(d * m), minDmg: 0, maxDmg: 0, maxDur: 78 + tier * 12, price: tier * tier * 3500 })
    );
});

[1, 2, 3, 4, 5].forEach(t => reg({ id: `box_kundun_${t}`, name: `Erlik Sandığı +${t}`, img: t === 1 ? 'ico_box1' : (t <= 3 ? 'ico_box2' : 'ico_box5'), type: 'box', boxTier: t, price: t * 28000, desc: `Açıldığında +0 Kutlu Kademe ${t} item.` }));
reg({ id: 'scroll_emperor', name: 'Hakan Fermanı', img: 'ico_scroll', type: 'quest', price: 55000, desc: 'Sv.70 2. Sınıf dönüşüm malzemesi.' });
reg({ id: 'broken_sword', name: 'Kırık Pusat', img: 'ico_bsword', type: 'quest', price: 65000, desc: 'Börü Alp / Kızıl Tuğ yükseltme parçası.' });
reg({ id: 'soul_wizard', name: 'Kam Ruhu', img: 'ico_orb', type: 'quest', price: 65000, desc: 'Ulu Kam yükseltme parçası.' });
reg({ id: 'tear_elf', name: 'Umay Gözyaşı', img: 'ico_orb', type: 'quest', price: 65000, desc: 'Gökbörü Okçusu yükseltme parçası.' });

[
  ['orb_twisting', 'Döner Kılıç Küresi', 'ico_orb', 'twisting', 15000],
  ['orb_fortitude', 'Kalkan Duvarı Küresi', 'ico_orb', 'fortitude', 32000],
  ['orb_deathstab', 'Börü Darbesi Küresi', 'ico_orb', 'deathstab', 52000],
  ['scr_evilspirit', 'Kara Ruh Tomarı', 'ico_scroll', 'evilspirit', 18000],
  ['scr_hellfire', 'Tamu Ateşi Tomarı', 'ico_scroll', 'hellfire', 30000],
  ['scr_aquabeam', 'Yayık Dalgası Tomarı', 'ico_scroll', 'aquabeam', 48000],
  ['orb_tripleshot', 'Üçlü Ok Küresi', 'ico_orb', 'tripleshot', 6500],
  ['orb_gdefense', 'Umay Kalkanı Küresi', 'ico_orb', 'gdefense', 18000],
  ['orb_penetration', 'Delici Ok Küresi', 'ico_orb', 'penetration', 40000]
].forEach(([id, name, img, skillId, price]) => reg({ id, name, img, type: 'skillbook', skillId, price }));

const BUILDINGS = {
  forge: { id: 'forge', name: 'Demirci Kırgız', tr: 'Demirci', buffDesc: '+3% Hasar & +2% +Basma Şansı / Lv', baseCost: 12000, shop: ['short_sword', 'kris', 'katana', 'light_saber', 'small_shield', 'horn_shield', 'leather_helm', 'leather_armor', 'leather_pants', 'leather_gloves', 'leather_boots', 'bronze_helm', 'bronze_armor', 'bronze_pants', 'bronze_gloves', 'bronze_boots'] },
  alchemy: { id: 'alchemy', name: 'Otacı Umay', tr: 'İksirci', buffDesc: '+5% Max Can/Ruh & İksir Verimi / Lv', baseCost: 10000, shop: ['pot_hp', 'pot_mp', 'tp_scroll', 'short_bow', 'bow', 'vine_helm', 'vine_armor', 'vine_pants', 'vine_gloves', 'vine_boots', 'silk_helm', 'silk_armor', 'silk_pants', 'silk_gloves', 'silk_boots'] },
  tower: { id: 'tower', name: 'Bilge Kam Otağı', tr: 'Büyü Kulesi', buffDesc: '+6% TP Kazancı / Lv', baseCost: 14000, shop: ['skull_staff', 'angelic_staff', 'pad_helm', 'pad_armor', 'pad_pants', 'pad_gloves', 'pad_boots', 'bone_helm', 'bone_armor', 'bone_pants', 'bone_gloves', 'bone_boots', 'ring_ice', 'pendant_fire'] },
  barmaid: { id: 'barmaid', name: 'Şölen Çadırı', tr: 'Ötüken Şöleni', buffDesc: 'Yetenek Orbları, Petler & 2. Sınıf Malzemeleri', baseCost: 0, shop: ['pot_hp', 'pot_mp', 'afk_scroll', 'pet_angel', 'pet_satan', 'orb_twisting', 'orb_fortitude', 'orb_deathstab', 'scr_evilspirit', 'scr_hellfire', 'scr_aquabeam', 'orb_tripleshot', 'orb_gdefense', 'orb_penetration', 'scroll_emperor', 'broken_sword', 'soul_wizard', 'tear_elf'] },
  chaos: { id: 'chaos', name: 'Köz Ocağı', tr: 'Köz Ocağı', buffDesc: '+4% Köz Simyası Şansı / Lv', baseCost: 18000, shop: [] },
  depot: { id: 'depot', name: 'Hazine Ambarı', tr: 'Depo', buffDesc: '80 Slot Hesap Deposu & -%5 Kervan Baskın Riski / Lv', baseCost: 9000, shop: [] },
  camp: { id: 'camp', name: 'Gözcü Otağı', tr: 'Nöbet Kampı', buffDesc: 'Maks. Nöbet Kapasitesi: 24 dk + 4 dk/Lv', baseCost: 15000, shop: [] }
};

const MAPS = [
  { id: 'abyss_tower', name: 'Demir Kazık Kulesi', minLv: 50, x: 334, y: 128, biome: 'Sonsuz Kule', biomeGroup: 'tower', col: '#c084fc', bg: '#2e1045', tier: 4, isTower: true, golden: null, mobs: [] },
  { id: 'arena', name: 'Toy Meydanı', minLv: 1, x: 472, y: 58, biome: 'Pazar & Düello', biomeGroup: 'arena', col: '#f0d38c', bg: '#4a3d24', tier: 1, isMarket: true, golden: null, mobs: [] },
  { id: 'valeria_1', name: 'Ötüken I', minLv: 1, x: 210, y: 696, biome: 'Başkent Ovası', biomeGroup: 'plains', col: '#4ade80', bg: '#23421e', tier: 1, isTown: true, golden: { name: 'Altın Yavru Evren', box: 1, hp: 950, atk: 36, def: 12, exp: 3200, zen: 3800, port: 'golden_0' }, mobs: [{ name: 'Kormos Örümceği', lv: 2, hp: 95, atk: 12, def: 2, exp: 160, zen: 110, port: 'mob_0' }, { name: 'Yavru Evren', lv: 5, hp: 170, atk: 18, def: 4, exp: 290, zen: 190, port: 'mob_1' }, { name: 'Kara İtbarak', lv: 8, hp: 245, atk: 24, def: 6, exp: 450, zen: 270, port: 'mob_2' }] },
  { id: 'valeria_2', name: 'Ötüken II', minLv: 10, x: 246, y: 594, biome: 'Kuzey Sınırı', biomeGroup: 'plains', col: '#4ade80', bg: '#1f3d1b', tier: 1, golden: { name: 'Altın Boğa Han', box: 1, hp: 1650, atk: 52, def: 18, exp: 5400, zen: 5200, port: 'golden_1' }, mobs: [{ name: 'Tamu Boğası', lv: 11, hp: 340, atk: 31, def: 9, exp: 690, zen: 410, port: 'mob_3' }, { name: 'Kara Börü', lv: 14, hp: 440, atk: 37, def: 11, exp: 920, zen: 540, port: 'mob_4' }, { name: 'Demir Boğa', lv: 16, hp: 540, atk: 43, def: 14, exp: 1180, zen: 680, port: 'mob_5' }] },
  { id: 'valeria_3', name: 'Ötüken III', minLv: 18, x: 126, y: 396, biome: 'Eski Mezarlık', biomeGroup: 'plains', col: '#86efac', bg: '#1d331d', tier: 2, golden: { name: 'Altın Kemik Han', box: 2, hp: 2800, atk: 74, def: 28, exp: 9600, zen: 8200, port: 'golden_2' }, mobs: [{ name: 'Ölü Çeri', lv: 18, hp: 680, atk: 50, def: 16, exp: 1550, zen: 840, port: 'mob_6' }, { name: 'Kara Kam', lv: 21, hp: 890, atk: 61, def: 20, exp: 2050, zen: 1120, port: 'mob_7' }, { name: 'Ulu Kemik Çeri', lv: 24, hp: 1150, atk: 71, def: 25, exp: 2650, zen: 1420, port: 'mob_8' }] },
  { id: 'sylvaria_1', name: 'Kutlu Orman I', minLv: 12, x: 448, y: 648, biome: 'Peri Ormanı', biomeGroup: 'forest', col: '#34d399', bg: '#154d30', tier: 1, hasChaos: true, golden: { name: 'Altın Arçura', box: 1, hp: 1950, atk: 60, def: 22, exp: 7400, zen: 5800, port: 'golden_3' }, mobs: [{ name: 'Arçura', lv: 12, hp: 380, atk: 33, def: 10, exp: 820, zen: 460, port: 'mob_9' }, { name: 'Tamu Akrebi', lv: 16, hp: 590, atk: 45, def: 14, exp: 1280, zen: 720, port: 'mob_10' }] },
  { id: 'sylvaria_2', name: 'Kutlu Orman II', minLv: 22, x: 334, y: 582, biome: 'Kadim Koru', biomeGroup: 'forest', col: '#10b981', bg: '#0f3b25', tier: 2, hasChaos: true, golden: { name: 'Altın Taş Ata', box: 2, hp: 3400, atk: 88, def: 34, exp: 13500, zen: 9800, port: 'golden_4' }, mobs: [{ name: 'Ulu Arçura', lv: 22, hp: 960, atk: 63, def: 21, exp: 2250, zen: 1180, port: 'mob_11' }, { name: 'Taş Golem', lv: 26, hp: 1320, atk: 76, def: 27, exp: 3050, zen: 1550, port: 'mob_12' }] },
  { id: 'frost_1', name: 'Altay Buzulu I', minLv: 28, x: 78, y: 234, biome: 'Kar Ovası', biomeGroup: 'snow', col: '#7dd3fc', bg: '#1b4b70', tier: 2, golden: { name: 'Altın Buz Kurdu', box: 2, hp: 4200, atk: 104, def: 38, exp: 16500, zen: 11500, port: 'golden_5' }, mobs: [{ name: 'Buz Solucanı', lv: 28, hp: 1450, atk: 82, def: 29, exp: 3350, zen: 1680, port: 'mob_13' }, { name: 'Kar Suikastçısı', lv: 32, hp: 1850, atk: 94, def: 34, exp: 4200, zen: 2050, port: 'mob_14' }] },
  { id: 'frost_2', name: 'Altay Buzulu II', minLv: 36, x: 174, y: 162, biome: 'Buzul Geçidi', biomeGroup: 'snow', col: '#38bdf8', bg: '#163d5c', tier: 2, golden: { name: 'Altın Yeti', box: 2, hp: 5400, atk: 124, def: 48, exp: 22000, zen: 14500, port: 'golden_6' }, mobs: [{ name: 'Yeti', lv: 36, hp: 2350, atk: 108, def: 39, exp: 5300, zen: 2550, port: 'mob_15' }, { name: 'Elit Yeti', lv: 40, hp: 2900, atk: 122, def: 45, exp: 6600, zen: 3100, port: 'mob_16' }] },
  { id: 'frost_3', name: 'Altay Buzulu III', minLv: 44, x: 114, y: 114, biome: 'Buz Kalesi', biomeGroup: 'snow', col: '#bae6fd', bg: '#11314d', tier: 3, golden: { name: 'Altın Buz Kraliçesi', box: 3, hp: 7400, atk: 152, def: 60, exp: 30000, zen: 17500, port: 'golden_7' }, mobs: [{ name: 'Buz Kraliçesi', lv: 44, hp: 3550, atk: 138, def: 52, exp: 8200, zen: 3750, port: 'mob_17' }, { name: 'Ayaz Şövalyesi', lv: 48, hp: 4300, atk: 154, def: 58, exp: 9800, zen: 4400, port: 'mob_18' }] },
  { id: 'crypt_1', name: 'Tamu Kapısı I', minLv: 48, x: 98, y: 536, biome: 'Katakomb', biomeGroup: 'crypt', col: '#a78bfa', bg: '#371d52', tier: 3, golden: { name: 'Altın Hayalet', box: 3, hp: 8600, atk: 168, def: 68, exp: 36000, zen: 19500, port: 'golden_8' }, mobs: [{ name: 'Mahzen Larvası', lv: 48, hp: 4500, atk: 155, def: 58, exp: 10200, zen: 4600, port: 'mob_19' }, { name: 'Tepegöz', lv: 52, hp: 5400, atk: 172, def: 65, exp: 12500, zen: 5500, port: 'mob_20' }] },
  { id: 'crypt_2', name: 'Tamu Kapısı II', minLv: 56, x: 264, y: 366, biome: 'Derin Mahzen', biomeGroup: 'crypt', col: '#8b5cf6', bg: '#28123d', tier: 3, golden: { name: 'Altın Gorgon', box: 3, hp: 11500, atk: 198, def: 82, exp: 46000, zen: 23500, port: 'golden_9' }, mobs: [{ name: 'Kara Şövalye', lv: 56, hp: 6600, atk: 192, def: 74, exp: 15200, zen: 6600, port: 'mob_21' }, { name: 'Gorgon', lv: 61, hp: 8200, atk: 216, def: 84, exp: 19000, zen: 8200, port: 'mob_22' }] },
  { id: 'thalassa_1', name: 'Yayık Suları I', minLv: 64, x: 422, y: 452, biome: 'Batık Resif', biomeGroup: 'sea', col: '#22d3ee', bg: '#0a4f66', tier: 3, golden: { name: 'Altın Bahamut', box: 4, hp: 15800, atk: 242, def: 98, exp: 58000, zen: 27500, port: 'golden_10' }, mobs: [{ name: 'Bahamut', lv: 64, hp: 9600, atk: 228, def: 88, exp: 22000, zen: 9200, port: 'mob_23' }, { name: 'Vepar', lv: 68, hp: 11800, atk: 248, def: 96, exp: 26500, zen: 10800, port: 'mob_24' }] },
  { id: 'thalassa_2', name: 'Yayık Suları II', minLv: 72, x: 466, y: 522, biome: 'Derin Çukur', biomeGroup: 'sea', col: '#06b6d4', bg: '#063a4d', tier: 4, golden: { name: 'Altın Hidra', box: 4, hp: 22000, atk: 278, def: 114, exp: 74000, zen: 34000, port: 'golden_11' }, mobs: [{ name: 'Gümüş Valkür', lv: 72, hp: 14400, atk: 268, def: 106, exp: 31500, zen: 12600, port: 'mob_25' }, { name: 'Deniz Hidrası', lv: 76, hp: 17500, atk: 290, def: 116, exp: 37500, zen: 14800, port: 'mob_26' }] },
  { id: 'ashen_1', name: 'Demirdağ I', minLv: 78, x: 358, y: 204, biome: 'Kül Katları', biomeGroup: 'lava', col: '#fb923c', bg: '#572415', tier: 4, golden: { name: 'Altın Gölge', box: 4, hp: 29000, atk: 318, def: 132, exp: 92000, zen: 41000, port: 'golden_12' }, mobs: [{ name: 'Zehirli Gölge', lv: 78, hp: 20500, atk: 310, def: 126, exp: 43000, zen: 16800, port: 'mob_27' }, { name: 'Lanetli Bilge Kam', lv: 82, hp: 25000, atk: 335, def: 138, exp: 51000, zen: 19500, port: 'mob_28' }] },
  { id: 'ashen_2', name: 'Demirdağ II', minLv: 85, x: 412, y: 138, biome: 'Obsidyen Zirve', biomeGroup: 'lava', col: '#f97316', bg: '#45190d', tier: 4, golden: { name: 'Altın Balrog', box: 5, hp: 42000, atk: 375, def: 160, exp: 130000, zen: 54000, port: 'golden_13' }, mobs: [{ name: 'Ölüm Şövalyesi', lv: 85, hp: 31000, atk: 362, def: 150, exp: 61000, zen: 23000, port: 'mob_29' }, { name: 'Balrog', lv: 90, hp: 39500, atk: 395, def: 166, exp: 76000, zen: 28000, port: 'mob_30' }] },
  { id: 'solara_1', name: 'Kızılkum I', minLv: 92, x: 378, y: 318, biome: 'Altın Kumullar', biomeGroup: 'desert', col: '#fbbf24', bg: '#734c15', tier: 5, golden: { name: 'Altın Çöl Kurdu', box: 5, hp: 60000, atk: 445, def: 192, exp: 170000, zen: 68000, port: 'golden_14' }, mobs: [{ name: 'Çöl Mutantı', lv: 92, hp: 48000, atk: 425, def: 182, exp: 92000, zen: 33000, port: 'mob_31' }, { name: 'Kanlı Kurt', lv: 95, hp: 58000, atk: 458, def: 198, exp: 110000, zen: 38500, port: 'mob_32' }] },
  { id: 'solara_2', name: 'Kızılkum II', minLv: 96, x: 422, y: 246, biome: 'Kızıl Vaha', biomeGroup: 'desert', col: '#f59e0b', bg: '#5c3a0d', tier: 5, golden: { name: 'Altın Tantallos', box: 5, hp: 82000, atk: 520, def: 225, exp: 220000, zen: 82000, port: 'golden_15' }, mobs: [{ name: 'Işın Şövalyesi', lv: 96, hp: 68000, atk: 485, def: 210, exp: 128000, zen: 43500, port: 'mob_33' }, { name: 'Tantallos', lv: 100, hp: 86000, atk: 530, def: 232, exp: 155000, zen: 52000, port: 'mob_34' }] }
];

const LEGACY_MAP_REMAP = {
  lorencia: 'valeria_1', noria: 'sylvaria_1', devias: 'frost_1', dungeon: 'crypt_1',
  atlans: 'thalassa_1', losttower: 'ashen_1', tarkan: 'solara_1', stadium: 'arena', ktower: 'abyss_tower'
};

const ROUTES = [
  ['arena', 'valeria_1', 55], ['valeria_1', 'valeria_2', 50], ['valeria_1', 'sylvaria_1', 60],
  ['valeria_2', 'crypt_1', 55], ['valeria_2', 'sylvaria_2', 50], ['valeria_2', 'valeria_3', 60],
  ['sylvaria_1', 'sylvaria_2', 50], ['sylvaria_2', 'thalassa_1', 55], ['sylvaria_2', 'crypt_2', 60],
  ['crypt_1', 'valeria_3', 55], ['crypt_1', 'crypt_2', 60], ['valeria_3', 'frost_1', 55],
  ['crypt_2', 'solara_1', 55], ['crypt_2', 'ashen_1', 65], ['frost_1', 'frost_2', 55],
  ['frost_2', 'frost_3', 55], ['frost_3', 'abyss_tower', 65], ['thalassa_1', 'thalassa_2', 50],
  ['thalassa_2', 'solara_1', 55], ['solara_1', 'solara_2', 50], ['solara_2', 'ashen_1', 55],
  ['ashen_1', 'ashen_2', 55], ['ashen_2', 'abyss_tower', 60]
];

const WORLD_HAN_AKIN = [
  { name: 'Kara Han', port: 'wb_0', hp: 14000, atk: 220, def: 95, exp: 55000, zen: 28000, box: 3 },
  { name: 'Yelbegene', port: 'wb_1', hp: 36000, atk: 360, def: 155, exp: 125000, zen: 55000, box: 4 },
  { name: 'Erlik Han', port: 'wb_2', hp: 85000, atk: 540, def: 235, exp: 260000, zen: 95000, box: 5 }
];

const GHOST_RIVALS = [
  { id: 'g1', name: 'BörüHan', cls: 'DK', rr: 12, tower: 28, wins: 44, hp: 48000, atk: 980, def: 520, gear: 'Kara Ejder +11 Kutlu' },
  { id: 'g2', name: 'UluKam', cls: 'DW', rr: 18, tower: 34, wins: 59, hp: 36000, atk: 1420, def: 440, gear: 'Ulu Ruh +11 Tam Efsun' },
  { id: 'g3', name: 'AlmilaOk', cls: 'ELF', rr: 24, tower: 41, wins: 72, hp: 52000, atk: 1580, def: 680, gear: 'Umay Zırhı +11' },
  { id: 'g4', name: 'TuğrulBey', cls: 'MG', rr: 32, tower: 52, wins: 95, hp: 74000, atk: 2150, def: 820, gear: 'Yıldırım Kılıcı +11' },
  { id: 'g5', name: 'KürşadAlp', cls: 'DK', rr: 50, tower: 68, wins: 140, hp: 125000, atk: 3400, def: 1250, gear: 'Zümrüdüanka +11' }
];

class IdleCommanderV5 {
  constructor() {
    this.saveKey = 'kidem_idle_rpg_v22';
    this.tab = 'sefer';
    this.heroSubTab = 'gear';
    this.koySubTab = 'hq';
    this.stadiumTab = 'market';
    this.selectedCreateCls = 'DK';
    this.account = { activeCharId: null, characters: [], storage: [], storageZen: 0, customImgs: {}, stadiumNpcStalls: [], myStadiumListings: [], adminGiftCodes: {} };
    this.state = null;
    this.goldenInvasionMapIds = [];
    this.invasionEndAt = 0;
    this.nextInvasionAt = Date.now() + 30 * 60 * 1000;
    this.bossEvent = null;
    this.nextBossAt = Date.now() + 110000;
    this._sentEventIds = new Set();

    this.loadAccount();
    try { this.initStaticImages(); } catch (_) {}
    try { this.bindEvents(); } catch (_) {}
    try { this.renderCharScreen(); } catch (_) {}

    setInterval(() => this.tick(), 1000);
    setInterval(() => this.save(), 10000);
  }

  notifyOnce(eventId, kind, title, body) {
    if (!eventId || this._sentEventIds.has(eventId)) return;
    this._sentEventIds.add(eventId);
    if (window.TelegramBridge?.sendNotify) {
      window.TelegramBridge.sendNotify({ kind, title, body, eventId }).catch(() => {});
    }
  }

  makeFreshChar(name, classId) {
    const cls = CLASSES[classId] || CLASSES.DK;
    const ch = {
      id: `ch_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      name: (name || 'Savaşçı').trim().slice(0, 16),
      classId: cls.id, evolved: false, currentMapId: 'valeria_1',
      level: 1, exp: 0, nextExp: 500, resets: 0, grandResets: 0, freePts: 5,
      stats: { ...cls.base }, hp: 260, maxHp: 260, mp: 85, maxMp: 85, zen: 15000,
      bldgs: { forge: 1, alchemy: 1, tower: 1, chaos: 1, depot: 1, camp: 1 },
      afk: { active: false, budgetMin: 0, lastTs: Date.now() },
      outposts: {}, dominance: { valeria_1: 60 }, outpostTribute: 0,
      learnedYeteneks: [], activeYetenek: null, autoChain: false,
      lootFilter: { normal: false, exc: true, jewel: true, pot: true },
      towerBest: 0, duelWins: 0, constQueue: [], travel: null, caravans: [], expeditions: [],
      reports: [], unreadReports: 0, claimedGifts: [],
      equipped: { pet: null, helm: null, wings: null, pendant: null, weapon: null, armor: null, shield: null, gloves: null, ring1: null, ring2: null, pants: null, boots: null },
      inventory: [],
      rates: { expRate: 1.0, zenRate: 1.0, itemGanimetPct: 24, jewelGanimetPct: 14, tpGanimetPct: 4, afkGanimetPct: 1.5, ptsPerLevel: 5, speedMult: 1, mobHpMult: 1.0, mobAtkMult: 0.85, mobDefMult: 0.85, playerDmgMult: 1.15, playerDefMult: 1.15, ambushMult: 1.0 }
    };
    const wId = cls.id === 'DW' ? 'skull_staff' : (cls.id === 'ELF' ? 'short_bow' : 'short_sword');
    const aId = cls.id === 'DW' ? 'pad_armor' : (cls.id === 'ELF' ? 'vine_armor' : 'leather_armor');
    ch.equipped.weapon = this.makeItem(wId, { plus: 0 });
    ch.equipped.armor = this.makeItem(aId, { plus: 0 });
    ch.inventory.push(this.makeItem('pot_hp', { qty: 15 }));
    ch.inventory.push(this.makeItem('pot_mp', { qty: 10 }));
    ch.inventory.push(this.makeItem('jewel_bless', { qty: 1 }));
    return ch;
  }

  loadAccount() {
    try {
      const r = localStorage.getItem(this.saveKey) || localStorage.getItem('kidem_idle_rpg_v21') || localStorage.getItem('kidem_idle_rpg_v20');
      if (r) Object.assign(this.account, JSON.parse(r));
    } catch (_) {}
    if (!Array.isArray(this.account.characters)) this.account.characters = [];
    if (!Array.isArray(this.account.storage)) this.account.storage = [];
    if (!this.account.customImgs) this.account.customImgs = {};
    if (!Array.isArray(this.account.stadiumNpcStalls) || !this.account.stadiumNpcStalls.length) this.refreshStadiumNpcStalls();
    if (!Array.isArray(this.account.myStadiumListings)) this.account.myStadiumListings = [];
    if (!this.account.adminGiftCodes) this.account.adminGiftCodes = {};
  }

  save() {
    try { localStorage.setItem(this.saveKey, JSON.stringify(this.account)); } catch (_) {}
  }

  enterCharacter(charId) {
    const ch = this.account.characters.find(c => c.id === charId);
    if (!ch) return;
    this.account.activeCharId = ch.id;
    this.state = ch;
    if (!Array.isArray(this.state.claimedGifts)) this.state.claimedGifts = [];
    if (!this.state.questProg) this.state.questProg = { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    this.state.autoChain = false;
    this.state.expeditions = [];
    this.recalcStats(false);
    document.getElementById('charScreen')?.classList.add('hidden');
    this.processOfflineAfk();
    this.renderAll();
    this.save();
  }

  renderCharScreen() {
    const cs = document.getElementById('charScreen');
    if (!cs) return;
    cs.classList.remove('hidden');
    document.getElementById('csCount').textContent = `${this.account.characters.length}/4`;
    const listEl = document.getElementById('csCharList');
    if (!this.account.characters.length) {
      listEl.innerHTML = `<div class="muted" style="text-align:center;padding:8px;font-size:10.5px;">Henüz kayıtlı savaşçı yok.</div>`;
    } else {
      listEl.innerHTML = this.account.characters.map(c => {
        const cls = CLASSES[c.classId] || CLASSES.DK;
        return `<div class="char-card" data-enter-ch="${c.id}">
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="char-av">${cls.avatar}</div>
            <div><strong class="gold">${c.name}</strong> <span class="rr-pill">${c.resets}KD</span><div class="muted" style="font-size:9.5px;">${cls.name} • Sv.${c.level}</div></div>
          </div>
          <button class="g-btn sm gold-cta" data-enter-ch="${c.id}">Gir</button>
        </div>`;
      }).join('');
      listEl.querySelectorAll('[data-enter-ch]').forEach(el => el.onclick = () => this.enterCharacter(el.dataset.enterCh));
    }
    const cg = document.getElementById('csClsGrid');
    cg.innerHTML = Object.values(CLASSES).map(c => `<div class="cls-pick ${this.selectedCreateCls === c.id ? 'sel' : ''}" data-pick-cls="${c.id}"><div style="font-weight:900;color:var(--gold-hi);">${c.avatar} ${c.name}</div><div class="muted" style="font-size:8.5px;">${c.grBuff}</div></div>`).join('');
    cg.onclick = (e) => {
      const pick = e.target.closest('[data-pick-cls]');
      if (!pick) return;
      this.selectedCreateCls = pick.dataset.pickCls;
      this.renderCharScreen();
    };
  }

  initStaticImages() {
    const vb = document.getElementById('imgVillageBg');
    if (vb && ASSETS.village_bg) vb.src = ASSETS.village_bg;
    ['koy', 'sefer', 'kahraman', 'rapor'].forEach(k => {
      const el = document.getElementById(`navIco_${k}`);
      if (el && ASSETS[`nav_${k}`]) el.src = ASSETS[`nav_${k}`];
    });
  }

  getItemSym(it) {
    if (!it) return '📦';
    if (it.id === 'pot_hp') return '🧪';
    if (it.id === 'pot_mp') return '💧';
    if (it.id === 'tp_scroll') return '⚡';
    if (it.id === 'afk_scroll') return '🌙';
    if (it.type === 'jewel') return '💎';
    if (it.type === 'box') return '🎁';
    if (it.type === 'skillbook') return '📖';
    const map = { weapon: '⚔️', shield: '🛡️', helm: '🪖', armor: '🦺', pants: '👖', gloves: '🧤', boots: '🥾', wings: '🪽', pendant: '📿', ring: '💍', pet: '🦅' };
    return map[it.slot] || '✨';
  }

  renderItemTile(it, compact = false) {
    if (!it) return '';
    const isExc = it.excOpts && it.excOpts.length > 0;
    return `<div class="item-text-tile ${compact ? 'compact' : ''}"><span class="it-sym">${this.getItemSym(it)}</span><span class="it-nm ${isExc ? 'exc' : ''}">${it.name}</span></div>`;
  }

  getMobBetimleme(mob) {
    const clean = String(mob?.name || '').replace(/\s*\[\d+KD\]/g, '').replace(/\s*\(Kat \d+\)/g, '').trim();
    if (MOB_BETIMLEME[clean]) return MOB_BETIMLEME[clean];
    return { desc: 'Bozkırın karanlığından çıkan tehlikeli bir düşman.' };
  }

  renderMobDescBox(mob, kind = 'normal') {
    const info = this.getMobBetimleme(mob);
    const tag = kind === 'ambush' ? 'PUSU' : (mob?.isWorldBoss ? 'KADİM HAN' : (mob?.isTowerBoss ? 'KULE BOSSU' : (mob?.isAltınBoss ? 'ALTIN BOSSU' : 'CANAVAR')));
    return `<div class="mob-desc-box ${kind}"><div class="mob-desc-txt"><div class="mob-desc-tag">${tag} • ${mob?.name || ''}</div><div class="mob-desc-line">« ${info.desc} »</div></div></div>`;
  }

  refreshStadiumNpcStalls() {
    this.account.stadiumNpcStalls = [
      { uid: 'npc_1', seller: 'BozkırHan', item: this.makeItem('box_kundun_3', {}), price: 125000 },
      { uid: 'npc_2', seller: 'UmayPazar', item: this.makeItem('tp_scroll', { qty: 2 }), price: 50000 }
    ];
  }

  makeItem(id, opts = {}) {
    const tpl = ITEMS_DB[id];
    if (!tpl) return null;
    return { ...tpl, uid: `${id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, plus: opts.plus || 0, opt: opts.opt || 0, luck: Boolean(opts.luck), dur: tpl.maxDur || 100, maxDur: tpl.maxDur || 100, excOpts: opts.exc ? [{ id: 'edr', text: 'Kutlu Hasar Şansı +%10' }] : [], qty: tpl.stackable ? (opts.qty || 1) : 1 };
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
      if (this.state.inventory[i].id !== id) continue;
      const take = Math.min(rem, this.state.inventory[i].qty || 1);
      this.state.inventory[i].qty -= take; rem -= take;
      if (this.state.inventory[i].qty <= 0) this.state.inventory.splice(i, 1);
    }
    return true;
  }

  fmtItem(it) { return `${it.plus ? `+${it.plus} ` : ''}${it.name}${it.stackable && it.qty > 1 ? ` x${it.qty}` : ''}`; }
  canClassEquip(it) { return !it.classes || it.classes.includes(this.state.classId); }
  maxExps() { return 1; }
  getWingSpeedMult() { return this.state?.equipped?.wings?.wingSpeed || 1; }

  getEquipBonuses() {
    let hasarMin = 0, hasarMax = 0, def = 0, hasarPct = 0, hpFlat = 0, ddPct = 0;
    Object.values(this.state.equipped).forEach(it => {
      if (!it || !this.canClassEquip(it)) return;
      const pB = (it.plus || 0) * 6;
      if (it.maxDmg) { hasarMin += it.minDmg + pB; hasarMax += it.maxDmg + pB; }
      if (it.def) def += it.def + pB;
      if (it.hasarPct) hasarPct += it.hasarPct;
      if (it.absorb) ddPct += it.absorb;
      if (it.hpFlat) hpFlat += it.hpFlat;
    });
    return { hasarMin, hasarMax, def, hasarPct, hpFlat, ddPct: Math.min(0.7, ddPct) };
  }

  recalcStats(full = false) {
    if (!this.state) return;
    const eq = this.getEquipBonuses();
    this.state.maxHp = Math.round(150 + this.state.level * 11 + this.state.stats.vit * 4 + eq.hpFlat);
    this.state.maxMp = Math.round(60 + this.state.level * 4 + this.state.stats.ene * 3);
    if (full) { this.state.hp = this.state.maxHp; this.state.mp = this.state.maxMp; }
    else { this.state.hp = Math.min(this.state.hp, this.state.maxHp); this.state.mp = Math.min(this.state.mp, this.state.maxMp); }
  }

  getCombatProfile() {
    const eq = this.getEquipBonuses();
    const minD = Math.max(8, Math.round((12 + this.state.stats.str * 0.5 + eq.hasarMin) * (1 + eq.hasarPct)));
    const maxD = Math.max(minD + 4, Math.round((20 + this.state.stats.str * 0.65 + eq.hasarMax) * (1 + eq.hasarPct)));
    const def = Math.round(6 + this.state.stats.agi * 0.35 + eq.def);
    const sk = this.state.activeYetenek ? SKILLS_DB[this.state.activeYetenek] : null;
    return { minD, maxD, def, eq, sk };
  }

  addExp(amount) {
    if (this.state.level >= LEVEL_CAP) return;
    this.state.exp += amount;
    while (this.state.exp >= this.state.nextExp && this.state.level < LEVEL_CAP) {
      this.state.exp -= this.state.nextExp;
      this.state.level += 1;
      this.state.nextExp = Math.round(500 * Math.pow(1.11, this.state.level - 1));
      this.state.freePts += 5;
      this.recalcStats(true);
    }
  }

  addReport(kind, title, body, logs = []) {
    if (!this.state) return;
    this.state.reports.unshift({ id: Date.now() + Math.random(), kind, title, body, logs, createdAt: Date.now() });
    if (this.state.reports.length > 35) this.state.reports.pop();
    if (this.tab !== 'rapor') this.state.unreadReports++;
  }

  learnSkillFromBook(item, idxOrSlot) {
    const sk = SKILLS_DB[item?.skillId];
    if (!sk) return this.pushToast('Beceri tanımı bulunamadı.', 'warn');
    if (!sk.classes.includes(this.state.classId)) return this.pushToast('Bu beceri sınıfına uygun değil.', 'warn');
    if (this.state.level < sk.reqLv) return this.pushToast(`Bu beceri için Sv.${sk.reqLv} gerekli.`, 'warn');
    if (!this.state.learnedYeteneks.includes(sk.id)) this.state.learnedYeteneks.push(sk.id);
    this.state.activeYetenek = sk.id;
    const i = this.state.inventory.findIndex(x => x && x.uid === item.uid);
    if (i !== -1) this.state.inventory.splice(i, 1);
    else if (typeof idxOrSlot === 'number' && this.state.inventory[idxOrSlot]) this.state.inventory.splice(idxOrSlot, 1);
    this.recalcStats(false);
    this.closeModal();
    this.renderAll();
    this.save();
    this.pushToast(`Beceri öğrenildi: ${sk.name}`, 'ok');
  }

  openItemModal(item, source, idxOrSlot) {
    let btns = '';
    if (source === 'inv') {
      if (item.type === 'skillbook') btns += `<button class="g-btn gold-cta" id="itLearn">Öğren</button>`;
      if (item.type === 'afk_scroll') btns += `<button class="g-btn gold-cta" id="itUseAfk">Nöbete +15 dk</button>`;
      if (item.slot) btns += `<button class="g-btn gold-cta" id="itEq">Kuşan</button>`;
    }
    this.openModal(`<div class="m-head"><h3>${this.fmtItem(item)}</h3><button class="g-btn sm" id="mClose">Kapat</button></div><div class="muted">${item.desc || ''}</div><div class="divan-row">${btns}</div>`);
    document.getElementById('mClose').onclick = () => this.closeModal();
    const bLearn = document.getElementById('itLearn');
    if (bLearn) bLearn.onclick = () => this.learnSkillFromBook(item, idxOrSlot);
    const bAfk = document.getElementById('itUseAfk');
    if (bAfk) bAfk.onclick = () => { this.closeModal(); this.useAfkScroll(); };
    const bEq = document.getElementById('itEq');
    if (bEq) bEq.onclick = () => {
      if (!this.canClassEquip(item)) return this.pushToast('Sınıfına uygun değil.', 'warn');
      const sl = item.slot === 'ring' ? 'ring1' : item.slot;
      const prev = this.state.equipped[sl];
      this.state.equipped[sl] = item;
      this.state.inventory.splice(idxOrSlot, 1);
      if (prev) this.addItemToInv(prev);
      this.recalcStats(false); this.closeModal(); this.renderAll(); this.save();
    };
  }

  openBuildingModal(bId) {
    const b = BUILDINGS[bId];
    if (!b) return;
    const shopHtml = (b.shop || []).map(id => {
      const it = ITEMS_DB[id]; if (!it) return '';
      return `<div class="npc-shop-cell" data-buy="${id}"><div class="shop-text-ico">${this.getItemSym(it)}</div><div class="n-nm">${it.name}</div><div class="n-pr">${it.price.toLocaleString()}</div></div>`;
    }).join('');
    this.openModal(`<div class="m-head"><h3>${b.name}</h3><button class="g-btn sm" id="mClose">Kapat</button></div><div class="npc-shop-grid">${shopHtml}</div>`);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-buy]').forEach(el => el.onclick = () => {
      const it = ITEMS_DB[el.dataset.buy];
      if (!it || this.state.zen < it.price) return this.pushToast('Yetersiz Akçe.', 'warn');
      if (!this.addItemToInv(this.makeItem(it.id, { qty: 1 }))) return this.pushToast('Çanta dolu.', 'warn');
      this.state.zen -= it.price;
      this.renderAll(); this.save();
      this.pushToast(`${it.name} alındı.`, 'ok');
    });
  }

  openNpcQuestsModal() {
    const qp = this.state.questProg || { kills: 0, boss: 0, outpost: 0, caravan: 0, claimed: {} };
    const html = NPC_QUEST_DEFS.map(q => {
      const cur = qp[q.type] || 0;
      const done = Boolean(qp.claimed?.[q.id]);
      const ready = !done && cur >= q.goal;
      return `<div class="market-row"><div><strong>${q.npc} • ${q.title}</strong><div class="muted">${cur}/${q.goal} • ${q.rewardText}</div></div><button class="g-btn sm ${ready ? 'exc-btn' : ''}" data-cq="${q.id}" ${ready ? '' : 'disabled'}>${done ? 'Alındı' : 'Teslim'}</button></div>`;
    }).join('');
    this.openModal(`<div class="m-head"><h3>NPC Görevleri</h3><button class="g-btn sm" id="mClose">Kapat</button></div>${html}`);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.querySelectorAll('[data-cq]').forEach(btn => btn.onclick = () => this.claimNpcQuest(btn.dataset.cq));
  }

  claimNpcQuest(qId) {
    const q = NPC_QUEST_DEFS.find(x => x.id === qId);
    if (!q || this.state.questProg.claimed?.[qId]) return;
    this.state.questProg.claimed[qId] = true;
    this.state.zen += q.zen;
    if (q.rewardItem) this.addItemToInv(this.makeItem(q.rewardItem, { qty: q.rewardQty || 1 }));
    this.renderAll(); this.save(); this.openNpcQuestsModal();
  }

  openSettingsModal() {
    this.openModal(`
      <div class="m-head"><h3>Ayarlar &amp; Hediye Kodu</h3><button class="g-btn sm" id="mClose">Kapat</button></div>
      <div class="gift-inline-row"><input id="giftInp" placeholder="KOD" /><button class="g-btn gold-cta sm" id="giftBtn">Kullan</button></div>
      <div id="giftMsg" class="muted" style="font-size:10.5px;"></div>
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.getElementById('giftBtn').onclick = async () => {
      const code = (document.getElementById('giftInp').value || '').trim().toUpperCase();
      const msg = document.getElementById('giftMsg');
      if (!code) return;
      if (this.state.claimedGifts.includes(code)) { msg.textContent = 'Bu kod zaten kullanıldı.'; return; }
      const br = window.TelegramBridge?.claimGift ? await window.TelegramBridge.claimGift(code) : { ok: true };
      if (!br.ok && br.error === 'already_claimed') { msg.textContent = 'Bu kod daha önce kullanılmış.'; return; }
      this.state.claimedGifts.push(code);
      this.state.zen += 25000;
      this.save(); this.renderAll();
      msg.textContent = '25.000 Akçe eklendi.';
    };
  }

  openAdminModal() {
    this.openModal(`
      <div class="m-head"><h3>Admin Paneli</h3><button class="g-btn sm" id="mClose">Kapat</button></div>
      <div class="divan-row">
        <button class="g-btn sm gold-cta" id="adZen">+250k Akçe</button>
        <button class="g-btn sm" id="adOrb">Beceri Küresi</button>
        <button class="g-btn sm" id="adGold">Altın Akını</button>
        <button class="g-btn sm boss-cta" id="adBoss">Başbuğ Akını</button>
      </div>
    `);
    document.getElementById('mClose').onclick = () => this.closeModal();
    document.getElementById('adZen').onclick = () => { this.state.zen += 250000; this.save(); this.renderAll(); };
    document.getElementById('adOrb').onclick = () => { this.addItemToInv(this.makeItem('orb_twisting', { qty: 1 })); this.save(); this.renderAll(); };
    document.getElementById('adGold').onclick = () => {
      this.goldenInvasionMapIds = MAPS.filter(m => m.golden).map(m => m.id);
      this.invasionEndAt = Date.now() + 300000;
      this.notifyOnce(`golden_${Math.floor(Date.now() / 60000)}`, 'golden_spawn', 'Altın Akını Başladı', 'Tüm bölgelerde Altın Bosslar belirdi.');
      this.renderAll();
    };
    document.getElementById('adBoss').onclick = () => {
      this.bossEvent = { mapId: this.state.currentMapId, boss: { ...WORLD_HAN_AKIN[0], maxHp: WORLD_HAN_AKIN[0].hp }, endAt: Date.now() + 120000 };
      this.notifyOnce(`boss_${Math.floor(Date.now() / 60000)}`, 'boss_spawn', 'Başbuğ Belirdi', `${this.bossEvent.boss.name} saldırıya geçti.`);
      this.renderAll();
    };
  }

  useAfkScroll() {
    if (!this.consumeInvQty('afk_scroll', 1)) return this.pushToast('Nöbet Tomarı yok.', 'warn');
    this.state.afk.budgetMin = Math.min(120, (this.state.afk.budgetMin || 0) + 15);
    this.renderAll(); this.save();
  }

  toggleAfkMode() {
    if (this.state.afk.active) {
      this.processOfflineAfk(Math.max(1, Math.floor((Date.now() - this.state.afk.lastTs) / 60000)));
      this.state.afk.active = false;
    } else {
      if ((this.state.afk.budgetMin || 0) <= 0) return this.pushToast('Önce Nöbet Tomarı yükle.', 'warn');
      this.state.afk.active = true;
      this.state.afk.lastTs = Date.now();
    }
    this.renderAll(); this.save();
  }

  processOfflineAfk(forcedMin = null) {
    if (!this.state?.afk?.active && forcedMin === null) return;
    const min = forcedMin ?? Math.floor((Date.now() - this.state.afk.lastTs) / 60000);
    if (min < 1) return;
    const used = Math.min(min, this.state.afk.budgetMin || 0, 60);
    if (used <= 0) return;
    this.state.afk.budgetMin -= used;
    this.state.afk.lastTs = Date.now();
    const expGain = used * 450;
    const zenGain = used * 600;
    this.addExp(expGain);
    this.state.zen += zenGain;
    const died = this.getInvQty('pot_hp') <= 0 && Math.random() < 0.25;
    if (died) {
      this.state.currentMapId = 'valeria_1';
      this.state.afk.active = false;
      this.addReport('flee', 'Nöbet Düştü', `${used} dk sonunda iksir bitti, Ötüken'e dönüldü.`);
      this.notifyOnce(`afk_death_${this.state.id}_${Math.floor(Date.now() / 60000)}`, 'afk_death', 'Nöbet Düştü', 'AFK esnasında iksir bitti ve Ötüken\'e döndün.');
    } else {
      this.addReport('golden', 'Nöbet Tamamlandı', `${used} dk • +${expGain} TP • +${zenGain} Akçe`);
      this.notifyOnce(`afk_done_${this.state.id}_${Math.floor(Date.now() / 60000)}`, 'afk_done', 'Nöbet Bitti', `${used} dk nöbet tamamlandı.`);
    }
  }

  startExpedition(mapId) {
    const mp = MAPS.find(m => m.id === mapId) || MAPS.find(m => m.isTown);
    if (!mp || mp.isMarket || this.state.expeditions.length >= this.maxExps()) return;
    const m = mp.mobs?.[0] || { name: 'Kule Muhafızı', hp: 500, atk: 20, def: 5, exp: 300, zen: 200 };
    this.state.expeditions.push({ id: `exp_${Date.now()}`, mapId: mp.id, mapName: mp.name, kills: 0, targetKills: 5, totalExp: 0, totalZen: 0, mob: { ...m, maxHp: m.hp }, logs: [`${mp.name} seferine çıkıldı.`] });
    this.renderAll(); this.save();
  }

  tick() {
    if (!this.state) return;
    const now = Date.now();
    if (this.goldenInvasionMapIds.length && now >= this.invasionEndAt) this.goldenInvasionMapIds = [];
    if (this.bossEvent && now >= this.bossEvent.endAt) this.bossEvent = null;

    for (let i = this.state.expeditions.length - 1; i >= 0; i--) {
      const e = this.state.expeditions[i];
      const prof = this.getCombatProfile();
      const dmg = Math.max(5, Math.round((prof.minD + prof.maxD) / 2 - (e.mob.def || 0) * 0.4));
      e.mob.hp = Math.max(0, e.mob.hp - dmg);
      e.logs.push(`${e.mob.name} -> -${dmg} hasar`);
      if (e.mob.hp <= 0) {
        e.kills += 1;
        e.totalExp += e.mob.exp || 150;
        e.totalZen += e.mob.zen || 120;
        this.addExp(e.mob.exp || 150);
        this.state.zen += e.mob.zen || 120;
        if (e.kills >= e.targetKills) {
          this.state.expeditions.splice(i, 1);
          this.addReport('win', `${e.mapName} Tamamlandı`, `+${e.totalExp} TP • +${e.totalZen} Akçe`, e.logs);
          this.notifyOnce(`exp_${e.id}`, 'afk_done', 'Sefer Tamamlandı', `${e.mapName} seferi bitti.`);
        } else {
          e.mob.hp = e.mob.maxHp;
        }
      }
    }
    this.renderAll();
  }

  bindEvents() {
    document.getElementById('csCreateBtn').onclick = () => {
      if (this.account.characters.length >= 4) return;
      const nm = document.getElementById('csNewName').value.trim() || 'BörüHan';
      const ch = this.makeFreshChar(nm, this.selectedCreateCls);
      this.account.characters.push(ch);
      this.save(); this.enterCharacter(ch.id);
    };
    document.getElementById('btnCharSwitch').onclick = () => this.renderCharScreen();
    document.getElementById('btnSettings').onclick = () => this.openSettingsModal();
    document.getElementById('btnAdmin').onclick = () => { if (window.__IS_ADMIN_USER) this.openAdminModal(); };
    document.getElementById('btnNewExp').onclick = () => this.startExpedition(this.state.currentMapId);
    document.querySelectorAll('.bldg-pin').forEach(p => p.onclick = () => this.openBuildingModal(p.dataset.bldg));
    document.querySelectorAll('[data-htab]').forEach(t => t.onclick = () => {
      this.heroSubTab = t.dataset.htab;
      document.getElementById('hPane_gear').classList.toggle('hidden', this.heroSubTab !== 'gear');
      document.getElementById('hPane_stats').classList.toggle('hidden', this.heroSubTab !== 'stats');
      this.renderAll();
    });
    document.querySelectorAll('[data-ktab]').forEach(t => t.onclick = () => {
      this.koySubTab = t.dataset.ktab;
      document.getElementById('kPane_hq').classList.toggle('hidden', this.koySubTab !== 'hq');
      document.getElementById('kPane_world').classList.toggle('hidden', this.koySubTab !== 'world');
      this.renderAll();
    });
    document.querySelectorAll('.nav-tab').forEach(b => b.onclick = () => {
      const tab = b.dataset.tab;
      if (tab === 'divan') return;
      this.tab = tab;
      ['tabSefer', 'tabKoy', 'tabKahraman'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', id !== `tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`));
      this.renderAll();
    });
  }

  openModal(html) { document.getElementById('modalBox').innerHTML = html; document.getElementById('modalBg').classList.remove('hidden'); }
  closeModal() { document.getElementById('modalBg').classList.add('hidden'); }
  pushToast(msg, kind = 'ok') {
    const host = document.getElementById('toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'rpg-toast' + (kind === 'warn' ? ' warn' : '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.remove(), 2400);
  }

  renderAll() {
    if (!this.state) return;
    const cls = CLASSES[this.state.classId] || CLASSES.DK;
    const curMp = MAPS.find(m => m.id === this.state.currentMapId) || MAPS[2];
    document.getElementById('hdrName').textContent = this.state.name;
    document.getElementById('hdrLoc').textContent = curMp.name;
    document.getElementById('hdrClassLv').textContent = `${cls.name} • Sv.${this.state.level}`;
    document.getElementById('hdrZen').textContent = `${this.state.zen.toLocaleString()} Akçe`;
    document.getElementById('hpTxt').textContent = `${this.state.hp}/${this.state.maxHp}`;
    document.getElementById('mpTxt').textContent = `${this.state.mp}/${this.state.maxMp}`;
    document.getElementById('expTxt').textContent = `TP ${Math.round((this.state.exp / Math.max(1, this.state.nextExp)) * 100)}% • Sv.${this.state.level}`;

    document.getElementById('afkPanelWrap').innerHTML = `<div class="ornate-panel"><div class="panel-head"><span>Nöbet</span><small>${this.state.afk.budgetMin || 0} dk</small></div><div class="divan-row"><button class="g-btn sm gold-cta" id="btnUseAfk">+15 dk (${this.getInvQty('afk_scroll')})</button><button class="g-btn sm cyan" id="btnTogAfk">${this.state.afk.active ? 'Bitir' : 'Başlat'}</button></div></div>`;
    document.getElementById('btnUseAfk').onclick = () => this.useAfkScroll();
    document.getElementById('btnTogAfk').onclick = () => this.toggleAfkMode();

    document.getElementById('activeExpList').innerHTML = this.state.expeditions.map(e => `<div class="exp-item-card">${this.renderMobDescBox(e.mob)}<div class="muted">${e.kills}/${e.targetKills} • +${e.totalZen} Akçe</div></div>`).join('') || '<div class="muted">Aktif sefer yok.</div>';
    document.getElementById('recentReports').innerHTML = this.state.reports.slice(0, 5).map(r => `<div class="rep-compact-item"><div class="rep-compact-top"><span>${r.title}</span></div><div class="rep-compact-body">${r.body}</div></div>`).join('') || '<div class="muted">Rapor yok.</div>';

    document.getElementById('invCnt').textContent = this.state.inventory.length;
    document.getElementById('muInvGrid').innerHTML = Array.from({ length: 40 }, (_, i) => {
      const it = this.state.inventory[i];
      return it ? `<div class="inv-cell has-it" data-invi="${i}">${this.renderItemTile(it)}</div>` : '<div class="inv-cell"></div>';
    }).join('');
    document.querySelectorAll('[data-invi]').forEach(el => el.onclick = () => this.openItemModal(this.state.inventory[Number(el.dataset.invi)], 'inv', Number(el.dataset.invi)));

    const usable = this.state.learnedYeteneks.map(id => SKILLS_DB[id]).filter(Boolean);
    document.getElementById('skillListCol').innerHTML = usable.map(s => `<div class="skill-item ${this.state.activeYetenek === s.id ? 'active' : ''}">${s.name}</div>`).join('') || '<div class="muted">Öğrenilmiş beceri yok.</div>';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.muApp = new IdleCommanderV5();
});
