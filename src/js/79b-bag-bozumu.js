// ================= BAĞ BOZUMU (6. bölüm, iç kimlik 7) =================
// Salkımlar olgunlaşır, oyuncu dokunup toplar. Riskli sırayı damla değil yapraktaki sarı leke söyler.
// Taş duvar böcekleri oyalar, güçlendirilir. Sonda büyük dalga ve ana bit gelir.
const BOZ = { olgun: 25, bekle: 11, emek: 10, duvar: 120, duvar2: 320, gucBedel: 60, onarBedel: 30, hedef3: 22, hedef2: 15 };
function bozKur() { S.leke = true; S.kasa = 0; S.kacan = 0; S.boz = [0, 1, 2, 3, 4].map(r => ({ o: 0.15 + 0.13 * ((r * 2 + 1) % 5), t: 0 })); S.duvar = [0, 1, 2, 3, 4].map(() => ({ hp: BOZ.duvar, max: BOZ.duvar, sv: 0 })); }
function bozTick(dt) {
  const yag = S.weather === 'yağmurlu';
  S.boz.forEach((b, r) => {
    if (b.p > 0) b.p -= dt * 2.2;
    if (yag) { if (b.o >= 1) { b.o = 0; b.t = 0; S.kacan++; S.fx.push({ x: 230, y: Math.max(130, rowY(r) - 10), t: 1.6, text: 'Olgun salkım ıslandı', c: '#b0452f' }); } return; }
    if (b.o < 1) { b.o = Math.min(1, b.o + dt / BOZ.olgun * (S.pi >= S.plan.length ? 0.8 : 1)); if (b.o >= 1) { b.t = 0; tone(1320, 0.07, 'sine', 0.045); } }
    else { b.t += dt; if (b.t > BOZ.bekle) { b.o = 0; b.t = 0; S.kacan++; S.harvest -= 0.5; S.rowDmg[r] += 0.5; S.fx.push({ x: 230, y: Math.max(130, rowY(r) - 10), t: 1.4, text: 'Salkım döküldü', c: '#b0452f' }); } }
  });
  // ana bit: yol boyunca yan sıralara yavru bırakır
  const bs = S.pests.find(p => p.boss); if (bs) { S.bossG = true; bs.yv = (bs.yv || 0) + dt; if (bs.yv > 7 && bs.x < W - 40) { bs.yv = 0; const r = [bs.r - 1, bs.r + 1].filter(r => r >= 0 && r < ROWS), k = r[Math.floor(Math.random() * r.length)]; spawn('aphid', k); const y = S.pests[S.pests.length - 1]; y.x = bs.x + 10; burst(bs.x, rowY(k), 8, '#c3e49a'); } }
  else if (S.bossG && !S.bossOl) { S.bossOl = true; if (S.harvest >= 70) { S.fx.push({ x: 480, y: 118, t: 2.4, text: 'Ana bit gitti!', c: '#2f7a4c' }); SFX.star(2); } }
  level7Tick();
}
// Kanatlı bit araçların üstünden uçar, duvarın önüne konar
const havada = p => p.kanat && p.x > X0 + 20;
// Böcek duvarda durur ve kemirir; o sıradaki uğur böcekleri geri dönüp ona saldırır. Mantar sporu duvar tanımaz.
function duvarTut(p, dt, hiz) {
  if (!S.duvar || p.type !== 'aphid') return false; const d = S.duvar[p.r]; if (d.hp <= 0 || p.x > X0 + 20 || p.x < 150) return false;
  p.eat = d; d.hurt = 0.2; d.hp -= PEST.aphid.dps * (p.boss ? 3 : p.big ? 1.6 : 1) * hiz * dt; if (Math.random() < dt * 5) { SFX.munch(); burst(X0, rowY(p.r), 2, '#c8b799'); }
  const u = S.units.find(u => u.k === 'ladybug' && u.r === p.r && !u.dead); if (u) { p.dv = (p.dv || 0) + dt * (u.sv ? 2 : 1); if (p.dv > 1.3) { p.dv = 0; p.hp -= 45; p.hit = 0.15; u.fire = 1; } }
  if (d.hp <= 0) { d.hp = 0; S.yikik = (S.yikik || 0) + 1; S.shake = 9; SFX.boom(); burst(X0, rowY(p.r), 22, '#bba98c'); S.fx.push({ x: 260, y: Math.max(130, rowY(p.r) - 10), t: 1.8, text: 'Duvar yıkıldı!', c: '#b0452f' }); }
  return true;
}
let secD = -1, secDT = 0;
function duvarIs(r) { const d = S.duvar[r]; if (!d.sv) return { ad: d.hp < d.max * 0.7 ? 'Onar + güçlendir' : 'Güçlendir', b: BOZ.gucBedel, f() { d.sv = 1; d.max = d.hp = BOZ.duvar2; } }; if (d.hp < d.max * 0.85) return { ad: 'Onar', b: BOZ.onarBedel, f() { d.hp = d.max; } }; return null; }
function duvarYer(r) { return R3 ? R3.proj(1.9, 0.3, R3.zRow(r)) : { x: 146, y: rowY(r) }; }
function duvarDugme() { if (secD < 0 || !S.duvar || S.state !== 'play' || S.sel || performance.now() > secDT || !duvarIs(secD)) { secD = -1; return null; } const q = duvarYer(secD), w = 150, h = 46; return { x: clamp(q.x - w / 2, 6, W - w - 6), y: Math.max(76, q.y - h - 14), w, h, qx: q.x }; }
function bozTopla(r) {
  const b = S.boz[r]; if (b.o < 1) return false; b.o = 0; b.t = 0; b.p = 1; S.kasa++; S.emek += BOZ.emek; SFX.pick(); tone(880 + (S.kasa % 5) * 110, 0.1, 'triangle', 0.07, 0.03); buzz(14); burst(90, rowY(r), 14, '#7b3a8a');
  S.fx.push({ x: 230, y: Math.max(130, rowY(r) - 14), t: 1, text: `+1 kasa  +${BOZ.emek}`, c: '#e09a12' }); if (S.l7 && S.l7.step === 1) { S.l7.step = 2; hideTip(); } return true;
}
// true dönerse dokunma işlendi
function bozDokun(q, p) {
  if (!S.boz) return false;
  const d = duvarDugme(); if (d && q.x > d.x - 6 && q.x < d.x + d.w + 6 && q.y > d.y - 6 && q.y < d.y + d.h + 8) { const i = duvarIs(secD), r = secD; if (S.emek < i.b) { SFX.no(); S.fx.push({ x: 260, y: Math.max(130, rowY(r) - 10), t: 1.5, text: `${i.b - S.emek} emek eksik`, c: '#b0452f' }); return true; } S.emek -= i.b; i.f(); S.duvN = (S.duvN || 0) + 1; secD = -1; bilgiKapat(); SFX.plant(); [392, 523, 659].forEach((f, k) => tone(f, 0.12, 'triangle', 0.08, k * 0.07)); burst(X0, rowY(r), 16, '#e6d9c0'); buzz(20); return true; }
  // olgun salkım: balonuna ya da asmaya dokunmak yeter
  let en = -1, ed = 44; S.boz.forEach((b, r) => { if (b.o < 1) return; const y = bozYer(r), m = Math.hypot(y.x - q.x, y.y - q.y); if (m < ed) { ed = m; en = r; } }); if (en >= 0) return bozTopla(en);
  if (p.y < Y0 || p.y > Y0 + ROWS * CH) return false; const r = Math.floor((p.y - Y0) / CH);
  if (p.x > 0 && p.x < 126) { if (bozTopla(r)) return true; if (!S.sel) { SFX.no(); S.fx.push({ x: 230, y: Math.max(130, rowY(r) - 10), t: 1.1, text: S.weather === 'yağmurlu' ? 'Yağmurda toplanmaz' : 'Daha olgunlaşmadı', c: '#c0571f' }); return true; } return false; }
  if (!S.sel && p.x >= 126 && p.x < X0 + 8) { secD = r; secDT = performance.now() + 5000; bilgi('duvar'); return true; }
  return false;
}
const bozYer = r => R3 ? R3.proj(0.62, 1.12, R3.zRow(r) + 0.2) : { x: 52, y: rowY(r) - 8 };
function salkimCiz(x, y, s) { g.fillStyle = '#6d9a46'; g.beginPath(); g.ellipse(x + 3 * s, y - 10 * s, 6 * s, 3.4 * s, -0.5, 0, 7); g.fill(); for (const [a, b] of [[-6, -5], [0, -6], [6, -5], [-3, 1], [3, 1], [0, 7]]) { g.fillStyle = '#7d3f98'; g.beginPath(); g.arc(x + a * s, y + b * s, 4.3 * s, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x + (a - 1.3) * s, y + (b - 1.4) * s, 1.2 * s, 0, 7); g.fill(); } }
function bozCiz(t) {
  if (!S.boz) return; const kal = yagmuraKalan();
  // yapraktaki yağ lekeleri: yalnız tahminden sonra, yavaşça belirir
  if (S.risk && S.weather !== 'yağmurlu') { S.lekeT = S.lekeR === S.risk ? S.lekeT : S.t; S.lekeR = S.risk; const a = clamp((S.t - S.lekeT) / 5, 0, 1); for (const r of S.risk) for (let i = 0; i < 10; i++) { const u = (i * 0.618 + r * 0.31) % 1, h = ((i * 3 + r) % 5) / 4, q = R3 ? R3.proj(0.0 + u * 1.7, 0.9 + h * 0.36, R3.zRow(r) + 0.42 - h * 0.62) : { x: 14 + u * 120, y: rowY(r) - 40 + h * 20 }, k = 2.7 + (i * 7 % 5) * 0.55;
      g.globalAlpha = a * 0.92; g.fillStyle = '#c9a01e'; g.beginPath(); for (let n = 0; n < 7; n++) { const an = n / 7 * 6.283 + i, m = k * (1.25 + 0.35 * Math.sin(n * 2.3 + i * 1.7)); g.lineTo(q.x + Math.cos(an) * m * 1.25, q.y + Math.sin(an) * m * 0.85); } g.closePath(); g.fill(); g.fillStyle = '#f0df55'; g.beginPath(); for (let n = 0; n < 7; n++) { const an = n / 7 * 6.283 + i, m = k * (0.85 + 0.3 * Math.sin(n * 2.3 + i * 1.7)); g.lineTo(q.x + Math.cos(an) * m * 1.25, q.y + Math.sin(an) * m * 0.85); } g.closePath(); g.fill(); } g.globalAlpha = 1; }
  // duvar canı
  S.duvar.forEach((d, r) => { const q = duvarYer(r); if (!R3) { g.fillStyle = d.hp > 0 ? (d.sv ? '#cdbb9b' : '#b9a688') : '#7a5a3c'; for (let i = 0; i < 5; i++) if (d.hp > d.max * i / 5) { g.beginPath(); g.roundRect(138 - (d.sv ? 3 : 0), rowY(r) + 34 - i * 15, d.sv ? 20 : 14, 13, 4); g.fill(); } } if (d.hp >= d.max) return; const f = d.hp / d.max; g.fillStyle = 'rgba(10,12,10,.7)'; g.beginPath(); g.roundRect(q.x - 20, q.y + 16, 40, 7, 3.5); g.fill(); g.fillStyle = f > 0.5 ? '#d8c49a' : f > 0 ? '#ff9a5c' : '#ff5a3c'; g.beginPath(); g.roundRect(q.x - 19, q.y + 17, Math.max(f > 0 ? 3 : 38, 38 * f), 5, 2.5); g.fill(); });
  // olgunluk
  S.boz.forEach((b, r) => { const q = bozYer(r); if (b.p > 0) { g.globalAlpha = clamp(b.p, 0, 1); salkimCiz(q.x + (1 - b.p) * 40, q.y - (1 - b.p) * 50, 1.3); g.globalAlpha = 1; }
    if (b.o < 1) { if (b.o < 0.55 || S.weather === 'yağmurlu') return; g.strokeStyle = 'rgba(20,16,24,.55)'; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, 11, 0, 7); g.stroke(); g.strokeStyle = '#b98ad0'; g.lineWidth = 3; g.beginPath(); g.arc(q.x, q.y, 11, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (b.o - 0.55) / 0.45); g.stroke(); return; }
    const f = 1 - b.t / BOZ.bekle, az = f < 0.35, y = q.y + Math.sin(t * 5 + r) * 2.5, R = 21; g.fillStyle = '#fff3d0'; g.beginPath(); g.arc(q.x, y, R, 0, 7); g.fill(); g.strokeStyle = 'rgba(32,44,35,.5)'; g.lineWidth = 5; g.stroke(); g.strokeStyle = az ? '#e2553a' : '#e0a92e'; g.lineWidth = 4; g.beginPath(); g.arc(q.x, y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.stroke(); salkimCiz(q.x, y, 1.25 + (az ? 0.1 * Math.sin(t * 14) : 0)); });
  // duvar düğmesi
  const d = duvarDugme(); if (d) { const i = duvarIs(secD), ok = S.emek >= i.b; g.fillStyle = ok ? '#7a5638' : 'rgba(60,64,54,.96)'; g.beginPath(); g.roundRect(d.x, d.y, d.w, d.h, 13); g.fill(); g.strokeStyle = ok ? '#ffd678' : 'rgba(255,240,200,.35)'; g.lineWidth = 2; g.stroke(); g.textAlign = 'center'; g.fillStyle = '#fff6e3'; g.font = `800 15px ${F3}`; g.fillText(i.ad, d.x + d.w / 2, d.y + 20); g.font = `700 14px ${F3}`; g.fillStyle = ok ? '#ffe2a0' : '#ffa08a'; g.fillText(`${i.b} emek`, d.x + d.w / 2, d.y + 38); g.textAlign = 'left'; }
}
function bozHud(t) { // kasa sayacı ve yağmur sayacı
  if (!S.boz) return; const x = 462, y = R3 ? 6 : 8, w = 128, kal = S.risk ? yagmuraKalan() : null; g.fillStyle = 'rgba(32,44,35,.93)'; g.beginPath(); g.roundRect(x, y, w, kal == null ? 40 : 63, 11); g.fill(); g.strokeStyle = 'rgba(255,240,200,.3)'; g.lineWidth = 1; g.stroke();
  salkimCiz(x + 20, y + 21, 1.15); g.font = `800 19px ${F3}`; g.fillStyle = S.kasa >= BOZ.hedef3 ? '#ffd062' : '#fff4d8'; g.fillText(S.kasa, x + 38, y + 27); const n = g.measureText(S.kasa).width; g.font = `600 14px ${F3}`; g.fillStyle = '#d8ccab'; g.fillText(` / ${BOZ.hedef3} kasa`, x + 38 + n, y + 27);
  if (kal != null) { g.font = `700 14px ${F3}`; g.fillStyle = kal <= 15 ? '#ffb59c' : '#a9d8ff'; g.fillText(`Yağmura ${kal} sn`, x + 14, y + 53); }
  const b = S.pests.find(p => p.boss); if (b) { const bw = 300, bx = 480 - bw / 2, by = 84; g.fillStyle = 'rgba(32,44,35,.93)'; g.beginPath(); g.roundRect(bx, by, bw, 34, 10); g.fill(); g.font = `800 14px ${F3}`; g.fillStyle = '#ffd98a'; g.fillText('Ana bit', bx + 12, by + 22); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.roundRect(bx + 74, by + 11, bw - 88, 12, 6); g.fill(); g.fillStyle = '#e2553a'; g.beginPath(); g.roundRect(bx + 74, by + 11, Math.max(8, (bw - 88) * b.hp / b.max), 12, 6); g.fill(); }
}
function level7Tick() {
  const L = S.l7 || (S.l7 = { step: 0 }), son = (ms, st) => setTimeout(() => { if (S.l7 === L && L.step === st) hideTip(); }, ms);
  if (L.step === 0 && S.boz.some(b => b.o >= 1)) { L.step = 1; showTip('Salkım olgunlaştı! Halka bitmeden dokun, kasaya topla. Her kasa emek de kazandırır.', 'low'); son(9000, 1); }
  if (L.step <= 2 && S.risk && S.gt > 22 && !S.yagN) { L.step = 3; showTip('Bu kez damla yok. Yaprağında sarı leke olan sıraları bul, yağmurdan önce oraya bordo kur.', 'low'); son(10000, 3); }
  if (L.step <= 3 && S.pests.some(p => p.kanat && p.x < W - 120)) { L.step = 4; showTip('Kanatlı bitler araçların üstünden uçuyor! Taş duvara dokun ve güçlendir, uğur böcekleri onlara orada yetişir.', 'low'); son(10000, 4); }
  if (L.step <= 4 && S.bossG) { L.step = 5; showTip('Ana bit geldi! Yavruları yan sıralara dağılıyor. Bulunduğu sırayı uğur böceğiyle doldur.', 'low'); son(8000, 5); }
}
