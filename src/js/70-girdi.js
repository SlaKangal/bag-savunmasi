// ================= GİRDİ =================
function toLogical(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / SC, y: (e.clientY - r.top) / SC }; }
function cellAtP(p) { const c = Math.floor((p.x - X0) / CW), r = Math.floor((p.y - Y0) / CH); return c >= 0 && c < COLS && r >= 0 && r < ROWS ? { c, r } : null; }
cv.addEventListener('pointerdown', e => {
  ac(); if (S.state !== 'play' || S.paused) return; const q = toLogical(e), p = pick3(q); S.ptr = q;
  // emek topla
  for (const tk of S.tokens) if (!tk.fly && Math.hypot(tk.x - p.x, tk.y - p.y) < 30) { tk.fly = true; S.emek += tk.v; S.fx.push({ x: 92, y: 66, t: 1, text: '+' + tk.v, c: '#e09a12' }); SFX.pick(); tutEvent('collect'); return; }
  // kart seç
  { const sc = shown(); for (let i = 0; i < sc.length; i++) { const r = cardRect(i); if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h) { const c = sc[i]; if (S.sel !== c.k) bilgi(c.k, true); else bilgiKapat(); if (c.k === 'bt' && S.avail.includes('bt') && !S.btReady) { if (ilkBt()) return; prepBt(); return; } if (!S.avail.includes(c.k) || (c.k !== 'kurek' && c.k !== 'bt' && (S.emek < c.cost || S.cd[c.k] > 0))) { why(c); return; } S.sel = S.sel === c.k ? null : c.k; S.dragCard = !!S.sel; tone(700, 0.05, 'triangle', 0.08); tutEvent('select', c.k); return; } } }
  if (p.x > 898 && p.x < 960 && p.y >= 0 && p.y < (R3 ? 72 : 52)) { pauseMenu(); return; }
  if (S.kus.length && kusDokun(q)) return;
  if (S.sel === 'ag' && p.y > Y0 && p.y < Y0 + ROWS * CH) { agKur(Math.floor((p.y - Y0) / CH)); return; }
  if (S.boz && bozDokun(q, p)) return;
  if (damlaDokun(q)) return;
  if (!S.sel && gelDokun(q)) return;
  if (!S.sel && bilgiDokun(q, p)) return;
  if (!S.sel) { const ce = cellAtP(p), u = ce && unitAt(ce.c, ce.r); if (u && u.k === 'kukurt') { gelSec(u); u.off = !u.off; S.fx.push({ x: u.x, y: u.y - 50, t: 1.2, text: u.off ? 'kükürt kapandı' : 'kükürt açıldı', c: u.off ? '#7a6a52' : '#c79a00' }); tone(u.off ? 330 : 660, 0.08, 'square', 0.06); return; } }
  if (S.sel === 'bt' && p.y > Y0) { useBt(); return; }
  const cell = cellAtP(p); if (cell && S.sel) place(cell);
});
cv.addEventListener('pointermove', e => { const p = toLogical(e); S.ptr = p; S.hover = cellAtP(R3 && p.y > 74 ? R3.toField(p) : p); });
cv.addEventListener('pointerup', e => { const p0 = toLogical(e), p = R3 && p0.y > 74 ? R3.toField(p0) : p0; const cell = cellAtP(p); if (S.dragCard && S.sel === 'bt' && p.y > Y0) useBt(); else if (S.dragCard && S.sel === 'ag' && p.y > Y0 && p.y < Y0 + ROWS * CH) agKur(Math.floor((p.y - Y0) / CH)); else if (S.dragCard && cell && S.sel) place(cell); S.dragCard = false; });
// Kart kullanılamıyorsa nedenini kartın altında yazar (telefon sessizdeyse ses yetmez).
function why(c) {
  SFX.no(); const i = slotOf(c.k), r = cardRect(Math.max(0, i)), eksik = c.cost - S.emek;
  S.fx = S.fx.filter(f => !f.why); S.fx.push({ why: true, x: Math.max(150, r.x + r.w / 2), y: R3 ? 92 : 118, t: 1.8, text: eksik > 0 ? `${c.n}: ${eksik} emek eksik` : `${c.n}: ${Math.ceil(S.cd[c.k])} sn sonra hazır`, c: '#b0452f' });
}
// Bt'ye ilk kez dokunan oyuncunun emeği hemen harcanmaz: önce ne olduğunu görür, ikinci dokunuşta hazırlar.
function ilkBt() {
  if (store.get('gor_bt', false) || S.btPrep != null || S.emek < 75) return false; store.set('gor_bt', true); const r = cardRect(slotOf('bt'));
  S.fx.push({ why: true, x: Math.max(170, r.x + r.w / 2), y: R3 ? 92 : 118, t: 3, text: 'Hazırlamak için bir daha dokun', c: '#e09a12' }); return true;
}
function place(cell) {
  const card = CARDS.find(c => c.k === S.sel); if (!card) return;
  if (card.k === 'kurek') { const u = unitAt(cell.c, cell.r); if (u) { u.dead = true; const c = CARDS.find(x => x.k === u.k); if (S.t - u.born < 6 && !u.sv && c) { S.emek += c.cost; S.fx.push({ x: u.x, y: Math.max(130, u.y - 30), t: 1.6, text: `+${c.cost} emek geri geldi`, c: '#e09a12' }); } SFX.plant(); burst(u.x, u.y, 10, '#8a5a34'); } S.sel = null; return; }
  if (card.k === 'bt') { useBt(); return; }
  if (card.k === 'ag') { agKur(cell.r); return; }
  if (S.emek < card.cost || S.cd[card.k] > 0) { why(card); S.sel = null; return; }
  if (card.k === 'ilac') { spray(cell); S.emek -= card.cost; S.cd.ilac = card.cd; S.sel = null; return; }
  if (unitAt(cell.c, cell.r)) { SFX.no(); S.fx.push({ x: colX(cell.c), y: rowY(cell.r) - 30, t: 1.4, text: 'Bu kare dolu', c: '#b0452f' }); return; }
  S.emek -= card.cost; S.cd[card.k] = card.cd; const once = aracVar(card.k, cell.r);
  S.units.push({ k: card.k, c: cell.c, r: cell.r, x: colX(cell.c), y: rowY(cell.r) + 4, hp: card.hp, max: card.hp, born: S.t, t: card.k === 'kompost' ? 4 : 0.6, rate: window.__kr || 11, cap: 6, caught: 0 });
  SFX.plant(); burst(colX(cell.c), rowY(cell.r) + 30, 10, '#8a5a34'); S.sel = null; bilgiKapat(); neyiYerlesti(card.k, cell.r, once); tutEvent('place', card.k, cell);
}
function spray(cell) {
  S.ilacUsed++; S.res++; S.residue += S.final ? 2 : 1; SFX.boom(); S.shake = 10;
  const x0 = X0 + (cell.c - 1) * CW, x1 = X0 + (cell.c + 2) * CW;
  for (const p of S.pests) if ((p.type === 'aphid' || p.type === 'moth') && Math.abs(p.r - cell.r) <= 1 && p.x > x0 && p.x < x1) { p.hp = 0; }
  for (const u of S.units) if (u.k === 'ladybug' && Math.abs(u.r - cell.r) <= 1 && Math.abs(u.c - cell.c) <= 1) { u.dead = true; S.killedGood++; S.fx.push({ x: u.x, y: u.y - 30, t: 1.4, text: 'faydalı böcek!' }); }
  for (let i = 0; i < 40; i++) S.parts.push({ x: x0 + Math.random() * CW * 3, y: Y0 + (cell.r - 1) * CH + Math.random() * CH * 3, vx: (Math.random() - 0.5) * 40, vy: -20 - Math.random() * 40, life: 1 + Math.random(), c: 'rgba(214,69,53,.55)', s: 4 + Math.random() * 6, gr: -10 });
  S.fx.push({ x: colX(cell.c), y: rowY(cell.r) - 40, t: 1.6, text: 'Böcekler +%30 dayanıklı' });
  tutEvent('ilac');
}
addEventListener('keydown', e => { if (e.key === 'm' || e.key === 'M') { muted = !muted; store.set('muted', muted); } const n = +e.key; if (n >= 1 && n <= shown().length) { const c = shown()[n - 1]; if (c.k === 'bt' && !S.btReady) { prepBt(); return; } S.sel = S.sel === c.k ? null : c.k; } if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { if (S.sel && e.key === 'Escape') S.sel = null; else if ($('#ov').classList.contains('on')) { const r = $('#pResume'); if (r) r.click(); } else pauseMenu(); } });

