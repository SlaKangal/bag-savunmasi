// ================= GÜNÜN BAĞI =================
// Tarihten üretilen günlük bölüm: aynı gün herkese aynı dalgalar gelir. Yıldız toplamını etkilemez; puan, seri ve paylaşım vardır.
const GUN_URL = 'https://slakangal.github.io/bag-savunmasi/';
const gunKey = d => { d = d || new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const gunAd = k => { const [y, a, g0] = k.split('-').map(Number); return `${g0} ${['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'][a - 1]}`; };
const GTEMA = [
  { k: 'bit', ad: 'Bit istilası', sub: 'Bugün yalnızca yaprak biti var ama çok kalabalıklar.' },
  { k: 'yagmur', ad: 'Sağanak günü', sub: 'Yağmur geliyor. Damla işaretli sıraları önceden koru.' },
  { k: 'kulleme', ad: 'Sıcak rüzgâr', sub: 'Külleme ve sıcak bir arada. Kükürdü ne zaman kapatacaksın?' },
  { k: 'karisik', ad: 'Karışık gün', sub: 'Bit, mildiyö ve külleme aynı anda. Her sıraya doğru aracı seç.' }
];
const GKURAL = [
  { k: 'yok', ad: 'Pamuk izinli', sub: 'Bugün kaçan biti yakalayan yok.' }, { k: 'bereket', ad: 'Bereket', sub: 'Altın yapraklar 35 emek veriyor.' }, { k: 'hizli', ad: 'Aceleci bitler', sub: 'Yaprak bitleri daha hızlı yürüyor.' },
  { k: 'indirim', ad: 'Usta günü', sub: 'Araç geliştirmek yarı fiyatına.' }, { k: 'kit', ad: 'Kıt başlangıç', sub: '150 emekle başlıyorsun.' }
];
function gunBolumu(key) {
  let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619); let a = (h >>> 0) % 2147483646 + 1; const R = () => (a = a * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) R();
  // art arda iki gün aynı tema gelmesin: tema gün sayısına göre döner, kural rastgele seçilir
  const gs = Math.floor(Date.UTC(...key.split('-').map((v, i) => i === 1 ? v - 1 : +v)) / 864e5), tema = GTEMA[(gs + Math.floor(gs / 4)) % 4], kural = GKURAL[Math.floor(R() * GKURAL.length)], P = [], son = [-1, -1];
  const sira = (iz) => { let r, n = 0; do r = iz ? iz[Math.floor(R() * iz.length)] : Math.floor(R() * 5); while (!iz && son.includes(r) && n++ < 9); son.shift(); son.push(r); return r; };
  const dalga = (type, t0, t1, n, o) => { for (let i = 0; i < n; i++) P.push(Object.assign({ t: +(t0 + (t1 - t0) * (i + R() * 0.6) / n).toFixed(1), type, r: sira(o && o.iz) }, type === 'aphid' && kural.k === 'hizli' ? { hiz: 1.35 } : {}, o && o.big && i % o.big === o.big - 1 ? { big: true } : {})); };
  const gun = (t, text, sub, weather, temp, o) => P.push(Object.assign({ t, ev: 'day', text, sub, weather, temp }, o)), tah = (t, text, sub, o) => P.push(Object.assign({ t, ev: 'fore', text, sub }, o)), risk = n => { const q = [0, 1, 2, 3, 4]; for (let i = 4; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } return q.slice(0, n).sort(); };
  let cards, onceden = false;
  if (tema.k === 'bit') { cards = ['kompost', 'ladybug', 'kurek']; gun(0, 'Sabah', tema.ad + '. ' + tema.sub, 'güneşli', 22); dalga('aphid', 14, 60, 9); tah(66, 'Kalabalık geliyor', 'İkinci dalga daha büyük. Araçlarını geliştir.'); dalga('aphid', 72, 112, 30, { big: 3 }); gun(116, 'Son dalga', 'Hepsi birden geliyor!', 'güneşli', 23, { fin: true }); dalga('aphid', 118, 152, 50, { big: 2 }); }
  if (tema.k === 'yagmur') { onceden = true; cards = ['kompost', 'ladybug', 'bordo', 'kurek']; const a1 = risk(2), a2 = risk(3); gun(0, 'Sabah', tema.ad + '. ' + tema.sub, 'güneşli', 17); dalga('aphid', 14, 48, 4); tah(18, 'Tahmin: yağmur', 'Damla işaretli sıralara yağmurdan önce bordo kur.', { risk: a1 }); gun(56, 'Yağmur', 'Yağmurda ilaç işlemez.', 'yağmurlu', 14); a1.forEach(r => dalga('mildew', 59, 86, 4, { iz: [r] })); dalga('aphid', 62, 88, 5); gun(92, 'Güneş açtı', 'Sıradaki yağmura hazırlan.', 'güneşli', 17); tah(98, 'Tahmin: sağanak', 'Bu kez üç sıra risk altında.', { risk: a2 }); dalga('aphid', 98, 130, 8, { big: 4 }); gun(138, 'Sağanak', 'Korunan sıralarda mildiyö zayıf.', 'yağmurlu', 13); a2.forEach(r => dalga('mildew', 141, 168, 6, { iz: [r] })); dalga('aphid', 144, 172, 12, { big: 3 }); gun(176, 'Gökkuşağı', 'Kalanları temizle.', 'güneşli', 18, { fin: true }); P.push({ t: 179, type: 'aphid', r: sira() }); }
  if (tema.k === 'kulleme') { cards = ['kompost', 'ladybug', 'kukurt', 'kurek']; const k3 = risk(3), k2 = k3.slice(0, 2); gun(0, 'Sabah', tema.ad + '. ' + tema.sub, 'güneşli', 27); dalga('kulleme', 24, 60, 4, { iz: k2 }); dalga('aphid', 14, 58, 4); tah(56, 'Tahmin: sıcak dalga', '32°C üstünde kükürt yaprağı yakar.'); gun(66, 'Sıcak dalga', 'Kükürdü kapatmayı düşün.', 'sıcak', 33); P.push({ t: 80, ev: 'temp', temp: 36 }, { t: 98, ev: 'temp', temp: 33 }); dalga('kulleme', 70, 104, 5, { iz: k2 }); dalga('aphid', 72, 104, 4); gun(110, 'Serinledi', 'Kükürdü yeniden aç.', 'güneşli', 27, { fin: true }); dalga('kulleme', 113, 146, 9, { iz: k3 }); dalga('aphid', 115, 148, 9, { big: 4 }); }
  if (tema.k === 'karisik') { cards = ['kompost', 'ladybug', 'bordo', 'kukurt', 'kurek']; gun(0, 'Sabah', tema.ad + '. ' + tema.sub, 'nemli', 23); const z = Math.floor(R() * 5), m = [z], u = [(z + 2) % 5], m2 = [z, (z + 4) % 5], u2 = [(z + 2) % 5, (z + 3) % 5]; dalga('aphid', 14, 58, 5); dalga('kulleme', 30, 62, 2, { iz: u }); dalga('mildew', 42, 66, 2, { iz: m }); tah(70, 'İkinci dalga yolda', 'Mildiyö ve külleme çoğunlukla aynı sıralardan gelir.'); dalga('aphid', 78, 112, 6); dalga('mildew', 80, 112, 4, { iz: m2 }); dalga('kulleme', 82, 112, 4, { iz: u2 }); gun(116, 'Son dalga', 'Üçü birden!', 'nemli', 24, { fin: true }); dalga('aphid', 118, 150, 10, { big: 4 }); dalga('mildew', 120, 146, 5, { iz: m2 }); dalga('kulleme', 122, 148, 5, { iz: u2 }); }
  return { name: 'Günün Bağı', emek: kural.k === 'kit' ? 150 : 200, skyEarly: { until: 45, every: 6 }, skyStart: 3, sky: { default: 9 }, hatchDelay: 12, cards, onceden, plan: P, gun: { key, tema, kural } };
}
const gunAcik = () => unlockAll() || store.get('best1', 0) >= 1;
function gunBasla() { goFull(); LEVELS[5] = gunBolumu(gunKey()); newState(5); const k = LEVELS[5].gun.kural; S.paused = false; closeOv(); S.gunNot = { t: 0 }; showTip(`Bugünün kuralı: ${k.ad}. ${k.sub}`, 'low', 'dede'); const s0 = S; setTimeout(() => { if (S === s0) hideTip(); }, 7000); }
function gunKur() { const k = LEVELS[5].gun.kural.k; S.tut = 99; if (k === 'yok') S.tavuk = null; if (k === 'bereket') S.yv = 35; if (k === 'indirim') S.gelInd = 0.5; S.hvK = []; }
function gunTick() { const T = S.plan[S.plan.length - 1].t + 12, i = Math.min(4, Math.floor(S.gt / T * 5)); S.hvK[i] = Math.min(S.hvK[i] == null ? 100 : S.hvK[i], S.harvest); }
const gunEkon = () => Math.min(250, Math.floor((S.emek + (S.gelH || 0)) / 4)); // geliştirmeye harcanan emek de sayılır, yani geliştirmek puan kaybettirmez
function gunPuan(win) { const hv = Math.max(0, Math.round(S.harvest)); return win ? hv * 10 + S.killed * 5 + gunEkon() : S.killed * 5; }
function gunMetin(k, r) { return `Bağ Savunması · Günün Bağı\n${gunAd(k)}: ${r.tema} + ${r.kural}\n${r.iz.map(h => h >= 95 ? '🟪' : h >= 85 ? '🟩' : h >= 70 ? '🟨' : '🟥').join('')} ${r.win ? '%' + r.hv + ' hasat' : 'tamamlanamadı'}\n${r.puan} puan${r.seri > 1 ? ' · ' + r.seri + ' gün üst üste' : ''}\n${GUN_URL}`; }
async function gunPaylas(btn, metin) {
  try { if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text: metin }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(metin); btn.textContent = 'Kopyalandı'; } catch (e) { const a = document.createElement('textarea'); a.value = metin; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} a.remove(); btn.textContent = ok ? 'Kopyalandı' : 'Kopyalanamadı'; }
  setTimeout(() => { if (btn.isConnected) btn.textContent = 'Sonucu paylaş'; }, 1800);
}
function endScreen5() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), G = LEVELS[5].gun, puan = gunPuan(win), eski = store.get('gun_' + G.key, null), lb = S.lossBy || {}, iz = [0, 1, 2, 3, 4].map(i => S.hvK[i] == null ? (win ? S.harvest : 0) : S.hvK[i]);
  // seri: bölümü kazandığın ardışık günler
  let sr = store.get('gunSeri', { son: '', n: 0 }); if (win && sr.son !== G.key) { const d = new Date(G.key + 'T12:00:00'); d.setDate(d.getDate() - 1); sr = { son: G.key, n: sr.son === gunKey(d) ? sr.n + 1 : 1 }; store.set('gunSeri', sr); }
  const r = { puan, hv, win, iz: iz.map(x => Math.round(x)), tema: G.tema.ad, kural: G.kural.ad, seri: sr.son === G.key ? sr.n : 0 }, rekor = !eski || puan > eski.puan; if (rekor) store.set('gun_' + G.key, r);
  const kayip = [['yaprak biti', lb.aphid || 0, 'Yaprak biti gelen sıralara uğur böceği koy, kalabalıkta evi geliştir.'], ['mildiyö', lb.mildew || 0, LEVELS[5].onceden ? 'Damla işaretli sıralara yağmur başlamadan bordo kur.' : 'Mildiyö gelen sıraya bordo koy; kükürt ona işlemez.'], ['külleme', lb.kulleme || 0, 'Külleme gelen sıraya kükürt koy, sıcak geçince açmayı unutma.'], ['kükürt yanığı', S.lossBurn || 0, '32°C üstünde kükürt makinesine dokunup kapat.']].sort((x, y) => y[1] - x[1]);
  const iyi = S.gelN ? `${S.gelN} aracı geliştirdin ve ${S.killed} zararlıyı durdurdun.` : S.killed ? `${S.killed} zararlıyı bağa ulaşmadan durdurdun.` : 'Bugünün bağını gördün; ikinci denemede hazırlıklısın.';
  sonuc({ id: 5, win, hv, stars: win ? (hv >= 88 ? 3 : hv >= 80 ? 2 : 1) : 0, prev: 0, title: win ? `${puan} puan` : 'Bu kez olmadı', alt: `${gunAd(G.key)} · ${G.tema.ad} · ${G.kural.ad}`, iyi, sonra: kayip[0][1] > 3 ? kayip[0][2] : S.gelN ? 'Hasadı hiç kayıpsız bitirip rekorunu geç.' : 'Biriken emekle araçlarını geliştirmeyi dene.',
    odul: `${eski ? `<span class="odl${rekor ? '' : ' s'}">${rekor ? 'Yeni rekorun!' : `Bugünkü rekorun: ${eski.puan}`}</span>` : ''}${r.seri > 1 ? `<span class="odl">${r.seri} gün üst üste</span>` : ''}<button class="lnk" id="gunPay">Sonucu paylaş</button>`,
    analiz: `<div class="stat"><div><b>%${hv}</b><span>hasat (×10)</span></div><div><b>${S.killed}</b><span>durdurulan zararlı (×5)</span></div><div><b>+${win ? gunEkon() : 0}</b><span>emek puanı (kalan + geliştirme)</span></div><div><b>${S.gelN || 0}</b><span>geliştirme</span></div></div><div class="facts"><div>Kayıplar: ${kayip.filter(k => k[1] > 0.5).map(k => `${k[0]} %${Math.round(k[1])}`).join(', ') || 'yok, tertemiz bir gün'}.</div><div>Günün Bağı her gece yarısı yenilenir. Aynı gün herkese aynı dalgalar gelir.</div></div>` });
  $('#gunPay').onclick = e => { e.stopPropagation(); gunPaylas(e.currentTarget, gunMetin(G.key, rekor ? r : eski)); };
}
function gunKart() { // haritadaki düğme
  const e = $('#gun'); if (!e) return; const k = gunKey(), r = store.get('gun_' + k, null), b = gunBolumu(k).gun;
  if (!gunAcik()) { e.disabled = true; e.innerHTML = '<b>Günün Bağı</b><span>İlk gece\'yi geçince açılır</span>'; return; }
  e.innerHTML = `<b>Günün Bağı</b><span>${r ? (r.win ? `Bugün: ${r.puan} puan` : 'Bugün bir daha dene') : b.tema.ad + ' · ' + b.kural.ad}</span>`; e.onclick = () => { ac(); SFX.drum(); gunBasla(); };
}
