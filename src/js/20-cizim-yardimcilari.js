// ================= ÇİZİM YARDIMCILARI =================
// ================= ÇİZİM YARDIMCILARI =================
const INK = '#3a2414';
let RS = 7; function rnd() { RS = (RS * 16807) % 2147483647; return (RS - 1) / 2147483646; }
function blob(x, y, rx, ry, fill, stroke, lw) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = fill; g.fill(); if (stroke) { g.lineWidth = lw || 2.5; g.strokeStyle = stroke; g.stroke(); } }
function lg(x0, y0, x1, y1, st, c) { const gr = (c || g).createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => gr.addColorStop(i / (st.length - 1), s)); return gr; }
function rg(x, y, r0, r1, st, c) { const gr = (c || g).createRadialGradient(x, y, r0, x, y, r1); st.forEach((s, i) => gr.addColorStop(i / (st.length - 1), s)); return gr; }
function mix(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; }
const easeBack = a => { const c = 1.9; return 1 + (c + 1) * Math.pow(a - 1, 3) + c * Math.pow(a - 1, 2); };
function sprite(key, x0, y0, w, h, fn) {
  let c = SPC[key]; if (c) return c;
  c = document.createElement('canvas'); c.width = Math.ceil(w * SPR); c.height = Math.ceil(h * SPR);
  const old = g; g = c.getContext('2d'); g.scale(SPR, SPR); g.translate(-x0, -y0); try { fn(); } finally { g = old; }
  c._x0 = x0; c._y0 = y0; c._w = w; c._h = h; return SPC[key] = c;
}
function blit(c, x, y) { g.drawImage(c, x + c._x0, y + c._y0, c._w, c._h); }
function shadow(x, y, rx) { const c = sprite('shadow', -50, -15, 100, 30, () => { g.save(); g.scale(1, 0.3); g.fillStyle = rg(0, 0, 0, 50, ['rgba(45,22,5,.42)', 'rgba(45,22,5,.2)', 'rgba(45,22,5,0)']); g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.restore(); }); g.drawImage(c, x - rx, y - rx * 0.3, rx * 2, rx * 0.6); }
function tri(a, b, c, d, e, f) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.lineTo(e, f); g.closePath(); }
function eyes(x, y, s, look, mood, t, ph) {
  const bl = t != null && ((t * 0.8 + (ph || 0) * 1.7) % 3.7) < 0.13 && mood !== 'angry';
  for (const d of [-1, 1]) {
    const ex = x + d * s * 0.58;
    if (bl) { g.strokeStyle = INK; g.lineWidth = Math.max(1.3, s * 0.22); g.beginPath(); g.moveTo(ex - s * 0.4, y + s * 0.05); g.quadraticCurveTo(ex, y + s * 0.32, ex + s * 0.4, y + s * 0.05); g.stroke(); continue; }
    blob(ex, y, s * 0.46, s * 0.56, '#fff', INK, Math.max(1.1, s * 0.2));
    blob(ex + (look || 0) * s * 0.14, y + s * 0.1, s * 0.25, s * 0.31, INK);
    blob(ex + (look || 0) * s * 0.14 - s * 0.08, y - s * 0.03, s * 0.09, s * 0.09, '#fff');
  }
  if (mood === 'angry') { g.strokeStyle = INK; g.lineWidth = Math.max(1.6, s * 0.3); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - s * 1.05, y - s * 0.75); g.lineTo(x - s * 0.15, y - s * 0.42); g.moveTo(x + s * 1.05, y - s * 0.75); g.lineTo(x + s * 0.15, y - s * 0.42); g.stroke(); }
}
function leafToken(x, y, s, t, noGlow) {
  g.save(); g.translate(x, y);
  if (!noGlow) { const p = 1 + Math.sin(t * 4) * 0.08, gl = sprite('glow', -30, -30, 60, 60, () => { g.fillStyle = rg(0, 0, 5, 30, ['rgba(255,220,90,.55)', 'rgba(255,200,60,0)']); g.beginPath(); g.arc(0, 0, 30, 0, 7); g.fill(); }); g.drawImage(gl, -s * 1.8 * p, -s * 1.8 * p, s * 3.6 * p, s * 3.6 * p); }
  g.rotate(Math.sin(t * 3) * 0.15);
  g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(s * 1.1, -s * 0.6, s * 0.9, s * 0.7, 0, s); g.bezierCurveTo(-s * 0.9, s * 0.7, -s * 1.1, -s * 0.6, 0, -s);
  g.fillStyle = rg(-s * 0.3, -s * 0.35, 1, s * 1.3, ['#fffbd0', '#ffd34d', '#f0a51c']); g.fill(); g.strokeStyle = '#a8650a'; g.lineWidth = Math.max(1.5, s * 0.13); g.stroke();
  g.lineWidth = Math.max(1, s * 0.09); g.beginPath(); g.moveTo(0, -s * 0.8); g.lineTo(0, s * 1.15); g.moveTo(0, -s * 0.1); g.lineTo(s * 0.45, -s * 0.45); g.moveTo(0, s * 0.25); g.lineTo(-s * 0.45, -s * 0.1); g.stroke();
  blob(-s * 0.35, -s * 0.35, s * 0.18, s * 0.28, 'rgba(255,255,255,.7)');
  g.restore();
  if (!noGlow) for (let k = 0; k < 2; k++) { const a = t * 2 + k * 3.1, r = s * 1.35; spark(x + Math.cos(a) * r, y + Math.sin(a) * r, 2.6 + Math.sin(t * 6 + k) * 1.2); }
}
function spark(x, y, s) { g.fillStyle = 'rgba(255,250,210,.95)'; g.beginPath(); g.moveTo(x, y - s * 1.6); g.quadraticCurveTo(x, y, x + s * 1.6, y); g.quadraticCurveTo(x, y, x, y + s * 1.6); g.quadraticCurveTo(x, y, x - s * 1.6, y); g.quadraticCurveTo(x, y, x, y - s * 1.6); g.fill(); }

