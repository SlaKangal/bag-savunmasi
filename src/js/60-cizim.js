// ================= ÇİZİM =================
function weatherIcon(x, y, s, kind, t) {
  g.save(); g.translate(x, y); g.lineCap = 'round';
  const cloud = (c) => { g.beginPath(); g.arc(-s * 0.35, s * 0.1, s * 0.42, 0, 7); g.arc(s * 0.15, -s * 0.12, s * 0.55, 0, 7); g.arc(s * 0.6, s * 0.15, s * 0.38, 0, 7); g.rect(-s * 0.35, s * 0.1, s * 0.95, s * 0.43); g.fillStyle = c; g.fill(); };
  if (kind === 'güneşli') { g.rotate(t * 0.6); g.strokeStyle = '#ffcf3d'; g.lineWidth = s * 0.16; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; g.beginPath(); g.moveTo(Math.cos(a) * s * 0.62, Math.sin(a) * s * 0.62); g.lineTo(Math.cos(a) * s * 0.92, Math.sin(a) * s * 0.92); g.stroke(); } blob(0, 0, s * 0.45, s * 0.45, '#ffd84d', '#e09a12', s * 0.08); }
  else if (kind === 'yağmurlu') { g.strokeStyle = '#7cc8f0'; g.lineWidth = s * 0.13; for (let i = 0; i < 3; i++) { const o = ((t * 2 + i * 0.33) % 1) * s * 0.4; g.beginPath(); g.moveTo(-s * 0.3 + i * s * 0.35, s * 0.6 + o); g.lineTo(-s * 0.4 + i * s * 0.35, s * 0.85 + o); g.stroke(); } cloud('#dfe6ee'); }
  else if (kind === 'nemli') { cloud('#e6eaee'); g.strokeStyle = 'rgba(230,236,240,.9)'; g.lineWidth = s * 0.12; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-s * 0.7 + i * s * 0.2, s * 0.75 + i * s * 0.22); g.lineTo(s * 0.7 + i * s * 0.2, s * 0.75 + i * s * 0.22); g.stroke(); } }
  else if (kind === 'moth') { g.scale(s / 18, s / 18); PDRAW.moth({ x: 0, y: 16, ph: 0, hit: 0, ns: 1 }, t); }
  else if (kind === 'grape') grapeIcon(0, -s * 0.35, s * 0.32);
  else if (kind === 'sıcak') { g.rotate(t * 0.4); g.strokeStyle = '#ff7a2a'; g.lineWidth = s * 0.17; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; g.beginPath(); g.moveTo(Math.cos(a) * s * 0.6, Math.sin(a) * s * 0.6); g.lineTo(Math.cos(a) * s * 0.98, Math.sin(a) * s * 0.98); g.stroke(); } blob(0, 0, s * 0.47, s * 0.47, '#ff9a3c', '#c2410c', s * 0.08); }
  else if (kind === 'gece') { const r = s * 0.62, d = r * 0.5, Rr = Math.hypot(d, r), a = Math.atan2(r, -d); g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, true); g.arc(d, 0, Rr, a, Math.PI * 2 - a, false); g.closePath(); g.fillStyle = '#ffe9a8'; g.fill(); g.strokeStyle = '#c9a24a'; g.lineWidth = s * 0.07; g.stroke(); spark(s * 0.55, -s * 0.5, s * 0.12); spark(s * 0.75, s * 0.2, s * 0.09); }
  else if (kind === 'trap') { g.scale(s / 30, s / 30); DRAW.trap(0, -4, 0, { caught: 3, cap: 6 }); }
  g.restore();
}
function grapeIcon(x, y, s) {
  const rows = [3, 2, 1]; g.strokeStyle = '#5a7a22'; g.lineWidth = s * 0.35; g.beginPath(); g.moveTo(x, y - s * 0.6); g.lineTo(x + s * 0.3, y - s * 1.5); g.stroke();
  g.save(); g.translate(x + s * 1, y - s * 1.1); g.rotate(-0.4); blob(0, 0, s * 1.1, s * 0.55, '#7cb342', '#3c6a1d', s * 0.2); g.restore();
  rows.forEach((n, r) => { for (let j = 0; j < n; j++) { const gx = x + (j - (n - 1) / 2) * s * 1.15, gy = y + r * s * 1.0; blob(gx, gy, s * 0.62, s * 0.62, (j + r) % 2 ? '#8a44a0' : '#6b2d7e', '#3b1048', s * 0.15); blob(gx - s * 0.2, gy - s * 0.22, s * 0.18, s * 0.16, 'rgba(255,255,255,.55)'); } });
}
function draw() {
  g.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0);
  const sh = S.shake; if (sh > 0.3) g.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
  const t = S.t;
  if (R3) draw3D(t); else if (perde()) return; else { draw2D(t); if (S.risk) for (const r of S.risk) { g.fillStyle = S.units.some(u => u.k === 'bordo' && u.r === r) ? '#6b9a2e' : '#3f8fd0'; g.beginPath(); g.arc(W - 60, rowY(r), 13, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '800 16px system-ui'; g.textAlign = 'center'; g.fillText('!', W - 60, rowY(r) + 6); g.textAlign = 'left'; } }
  drawHUD(t);
  drawChip(t);
  if (S.banner) drawBanner(S.banner, t);
  bilgiCiz(t);
  if (S.state === 'play') gelCiz(t);
  if (S.tutPulse) { const p = S.tutPulse; g.strokeStyle = `rgba(255,182,39,${0.6 + 0.4 * Math.sin(t * 8)})`; g.lineWidth = 5; g.beginPath(); g.roundRect(p.x - 4, p.y - 4, p.w + 8, p.h + 8, 14); g.stroke(); }
  if (S.dragCard && S.ptr) { g.globalAlpha = 0.85; if (S.sel === 'kurek') shovel(S.ptr.x, S.ptr.y); else if (S.sel === 'ilac') canIcon(S.ptr.x, S.ptr.y, 1); else if (S.sel === 'bt') btIcon(S.ptr.x, S.ptr.y, 1); else DRAW[S.sel](S.ptr.x, S.ptr.y, t); g.globalAlpha = 1; }
}
function draw2D(t) {
  const wt = S.weather === 'yağmurlu' ? 1 : S.weather === 'nemli' ? 0.5 : 0; S.wxv = (S.wxv == null ? wt : S.wxv) + (wt - (S.wxv == null ? wt : S.wxv)) * 0.03; const wx = S.wxv;
  if (wx < 0.98) g.drawImage(BGS, 0, 0, W, H);
  if (wx > 0.02) { g.globalAlpha = wx < 0.98 ? wx : 1; g.drawImage(BG, 0, 0, W, H); g.globalAlpha = 1; }
  drawVines(t);
  drawLarvae(t);
  if (S.btFx > 0) { const a = S.btFx / 1.4; for (let i = 0; i < 46; i++) { const x = 10 + ((i * 53) % 136), y = Y0 + ((i * 97) % (ROWS * CH)) - (1 - a) * 20; blob(x, y, 5 + (i % 4) * 2, 4 + (i % 3) * 2, `rgba(${i % 2 ? '180,235,190' : '235,250,230'},${0.5 * a})`); } }
  if (S.sel === 'bt') { g.fillStyle = 'rgba(80,190,120,.16)'; g.strokeStyle = 'rgba(60,160,95,.9)'; g.lineWidth = 2.5; g.setLineDash([8, 6]); g.beginPath(); g.roundRect(4, Y0 + 4, 142, ROWS * CH - 8, 12); g.fill(); g.stroke(); g.setLineDash([]); }
  // yerleştirme önizlemesi
  if (S.sel && S.hover && S.sel !== 'kurek') { const { c, r } = S.hover; const ok = S.sel === 'ilac' || !unitAt(c, r);
    if (S.sel === 'ilac') { g.fillStyle = 'rgba(214,69,53,.22)'; g.strokeStyle = 'rgba(214,69,53,.8)'; g.lineWidth = 2; g.setLineDash([8, 6]); g.beginPath(); g.roundRect(X0 + (c - 1) * CW + 2, Y0 + (r - 1) * CH + 2, CW * 3 - 4, CH * 3 - 4, 12); g.fill(); g.stroke(); g.setLineDash([]); }
    g.fillStyle = ok ? 'rgba(255,255,220,.28)' : 'rgba(214,69,53,.3)'; g.strokeStyle = ok ? 'rgba(255,255,230,.8)' : 'rgba(214,69,53,.8)'; g.lineWidth = 2.5; g.beginPath(); g.roundRect(X0 + c * CW + 3, Y0 + r * CH + 3, CW - 6, CH - 6, 10); g.fill(); g.stroke();
    if (ok && S.sel !== 'ilac') { g.globalAlpha = 0.5; DRAW[S.sel](colX(c), rowY(r) + 4, t); g.globalAlpha = 1; } }
  if (S.sel === 'kurek' && S.hover) { g.strokeStyle = '#d64535'; g.lineWidth = 3; g.setLineDash([7, 5]); g.beginPath(); g.roundRect(X0 + S.hover.c * CW + 4, Y0 + S.hover.r * CH + 4, CW - 8, CH - 8, 10); g.stroke(); g.setLineDash([]); }
  // birimler, zararlılar (satır sırasıyla)
  for (let r = 0; r < ROWS; r++) {
    for (const u of S.units) if (u.r === r) {
      drawUnit(u, t + u.c);
      if (u.hp < u.max) { const f = u.hp / u.max; g.fillStyle = 'rgba(40,20,5,.55)'; g.beginPath(); g.roundRect(u.x - 23, u.y + 34, 46, 7, 3.5); g.fill(); g.fillStyle = f > 0.4 ? '#8bc34a' : '#e0503d'; g.beginPath(); g.roundRect(u.x - 22, u.y + 35, 44 * f, 5, 2.5); g.fill(); }
    }
    for (const c of S.corpses) if (c.r === r && c.type !== 'moth') { const a = clamp(c.t / 0.6, 0, 1); g.save(); g.globalAlpha = a; g.translate(c.x, c.y + 18); g.scale(1 + (1 - a) * 0.45, Math.max(0.05, a)); g.translate(-c.x, -(c.y + 18)); PDRAW[c.type](Object.assign({}, c, { hit: 0.1, eat: null }), t); g.restore(); }
    for (const p of S.pests) if (p.r === r && p.type !== 'moth') PDRAW[p.type](p, t);
  }
  for (const c of S.corpses) if (c.type === 'moth') { const a = clamp(c.t / 0.6, 0, 1); g.save(); g.globalAlpha = a; g.translate(c.x, c.y + (1 - a) * 30); g.rotate((1 - a) * 2.5); g.translate(-c.x, -c.y); PDRAW.moth(Object.assign({}, c, { hit: 0.1 }), t); g.restore(); }
  for (const p of S.pests) if (p.type === 'moth') { if (p.night) { g.globalAlpha = nearTrap(p) ? 1 : clamp(1 - S.nightA * 0.95, 0.05, 1); PDRAW.moth(p, t); g.globalAlpha = 1; } else PDRAW.moth(p, t); }
  for (const s of S.shots) { const sy = s.y + 16 + Math.sin(s.x / 12 + s.ph) * 3; for (let k = 1; k <= 4; k++) blob(s.x - k * 7, sy + Math.sin((s.x - k * 7) / 12 + s.ph) * 3, 4.5 - k * 0.8, 4.5 - k * 0.8, `rgba(255,140,120,${0.32 / k})`); ladybS(s.x, sy, 8, t, s.ph, true, true); }
  for (const sp of S.sprays) { const a = sp.t / 0.5, len = (1 - a) * CW * 3.3; g.save(); g.globalAlpha = a; g.fillStyle = lg(sp.x, 0, sp.x + len, 0, (sp.sulfur ? ['rgba(250,228,90,.6)', 'rgba(240,200,40,.15)'] : ['rgba(120,210,240,.55)', 'rgba(80,180,220,.15)'])); g.beginPath(); g.moveTo(sp.x, sp.y - 2); g.quadraticCurveTo(sp.x + len * 0.6, sp.y - 14 - len * 0.05, sp.x + len, sp.y + 4); g.quadraticCurveTo(sp.x + len * 0.6, sp.y + 14, sp.x, sp.y + 3); g.fill(); for (let i = 0; i < 24; i++) { const d = len * (i / 24 + 0.05); blob(sp.x + d, sp.y + Math.sin(i * 7.3) * (5 + d * 0.1) + d * 0.08, 1.8 + (i % 3) * 0.8, 1.8 + (i % 3) * 0.8, sp.sulfur ? (i % 2 ? '#fff07a' : '#e8c21c') : i % 2 ? '#7fd4f0' : '#3fa7cf'); } g.restore(); }
  for (const tk of S.tokens) { const blink = tk.life < 2.5 && !tk.fly ? (Math.sin(t * 20) > 0 ? 1 : 0.35) : 1; g.globalAlpha = blink; if (!tk.fly && tk.y >= tk.ty) shadow(tk.x, tk.y + 18, 12); leafToken(tk.x, tk.y, 15, t + tk.x); g.globalAlpha = 1; }
  for (const pa of S.parts) { g.globalAlpha = clamp(pa.life * 2, 0, 1); g.fillStyle = pa.c; g.beginPath(); g.arc(pa.x, pa.y, pa.s, 0, 7); g.fill(); } g.globalAlpha = 1;
  drawEdge(t);
  if (S.nightA > 0.01) {
    g.fillStyle = `rgba(10,16,44,${0.76 * S.nightA})`; g.fillRect(0, 0, W, H);
    const gl = sprite('tglow', -80, -80, 160, 160, () => { g.fillStyle = rg(0, 0, 0, 80, ['rgba(255,180,205,.5)', 'rgba(255,150,190,.14)', 'rgba(255,150,190,0)']); g.beginPath(); g.arc(0, 0, 80, 0, 7); g.fill(); });
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = S.nightA;
    for (const u of S.units) if (u.k === 'trap') g.drawImage(gl, u.x - 80, u.y - 86, 160, 160);
    for (const p of S.pests) if (p.night && nearTrap(p)) { const yy = p.y + Math.sin(t * 5 + p.ph) * 8 - 16; blob(p.x - 17, yy - 3, 1.7, 1.7, '#ffcf6a'); blob(p.x - 17, yy + 3, 1.7, 1.7, '#ffcf6a'); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  }
  if (S.weather === 'sıcak') { g.fillStyle = `rgba(255,120,30,${0.08 + 0.02 * Math.sin(t * 2)})`; g.fillRect(0, 0, W, H); }
  // hava
  if (wx > 0.01) { g.fillStyle = `rgba(30,48,80,${0.34 * wx})`; g.fillRect(0, 0, W, H); }
  const fogA = S.weather === 'nemli' && !LOWFX ? 1 : 0;
  if (fogA > 0.05) { const c = sprite('fog', -320, -72, 640, 144, () => { g.scale(1, 0.22); g.fillStyle = rg(0, 0, 0, 320, ['rgba(238,242,246,.2)', 'rgba(238,242,246,0)']); g.beginPath(); g.arc(0, 0, 320, 0, 7); g.fill(); }); g.globalAlpha = fogA; for (let k = 0; k < 3; k++) g.drawImage(c, ((t * (9 + k * 5) + k * 330) % (W + 600)) - 620, Y0 - 2 + k * 140, 640, 144); g.globalAlpha = 1; }
  if (wx > 0.55) {
    const n = Math.round(110 * wx); g.strokeStyle = 'rgba(210,228,255,.7)'; g.lineWidth = 1.7; g.beginPath(); for (let i = 0; i < n; i++) { const x = (i * 137 + t * 280) % (W + 60) - 30, y = (i * 89 + t * 620) % H; g.moveTo(x, y); g.lineTo(x - 5, y + 15); } g.stroke();
    if (!LOWFX) for (let i = 0; i < 22; i++) { const tt = t * 2.2 + i * 0.37, cyc = Math.floor(tt), ph = tt - cyc; const px = 160 + ((i * 263 + cyc * 97) % (W - 170)), py = Y0 + 10 + ((i * 151 + cyc * 53) % (ROWS * CH - 14)); g.strokeStyle = `rgba(215,235,255,${0.55 * (1 - ph)})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(px, py, 2 + ph * 7, 0.8 + ph * 2.4, 0, 0, 7); g.stroke(); }
  }
  if (wx < 0.99 && !LOWFX) { g.globalAlpha = 1 - wx; for (let i = 0; i < 14; i++) { const mx = 180 + ((i * 211 + t * (6 + i % 4)) % (W - 200)), my = Y0 + 20 + ((i * 97) % (ROWS * CH - 40)) + Math.sin(t * 0.8 + i) * 14; blob(mx, my, 1.6, 1.6, `rgba(255,248,210,${0.35 + 0.25 * Math.sin(t * 2 + i)})`); } g.globalAlpha = 1; }
  for (const f of S.fx) { const a = clamp(f.t, 0, 1), yy = f.y - (1.2 - f.t) * 30, sc = f.t > 1.05 ? 1 + (f.t - 1.05) * 2 : 1; g.save(); g.globalAlpha = a; g.translate(f.x, yy); g.scale(sc, sc); g.font = '800 19px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = '#fff8e8'; g.lineWidth = 5; g.strokeText(f.text, 0, 0); g.fillStyle = f.c || '#d64535'; g.fillText(f.text, 0, 0); g.restore(); } g.globalAlpha = 1; g.textAlign = 'left';
}
function nearTrap(p) { return S.units.some(u => u.k === 'trap' && Math.abs(u.r - p.r) <= 0 && Math.abs(u.x - p.x) < 110); }
function drawLarvae(t) {
  for (const l of S.larvae) {
    const p = larvaPos(l);
    if (l.st === 'egg') { if (S.nightOn || l.hatch == null) continue; blob(p.x - 1.5, p.y, 2.4, 1.7, '#fff3c8', '#b89a52', 0.8); blob(p.x + 2, p.y + 1.5, 2.2, 1.6, '#fff3c8', '#b89a52', 0.8); continue; }
    if (l.st === 'open') {
      blob(p.x, p.y, 13, 13, 'rgba(255,230,120,.28)'); g.strokeStyle = `rgba(255,214,80,${0.6 + 0.4 * Math.sin(t * 8)})`; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - l.t / 9)); g.stroke();
      for (let i = 4; i >= 0; i--) blob(p.x - 7 + i * 3.6, p.y + Math.sin(t * 7 + l.ph + i * 0.9) * 1.8, i === 0 ? 3.1 : 3.4, 3.1, i === 0 ? '#4a3018' : '#b5c46a', '#3f4a18', 1.2);
      blob(p.x - 7.6, p.y - 1, 0.9, 0.9, '#fff');
    } else {
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(p.x - 4, p.y - 3); g.lineTo(p.x + 3, p.y + 2); g.moveTo(p.x - 3, p.y + 3); g.lineTo(p.x + 4, p.y - 2); g.stroke();
      blob(p.x, p.y, 4.2, 4.2, '#7a4a2a', '#3b1d10', 1.2); blob(p.x, p.y, 2.2, 2.2, '#2a140a'); blob(p.x + 4, p.y + 6, 1.4, 1.4, '#6b4a2a'); blob(p.x - 3.5, p.y + 7, 1.3, 1.3, '#6b4a2a');
      if (Math.sin(t * 1.5 + l.ph) > 0.5) blob(p.x, p.y - 1.6, 2.4, 2.2, '#4a3018');
    }
  }
}
function drawChip(t) {
  let txt = null, warn = false;
  const open = S.larvae.filter(l => l.st === 'open'), eggs = S.larvae.filter(l => l.st === 'egg').length, inn = S.larvae.filter(l => l.st === 'in').length;
  if (S.level === 3 || (S.level === 5 && S.avail.includes('kukurt'))) { const kk = S.units.filter(u => u.k === 'kukurt'), on = kk.filter(u => !u.off).length, off = kk.length - on; if (S.temp >= 32 && on) { txt = `${S.temp}°C · ${on} kükürt makinesi açık: atış başına yaprak yanığı` + (S.temp >= 35 ? ' · külleme yavaş' : ' · külleme hâlâ hızlı'); warn = true; } else if (S.temp >= 32 && off) txt = `${S.temp}°C · kükürt kapalı` + (S.temp >= 35 ? ' · külleme yavaş' : ' · külleme ilerliyor'); else if (S.temp < 32 && off) txt = `${off} kükürt makinesi kapalı · dokunup aç`; }
  if (!txt && S.nightOn) { const k = S.units.filter(u => u.k === 'trap').length; txt = k ? `Gece · tuzak başına ${(S.nightCount / k).toFixed(1).replace('.', ',')} erkek (eşik ${THRs})` : 'Gece · tuzak yok, hiçbir şey göremiyorsun'; }
  else if (S.hatchAt != null && S.eggs.some(n => n > 0)) txt = `Yumurtalar açılıyor: ~${Math.ceil(S.hatchAt - S.gt)} sn`;
  else if (open.length) { const m = Math.min(...open.map(l => 9 - l.t)); txt = `Açıkta ${open.length} tırtıl · taneye girmelerine ${Math.ceil(m)} sn` + (inn ? ` · tanede ${inn}` : ''); warn = true; }
  else if (eggs) txt = `Tırtıllar çıkıyor…` + (inn ? ` · tanede ${inn}` : '');
  else if (inn) txt = `Tanede ${inn} tırtıl · Bt artık işlemez`;
  if (!txt) return;
  g.font = '700 15px "Baloo 2",system-ui,sans-serif'; const w = g.measureText(txt).width + 34, x = 560 - w / 2, y = R3 ? 75 : 104;
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 8; g.beginPath(); g.roundRect(x, y, w, 26, 13); g.fillStyle = S.nightOn ? '#1f2a4f' : warn ? '#6b7a1e' : '#4a2c14'; g.fill(); g.restore();
  if (warn) { g.strokeStyle = `rgba(255,214,80,${0.5 + 0.4 * Math.sin(t * 8)})`; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x, y, w, 26, 13); g.stroke(); }
  blob(x + 15, y + 13, 5, 5, S.nightOn ? '#ffe9a8' : '#ffd34d');
  g.fillStyle = '#fff6e3'; g.fillText(txt, x + 26, y + 18.5);
}
const CARD_X = 120, CARD_W = 70, CARD_GAP = 5;
function cardRect(i) { return { x: CARD_X + i * (CARD_W + CARD_GAP), y: R3 ? 6 : 8, w: CARD_W, h: R3 ? 63 : 88 }; }
function canIcon(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-13, -12, 26, 32, 7); g.fillStyle = lg(-13, 0, 13, 0, ['#8e2b22', '#e0574a', '#b3362b']); g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(-5, -20, 10, 9, 2); g.fillStyle = '#555'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(5, -17); g.lineTo(13, -19); g.lineWidth = 3; g.stroke();
  g.beginPath(); g.roundRect(-10, -3, 20, 13, 3); g.fillStyle = '#fff4dc'; g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 1, 3.2, 0, 7); g.fill(); g.fillRect(-1, 3, 2, 4); g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-6, 9); g.lineTo(6, 4); g.moveTo(-6, 4); g.lineTo(6, 9); g.stroke();
  blob(-8, -4, 2, 6, 'rgba(255,255,255,.35)');
  g.restore();
}
function btIcon(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-13, -12, 26, 32, 7); g.fillStyle = lg(-13, 0, 13, 0, ['#2f7a4c', '#5cbf7f', '#3d8f5f']); g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(-5, -20, 10, 9, 2); g.fillStyle = '#555'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(5, -17); g.lineTo(13, -19); g.lineWidth = 3; g.stroke();
  g.beginPath(); g.roundRect(-10, -4, 20, 15, 3); g.fillStyle = '#f4fbe8'; g.fill();
  g.fillStyle = '#2f7a4c'; g.font = '800 12px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('Bt', 0, 8); g.textAlign = 'left';
  g.save(); g.translate(9, -9); g.rotate(-0.5); blob(0, 0, 5, 2.4, '#a5d36b', '#3c6a1d', 1); g.restore();
  blob(-8, -4, 2, 6, 'rgba(255,255,255,.35)');
  g.restore();
}
function shovel(x, y) { g.save(); g.translate(x, y); g.rotate(-0.6); g.beginPath(); g.roundRect(-3, -28, 6, 30, 2); g.fillStyle = lg(-3, 0, 3, 0, ['#8a5a34', '#b07a48']); g.fill(); g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.roundRect(-8, -32, 16, 6, 3); g.fillStyle = '#6b4423'; g.fill(); g.stroke(); g.beginPath(); g.moveTo(-11, 2); g.lineTo(11, 2); g.lineTo(9, 20); g.quadraticCurveTo(0, 30, -9, 20); g.closePath(); g.fillStyle = lg(-11, 0, 11, 0, ['#8d939a', '#dfe3e7', '#a6acb2']); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.restore(); }
function woodPanel(x, y, w, h, r) {
  if (R3) return glassPanel(x, y, w, h, r);
  const k = g.getTransform().a; g.save(); g.shadowColor = 'rgba(20,10,0,.4)'; g.shadowBlur = 5 * k; g.shadowOffsetY = 2 * k; g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = lg(x, y, x, y + h, ['#a0703f', '#7a4f2a']); g.fill(); g.restore();
  g.lineWidth = 2.5; g.strokeStyle = '#4a2c14'; g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke();
  g.strokeStyle = 'rgba(255,220,170,.28)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x + 3, y + 3, w - 6, h - 6, r - 3); g.stroke();
  g.strokeStyle = 'rgba(60,35,15,.22)'; g.lineWidth = 1; for (let i = 1; i < 4; i++) { const yy = y + h * i / 4; g.beginPath(); g.moveTo(x + 8, yy); g.bezierCurveTo(x + w * 0.3, yy - 2, x + w * 0.6, yy + 2, x + w - 8, yy); g.stroke(); }
}
const CARD_COL = { bt: '#3d8f5f', kompost: '#6aa33a', ladybug: '#d64535', trap: '#e8742c', bordo: '#2f8fb3', ilac: '#7a2a22', kurek: '#7d7468' };
function cardBody(c, i) {
  if (R3) return cardBody3(c, i);
  const r = cardRect(i), ry = r.y, cx = r.x + r.w / 2, k = g.getTransform().a;
  g.save(); g.shadowColor = 'rgba(20,10,0,.35)'; g.shadowBlur = 3.5 * k; g.shadowOffsetY = 1.5 * k; g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.fillStyle = lg(r.x, ry, r.x, ry + r.h, ['#fff6de', '#efd7a4']); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.clip(); g.fillStyle = CARD_COL[c.k]; g.fillRect(r.x, ry, r.w, 7);
  g.beginPath(); g.roundRect(r.x + 5, ry + 10, r.w - 10, 51, 9); g.fillStyle = c.k === 'ilac' ? rg(cx, ry + 34, 4, 40, ['#fde3dc', '#efb7a8']) : c.k === 'kurek' ? rg(cx, ry + 34, 4, 40, ['#f1ece2', '#d8cfbf']) : rg(cx, ry + 34, 4, 40, ['#eef8d9', '#bddc97']); g.fill(); g.strokeStyle = 'rgba(110,74,38,.3)'; g.lineWidth = 1.5; g.stroke();
  g.beginPath(); g.roundRect(r.x + 5, ry + 10, r.w - 10, 51, 9); g.clip();
  const cy = ry + 37;
  if (c.k === 'kurek') shovel(cx, cy - 2); else if (c.k === 'ilac') canIcon(cx, cy - 2, 1); else if (c.k === 'bt') btIcon(cx, cy - 2, 1); else { g.translate(cx, cy); g.scale(0.6, 0.6); g.translate(-cx, -cy); DRAW[c.k](cx, cy - 2, 0.6); }
  g.restore();
  g.lineWidth = 2.2; g.strokeStyle = '#6e4a26'; g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.stroke();
  g.beginPath(); g.roundRect(cx - 24, ry + r.h - 23, 48, 18, 9); g.fillStyle = '#4a2c14'; g.fill();
  g.font = '800 14px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff6e3';
  if (c.k === 'kurek') g.fillText('Kaldır', cx, ry + r.h - 9.5); else { leafToken(cx - 13, ry + r.h - 14, 5.5, 0, true); g.fillText(c.cost, cx + 6, ry + r.h - 9.5); }
  g.textAlign = 'left';
}
function drawHUD(t) {
  if (R3) emekPanel3(); else {
  blit(sprite('p_emek', 0, 0, 122, 106, () => woodPanel(8, 8, 104, 88, 14)), 0, 0);
  if (R3) g.drawImage(R3.thumbs.gold, 36, 11, 48, 48); else leafToken(60, 36, 17, t); g.textAlign = 'center'; S.emS = S.emS == null ? S.emek : S.emS; if (S.emek > S.emS) S.emP = 1; S.emS = S.emek; S.emP = (S.emP || 0) * 0.9; g.font = `800 ${24 + S.emP * 7}px "Baloo 2",system-ui,sans-serif`; g.fillStyle = 'rgba(40,20,5,.5)'; g.fillText(S.emek, 61, 82); g.fillStyle = '#fff6e3'; g.fillText(S.emek, 60, 80); g.font = '700 12px "Baloo 2",system-ui,sans-serif'; g.fillStyle = 'rgba(255,240,215,.8)'; g.fillText('EMEK', 60, 93); g.textAlign = 'left';
  }
  shown().forEach((c, i) => {
    const r = cardRect(i), sel = S.sel === c.k, afford = S.emek >= c.cost, ready = S.cd[c.k] <= 0, lift = sel ? (R3 ? 3 : 6) : 0, ry = r.y - lift, cx = r.x + r.w / 2;
    if (sel) { g.strokeStyle = `rgba(255,190,50,${0.35 + 0.2 * Math.sin(t * 6)})`; g.lineWidth = 9; g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.stroke(); }
    blit(sprite('card_' + c.k + i, r.x - 8, 0, r.w + 16, r.h + 16, () => cardBody(c, i)), 0, -lift);
    if (!S.avail.includes(c.k)) { g.save(); g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.clip(); g.fillStyle = 'rgba(60,45,30,.72)'; g.fillRect(r.x, ry, r.w, r.h); g.restore(); const lx = cx, ly = ry + 40; g.strokeStyle = '#e8d7b0'; g.lineWidth = 3.5; g.beginPath(); g.arc(lx, ly - 6, 7, Math.PI, 0); g.stroke(); g.beginPath(); g.roundRect(lx - 10, ly - 6, 20, 16, 3); g.fillStyle = '#e8d7b0'; g.fill(); blob(lx, ly + 1, 2, 2.5, '#5a4630'); return; }
    if (sel) { g.lineWidth = 3.5; g.strokeStyle = '#ffb627'; g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.stroke(); }
    if (c.k === 'bt') {
      if (S.btReady) { g.strokeStyle = `rgba(90,220,130,${0.6 + 0.35 * Math.sin(t * 6)})`; g.lineWidth = 4; g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.stroke(); g.beginPath(); g.roundRect(cx - 24, ry + 2, 48, 16, 8); g.fillStyle = '#2f7a4c'; g.fill(); g.fillStyle = '#fff'; g.font = '800 12px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(BT_LIFE > 0 ? `HAZIR ${Math.ceil(S.btLife)}` : 'HAZIR', cx, ry + 14); g.textAlign = 'left'; return; }
      if (S.btPrep != null) { g.save(); g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.clip(); g.fillStyle = 'rgba(20,60,35,.45)'; g.fillRect(r.x, ry, r.w, r.h); const f = S.btPrep / BT_PREP, ccy = ry + (R3 ? 24 : 36); g.fillStyle = 'rgba(10,30,18,.55)'; g.beginPath(); g.moveTo(cx, ccy); g.arc(cx, ccy, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.closePath(); g.fill(); g.fillStyle = '#eaffef'; g.font = '800 18px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(Math.ceil(S.btPrep), cx, ccy + 6); g.textAlign = 'left'; g.restore(); return; }
    }
    if (c.k !== 'kurek' && (!afford || !ready)) {
      g.save(); g.beginPath(); g.roundRect(r.x, ry, r.w, r.h, 12); g.clip(); g.fillStyle = 'rgba(50,30,12,.42)'; g.fillRect(r.x, ry, r.w, r.h);
      if (!afford) { g.fillStyle = 'rgba(214,69,53,.35)'; g.fillRect(r.x, ry + r.h - (R3 ? 18 : 26), r.w, R3 ? 18 : 26); }
      if (!ready) { const f = S.cd[c.k] / c.cd, ccy = ry + (R3 ? 24 : 36); g.fillStyle = 'rgba(30,18,6,.5)'; g.beginPath(); g.moveTo(cx, ccy); g.arc(cx, ccy, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); g.closePath(); g.fill(); g.fillStyle = '#fff6e3'; g.font = '800 18px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(Math.ceil(S.cd[c.k]), cx, ccy + 6); g.textAlign = 'left'; }
      g.restore();
    }
  });
  if (R3) { hasatPanel3(t); return; }
  const hx = 648, hy = 8, bx = hx + 14, by = hy + 40, bw = 276;
  g.textAlign = 'left';
  blit(sprite('p_hasat', hx - 6, 0, 318, 106, () => { woodPanel(hx, hy, 304, 88, 14); grapeIcon(hx + 26, hy + 22, 5.2); g.beginPath(); g.roundRect(bx, by, bw, 17, 8.5); g.fillStyle = '#3a210e'; g.fill(); g.font = '600 12px "Baloo 2",system-ui,sans-serif'; g.fillStyle = 'rgba(255,240,215,.85)'; g.fillText('%70 altı: verim kaybı', bx, hy + 76); }), 0, 0);
  S.hvS = S.hvS == null ? S.harvest : S.hvS + (S.harvest - S.hvS) * 0.07; const hv = clamp(S.harvest, 0, 100), hs = clamp(S.hvS, 0, 100);
  { const ht = 'Hasat %' + Math.round(hv), tt = S.temp != null ? S.temp + '°C' : ''; let fs = 20, tw = 0;
    g.font = '800 14px "Baloo 2",system-ui,sans-serif'; tw = tt ? g.measureText(tt).width + 8 : 0;
    do { g.font = `800 ${fs}px "Baloo 2",system-ui,sans-serif`; fs--; } while (g.measureText(ht).width + tw > 140 && fs > 13);
    const hw = g.measureText(ht).width; g.fillStyle = '#fff6e3'; g.fillText(ht, hx + 46, hy + 30);
    if (tt) { g.font = '800 14px "Baloo 2",system-ui,sans-serif'; g.fillStyle = S.temp >= 32 ? '#ffb08a' : '#fff0c8'; g.fillText(tt, hx + 46 + hw + 8, hy + 29); } }
  weatherIcon(hx + 204, hy + 22, 13, S.nightA > 0.5 ? 'gece' : S.weather, t);
  { const dl = S.dayLabel || 'Hazırlık'; let fs = 14; do { g.font = `700 ${fs}px "Baloo 2",system-ui,sans-serif`; fs--; } while (g.measureText(dl).width > 46 && fs > 10); g.fillStyle = 'rgba(255,246,227,.92)'; g.fillText(dl, hx + 221, hy + 28); }
  g.save(); g.translate(hx + 284, hy + 21); g.beginPath(); g.arc(0, 0, 13, 0, Math.PI * 2); g.fillStyle = 'rgba(30,15,5,.35)'; g.fill(); g.strokeStyle = 'rgba(255,246,227,.55)'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#fff6e3'; g.beginPath(); g.roundRect(-5.5, -6.5, 4, 13, 1.5); g.roundRect(1.5, -6.5, 4, 13, 1.5); g.fill(); g.restore();
  const col = hv > 85 ? ['#b569c4', '#6b2d7e'] : hv > 75 ? ['#e3a04f', '#b0661e'] : ['#ff7a66', '#c0392b'];
  if (hs > hv + 0.2) { g.beginPath(); g.roundRect(bx + 2, by + 2, (bw - 4) * hs / 100, 13, 6.5); g.fillStyle = '#ff9a7a'; g.fill(); }
  if (hv > 0) { g.beginPath(); g.roundRect(bx + 2, by + 2, (bw - 4) * hv / 100, 13, 6.5); g.fillStyle = lg(0, by, 0, by + 17, col); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.roundRect(bx + 6, by + 3.5, Math.max(0, (bw - 12) * hv / 100), 4, 2); g.fill(); }
  const tx = bx + bw * 0.7; g.fillStyle = '#ffd34d'; g.fillRect(tx - 1.5, by - 4, 3, 25); tri(tx + 1, by - 4, tx + 10, by - 1, tx + 1, by + 2); g.fill();
  if (S.res > 0 || S.residue > 0) { g.fillStyle = '#ffb4a8'; g.font = '800 12px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'right'; g.fillText(`Direnç ${S.res} · Kalıntı ${S.residue}`, bx + bw, hy + 76); g.textAlign = 'left'; }
  else { const prog = S.plan.length ? S.pi / S.plan.length : 0; g.fillStyle = 'rgba(255,240,215,.85)'; g.font = '600 12px "Baloo 2",system-ui,sans-serif'; g.fillText('Sezon', bx + 148, hy + 76); g.beginPath(); g.roundRect(bx + 186, hy + 68, 88, 8, 4); g.fillStyle = 'rgba(30,15,5,.45)'; g.fill(); if (prog > 0) { g.beginPath(); g.roundRect(bx + 186, hy + 68, 88 * prog, 8, 4); g.fillStyle = '#ffd34d'; g.fill(); } }
}
function drawMorningCard(b, t, a, sc) {
  g.save(); g.globalAlpha = a; g.translate(W / 2, 290); g.scale(sc, sc);
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.beginPath(); g.roundRect(-300, -92, 600, 184, 22); g.fillStyle = lg(0, -92, 0, 92, ['#fff6e2', '#f0dcb0']); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = '#6e4a26'; g.stroke();
  g.beginPath(); g.roundRect(-300, -92, 600, 46, [22, 22, 0, 0]); g.fillStyle = '#4a2c14'; g.fill();
  g.fillStyle = '#fff6e3'; g.font = '800 26px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText(b.text, 0, -60); g.textAlign = 'left';
  const icons = ['trap', 'grape'];
  b.rows.forEach(([lab, txt], i) => {
    const y = -16 + i * 58; g.save(); g.beginPath(); g.arc(-252, y + 14, 24, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(110,74,38,.4)'; g.stroke(); g.restore();
    weatherIcon(-252, y + 14 + (i ? 6 : 6), i ? 18 : 18, icons[i], t);
    g.fillStyle = i === 0 && b.hot ? '#b0452f' : '#6e4a26'; g.font = '800 15px "Baloo 2",system-ui,sans-serif'; g.fillText(lab.toUpperCase(), -212, y + 6);
    let fs = 19; do { g.font = `700 ${fs}px "Baloo 2",system-ui,sans-serif`; fs--; } while (g.measureText(txt).width > 470 && fs > 12); g.fillStyle = '#3a2414'; g.fillText(txt, -212, y + 30);
    if (i === 0) { g.strokeStyle = 'rgba(110,74,38,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-270, y + 46); g.lineTo(270, y + 46); g.stroke(); }
  });
  g.restore();
}
// 3B görünümde bildirimler oyun alanını kapatmaz: üst panelin altında ince şerit.
const TINT = { gece: '#27365E', trap: '#4a2f66', moth: '#4a2f66', 'sıcak': '#7a4420', 'yağmurlu': '#2f4a58' };
// ---- 3B görünümün ince üst paneli: ufuk görünsün ----
function emekPanel3() {
  blit(sprite('p_emek3', 0, 0, 122, 80, () => glassPanel(8, 6, 104, 63, 13)), 0, 0); g.drawImage(R3.thumbs.gold, 12, 14, 38, 38);
  S.emS = S.emS == null ? S.emek : S.emS; if (S.emek > S.emS) S.emP = 1; S.emS = S.emek; S.emP = (S.emP || 0) * 0.9;
  g.textAlign = 'center'; g.font = `800 ${25 + S.emP * 7}px ${F3}`; g.fillStyle = '#fff6e3'; g.fillText(S.emek, 78, 41); g.font = `700 11px ${F3}`; g.fillStyle = '#cbbf9e'; g.fillText('EMEK', 78, 57); g.textAlign = 'left';
}
function hasatPanel3(t) {
  const hx = 648, hy = 6, bx = hx + 12, by = hy + 34, bw = 238;
  blit(sprite('p_hasat3', hx - 6, 0, 318, 80, () => { glassPanel(hx, hy, 304, 63, 13); grapeIcon(hx + 22, hy + 17, 4.2); g.beginPath(); g.roundRect(bx, by, bw, 14, 7); g.fillStyle = 'rgba(10,14,10,.6)'; g.fill(); }), 0, 0);
  S.hvS = S.hvS == null ? S.harvest : S.hvS + (S.harvest - S.hvS) * 0.07; const hv = clamp(S.harvest, 0, 100), hs = clamp(S.hvS, 0, 100);
  g.font = `800 ${S.temp != null ? 15.5 : 18}px ${F3}`; const ht = 'Hasat %' + Math.round(hv), hw = g.measureText(ht).width; g.fillStyle = '#fff6e3'; g.fillText(ht, hx + 38, hy + 24);
  if (S.temp != null) { g.font = `700 12px ${F3}`; g.fillStyle = S.temp >= 32 ? '#ffb08a' : '#e9dfc4'; g.fillText(S.temp + '°C', hx + 43 + hw, hy + 23); }
  weatherIcon(hx + 192, hy + 17, 10.5, S.nightA > 0.5 ? 'gece' : S.weather, t);
  { const dl = S.dayLabel || 'Hazırlık'; let fs = 13; do { g.font = `700 ${fs}px ${F3}`; fs -= 0.5; } while (g.measureText(dl).width > 46 && fs > 9.5); g.fillStyle = '#fff6e3'; g.fillText(dl, hx + 206, hy + 22); }
  g.beginPath(); g.arc(hx + 278, hy + 31, 19, 0, 7); g.fillStyle = 'rgba(255,240,200,.14)'; g.fill(); g.strokeStyle = 'rgba(255,240,200,.5)'; g.lineWidth = 1.4; g.stroke(); g.fillStyle = '#fff6e3'; g.beginPath(); g.roundRect(hx + 271, hy + 23, 5, 16, 1.6); g.roundRect(hx + 280, hy + 23, 5, 16, 1.6); g.fill();
  const col = hv > 85 ? ['#a66fd0', '#68408C'] : hv > 75 ? ['#e3a04f', '#b0661e'] : ['#ff7a66', '#c0392b'];
  if (hs > hv + 0.2) { g.beginPath(); g.roundRect(bx + 1.5, by + 1.5, (bw - 3) * hs / 100, 11, 5.5); g.fillStyle = '#ff9a7a'; g.fill(); }
  if (hv > 0) { g.beginPath(); g.roundRect(bx + 1.5, by + 1.5, (bw - 3) * hv / 100, 11, 5.5); g.fillStyle = lg(0, by, 0, by + 14, col); g.fill(); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.roundRect(bx + 5, by + 3, Math.max(0, (bw - 10) * hv / 100), 3, 1.5); g.fill(); }
  const tx = bx + bw * 0.7; g.fillStyle = '#ffd34d'; g.fillRect(tx - 1, by - 3, 2.5, 20); tri(tx + 1, by - 3, tx + 9, by, tx + 1, by + 3); g.fill();
  if (S.res > 0 || S.residue > 0) { g.fillStyle = '#ffb4a8'; g.font = `700 10.5px ${F3}`; g.fillText(`Direnç ${S.res} · Kalıntı ${S.residue}`, bx, hy + 59); }
  else { const prog = S.plan.length ? S.pi / S.plan.length : 0; g.beginPath(); g.roundRect(bx, hy + 53, bw, 4, 2); g.fillStyle = 'rgba(255,240,200,.18)'; g.fill(); if (prog > 0) { g.beginPath(); g.roundRect(bx, hy + 53, bw * prog, 4, 2); g.fillStyle = '#e6bc68'; g.fill(); } }
}
function toast3(b, t) {
  const D = b.dur || 4.2, a = clamp(Math.min(b.t / 0.25, (D - b.t) / 0.4), 0, 1), y = 104 - (1 - a) * 14, rows = b.rows, w = rows ? 620 : 560, h = rows ? 70 : 46, x = W / 2 - w / 2;
  g.save(); g.globalAlpha = a; const k = g.getTransform().a; g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 10 * k; g.shadowOffsetY = 3 * k; g.beginPath(); g.roundRect(x, y, w, h, 14); g.fillStyle = 'rgba(32,44,35,.94)'; g.fill(); g.shadowColor = 'transparent'; g.save(); g.clip(); g.fillStyle = TINT[b.icon] || '#68408C'; g.fillRect(x, y, 50, h); g.restore(); g.lineWidth = 1; g.strokeStyle = 'rgba(255,240,200,.28)'; g.stroke();
  weatherIcon(x + 25, y + h / 2 + (b.icon === 'grape' || b.icon === 'trap' ? 5 : 0), 13, b.icon || 'güneşli', t);
  const fit = (txt, wt, mx, max) => { let fs = mx; do { g.font = `${wt} ${fs}px ${F3}`; fs -= 0.5; } while (g.measureText(txt).width > max && fs > 9); };
  if (!rows) { fit(b.text, 800, 17, w - 74); g.fillStyle = '#ffe2a0'; g.fillText(b.text, x + 62, y + 20); fit(b.sub || '', 500, 13.5, w - 74); g.fillStyle = '#f3ecd8'; g.fillText(b.sub || '', x + 62, y + 38); }
  else rows.forEach(([l, tx], i) => { const yy = y + 14 + i * 32; g.font = `800 11px ${F3}`; g.fillStyle = i === 0 && b.hot ? '#ffb35c' : '#cbbf9e'; g.fillText(l, x + 62, yy); fit(tx, 700, 14, w - 74); g.fillStyle = '#fff4d8'; g.fillText(tx, x + 62, yy + 15.5); });
  g.restore();
}
function drawBanner(b, t) {
  if (R3) return toast3(b, t);
  const D = b.dur || 4.2, a = b.t < 0.4 ? b.t / 0.4 : b.t > D - 0.6 ? (D - b.t) / 0.6 : 1, sc = b.t < 0.45 ? Math.max(0.01, easeBack(b.t / 0.45)) : 1;
  const y = 250, c = b.fore ? ['#3f8fb3', '#25607c', '#1b4a60'] : ['#8a3f8f', '#5e2463', '#461a4a'];
  if (b.rows) return drawMorningCard(b, t, clamp(a, 0, 1), sc);
  g.save(); g.globalAlpha = clamp(a, 0, 1); g.translate(W / 2, y); g.scale(sc, sc);
  for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * 262, -26); g.lineTo(d * 310, -26); g.lineTo(d * 292, 6); g.lineTo(d * 310, 38); g.lineTo(d * 262, 38); g.closePath(); g.fillStyle = c[2]; g.fill(); }
  g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 16; g.shadowOffsetY = 6; g.beginPath(); g.roundRect(-275, -44, 550, 88, 20); g.fillStyle = lg(0, -44, 0, 44, [c[0], c[1]]); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.roundRect(-267, -36, 534, 72, 15); g.stroke(); g.setLineDash([]);
  blob(-218, 0, 30, 30, '#fff6e3', 'rgba(0,0,0,.2)', 3); weatherIcon(-218, b.icon === 'grape' ? 6 : b.icon === 'moth' ? -2 : b.icon === 'trap' ? 6 : 0, 20, b.icon || 'güneşli', t);
  g.fillStyle = '#fff6e3'; g.textAlign = 'center'; { let fs = 34; do { g.font = `800 ${fs}px "Baloo 2",system-ui,sans-serif`; fs -= 2; } while (g.measureText(b.text).width > 430 && fs > 20); } g.fillText(b.text, 30, -4); let fs = 17; do { g.font = `600 ${fs}px "Baloo 2",system-ui,sans-serif`; fs--; } while (g.measureText(b.sub || '').width > 440 && fs > 11); g.fillStyle = 'rgba(255,246,227,.9)'; g.fillText(b.sub || '', 30, 25); g.textAlign = 'left';
  g.restore();
}

