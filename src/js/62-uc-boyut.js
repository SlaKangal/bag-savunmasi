// ================= 3B GÖRÜNTÜ =================
// R3 hazırsa bağ 3B çizilir, 2B tuval yalnızca arayüzü gösterir. Açılmazsa (eski cihaz, dosyadan açma) oyun 2B sürer.
let R3 = null; const want3 = () => store.get('gfx', '3b') !== '2b' && !/[?&]2b\b/.test(location.search);
const F3 = '"Inter","SF Pro Text",system-ui,sans-serif';
let view3 = '';
// Her karede arayüz tuvalinin yeri 3B kamerayla karşılaştırılır; kaydıysa kamera hemen yeniden hizalanır.
function sync3() { const r = cv.getBoundingClientRect(), w = $('#wrap').getBoundingClientRect(), k = [r.left, r.top, r.width, r.height, w.width, w.height].join(); if (k !== view3) { view3 = k; R3.resize({ left: r.left - w.left, top: r.top - w.top, width: r.width, height: r.height }, w.width, w.height); } }
async function start3D() {
  if (!want3() || !/^https?:$/.test(location.protocol)) return;
  try {
    const m = await import(new URL('uc/sahne.js', location.href).href), c = document.createElement('canvas'); c.id = 'cv3'; $('#wrap').prepend(c);
    const r3 = m.init(c, { W, H, X0, Y0, CW, CH, ROWS, COLS, larvaPos, rowY });
    R3 = r3; view3 = ''; document.body.classList.add('uc'); for (const k in SPC) delete SPC[k];
    c.addEventListener('webglcontextlost', () => { R3 = null; document.body.classList.remove('uc'); for (const k in SPC) delete SPC[k]; });
  } catch (e) { console.warn('3B açılamadı, 2B sürüyor', e); const c = $('#cv3'); if (c) c.remove(); R3 = null; }
}
// Ekran noktasını oyun alanına çevirir: önce emek yaprakları, sonra zemin.
function pick3(p) {
  if (!R3 || !S) return p;
  let best = null, bd = 38; for (const tk of S.tokens) if (!tk.fly) { const q = R3.proj(...R3.tokP(tk)), d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = tk; } }
  if (best) return { x: best.x, y: best.y };
  return p.y < 99 ? p : R3.toField(p);
}
function draw3D(t) {
  const wt = S.weather === 'yağmurlu' ? 1 : S.weather === 'nemli' ? 0.5 : 0; S.wxv = S.wxv == null ? wt : S.wxv + (wt - S.wxv) * 0.03;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0);
  sync3(); R3.render(S, t);
  const P = (lx, ly, h) => R3.proj(R3.wx(lx), h || 0, R3.wz(ly));
  // can çubukları
  const bar = (q, f, w, c) => { g.fillStyle = 'rgba(10,12,10,.6)'; g.beginPath(); g.roundRect(q.x - w / 2, q.y, w, 5, 2.5); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(q.x - w / 2 + 1, q.y + 1, Math.max(0, (w - 2) * f), 3, 1.5); g.fill(); };
  for (const u of S.units) if (u.hp < u.max) { const f = clamp(u.hp / u.max, 0, 1); bar(R3.proj(R3.wx(u.x), 0, R3.zRow(u.r) + 0.42), f, 44, f > 0.4 ? '#9ad05a' : '#ff6a4d'); }
  for (const p of S.pests) if (p.hp < p.max && p.hp > 0 && p.type !== 'moth') bar(R3.proj(R3.wx(p.x), 0.62, R3.zRow(p.r)), clamp(p.hp / p.max, 0, 1), 34, '#ffb35c');
  // açıktaki tırtıl halkaları
  for (const l of S.larvae) if (l.st === 'open') { const lp = larvaPos(l), q = R3.proj(...R3.vineP(lp.x, lp.y, l.r)); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, 14, 0, 7); g.stroke(); g.strokeStyle = `rgba(255,214,80,${0.75 + 0.25 * Math.sin(t * 8)})`; g.lineWidth = 3; g.beginPath(); g.arc(q.x, q.y, 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - l.t / 9)); g.stroke(); }
  if (S.sel === 'bt') { const a = R3.proj(-0.05, 0, 0.05), b = R3.proj(1.8, 0, 0.05), c = R3.proj(1.8, 0, 6.45), d = R3.proj(-0.05, 0, 6.45); g.beginPath(); g.moveTo(a.x, a.y); for (const q of [b, c, d]) g.lineTo(q.x, q.y); g.closePath(); g.fillStyle = 'rgba(120,230,160,.14)'; g.fill(); g.strokeStyle = 'rgba(150,240,180,.9)'; g.lineWidth = 2; g.stroke(); }
  for (const pa of S.parts) { const q = P(pa.x, pa.y + 20, 0.25); g.globalAlpha = clamp(pa.life * 1.6, 0, 0.85); g.fillStyle = pa.c; g.beginPath(); g.arc(q.x, q.y, pa.s * 0.6, 0, 7); g.fill(); } g.globalAlpha = 1;
  for (const tk of S.tokens) if (tk.fly) { if (tk.px == null) { const q = R3.proj(...R3.tokP(tk)); tk.px = q.x; tk.py = q.y; } tk.px += (60 - tk.px) * 0.13; tk.py += (38 - tk.py) * 0.13; g.drawImage(R3.thumbs.gold, tk.px - 20, tk.py - 20, 40, 40); }
  g.textAlign = 'center';
  for (const f of S.fx) { const q = f.y > 125 ? P(f.x, f.y + 34, 0.6) : f, a = clamp(f.t, 0, 1); g.globalAlpha = a; g.font = `700 16px ${F3}`; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = 'rgba(12,14,10,.75)'; const x = clamp(q.x, 90, W - 90), y = q.y - (1.2 - f.t) * 26; g.strokeText(f.text, x, y); g.fillStyle = FXC[f.c] || '#fff4d8'; g.fillText(f.text, x, y); } g.globalAlpha = 1; g.textAlign = 'left';
}
const FXC = { '#e09a12': '#ffd062', '#2f7a4c': '#a9f0c0', '#b0452f': '#ffa08a', '#c0571f': '#ffb17a', '#c79a00': '#ffe05c' };
// Kartlar ve paneller: 3B görüntüde koyu cam yüzey + gerçek sahneden alınmış resim
function glassPanel(x, y, w, h, r) { const k = g.getTransform().a; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8 * k; g.shadowOffsetY = 2 * k; g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = lg(x, y, x, y + h, ['rgba(38,42,32,.86)', 'rgba(20,23,17,.9)']); g.fill(); g.restore(); g.lineWidth = 1; g.strokeStyle = 'rgba(255,244,214,.26)'; g.beginPath(); g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r); g.stroke(); }
function cardBody3(c, i) {
  const r = cardRect(i), cx = r.x + r.w / 2; glassPanel(r.x, r.y, r.w, r.h, 9);
  g.save(); g.beginPath(); g.roundRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 8); g.clip(); g.fillStyle = rg(cx, r.y + 36, 4, 46, ['rgba(214,220,180,.42)', 'rgba(214,220,180,0)']); g.fillRect(r.x, r.y, r.w, 74);
  const th = R3.thumbs[c.k]; if (th) g.drawImage(th, cx - 35, r.y - 2, 70, 70); else if (c.k === 'kurek') shovel(cx, r.y + 36); else if (c.k === 'ilac') canIcon(cx, r.y + 33, 1); else btIcon(cx, r.y + 33, 1);
  g.fillStyle = 'rgba(12,14,10,.72)'; g.fillRect(r.x, r.y + r.h - 21, r.w, 21); g.restore();
  g.font = `700 14px ${F3}`; g.textAlign = 'center'; g.fillStyle = '#fff4d8'; if (c.k === 'kurek') g.fillText('Kaldır', cx, r.y + r.h - 6); else { g.drawImage(R3.thumbs.gold, cx - 25, r.y + r.h - 20, 19, 19); g.fillText(c.cost, cx + 8, r.y + r.h - 6); } g.textAlign = 'left';
}
