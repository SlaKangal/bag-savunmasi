// ================= ARKA PLAN =================
const BG = document.createElement('canvas'); BG.width = W * 2; BG.height = H * 2;
const LIGHT = document.createElement('canvas'); LIGHT.width = W; LIGHT.height = H;
const VG = document.createElement('canvas'); VG.width = W; VG.height = H;
const BGS = document.createElement('canvas'); BGS.width = W * 2; BGS.height = H * 2;
// Yazı tipi sayfayı bekletmeden sonradan yüklenir; gelince yazılı çizimler yenilenir. İnternetsizken yedek yazı tipi kullanılır.
const fontRedraw = () => { for (const k in SPC) if (/^(card|p_)/.test(k)) delete SPC[k]; };
window.__fontCss = () => { if (document.fonts) Promise.all([500, 700, 800].map(w => document.fonts.load(w + ' 16px "Baloo 2"', 'Bağ ışığı'))).then(fontRedraw, () => {}); };
if (document.fonts) { document.fonts.ready.then(fontRedraw); window.__fontCss(); }
function buildBG() {
  const b = BG.getContext('2d'); b.scale(2, 2); RS = 7;
  b.fillStyle = lg(0, 0, 0, Y0 + 10, ['#6fc0ea', '#bfe7f3', '#ffe6b0'], b); b.fillRect(0, 0, W, Y0 + 10);
  b.fillStyle = rg(880, 30, 10, 130, ['rgba(255,250,215,.95)', 'rgba(255,240,190,.35)', 'rgba(255,240,190,0)'], b); b.fillRect(700, 0, 260, Y0);
  const hill = (base, amp, f1, f2, ph) => x => base - Math.sin(x / f1 + ph) * amp - Math.sin(x / f2 + ph * 2) * amp * 0.35;
  const H1 = hill(Y0 - 30, 14, 90, 37, 0);
  b.beginPath(); b.moveTo(0, Y0 + 2); for (let x = 0; x <= W; x += 8) b.lineTo(x, H1(x)); b.lineTo(W, Y0 + 2); b.closePath(); b.fillStyle = '#a9c690'; b.fill();
  b.save(); b.clip(); b.strokeStyle = 'rgba(85,120,55,.28)'; b.lineWidth = 1.4; for (let x = -120; x < W; x += 7) { b.beginPath(); b.moveTo(x, Y0); b.lineTo(x + 70, Y0 - 60); b.stroke(); } b.restore();
  // Kalecik kalesi kayalık tepede
  b.beginPath(); b.moveTo(600, Y0); b.bezierCurveTo(620, Y0 - 46, 700, Y0 - 50, 720, Y0); b.fillStyle = '#b9ad92'; b.fill(); b.fillStyle = 'rgba(120,105,80,.35)'; b.beginPath(); b.moveTo(670, Y0); b.bezierCurveTo(690, Y0 - 30, 705, Y0 - 34, 720, Y0); b.fill();
  const kx = 628, ky = Y0 - 66; b.fillStyle = '#a29680'; b.fillRect(kx, ky + 8, 54, 22); [0, 11, 22, 33, 44].forEach(o => b.fillRect(kx + o, ky + 3, 7, 6)); b.fillStyle = '#8a7e69'; b.fillRect(kx + 56, ky - 4, 18, 34); b.fillRect(kx + 56, ky - 10, 5, 6); b.fillRect(kx + 64, ky - 10, 5, 6); b.fillRect(kx + 72, ky - 10, 2, 6);
  b.fillStyle = 'rgba(60,50,40,.4)'; b.fillRect(kx + 14, ky + 16, 3, 6); b.fillRect(kx + 32, ky + 16, 3, 6); b.fillRect(kx + 63, ky + 6, 3, 7);
  b.strokeStyle = '#6b6150'; b.lineWidth = 1; b.beginPath(); b.moveTo(kx + 65, ky - 10); b.lineTo(kx + 65, ky - 24); b.stroke(); b.fillStyle = '#d6372b'; b.beginPath(); b.moveTo(kx + 65, ky - 24); b.lineTo(kx + 76, ky - 21); b.lineTo(kx + 65, ky - 18); b.fill();
  [[118, Y0 - 20], [134, Y0 - 16], [472, Y0 - 24], [488, Y0 - 18], [560, Y0 - 16], [905, Y0 - 24], [921, Y0 - 18]].forEach(([px, py]) => { b.fillStyle = '#5a7a34'; b.beginPath(); b.ellipse(px, py - 14, 5.5, 20, 0, 0, 7); b.fill(); b.fillStyle = '#78a24c'; b.beginPath(); b.ellipse(px - 1.5, py - 16, 3, 16, 0, 0, 7); b.fill(); });
  b.fillStyle = '#f3e6cc'; b.fillRect(510, Y0 - 30, 22, 14); b.fillStyle = '#b5523a'; b.beginPath(); b.moveTo(507, Y0 - 30); b.lineTo(521, Y0 - 39); b.lineTo(535, Y0 - 30); b.fill(); b.fillStyle = '#6b4a2a'; b.fillRect(518, Y0 - 24, 5, 8);
  const H2 = hill(Y0 - 10, 7, 60, 23, 2); b.beginPath(); b.moveTo(0, Y0 + 2); for (let x = 0; x <= W; x += 8) b.lineTo(x, H2(x)); b.lineTo(W, Y0 + 2); b.closePath(); b.fillStyle = '#86b064'; b.fill();
  // tarla sıraları
  for (let r = 0; r < ROWS; r++) {
    const y = Y0 + r * CH;
    b.fillStyle = lg(0, y, 0, y + CH, r % 2 ? ['#b8865a', '#9d6c40', '#87582f'] : ['#c49364', '#a8774b', '#93633a'], b); b.fillRect(150, y, W - 150, CH);
    for (let c = 0; c < COLS; c++) { b.fillStyle = (r + c) % 2 ? 'rgba(255,240,210,.05)' : 'rgba(60,30,10,.04)'; b.fillRect(X0 + c * CW, y, CW, CH); }
    b.fillStyle = 'rgba(255,230,190,.09)'; b.fillRect(150, y + CH * 0.42, W, CH * 0.32);
    b.fillStyle = lg(0, y + CH - 10, 0, y + CH, ['rgba(60,30,10,0)', 'rgba(60,30,10,.28)'], b); b.fillRect(150, y + CH - 10, W, 10);
    for (let i = 0; i < 34; i++) { const cx = 150 + rnd() * (W - 150), cy = y + 14 + rnd() * (CH - 20), s = 1.5 + rnd() * 3.5; b.fillStyle = 'rgba(95,55,25,.45)'; b.beginPath(); b.ellipse(cx, cy, s, s * 0.7, 0, 0, 7); b.fill(); b.fillStyle = 'rgba(230,190,140,.35)'; b.beginPath(); b.ellipse(cx - s * 0.2, cy - s * 0.3, s * 0.6, s * 0.3, 0, 0, 7); b.fill(); }
    for (let i = 0; i < 7; i++) { const cx = 160 + rnd() * (W - 160), cy = y + 20 + rnd() * (CH - 28), s = 2 + rnd() * 2.5; b.fillStyle = '#a49c8e'; b.beginPath(); b.ellipse(cx, cy, s, s * 0.7, rnd(), 0, 7); b.fill(); b.fillStyle = 'rgba(255,255,255,.45)'; b.beginPath(); b.ellipse(cx - s * 0.3, cy - s * 0.25, s * 0.35, s * 0.2, 0, 0, 7); b.fill(); }
    b.fillStyle = '#78ad49'; b.fillRect(150, y, W - 150, 6);
    for (let x = 150; x < W; x += 4) { const h = 4 + rnd() * 7; b.strokeStyle = ['#5f9638', '#7cb84c', '#8cc65a'][Math.floor(rnd() * 3)]; b.lineWidth = 1.6; b.beginPath(); b.moveTo(x, y + 6); b.quadraticCurveTo(x + 1, y + 6 - h * 0.6, x + 2 - rnd() * 4, y + 6 - h); b.stroke(); }
    for (let i = 0; i < 6; i++) { const fx = 170 + rnd() * (W - 190), fy = y + 2 + rnd() * 4; if (rnd() < 0.5) { b.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; b.beginPath(); b.ellipse(fx + Math.cos(a) * 2.6, fy + Math.sin(a) * 2.6, 1.9, 1.2, a, 0, 7); b.fill(); } b.fillStyle = '#ffc53d'; b.beginPath(); b.arc(fx, fy, 1.6, 0, 7); b.fill(); } else { b.fillStyle = '#e0382b'; for (let k = 0; k < 4; k++) { const a = k / 4 * 6.28 + 0.4; b.beginPath(); b.arc(fx + Math.cos(a) * 1.8, fy + Math.sin(a) * 1.8, 2.2, 0, 7); b.fill(); } b.fillStyle = '#2b1a10'; b.beginPath(); b.arc(fx, fy, 1.1, 0, 7); b.fill(); } }
    b.strokeStyle = 'rgba(70,60,50,.45)'; b.lineWidth = 1.1; b.beginPath(); b.moveTo(X0 - 6, y + 19); b.lineTo(W, y + 19); b.stroke();
    for (let c = 0; c <= COLS; c += 3) { const px = X0 + c * CW; b.fillStyle = 'rgba(40,20,5,.2)'; b.beginPath(); b.ellipse(px + 2, y + 36, 6, 2, 0, 0, 7); b.fill(); b.fillStyle = lg(px - 3, 0, px + 3, 0, ['#7a5434', '#9d7048', '#6a4528'], b); b.fillRect(px - 3, y + 11, 6, 25); b.fillStyle = '#5a3a20'; b.fillRect(px - 3.5, y + 10, 7, 3); }
  }
  // alt kenar
  b.fillStyle = lg(0, Y0 + ROWS * CH, 0, H, ['#6b4626', '#4a2e16'], b); b.fillRect(0, Y0 + ROWS * CH, W, H - Y0 - ROWS * CH);
  for (let x = 150; x < W; x += 5) { const hh = 3 + rnd() * 5; b.strokeStyle = ['#4f7f2a', '#5f9638'][Math.floor(rnd() * 2)]; b.lineWidth = 1.6; b.beginPath(); b.moveTo(x, H); b.lineTo(x + 1 - rnd() * 2, H - hh); b.stroke(); }
  // korunan bağ alanı
  b.fillStyle = lg(0, Y0, 150, Y0, ['#4e3219', '#6a4424'], b); b.fillRect(0, Y0, 150, ROWS * CH);
  for (let i = 0; i < 60; i++) { b.fillStyle = 'rgba(30,15,5,.3)'; b.beginPath(); b.arc(rnd() * 150, Y0 + rnd() * ROWS * CH, 1 + rnd() * 2, 0, 7); b.fill(); }
  for (let r = 0; r < ROWS; r++) { const y = Y0 + r * CH; b.fillStyle = 'rgba(120,170,70,.5)'; b.fillRect(0, y, 150, 4); }
  // taş duvar sınırı
  for (let yy = Y0, k = 0; yy < H; yy += 11, k++) { for (let xx = 148 + (k % 2) * 5 - 5; xx < 168; xx += 11) { const w = 10, h = 10; b.fillStyle = ['#b7ad99', '#a59b87', '#c4baa5'][Math.floor(rnd() * 3)]; b.beginPath(); b.roundRect(Math.max(147, xx), yy, Math.min(w, 168 - Math.max(147, xx)), h, 3); b.fill(); b.strokeStyle = 'rgba(70,60,45,.55)'; b.lineWidth = 1; b.stroke(); } }
  b.fillStyle = lg(140, 0, 148, 0, ['rgba(0,0,0,0)', 'rgba(0,0,0,.22)'], b); b.fillRect(140, Y0, 8, ROWS * CH);
  // ışık ve vinyet
  const l = LIGHT.getContext('2d');
  l.fillStyle = lg(W, 0, 0, H, ['rgba(255,225,160,.16)', 'rgba(255,225,160,0)'], l); l.fillRect(0, 0, W, H);
  [[0, 0.16], [0.25, 0.1], [0.55, 0.12]].forEach(([o, a]) => { l.beginPath(); l.moveTo(W + 40, -40); l.lineTo(W * (0.3 - o), H); l.lineTo(W * (0.42 - o), H); l.closePath(); l.fillStyle = lg(W, 0, W * 0.3, H, [`rgba(255,240,200,${a})`, 'rgba(255,240,200,0)'], l); l.fill(); });
  const v = VG.getContext('2d'); v.fillStyle = rg(W / 2, H * 0.55, 260, 640, ['rgba(25,12,0,0)', 'rgba(25,12,0,.38)'], v); v.fillRect(0, 0, W, H);
  b.setTransform(1, 0, 0, 1, 0, 0); const sv = BGS.getContext('2d'); sv.drawImage(BG, 0, 0); sv.drawImage(LIGHT, 0, 0, W * 2, H * 2); sv.drawImage(VG, 0, 0, W * 2, H * 2); b.drawImage(VG, 0, 0, W * 2, H * 2);
}
buildBG();

