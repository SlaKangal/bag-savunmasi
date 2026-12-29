// ================= YAĞMUR İŞARETİ =================
// Riskli sıranın sağındaki damla: yağmura kaç saniye kaldığını yazar; dokununca o sıraya bordo kurar.
const damlaYer = (r, t) => R3 ? R3.proj(10.55, 0.35 + 0.06 * Math.sin((t || 0) * 3), R3.zRow(r)) : { x: W - 60, y: rowY(r) };
const damlaOk = r => S.weather === 'yağmurlu' ? S.koru[r] : S.units.some(u => u.k === 'bordo' && u.r === r && !u.dead);
function yagmuraKalan() { if (S.weather === 'yağmurlu') return null; const e = S.plan.slice(S.pi).find(e => e.ev === 'day' && e.weather === 'yağmurlu'); return e ? Math.max(0, Math.ceil(e.t - S.gt)) : null; }
function damlaCiz(t) {
  if (!S.risk || S.leke) return; const kal = yagmuraKalan(), hazir = S.emek >= 75 && !(S.cd.bordo > 0);
  for (const r of S.risk) {
    const ok = damlaOk(r), q = damlaYer(r, t), R = ok ? 17 : 24, acil = !ok && kal != null && kal <= 15;
    if (!ok && hazir && kal != null) { g.strokeStyle = `rgba(255,214,120,${0.35 + 0.35 * Math.sin(t * 5)})`; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, R + 5, 0, 7); g.stroke(); }
    g.fillStyle = 'rgba(32,44,35,.92)'; g.beginPath(); g.arc(q.x, q.y, R, 0, 7); g.fill(); g.strokeStyle = ok ? '#a9d873' : acil ? '#ff9a7a' : '#7cc0f0'; g.lineWidth = 3; g.stroke();
    if (ok) { g.lineWidth = 3.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(q.x - 6, q.y); g.lineTo(q.x - 1.5, q.y + 5); g.lineTo(q.x + 7, q.y - 5); g.stroke(); g.lineCap = 'butt'; continue; }
    const y = kal == null ? q.y : q.y - 9, k = kal == null ? 1.3 : 0.85; g.fillStyle = '#7cc0f0'; g.beginPath(); g.moveTo(q.x, y - 9 * k); g.bezierCurveTo(q.x + 9 * k, y + 2 * k, q.x + 6 * k, y + 9 * k, q.x, y + 9 * k); g.bezierCurveTo(q.x - 6 * k, y + 9 * k, q.x - 9 * k, y + 2 * k, q.x, y - 9 * k); g.fill();
    if (kal != null) { g.textAlign = 'center'; g.fillStyle = acil ? '#ffb59c' : '#fff6e3'; g.font = `800 17px ${F3}`; g.fillText(kal, q.x, q.y + 16); g.textAlign = 'left'; }
  }
}
function damlaDokun(q) {
  if (!S.risk || S.leke || (S.sel && S.sel !== 'bordo') || !S.avail.includes('bordo')) return false;
  const r = S.risk.find(r => { const d = damlaYer(r, 0); return !damlaOk(r) && Math.hypot(q.x - d.x, q.y - d.y) < 32; }); if (r == null) return false;
  const c = [2, 3, 1, 4, 5, 6].find(c => !unitAt(c, r)); if (c == null) return false;
  S.sel = 'bordo'; place({ c, r }); S.sel = null; return true;
}
