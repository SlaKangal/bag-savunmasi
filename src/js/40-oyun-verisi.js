// ================= OYUN VERİSİ =================
const CARDS = [
  { k: 'kompost', n: 'Kompost', cost: 50, cd: 6, hp: 200, desc: 'Toprağı besler, düzenli emek üretir.' },
  { k: 'ladybug', n: 'Uğur böceği', cost: 100, cd: 7, hp: 260, desc: 'Yaprak bitlerine uğur böceği salar. Güveye ve mantara etkisiz.' },
  { k: 'trap', n: 'Feromon tuzağı', cost: 25, cd: 6, hp: 300, desc: 'Erkek güveleri çeker ve sayar. Uçuşun yoğunluğunu gösterir.' },
  { k: 'bordo', n: 'Bordo bulamacı', cost: 75, cd: 5, hp: 220, desc: 'Bakırlı ilaç: önündeki 3 karede mildiyöyü yok eder.' },
  { k: 'kukurt', n: 'Kükürt', cost: 75, cd: 8, hp: 220, desc: 'Önündeki 3 karede küllemeyi yok eder. 32°C üstünde yaprağı yakar; dokunarak kapatıp açabilirsin.' },
  { k: 'bt', n: 'Bt (biyolojik)', cost: 75, cd: 0, desc: 'Hazırlanması 20 sn sürer. Hazır olunca bağa dokun: yalnızca açıktaki tırtılları öldürür.' },
  { k: 'ilac', n: 'Geniş spektrum ilaç', cost: 25, cd: 20, desc: '3×3 alandaki tüm böcekleri öldürür. Faydalı böcekler de ölür, direnç ve kalıntı artar.' },
  { k: 'korkuluk', n: 'Korkuluk', cost: 50, cd: 8, hp: 240, desc: 'Kendi sırasını ve komşu sıraları kuşlardan korur. Kuşlar zamanla alışır.' },
  { k: 'ag', n: 'Kuş ağı', cost: 125, cd: 6, desc: 'Bir sıranın asmalarını kalıcı olarak kapatır.' },
  { k: 'kurek', n: 'Kürek', cost: 0, cd: 0, desc: 'Bir birimi kaldırır.' }
];
const PEST = {
  aphid: { hp: 95, spd: 16, dps: 18, harm: 4, n: 'Yaprak biti' },
  moth: { hp: 30, spd: 36, dps: 0, harm: 6, n: 'Salkım güvesi' },
  mildew: { hp: 300, spd: 12, dps: 14, harm: 10, n: 'Mildiyö' },
  kulleme: { hp: 240, spd: 13, dps: 12, harm: 8, n: 'Külleme' }
};
const shown = () => CARDS.filter(c => S.avail.includes(c.k)), slotOf = k => shown().findIndex(c => c.k === k);
let S; const THR = 1.5, THRs = '1,5', BT_PREP = 20; let BT_LIFE = 15;
// Kısa seviyeler: newState(6, 1) → LEVELS[61]. alt yoksa ya da 3 ise bölümün tamamı oynanır.
const bolumV = (l, a) => LEVELS[a && a < 3 ? l * 10 + a : l];
function newState(level, alt) {
  level = level || 2;
  S = { level, alt: alt || 0, dayLabel: '', t: 0, corpses: [], rowDmg: [0, 0, 0, 0, 0], wxv: null, gt: 0, emek: 150, units: [], pests: [], shots: [], sprays: [], tokens: [], parts: [], fx: [], harvest: 100, res: 0, residue: 0, killedGood: 0, ilacUsed: 0, sel: null, cd: {}, skyT: 4, plan: [], pi: 0, banner: null, weather: 'güneşli', day: 1, state: 'play', tut: store.get('tut', 0) ? 99 : 0, caught: 0, killed: 0, paused: false, shake: 0, hover: null, endT: 0, nightOn: false, nightA: 0, nightQ: [], nightCount: 0, nightN: 0, eggs: [0, 0, 0, 0, 0], hatchAt: null, hatchF: 0, larvae: [], flights: [], btFx: 0, btUsed: 0, larvaKilled: 0, btPrep: null, btReady: false, btPrepAt: null, btLife: 0, btSpoiled: 0 };
  CARDS.forEach(c => S.cd[c.k] = 0);
  const LV = bolumV(level, alt);
  S.avail = LV.cards === 'all' ? CARDS.map(c => c.k) : LV.cards.slice(); S.emek = LV.emek; S.skyT = LV.skyStart;
  if (level === 3 || level === 4 || level === 6) S.tut = 99;
  S.kus = []; S.ag = [0, 0, 0, 0, 0];
  S.koru = [false, false, false, false, false]; S.risk = null; S.riskI = 0;
  if (level !== 1) S.tavuk = { st: 'bekle', r: 2, x: 0 }; // Pamuk: duvarda bekler, bağa ulaşan ilk böceğin sırasını temizler
  if (level === 1) { S.tut = 99; S.emek = window.__l1emek || LV.emek; S.l1 = { t0: 0, step: 0, firstOpen: null, btAt: null, endAt: null, prepAt: null, infoAt: null, morningAt: null, thrAt: null }; }
  if (level === 6 && alt === 2) { const a = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5); S.kusSev = a.slice(0, 3); } // sürüler hep bu üç sıraya gelir
  if (level === 5) gunKur();
  buildPlan();
}
function buildPlan() {
  const LV = bolumV(S.level, S.alt), P = [];
  const pick = n => {
    if (typeof n === 'number') return n;
    if (n.choice) { let r = Math.random(), o = n.choice[n.choice.length - 1]; for (const c of n.choice) { if (r < c.p) { o = c; break; } r -= c.p; } return pick(o); }
    const [a, b] = n.range; return a + Math.floor(Math.random() * (b - a + 1));
  };
  const times = t => typeof t === 'number' ? [t] : Array.isArray(t) ? t : Array.from({ length: t.count }, (_, i) => t.from + i * t.step);
  for (const e of LV.plan) {
    if (e.ev === 'night') { const forced = S.level === 1 && window.__forceN; P.push({ t: e.t, ev: 'night', n: forced ? (e.n.choice && Math.random(), forced) : pick(e.n) }); continue; }
    if (e.ev) { P.push({ t: e.t, ev: e.ev, text: e.text, sub: e.sub, weather: e.weather, fin: e.fin, temp: e.temp, risk: e.risk }); continue; }
    const ts = (S.level === 1 && e.type === 'aphid' && window.__l1aphids) || times(e.t);
    ts.forEach((t, i) => { const x = { t, type: e.type, r: e.r == null ? -1 : e.r }; if (e.risk) x.risk = true; if (e.hiz) x.hiz = e.hiz; if (e.big === true) x.big = true; if (e.fast) x.fast = true; if (e.big && e.big !== true) x.big = Array.isArray(e.big) ? e.big.includes(t) : i % e.big.every === e.big.offset; P.push(x); });
  }
  P.sort((a, b) => a.t - b.t); S.plan = P;
}
const unitAt = (c, r) => S.units.find(u => u.c === c && u.r === r);