// ---- birimler
const STATIC = {
  kompost() {
    const x = 0, y = 0; shadow(x, y + 29, 38);
    g.beginPath(); g.moveTo(x - 27, y + 4); g.bezierCurveTo(x - 24, y - 20, x + 20, y - 24, x + 27, y + 4); g.closePath();
    g.fillStyle = lg(x, y - 22, x, y + 4, ['#74482a', '#3e2410']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    [[-16, -3, '#8a5a34'], [-6, -11, '#a06c40'], [13, -9, '#8a5a34'], [18, -2, '#a3c46a'], [-20, 0, '#f1e6cc'], [3, -4, '#7a4a26'], [-11, -6, '#c98a52']].forEach(([a, b, c]) => blob(x + a, y + b, 3, 2.1, c));
    g.strokeStyle = '#4f7f22'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 12, y - 11); g.quadraticCurveTo(x - 14, y - 19, x - 11, y - 24); g.stroke();
    for (let i = 0; i < 3; i++) {
      const yy = y + 2 + i * 9; g.beginPath(); g.roundRect(x - 30, yy, 60, 8, 2); g.fillStyle = lg(x, yy, x, yy + 8, ['#dca468', '#a76c3a']); g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
      g.strokeStyle = 'rgba(100,55,20,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 22 + i * 5, yy + 4); g.lineTo(x - 8 + i * 5, yy + 4); g.moveTo(x + 6 - i * 3, yy + 3); g.lineTo(x + 20 - i * 3, yy + 3); g.stroke();
    }
    for (const d of [-1, 1]) { g.beginPath(); g.roundRect(x + d * 29 - 4, y - 3, 8, 34, 2); g.fillStyle = lg(x + d * 29 - 4, 0, x + d * 29 + 4, 0, ['#9a6038', '#7a4a26']); g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke(); }
  },
  worm() {
    g.lineCap = 'round';
    const path = () => { g.beginPath(); g.moveTo(0, 6); g.quadraticCurveTo(8, -6, 1, -18); };
    path(); g.strokeStyle = INK; g.lineWidth = 12.5; g.stroke(); path(); g.strokeStyle = '#ef968f'; g.lineWidth = 9; g.stroke();
    g.strokeStyle = '#d06c66'; g.lineWidth = 1.4; [[3.2, 1], [4.4, -4], [3.6, -9]].forEach(([a, b]) => { g.beginPath(); g.moveTo(a - 3.4, b); g.lineTo(a + 3.4, b - 1); g.stroke(); });
    blob(1, -22, 7.2, 6.6, '#f2a19a', INK, 2.2); blob(-1.5, -25, 2.4, 1.4, 'rgba(255,255,255,.6)');
    eyes(1, -23.5, 3.6, 0.6, '');
    blob(-4.6, -19.6, 1.8, 1.1, 'rgba(220,80,80,.5)'); blob(6.6, -19.6, 1.8, 1.1, 'rgba(220,80,80,.5)');
    g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.arc(1, -20.5, 2.3, 0.25, Math.PI - 0.25); g.stroke();
  },
  ladybug() {
    const x = 0, y = 0; shadow(x, y + 29, 32);
    g.beginPath(); g.rect(x - 4, y + 6, 8, 23); g.fillStyle = lg(x - 4, 0, x + 4, 0, ['#8a5530', '#c08a52', '#8a5530']); g.fill(); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.roundRect(x - 25, y - 16, 50, 26, 4); g.fillStyle = lg(x, y - 16, x, y + 10, ['#e6b87a', '#b98549']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(110,65,25,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 23, y - 3); g.lineTo(x + 23, y - 3); g.stroke();
    [[-15, -9], [-4, -9], [7, -9], [18, -9], [-15, 3], [-4, 3], [7, 3]].forEach(([a, b], i) => { const s = i % 3 === 1 ? 4.2 : 3.6; blob(x + a, y + b, s, s, '#f1dca8', INK, 1.4); blob(x + a, y + b, s * 0.55, s * 0.55, '#4a2a12'); });
    blob(x + 18, y + 3, 4.6, 4.6, '#4a2a12', INK, 1.4);
    g.lineJoin = 'round'; tri(x - 32, y - 13, x, y - 35, x + 32, y - 13); g.fillStyle = lg(x, y - 35, x, y - 13, ['#d8754d', '#9c3f26']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(70,20,10,.35)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x - 20, y - 20); g.lineTo(x + 20, y - 20); g.moveTo(x - 10, y - 27); g.lineTo(x + 10, y - 27); g.stroke();
    g.strokeStyle = 'rgba(255,210,170,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 27, y - 15); g.lineTo(x - 2, y - 32); g.stroke();
  },
  trap() {
    const x = 0, y = 0;
    g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 28); g.lineTo(x, y + 4); g.strokeStyle = INK; g.lineWidth = 6.5; g.stroke(); g.strokeStyle = '#a2703f'; g.lineWidth = 3.8; g.stroke();
    g.strokeStyle = '#6d6a64'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x, y - 31); g.stroke();
    g.lineJoin = 'round';
    tri(x - 32, y + 10, x, y - 30, x + 32, y + 10); g.fillStyle = lg(x, y - 30, x, y + 10, ['#ffab5e', '#e0631f']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    tri(x - 25, y + 7, x, y - 22, x + 25, y + 7); g.fillStyle = lg(x, y - 22, x, y + 7, ['#fffdf6', '#efe6cf']); g.fill();
    tri(x - 18, y + 7, x, y - 11, x + 18, y + 7); g.fillStyle = '#3a2b20'; g.fill();
    g.beginPath(); g.roundRect(x - 20, y + 2, 40, 7, 2); g.fillStyle = lg(x, y + 2, x, y + 9, ['#ffe48f', '#e7b23a']); g.fill(); g.lineWidth = 1.4; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 16, y + 3.6); g.lineTo(x + 10, y + 3.6); g.stroke();
    blob(x, y - 4, 3.4, 3.4, '#d64535', INK, 1.2); blob(x - 1, y - 5, 1, 1, 'rgba(255,255,255,.8)');
  },
  bordo() {
    const x = 0, y = 0; shadow(x, y + 29, 30);
    g.lineCap = 'round';
    const hose = () => { g.beginPath(); g.moveTo(x + 12, y + 18); g.bezierCurveTo(x + 32, y + 26, x + 32, y + 4, x + 22, y - 3); };
    hose(); g.strokeStyle = INK; g.lineWidth = 6.5; g.stroke(); hose(); g.strokeStyle = '#3b3b3b'; g.lineWidth = 3.5; g.stroke();
  },
  kukurt() {
    const x = 0, y = 0; shadow(x, y + 29, 30);
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 13, y + 18); g.lineTo(x - 15, y + 28); g.moveTo(x + 11, y + 18); g.lineTo(x + 13, y + 28); g.stroke();
    g.beginPath(); g.moveTo(x + 16, y + 2); g.lineTo(x + 34, y - 6); g.strokeStyle = INK; g.lineWidth = 6.5; g.stroke(); g.strokeStyle = '#9aa0a6'; g.lineWidth = 3.8; g.stroke();
    g.beginPath(); g.moveTo(x + 33, y - 11); g.lineTo(x + 41, y - 8); g.lineTo(x + 38, y - 1); g.lineTo(x + 31, y - 3); g.closePath(); g.fillStyle = '#6d7277'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = INK; g.stroke();
    g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 15, y - 12); g.lineTo(x - 10, y - 30); g.lineTo(x + 8, y - 30); g.lineTo(x + 13, y - 12); g.closePath(); g.fillStyle = lg(x, y - 30, x, y - 12, ['#e8c13a', '#b58c0e']); g.fill(); g.lineWidth = 2.3; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(x - 1, y - 30, 9, 3, 0, 0, 7); g.fillStyle = '#fff06a'; g.fill(); g.lineWidth = 1.6; g.stroke();
    [[-4, -31], [2, -32], [-1, -29]].forEach(([a, b]) => blob(x + a, y + b, 1.6, 1.2, '#f6e04a'));
    g.beginPath(); g.roundRect(x - 23, y - 14, 42, 34, 11); g.fillStyle = lg(x - 23, 0, x + 19, 0, ['#c99a0c', '#f7da4a', '#e6bc1c', '#b88a08']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(120,85,0,.5)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - 21, y - 4); g.lineTo(x + 17, y - 4); g.moveTo(x - 21, y + 12); g.lineTo(x + 17, y + 12); g.stroke();
    blob(x - 17, y - 2, 2.6, 8, 'rgba(255,250,220,.45)');
    blob(x + 9, y + 4, 6.5, 6.5, '#fffbe0', INK, 1.4); g.fillStyle = '#8a6a00'; g.font = '800 10px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('S', x + 9, y + 7.5); g.textAlign = 'left';
  },
  tank() {
    const x = 0, y = 0;
    g.beginPath(); g.roundRect(x - 22, y - 19, 38, 47, 13); g.fillStyle = lg(x - 22, 0, x + 16, 0, ['#8f4a20', '#e7a065', '#c77236', '#8f4a20']); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(90,40,15,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 20, y - 11); g.lineTo(x + 14, y - 11); g.moveTo(x - 20, y + 21); g.lineTo(x + 14, y + 21); g.stroke();
    [[-17, -15], [11, -15], [-17, 25], [11, 25]].forEach(([a, b]) => blob(x + a, y + b, 1.3, 1.3, '#6b3414'));
    g.beginPath(); g.roundRect(x - 15, y + 2, 24, 15, 6); g.fillStyle = '#163e4e'; g.fill();
    blob(x - 14, y - 6, 3, 9, 'rgba(255,230,200,.35)');
  }
};
const spr = k => sprite('u_' + k, -50, -62, 104, 102, STATIC[k]);
const DRAW = {
  korkuluk(x, y) { g.strokeStyle = '#8d6c47'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y + 32); g.lineTo(x, y - 20); g.moveTo(x - 26, y - 6); g.lineTo(x + 26, y - 6); g.stroke(); g.fillStyle = '#4d78a0'; g.fillRect(x - 13, y - 12, 26, 28); g.fillRect(x - 24, y - 11, 48, 10); blob(x, y - 24, 11, 11, '#e8cf9a', '#a07a3a', 2); g.fillStyle = '#cfa24e'; g.fillRect(x - 18, y - 34, 36, 5); g.fillRect(x - 9, y - 45, 18, 12); },
  ag(x, y) { g.strokeStyle = '#6f8a6a'; g.lineWidth = 2; g.beginPath(); for (let i = -3; i <= 3; i++) { g.moveTo(x + i * 9, y - 28); g.lineTo(x + i * 9, y + 26); g.moveTo(x - 27, y - 1 + i * 9); g.lineTo(x + 27, y - 1 + i * 9); } g.stroke(); },
  kompost(x, y, t, u) {
    blit(spr('kompost'), x, y);
    g.save(); g.translate(x - 11, y - 24); g.rotate(Math.sin(t * 2) * 0.18); blob(-5, -1, 5, 2.6, '#8bc34a', '#4f7f22', 1.2); blob(5, -2, 5, 2.6, '#a5d36b', '#4f7f22', 1.2); g.restore();
    g.lineCap = 'round'; g.lineWidth = 2.5; for (let k = 0; k < 2; k++) { const ph = (t * 0.55 + k * 0.5) % 1; g.strokeStyle = `rgba(255,255,255,${0.45 * (1 - ph)})`; const sx = x - 18 + k * 30, sy = y - 12 - ph * 24; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 5, sy - 5, sx, sy - 10); g.quadraticCurveTo(sx - 5, sy - 15, sx, sy - 19); g.stroke(); }
    const ready = u && u.t > u.rate - 1.2, w = Math.sin(t * 3) * (ready ? 0.06 : 0.22);
    g.save(); g.translate(x + 7, y - 12); g.rotate(w); blit(spr('worm'), 0, 0); g.restore();
    if (ready) { g.globalAlpha = clamp((u.t - (u.rate - 1.2)) / 1.2, 0, 1); leafToken(x + 9, y - 50, 9, t); g.globalAlpha = 1; }
  },
  ladybug(x, y, t, u) {
    blit(spr('ladybug'), x, y);
    const pk = Math.max(0, Math.sin(t * 1.1 + 1)); if (pk > 0.05) { g.save(); g.beginPath(); g.arc(x + 18, y + 3, 4, 0, 7); g.clip(); ladybS(x + 14.5 + pk * 4.5, y + 3, 3.6, t, 2); g.restore(); }
    const rc = u && u.fire > 0 ? u.fire : 0;
    ladybS(x + 4 - rc * 6, y - 37 - rc * 4 + Math.sin(t * 2.2) * 0.8, 11.5, t, 0, false, true);
  },
  trap(x, y, t, u) {
    shadow(x, y + 29, 30);
    g.save(); g.translate(x, y + 28); g.rotate(Math.sin(t * 1.6) * 0.035); g.translate(-x, -(y + 28));
    blit(spr('trap'), x, y);
    const n = u ? u.caught : 0; for (let i = 0; i < n; i++) { const mx = x - 15 + i * 6, my = y + 5.5; g.fillStyle = '#8a6a48'; tri(mx - 3, my, mx + 2, my - 3, mx + 2, my + 2); g.fill(); blob(mx, my, 2.4, 1.3, '#5b3d26'); }
    g.restore();
    for (let k = 0; k < (LOWFX ? 3 : 6); k++) { const ph = (t * 0.45 + k / 6) % 1; const px = x + 14 + ph * 66, py = y - 6 + Math.sin(ph * 8 + k) * 6 - ph * 8; blob(px, py, 1.4 + ph * 2.6, 1.4 + ph * 2.6, `rgba(240,110,170,${0.55 * (1 - ph)})`); }
    if (u && u.caught >= u.cap) { g.fillStyle = 'rgba(214,69,53,.95)'; g.beginPath(); g.roundRect(x - 22, y - 50, 44, 18, 9); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#fff'; g.font = '800 13px "Baloo 2",system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('DOLU', x, y - 37); g.textAlign = 'left'; }
  },
  kukurt(x, y, t, u) {
    const off = u && u.off, f = u && u.fire > 0 ? u.fire : 0, hot = S && S.temp >= 32;
    blit(spr('kukurt'), x, y + f * 1.5);
    if (off) { g.beginPath(); g.roundRect(x - 23, y - 14, 42, 34, 11); g.fillStyle = 'rgba(70,62,50,.45)'; g.fill(); g.save(); g.translate(x + 26, y - 3); g.rotate(t * 0); g.strokeStyle = INK; g.lineWidth = 1.6; blob(0, 0, 5.5, 5.5, '#d64535', INK, 1.6); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-3.5, 0); g.lineTo(3.5, 0); g.moveTo(0, -3.5); g.lineTo(0, 3.5); g.stroke(); g.restore(); }
    if (off) { g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 10, y + 3); g.quadraticCurveTo(x - 7, y + 5, x - 4, y + 3); g.moveTo(x - 2, y + 3); g.quadraticCurveTo(x + 1, y + 5, x + 4, y + 3); g.stroke(); g.fillStyle = 'rgba(80,70,60,.8)'; g.font = '800 11px system-ui,sans-serif'; g.fillText('z', x + 6, y - 18 - Math.sin(t * 2) * 2); g.font = '800 8px system-ui,sans-serif'; g.fillText('z', x + 12, y - 25 - Math.sin(t * 2 + 1) * 2); }
    else { eyes(x - 3, y + 2, 4.2, 0.8, f > 0.3 || hot ? 'angry' : '', t, 3.1); g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); if (hot) g.arc(x - 3, y + 12, 2.4, Math.PI + 0.3, -0.3); else g.arc(x - 3, y + 7.5, 2.4, 0.3, Math.PI - 0.3); g.stroke(); }
    if (!off && hot && S.state === 'play') { const a = 0.6 + 0.4 * Math.sin(t * 7); g.save(); g.globalAlpha = a; tri(x, y - 62, x - 12, y - 42, x + 12, y - 42); g.fillStyle = '#e0503d'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = '900 14px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('!', x, y - 45); g.textAlign = 'left'; g.restore(); }
  },
  bordo(x, y, t, u) {
    const f = u && u.fire > 0 ? u.fire : 0, ph = f * 6;
    blit(spr('bordo'), x, y);
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(x + 22, y - 3); g.lineTo(x + 38, y - 14 - f * 3); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#b0b8be'; g.lineWidth = 2.6; g.stroke();
    blob(x + 39, y - 15 - f * 3, 3, 3, '#4a4a4a', INK, 1.3);
    g.beginPath(); g.moveTo(x - 3, y - 18); g.lineTo(x - 3, y - 27 + ph); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#777'; g.lineWidth = 2.6; g.stroke();
    g.beginPath(); g.moveTo(x - 12, y - 28 + ph); g.lineTo(x + 6, y - 28 + ph); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#c6ccd2'; g.lineWidth = 4; g.stroke();
    blit(spr('tank'), x, y);
    const lv = y + 7.5 + Math.sin(t * 3) * 1.2; g.beginPath(); g.moveTo(x - 14, lv); for (let i = 1; i <= 6; i++) g.lineTo(x - 14 + i * 3.6, lv + Math.sin(t * 6 + i) * 1.2); g.lineTo(x + 7.6, y + 13); g.quadraticCurveTo(x + 7.6, y + 16, x + 4, y + 16); g.lineTo(x - 10, y + 16); g.quadraticCurveTo(x - 14, y + 16, x - 14, y + 13); g.closePath(); g.fillStyle = '#3fb2d8'; g.fill();
    g.fillStyle = 'rgba(160,230,250,.55)'; g.fillRect(x - 13, lv + 1.2, 20, 1.6);
    blob(x + 2, y + 14 - ((t * 0.8) % 1) * 5, 1, 1, 'rgba(255,255,255,.75)');
    g.beginPath(); g.roundRect(x - 15, y + 2, 24, 15, 6); g.lineWidth = 1.8; g.strokeStyle = INK; g.stroke();
    eyes(x - 3, y - 4, 4.3, 0.8, f > 0.3 ? 'angry' : '', t, 2.1);
    g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); if (f > 0.3) g.arc(x - 3, y + 0.5, 2, 0, 7); else g.arc(x - 3, y - 1, 2.6, 0.3, Math.PI - 0.3); g.stroke();
    const dp = (t * 0.7) % 1; if (dp < 0.6) blob(x + 40, y - 12 + dp / 0.6 * 18, 1.7, 2.3, `rgba(63,178,216,${1 - dp / 0.6})`);
  }
};
function ladybS(x, y, s, t, ph, fly, face) {
  const fr = fly ? Math.min(2, Math.floor(Math.abs(Math.sin(t * 18 + ph)) * 3)) : 0;
  blit(sprite('lb' + s + (fly ? 'f' : '') + (face ? 'F' : '') + fr, -s * 2, -s * 1.9, s * 4, s * 3.4, () => ladyb(0, 0, s, null, 0, fly, face, [0.12, 0.5, 0.9][fr])), x, y);
}
function ladyb(x, y, s, t, ph, fly, face, wfo) {
  g.lineCap = 'round';
  if (fly) { const wf = wfo != null ? wfo : Math.abs(Math.sin(t * 18 + ph)); g.fillStyle = 'rgba(235,245,255,.65)'; g.strokeStyle = 'rgba(110,130,150,.7)'; g.lineWidth = 1; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(x - s * 0.3, y - s * 0.7, s * 0.95, s * (0.22 + 0.5 * wf), d * 0.55 - 0.25, 0, 7); g.fill(); g.stroke(); } }
  else if (s >= 6) { g.strokeStyle = INK; g.lineWidth = Math.max(1, s * 0.15); for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * s * 0.5, y + s * 0.5); g.lineTo(x + i * s * 0.62 + Math.sin((t || 0) * 9 + i) * s * 0.08, y + s * 0.98); g.stroke(); } }
  g.beginPath(); g.ellipse(x, y, s, s * 0.84, 0, 0, 7); g.fillStyle = rg(x - s * 0.35, y - s * 0.42, s * 0.1, s * 1.15, ['#ff8a72', '#e3342a', '#a01a14']); g.fill(); g.lineWidth = Math.max(1.2, s * 0.17); g.strokeStyle = INK; g.stroke();
  g.lineWidth = Math.max(0.9, s * 0.11); g.beginPath(); g.moveTo(x - s * 0.95, y - s * 0.04); g.lineTo(x + s * 0.55, y - s * 0.04); g.stroke();
  g.fillStyle = INK; [[-0.52, -0.4, 0.2], [-0.52, 0.36, 0.2], [0.05, -0.46, 0.17], [0.05, 0.42, 0.17], [-0.86, 0, 0.13]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a * s, y + b * s, r * s, 0, 7); g.fill(); });
  blob(x - s * 0.32, y - s * 0.48, s * 0.3, s * 0.13, 'rgba(255,255,255,.6)');
  if (face && s >= 7) { g.strokeStyle = INK; g.lineWidth = Math.max(1, s * 0.1); g.beginPath(); g.moveTo(x + s * 1.0, y - s * 0.32); g.quadraticCurveTo(x + s * 1.2, y - s * 0.95, x + s * 1.45, y - s * 0.9); g.moveTo(x + s * 1.15, y - s * 0.2); g.quadraticCurveTo(x + s * 1.5, y - s * 0.7, x + s * 1.7, y - s * 0.55); g.stroke(); blob(x + s * 1.45, y - s * 0.9, s * 0.1, s * 0.1, INK); blob(x + s * 1.7, y - s * 0.55, s * 0.1, s * 0.1, INK); }
  g.beginPath(); g.arc(x + s * 0.84, y + s * 0.08, s * 0.52, 0, 7); g.fillStyle = '#2a1f1a'; g.fill(); g.lineWidth = Math.max(1, s * 0.14); g.strokeStyle = INK; g.stroke();
  if (face && s >= 7) { eyes(x + s * 0.9, y + s * 0.0, s * 0.36, 0.7, '', t, ph + 0.7); g.strokeStyle = '#ffb4a8'; g.lineWidth = 1.2; g.beginPath(); g.arc(x + s * 0.92, y + s * 0.26, s * 0.14, 0.2, Math.PI - 0.2); g.stroke(); }
  else blob(x + s * 1.02, y - s * 0.06, s * 0.14, s * 0.16, '#fff');
}
// ---- zararlılar
const PDRAW = {
  aphid(p, t) {
    const x = p.x, y = p.y - (havada(p) ? 26 : 0), s = p.boss ? 2.3 : p.big ? 1.45 : 1, walk = !p.eat, ph = p.ph;
    const bob = walk ? Math.abs(Math.sin(t * 9 + ph)) * 2 : Math.abs(Math.sin(t * 14 + ph)) * 1.2;
    shadow(x + 2, p.y + 19 * s, 20 * s);
    g.save(); g.translate(x, y); g.scale(s, s); if (p.hit > 0) g.scale(1.12, 0.9);
    const body = p.big ? ['#c3e49a', '#7cb342', '#4b7a22'] : ['#e0f5b4', '#9ccc65', '#5f8f2e'], ln = '#2f4f14';
    g.strokeStyle = ln; g.lineWidth = 2.2; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const lx = -6 + i * 8, sw = walk ? Math.sin(t * 12 + ph + i * 2.1) * 4 : 0; g.beginPath(); g.moveTo(lx, 6 - bob); g.quadraticCurveTo(lx - 4 + sw * 0.5, 12, lx - 2 + sw, 18); g.stroke(); }
    if (p.big) { const wf = Math.sin(t * 22 + ph) * 0.18; g.save(); g.translate(4, -11 - bob); g.rotate(-0.55 + wf); g.beginPath(); g.ellipse(11, 0, 17, 6, 0, 0, 7); g.fillStyle = 'rgba(225,240,255,.6)'; g.fill(); g.strokeStyle = 'rgba(70,100,120,.75)'; g.lineWidth = 1.2; g.stroke(); g.beginPath(); g.moveTo(-3, 0); g.lineTo(24, -1); g.moveTo(8, 0); g.lineTo(18, 4); g.stroke(); g.restore(); }
    g.beginPath(); g.moveTo(-15, -2 - bob); g.bezierCurveTo(-16, -14 - bob, 2, -18 - bob, 14, -11 - bob); g.bezierCurveTo(24, -5 - bob, 22, 9 - bob, 10, 10 - bob); g.bezierCurveTo(-2, 12 - bob, -14, 9 - bob, -15, -2 - bob); g.closePath();
    g.fillStyle = p.hit > 0 ? '#f6ffea' : rg(-3, -10 - bob, 2, 26, body); g.fill(); g.lineWidth = 2.5; g.strokeStyle = ln; g.stroke();
    g.strokeStyle = 'rgba(47,79,20,.3)'; g.lineWidth = 1.3; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(3 + i * 6, -1 - bob, 10, -0.9, 0.9); g.stroke(); }
    g.strokeStyle = ln; g.lineWidth = 2.6; g.beginPath(); g.moveTo(14, -8 - bob); g.lineTo(21, -14 - bob); g.moveTo(16, -3 - bob); g.lineTo(24, -6 - bob); g.stroke();
    blob(-2, -10 - bob, 7, 3, 'rgba(255,255,255,.5)');
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(-12, -8 - bob); g.quadraticCurveTo(-15, -24, -3, -28 + Math.sin(t * 4 + ph) * 2); g.moveTo(-9, -10 - bob); g.quadraticCurveTo(-6, -24, 6, -25 + Math.cos(t * 4 + ph) * 2); g.stroke();
    eyes(-8, -5 - bob, 4.8, -1, p.eat ? 'angry' : '', t, ph);
    if (p.eat) { g.fillStyle = INK; g.beginPath(); g.ellipse(-11, 4 - bob, 2.6, 1.2 + Math.abs(Math.sin(t * 16)) * 2, 0, 0, 7); g.fill(); }
    else { g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.arc(-10, 1.5 - bob, 2.4, 0.3, Math.PI - 0.3); g.stroke(); }
    g.restore();
  },
  moth(p, t) {
    const x = p.x, y = p.y + Math.sin(t * 5 + p.ph) * 8 - 16, aw = Math.abs(Math.sin(t * 24 + p.ph)), k = 0.28 + 0.72 * aw;
    if (!p.ns) shadow(p.x, p.y + 26, 12 + aw * 4);
    g.save(); g.translate(x, y); g.scale(1.4, 1.4); g.rotate(Math.sin(t * 5 + p.ph) * 0.08); if (p.hit > 0) g.scale(1.1, 1.1);
    for (const d of [-1, 1]) {
      const kk = k * d; g.beginPath(); g.moveTo(-6, -1 * d); g.bezierCurveTo(-4, -12 * kk, 10, -19 * kk, 19, -14 * kk); g.bezierCurveTo(21, -8 * kk, 15, -2 * d, 7, -1 * d); g.closePath();
      g.save(); g.fillStyle = p.hit > 0 ? '#fff2dc' : lg(0, 0, 0, -16 * kk, ['#b08a5e', '#cfae84']); g.fill(); g.clip();
      if (!(p.hit > 0)) { [[2, -7, 3.6, '#7f97a8'], [11, -12, 3.2, '#7f97a8'], [15, -6, 2.6, '#5b3d26'], [6, -3, 2.4, '#5b3d26'], [-1, -10, 2.2, '#e8d7b8']].forEach(([a, b, r, c]) => blob(a, b * kk, r, r * Math.max(0.35, k), c)); g.strokeStyle = 'rgba(80,50,30,.55)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(4, -2 * d); g.lineTo(9, -16 * kk); g.stroke(); }
      g.restore(); g.lineWidth = 1.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(-6, -1 * d); g.bezierCurveTo(-4, -12 * kk, 10, -19 * kk, 19, -14 * kk); g.bezierCurveTo(21, -8 * kk, 15, -2 * d, 7, -1 * d); g.stroke();
    }
    g.beginPath(); g.ellipse(2, 0, 12, 4.2, 0, 0, 7); g.fillStyle = lg(0, -4, 0, 4, ['#9a7a58', '#5e4128']); g.fill(); g.lineWidth = 1.4; g.strokeStyle = INK; g.stroke();
    g.strokeStyle = 'rgba(60,40,20,.5)'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(5 + i * 3, -3.5); g.lineTo(5 + i * 3, 3.5); g.stroke(); }
    blob(-8, 0, 4.8, 4.4, '#8a6a48', INK, 1.3); blob(-9, -1.5, 2, 1.2, 'rgba(255,240,220,.5)');
    g.strokeStyle = INK; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-11, -2); g.quadraticCurveTo(-18, -8, -21, -6 + Math.sin(t * 8) * 1.5); g.moveTo(-11, 2); g.quadraticCurveTo(-18, 7, -21, 5 + Math.cos(t * 8) * 1.5); g.stroke();
    blob(-12.2, -2.1, 1.9, 1.9, '#fff', INK, 0.8); blob(-12.2, 2.1, 1.9, 1.9, '#fff', INK, 0.8); blob(-12.8, -2, 0.9, 1, INK); blob(-12.8, 2.2, 0.9, 1, INK);
    g.restore();
  },
  kulleme(p, t) {
    const x = p.x, y = p.y - 2, hot = S.temp >= 35, w = Math.sin(t * (hot ? 1.5 : 4) + p.ph);
    shadow(x, y + 28, 28);
    g.save(); g.translate(x, y + 4); g.rotate(w * 0.08); if (p.hit > 0) g.scale(1.08, 0.94);
    leafF(0, 0, 27, -0.15 + w * 0.05, p.hit > 0 ? '#e8f0dc' : hot ? '#a7a256' : '#7fae4a');
    const pw = hot ? 'rgba(235,232,210,.75)' : 'rgba(250,252,245,.9)';
    [[-9, -12, 7], [7, -16, 6], [12, -3, 6.5], [-13, 2, 5.5], [0, -4, 8], [5, 8, 5], [-6, 10, 4.5], [16, -12, 4]].forEach(([a, b, r], i) => { blob(a, b, r, r * 0.8, pw); blob(a + r * 0.3, b - r * 0.2, r * 0.4, r * 0.3, 'rgba(255,255,255,.9)'); });
    g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 10; i++) { const a = i * 2.39 + t * 0.6, r = 18 + (i % 3) * 5; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r * 0.8 - 2, 1.1, 0, 7); g.fill(); }
    eyes(-3, -6, 5.4, -1, hot ? '' : 'angry', t, p.ph);
    if (hot) { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(-9, -11); g.lineTo(-4, -10); g.moveTo(3, -10); g.lineTo(8, -11); g.stroke(); blob(10, -14, 1.6, 2.4, 'rgba(120,180,230,.85)'); }
    g.strokeStyle = '#3c5a1a'; g.lineWidth = 2.2; g.beginPath(); if (hot) g.arc(-3, 6, 3, Math.PI + 0.4, -0.4); else { g.moveTo(-9, 4); g.lineTo(-6, 2); g.lineTo(-3, 4); g.lineTo(0, 2); g.lineTo(3, 4); } g.stroke();
    g.restore();
    if (!hot && Math.random() < 0.06) S.parts.push({ x: x + (Math.random() - 0.5) * 36, y: y - 8, vx: (Math.random() - 0.5) * 18, vy: -12, life: 0.9, c: 'rgba(250,252,240,.9)', s: 1.8, gr: -16 });
  },
  mildew(p, t) {
    const x = p.x, y = p.y - 4, s = 1 + Math.sin(t * 2 + p.ph) * 0.05;
    shadow(x, y + 30, 32);
    g.save(); g.translate(x, y + 20); g.scale(s * (p.hit > 0 ? 1.08 : 1), (2 - s) * (p.hit > 0 ? 0.93 : 1)); g.translate(0, -20);
    const base = p.hit > 0 ? '#ffffff' : '#eef1e6', edge = '#98a18c';
    g.strokeStyle = 'rgba(150,160,140,.75)'; g.lineWidth = 1.1;
    for (let i = 0; i < 15; i++) { const a = Math.PI + 0.1 + i / 14 * (Math.PI - 0.2), sw = Math.sin(t * 3 + i) * 0.08; g.beginPath(); g.moveTo(Math.cos(a) * 26, -2 + Math.sin(a) * 27); g.lineTo(Math.cos(a + sw) * 33, -2 + Math.sin(a + sw) * 34); g.stroke(); blob(Math.cos(a + sw) * 33.5, -2 + Math.sin(a + sw) * 34.5, 1.3, 1.3, 'rgba(170,175,160,.9)'); }
    for (let i = 0; i < 17; i++) { const a = Math.PI + i / 16 * Math.PI, r = 25 + Math.sin(i * 2.7 + t * 3) * 1.5; blob(Math.cos(a) * r, -2 + Math.sin(a) * r, 5.2, 5.2, base, edge, 1.6); }
    for (let i = 0; i < 2; i++) blob(i ? 26 : -26, 8, 5.4, 7, base, edge, 1.6);
    g.beginPath(); g.moveTo(-27, 14);
    for (let i = 0; i <= 9; i++) { const xx = -27 + i * 6; g.lineTo(xx, 21 + Math.sin(t * 6 + i * 1.3 + p.ph) * 2.5 + (i % 2) * 3.5); }
    g.bezierCurveTo(30, 0, 25, -27, 0, -27); g.bezierCurveTo(-25, -27, -30, 0, -27, 14); g.closePath();
    g.fillStyle = rg(-7, -12, 2, 36, ['#ffffff', base, '#c4cbb7']); g.fill();
    g.strokeStyle = edge; g.lineWidth = 2; g.beginPath(); g.moveTo(-27, 14); for (let i = 0; i <= 9; i++) { const xx = -27 + i * 6; g.lineTo(xx, 21 + Math.sin(t * 6 + i * 1.3 + p.ph) * 2.5 + (i % 2) * 3.5); } g.stroke();
    if (!(p.hit > 0)) [[-13, -15, 6], [13, -8, 5.5], [-1, 9, 4.5], [15, 9, 3.8], [-17, 5, 3.4]].forEach(([a, b, r]) => { blob(a, b, r, r * 0.8, 'rgba(225,200,85,.55)'); blob(a, b, r * 0.45, r * 0.36, 'rgba(160,120,40,.35)'); });
    g.fillStyle = 'rgba(150,158,140,.55)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(Math.cos(i * 2.1) * 17, Math.sin(i * 1.7) * 12 - 3, 1.5, 0, 7); g.fill(); }
    eyes(-6, -7, 6.2, -1, 'angry', t, p.ph);
    g.strokeStyle = '#4f574a'; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-15, 8); for (let i = 1; i <= 5; i++) g.lineTo(-15 + i * 4, i % 2 ? 5 : 8); g.stroke();
    g.restore();
    if (Math.random() < 0.08) S.parts.push({ x: x + (Math.random() - 0.5) * 40, y: y - 10, vx: (Math.random() - 0.5) * 20, vy: -15, life: 0.9, c: 'rgba(228,232,220,.85)', s: 2, gr: -20 });
  }
};
function drawUnit(u, t) {
  const age = S.t - (u.born == null ? -9 : u.born), pop = age < 0.42 ? Math.max(0.01, easeBack(age / 0.42)) : 1;
  const hurt = u.hurt > 0 ? Math.sin(S.t * 55) * 0.05 : 0, br = Math.sin(t * 2.6) * 0.018;
  const bx = u.x, by = u.y + 28;
  g.save(); g.translate(bx, by); g.rotate(hurt); g.scale(pop * (1 - br), pop * (1 + br)); g.translate(-bx, -by);
  DRAW[u.k](u.x, u.y, t, u);
  g.restore();
}

