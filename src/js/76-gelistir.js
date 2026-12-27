// ================= ARAÇ GELİŞTİRME =================
// Kurulu araca dokununca üstünde "Geliştir" düğmesi çıkar; araç bir kez ikinci seviyeye geçer ve onarılır. İlk gece'de kapalıdır.
const GEL = {
  kompost: { b: 75, ne: 'Yaprakları kendiliğinden toplar' },
  ladybug: { b: 100, ne: 'İki kat hızlı saldırır' },
  bordo: { b: 100, ne: 'Daha uzağa ve daha güçlü püskürtür' },
  kukurt: { b: 100, ne: 'Daha uzağa, iki küllemeye birden' },
  korkuluk: { b: 50, ne: 'Parlak bant: kuşlar yeniden ürker' }
};
const gelBedel = k => Math.round(GEL[k].b * (S.gelInd || 1) / 5) * 5, gelAcik = () => S.level !== 1 && S.tut >= 99;
let secU = null, secT = 0;
function gelSec(u) { secU = gelAcik() && GEL[u.k] && !u.sv ? u : null; secT = performance.now() + 5000; }
function gelYer() { if (!secU || secU.dead || secU.sv || !S.units.includes(secU) || performance.now() > secT || S.state !== 'play' || S.sel) { secU = null; return null; } const q = R3 ? R3.proj(R3.wx(secU.x), 1.15, R3.zRow(secU.r)) : { x: secU.x, y: secU.y - 52 }, w = 122, h = 46; return { x: clamp(q.x - w / 2, 6, W - w - 6), y: Math.max(76, q.y - h), w, h, qx: q.x }; }
function gelistir(u) {
  const b = gelBedel(u.k); if (S.emek < b) { SFX.no(); S.fx.push({ x: u.x, y: Math.max(130, u.y - 40), t: 1.6, text: `Geliştirme: ${b - S.emek} emek eksik`, c: '#b0452f' }); return false; }
  S.emek -= b; u.sv = 1; if (u.alis) u.alis = 0; u.svT = S.t; u.max = Math.round(u.max * 1.4); u.hp = u.max; S.gelN = (S.gelN || 0) + 1; S.gelH = (S.gelH || 0) + GEL[u.k].b; secU = null; bilgiKapat();
  S.fx.push({ x: u.x, y: Math.max(130, u.y - 40), t: 2, text: GEL[u.k].ne, c: '#e09a12' }); burst(u.x, u.y, 18, '#ffc53a'); [659, 784, 1046].forEach((f, i) => tone(f, 0.12, 'triangle', 0.08, i * 0.08)); buzz(20); return true;
}
function gelDokun(q) { const r = gelYer(); if (!r || q.x < r.x - 6 || q.x > r.x + r.w + 6 || q.y < r.y - 6 || q.y > r.y + r.h + 6) return false; gelistir(secU); return true; }
function gelCiz(t) {
  // geliştirilmiş araçların rozeti
  for (const u of S.units) if (u.sv) { const q = R3 ? R3.proj(R3.wx(u.x) + 0.36, 0.12, R3.zRow(u.r) + 0.42) : { x: u.x + 28, y: u.y + 26 }; yildizCiz(q.x, q.y, 9, '#ffc53a', '#7a4d08'); }
  const r = gelYer(); if (!r) return; const b = gelBedel(secU.k), ok = S.emek >= b;
  g.fillStyle = ok ? '#68408C' : 'rgba(60,64,54,.96)'; g.beginPath(); g.roundRect(r.x, r.y, r.w, r.h, 13); g.fill(); g.strokeStyle = ok ? `rgba(255,214,120,${0.7 + 0.3 * Math.sin(t * 6)})` : 'rgba(255,240,200,.35)'; g.lineWidth = 2; g.stroke();
  g.beginPath(); g.moveTo(r.qx - 8, r.y + r.h); g.lineTo(r.qx + 8, r.y + r.h); g.lineTo(r.qx, r.y + r.h + 9); g.fillStyle = ok ? '#68408C' : 'rgba(60,64,54,.96)'; g.fill();
  g.textAlign = 'center'; g.fillStyle = '#fff6e3'; g.font = `800 16px ${F3}`; g.fillText('Geliştir', r.x + r.w / 2, r.y + 20); g.font = `700 14px ${F3}`; g.fillStyle = ok ? '#ffe2a0' : '#ffa08a'; g.fillText(`${b} emek`, r.x + r.w / 2, r.y + 38); g.textAlign = 'left';
}
function yildizCiz(x, y, r, d, k) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = k; g.stroke(); g.fillStyle = d; g.fill(); }
// Bir kereye mahsus ipucu: emek ilk biriktiğinde geliştirmeyi gösterir
let gelIpT = 0;
function gelIpucu(dt) { if (gelIpT < 0 || !gelAcik() || S.emek < 250 || (gelIpT += dt) < 3 || $('#tip').classList.contains('on')) return; const u = S.units.find(u => GEL[u.k] && !u.sv && u.k !== 'kompost'); if (!u) return; gelIpT = -1; if (store.get('gelIp', false)) return; store.set('gelIp', true); showTip('Emeğin birikti! Kurduğun bir araca dokun, Geliştir düğmesi çıksın.', 'low', 'zeynep'); const s0 = S; setTimeout(() => { if (S === s0) hideTip(); }, 8000); }
