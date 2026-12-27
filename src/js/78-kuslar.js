// ================= SIĞIRCIKLAR (6. bölüm: Sığırcık sürüsü) =================
// Sürü araçların üstünden uçup doğrudan salkıma konar. Dokununca ürker: ilkinde başka sıraya geçer, ikincisinde gider.
// Korkuluk kendi sırasını ve komşu sıraları korur ama kuşlar 3 kez sonra alışır (parlak bant sıfırlar). Ağ bir sırayı kalıcı kapatır.
const KUS = { gel: 5.2, gec: 1.5, gaga: 9, zarar: 0.8, konma: 92, yakin: 300, soluk: 1.8 }, ALIS = 3;
const alisSinir = u => S.alt === 2 ? (u.sv ? 2 : 1) : u.sv ? 4 : ALIS; // 5-2'de kuşlar korkuluğu zaten tanıyor
const korkulukVar = r => S.units.find(u => u.k === 'korkuluk' && !u.dead && Math.abs(u.r - r) <= 1 && (u.alis || 0) < alisSinir(u));
function kusGel(r) {
  if (r == null || r < 0) { const dolu = S.kus.filter(k => k.st !== 'kac').map(k => k.r), tum = S.kusSev || [0, 1, 2, 3, 4], a = tum.filter(i => !dolu.includes(i)); r = a.length ? a[Math.floor(Math.random() * a.length)] : tum[Math.floor(Math.random() * tum.length)]; }
  S.kus.push({ r, r0: r, st: 'gel', t: 0, x: W + 60, h: 2.2, kez: 0, ph: Math.random() * 6 }); S.kusN = (S.kusN || 0) + 1; SFX.kus();
}
function kusKac(k, neden) { k.st = 'kac'; k.t = 0; k.r0 = k.r; k.x0 = k.x; SFX.kanat(); if (neden) S.fx.push({ x: 230, y: Math.max(130, rowY(k.r) - 10), t: 1.7, text: neden, c: '#2f7a4c' }); }
function kusGecis(k) { // ürken sürü: korumasız en yakın sıraya geçer, yoksa gider
  const a = [0, 1, 2, 3, 4].filter(r => r !== k.r && !S.ag[r] && !korkulukVar(r) && !S.kus.some(q => q !== k && q.r === r && q.st !== 'kac')).sort((x, y) => Math.abs(x - k.r) - Math.abs(y - k.r));
  if (k.kez >= 2 || !a.length) { S.kusKov = (S.kusKov || 0) + 1; kusKac(k, 'Kovaladın!'); return; }
  k.r0 = k.r; k.r = a[0]; k.st = 'gec'; k.t = 0; k.x0 = k.x; k.h0 = k.h; SFX.kanat(); S.fx.push({ x: 230, y: Math.max(130, rowY(k.r) - 10), t: 1.6, text: 'Bu sıraya geçiyorlar!', c: '#e09a12' });
}
function kusVar(k) { // sıraya varış: ağ ve korkuluk burada işler
  if (S.ag[k.r]) { S.agTut = (S.agTut || 0) + 1; kusKac(k, 'Ağ korudu'); return; }
  const u = korkulukVar(k.r);
  if (u) { u.alis = (u.alis || 0) + 1; u.sal = S.t; S.korTut = (S.korTut || 0) + 1; const kal = alisSinir(u) - u.alis; kusKac(k, kal ? 'Korkuluk ürküttü' : ''); if (!kal) S.fx.push({ x: u.x, y: Math.max(130, u.y - 30), t: 2.6, text: 'Kuşlar bu korkuluğa alıştı', c: '#b0452f' }); return; }
  k.st = 'gaga'; k.t = 0; k.x = KUS.konma; k.h = 0.95;
}
function kusTick(dt) {
  for (const k of S.kus) {
    k.t += dt;
    if (k.st === 'gel') { const q = Math.min(1, k.t / KUS.gel); k.x = W + 60 + (KUS.konma - W - 60) * q; k.h = 2.2 - 1.25 * Math.pow(q, 3) + 0.12 * Math.sin(k.t * 2.2); if (q >= 1) kusVar(k); }
    else if (k.st === 'gec') { const q = Math.min(1, k.t / KUS.gec); k.x = k.x0 + (KUS.konma - k.x0) * q; k.h = k.h0 + (0.95 - k.h0) * q + Math.sin(q * Math.PI) * 0.8; if (q >= 1) kusVar(k); }
    else if (k.st === 'gaga') {
      const z = KUS.zarar * dt; S.harvest -= z; S.rowDmg[k.r] += z; S.lossBy = S.lossBy || {}; S.lossBy.kus = (S.lossBy.kus || 0) + z; S.lossPest = (S.lossPest || 0) + z; if (Math.random() < dt * 5) SFX.munch(); if (Math.random() < dt * 4) burst(60 + Math.random() * 70, rowY(k.r), 2, '#7b3a8a');
      if (k.t > KUS.gaga) kusKac(k);
    } else if (k.st === 'kac') { k.x = k.x0 + k.t * 260; k.h += dt * 1.5; if (k.t > 1.8) k.bit = true; }
  }
  if (S.kus.some(k => k.bit)) S.kus = S.kus.filter(k => !k.bit);
}
const kusYer = k => { const e = k.st === 'gec' ? Math.min(1, k.t / KUS.gec) : 1, a = R3 ? R3.zRow(k.r0) : rowY(k.r0), b = R3 ? R3.zRow(k.r) : rowY(k.r); return R3 ? R3.proj(R3.wx(k.x), k.h, a + (b - a) * e) : { x: k.x, y: a + (b - a) * e - 14 - (k.h - 0.95) * 34 }; };
function kusDokun(q) {
  let en = null, ed = 54; for (const k of S.kus) if (k.st !== 'kac' && k.x < W - 40) { const y = kusYer(k), d = Math.hypot(y.x - q.x, y.y - q.y); if (d < ed) { ed = d; en = k; } }
  if (!en) return false;
  // El çırpma: yalnız bağa yaklaşan sürü duyar ve ardından soluklanmak gerekir; sürüler çoğalınca araç şart olur
  const uyar = (m) => { if (!(S.elU > S.t)) { S.elU = S.t + 1; SFX.no(); S.fx.push({ x: 240, y: Math.max(130, rowY(en.r) - 10), t: 1.2, text: m, c: '#b0452f' }); } return true; };
  if (en.st === 'gel' && en.x > KUS.yakin) return uyar('Daha uzaktalar, bekle');
  if (S.elT > 0) return uyar('Soluklan, sonra yine çırp');
  S.elT = KUS.soluk; en.kez++; buzz(12); if (S.l6 && S.l6.step === 1) { S.l6.step = 2; hideTip(); } kusGecis(en); return true;
}
function agKur(r) {
  const c = CARDS.find(c => c.k === 'ag'); if (S.ag[r]) { SFX.no(); S.fx.push({ x: 230, y: Math.max(130, rowY(r) - 10), t: 1.4, text: 'Bu sırada ağ var', c: '#b0452f' }); return; }
  if (S.emek < c.cost || S.cd.ag > 0) { why(c); S.sel = null; return; }
  S.emek -= c.cost; S.cd.ag = c.cd; S.ag[r] = Math.max(0.001, S.t); SFX.plant(); S.sel = null; bilgiKapat(); for (const k of S.kus) if (k.r === r && k.st === 'gaga') kusVar(k);
}
function kusCiz(t) {
  if (!S.kus) return;
  if (!R3) { // çizgi görünüm
    for (let r = 0; r < ROWS; r++) if (S.ag[r]) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 13; i++) { g.moveTo(6 + i * 11, Y0 + r * CH + 6); g.lineTo(6 + i * 11, Y0 + (r + 1) * CH - 6); } for (let i = 0; i <= 7; i++) { g.moveTo(6, Y0 + r * CH + 6 + i * (CH - 12) / 7); g.lineTo(149, Y0 + r * CH + 6 + i * (CH - 12) / 7); } g.stroke(); }
    for (const k of S.kus) { const q = kusYer(k); for (let i = 0; i < 7; i++) { const x = q.x + Math.cos(i * 2.4) * 11 * Math.sqrt(i), y = q.y + Math.sin(i * 2.4) * 8 * Math.sqrt(i), f = k.st === 'gaga' ? 0.2 : Math.sin(t * 18 + i); g.fillStyle = '#26252f'; g.beginPath(); g.ellipse(x, y, 7, 4, 0, 0, 7); g.fill(); g.strokeStyle = '#3f3b52'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 6, y - 7 * f); g.lineTo(x, y); g.lineTo(x + 6, y - 7 * f); g.stroke(); g.fillStyle = '#f0c23a'; g.fillRect(x - 10, y - 1, 4, 2); } }
  }
  for (const k of S.kus) if (k.st === 'gel' && k.t < 4.4) { // hedef sıranın uyarısı
    const q = R3 ? R3.proj(1.0, 1.25, R3.zRow(k.r)) : { x: 78, y: rowY(k.r) }, ko = S.ag[k.r] || korkulukVar(k.r), a = 0.8 + 0.2 * Math.sin(t * 9);
    g.globalAlpha = ko ? 0.9 : a; g.fillStyle = 'rgba(32,44,35,.92)'; g.beginPath(); g.arc(q.x, q.y, 17, 0, 7); g.fill(); g.strokeStyle = ko ? '#a9d873' : '#ff9a7a'; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#fff6e3'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(q.x - 10, q.y - 3); g.quadraticCurveTo(q.x - 5, q.y - 8, q.x, q.y + 2); g.quadraticCurveTo(q.x + 5, q.y - 8, q.x + 10, q.y - 3); g.stroke(); g.lineCap = 'butt'; g.globalAlpha = 1;
  }
  for (const k of S.kus) if (k.st === 'gaga') { const q = kusYer(k), el = S.elT > 0 ? 1 - S.elT / KUS.soluk : 1, R = el < 1 ? 34 : 34 + 4 * Math.sin(t * 8); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 6; g.beginPath(); g.arc(q.x, q.y, R, 0, 7); g.stroke(); g.strokeStyle = el < 1 ? '#cfd3c4' : '#ffb27a'; g.lineWidth = el < 1 ? 4.5 : 3.5; g.beginPath(); g.arc(q.x, q.y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * el); g.stroke(); }
  for (const u of S.units) if (u.k === 'korkuluk') { const n = alisSinir(u), kal = n - (u.alis || 0), q = R3 ? R3.proj(R3.wx(u.x), 0, R3.zRow(u.r) + 0.3) : { x: u.x, y: u.y + 34 }; g.fillStyle = 'rgba(32,44,35,.85)'; g.beginPath(); g.roundRect(q.x - n * 6 - 3, q.y - 6, n * 12 + 6, 12, 6); g.fill(); for (let i = 0; i < n; i++) { g.fillStyle = i < kal ? '#a9d873' : '#8a5548'; g.beginPath(); g.arc(q.x - n * 6 + 6 + i * 12, q.y, 3.7, 0, 7); g.fill(); } }
}
function level6Tick() {
  const L = S.l6 || (S.l6 = { step: 0 }), kv = S.units.some(u => u.k === 'korkuluk'), son = (ms, st) => setTimeout(() => { if (S.l6 === L && L.step === st) hideTip(); }, ms);
  if (S.alt === 2) {
    if (L.step === 0 && S.kusN >= 3 && S.gt > 20) { L.step = 3; showTip('Dikkat et: sürüler hep aynı üç sıraya geliyor. Ağı o sıralara ger.', 'low'); son(9000, 3); }
    if (L.step === 3 && S.units.some(u => u.k === 'korkuluk' && u.alis >= alisSinir(u))) { L.step = 6; showTip('Bu kuşlar korkuluğu tanıyor, bir kez ürküyorlar. Kalıcı çözüm ağ.', 'low'); son(8000, 6); }
    return;
  }
  if (L.step === 0 && S.kus.some(k => k.st === 'gaga')) { L.step = 1; showTip('Sığırcıklar üzümü yiyor! Dokun, el çırpıp kovala. Halka dolunca yeniden çırpabilirsin.', 'low'); }
  if (L.step === 1 && !S.kus.length && S.gt > 34) { L.step = 2; hideTip(); }
  if (L.step <= 2 && S.gt > 36 && !S.kus.length) { L.step = 3; if (!kv) { S.tutPulse = cardRect(slotOf('korkuluk')); showTip('Hep peşlerinde koşamazsın. Korkuluk kendi sırasını ve iki komşusunu korur.', 'low'); son(9000, 3); } }
  if (L.step === 3 && kv) { L.step = 4; S.tutPulse = null; hideTip(); }
  if (L.step >= 3 && L.step < 6 && S.units.some(u => u.k === 'korkuluk' && u.alis >= alisSinir(u) && !u.sv)) { L.step = 6; showTip('Kuşlar korkuluğa alıştı. Ona dokunup parlak bant tak' + (S.avail.includes('ag') ? ' ya da sırayı ağ ile kapat.' : '.') + '', 'low'); son(9000, 6); }
}