// ---- korunan asmalar (canlı, sallanan, zarar gördükçe solan)
function leafF(x, y, s, a, col) {
  g.save(); g.translate(x, y); g.rotate(a); g.beginPath();
  for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * 0.62; g.lineTo(Math.cos(an) * s, Math.sin(an) * s); g.lineTo(Math.cos(an + 0.31) * s * 0.58, Math.sin(an + 0.31) * s * 0.58); }
  g.lineTo(0, s * 0.35); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#2c5212'; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(25,55,10,.45)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * 0.62; g.moveTo(0, s * 0.2); g.lineTo(Math.cos(an) * s * 0.78, Math.sin(an) * s * 0.78); } g.stroke();
  blob(-s * 0.25, -s * 0.45, s * 0.22, s * 0.1, 'rgba(255,255,220,.25)');
  g.restore();
}
function vineF(x, y, t, d) {
  const sw = Math.sin(t * 1.1) * 0.05;
  g.strokeStyle = 'rgba(50,40,30,.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(4, y - 16); g.lineTo(146, y - 16); g.stroke();
  const tr = () => { g.beginPath(); g.moveTo(x - 2, y + 36); g.bezierCurveTo(x - 14, y + 18, x + 12, y + 4, x + 1, y - 14); };
  g.lineCap = 'round'; tr(); g.strokeStyle = INK; g.lineWidth = 13; g.stroke(); tr(); g.strokeStyle = '#6b4423'; g.lineWidth = 9.5; g.stroke();
  g.save(); g.translate(-2.5, 0); tr(); g.strokeStyle = 'rgba(175,125,75,.5)'; g.lineWidth = 2.4; g.stroke(); g.restore();
  g.beginPath(); g.moveTo(x + 1, y - 14); g.quadraticCurveTo(x + 30, y - 22, x + 62, y - 16); g.moveTo(x + 1, y - 14); g.quadraticCurveTo(x - 30, y - 22, x - 62, y - 16); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#7a5230'; g.lineWidth = 4; g.stroke();
  g.strokeStyle = '#6f9a2e'; g.lineWidth = 1.3; g.beginPath(); g.arc(x + 58, y - 22, 3, 0, 5); g.moveTo(x - 60, y - 22); g.arc(x - 57, y - 22, 3, Math.PI, Math.PI * 2.6); g.stroke();
  const lc = mix('#6fae3c', '#b9a24c', d), lc2 = mix('#5a9630', '#9c853a', d);
  [[-52, -30, 15, -0.35], [-28, -38, 17, 0.05], [24, -38, 17, -0.05], [50, -32, 15, 0.35], [-2, -37, 15, 0], [-42, -12, 12, -0.8], [40, -10, 12, 0.8]].forEach((l, i) => leafF(x + l[0], y + l[1], l[2], l[3] + sw * (1 + i % 3), i % 2 ? lc : lc2));
  if (d > 0.05) for (let i = 0; i < Math.ceil(d * 6); i++) blob(x + [-30, 22, -5, 48, -50, 10][i], y + [-36, -40, -32, -30, -28, -36][i], 3.2, 2.4, 'rgba(110,70,20,.65)');
  const n = Math.round(13 * (1 - d * 0.8)), rowsN = [4, 3, 3, 2, 1];
  [[-34, -10], [14, -8], [42, -6]].forEach(([a, b], ci) => {
    const cx = x + a + Math.sin(t * 1.3 + ci) * 1.2, cy = y + b; g.strokeStyle = '#4f6b22'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy - 4); g.lineTo(cx + 1, cy - 11); g.stroke();
    let k = 0; for (let rI = 0; rI < 5; rI++) for (let j = 0; j < rowsN[rI]; j++) { if (k++ >= n) continue; const gx = cx + (j - (rowsN[rI] - 1) / 2) * 6.4, gy = cy + rI * 5.6; g.beginPath(); g.arc(gx, gy, 3.9, 0, 7); g.fillStyle = (j + rI) % 3 ? '#7d3a8e' : '#62287a'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#3b1048'; g.stroke(); blob(gx - 1.3, gy - 1.4, 1.2, 1.1, 'rgba(255,255,255,.5)'); }
  });
}
function drawVines(t) {
  for (let r = 0; r < ROWS; r++) {
    const d = Math.round(clamp((S.rowDmg[r] || 0) / 24, 0, 1) * 10) / 10, y = rowY(r);
    const c = sprite('vine' + d, 0, -62, 150, 112, () => vineF(76, 0, 0, d));
    blit(c, 0, y);
  }
}
function drawEdge(t) {
  const c = sprite('edge', W - 40, Y0 - 30, 60, ROWS * CH + 40, () => { for (let r = 0; r < ROWS; r++) { const y = rowY(r) + 8; [[6, -26, 17], [-2, -6, 19], [8, 16, 17], [-6, 30, 12]].forEach(([a, b, s], i) => { const sx = W + a; blob(sx, y + b, s, s * 0.9, i % 2 ? '#4a7a2a' : '#558a31', '#2c4f17', 2); blob(sx - s * 0.35, y + b - s * 0.4, s * 0.4, s * 0.25, 'rgba(190,230,140,.3)'); }); } });
  blit(c, 0, 0);
}

