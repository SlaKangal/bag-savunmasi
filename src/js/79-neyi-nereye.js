// ================= NEYİ NEREYE =================
// Yeni oyuncuya hangi aracın hangi sıraya gideceğini gösterir; tür başına 3 doğru yerleştirmeden sonra yardım kendiliğinden çekilir.
const OGR_TAM = 3, OGR_TUR = { aphid: ['best1', 'best3'], kulleme: ['best3'], mildew: ['best', 'best4'] };
const ogrSay = tur => store.get('ogr_' + tur, OGR_TUR[tur].every(b => store.get(b, 0) >= 1) ? OGR_TAM : 0), ogreniyor = tur => ogrSay(tur) < OGR_TAM;
const aracVar = (k, r) => S.units.some(u => u.k === k && u.r === r && !u.dead);
// Çözümü eksik sıralar: her sıranın en öndeki karşılıksız zararlısı
function acikSiralar() {
  const o = []; for (const tur in OGR_TUR) { const c = BILGI[tur].cozum[0]; if (!S.avail.includes(c)) continue; for (let r = 0; r < ROWS; r++) { if (aracVar(c, r)) continue; const p = S.pests.filter(z => z.type === tur && z.r === r && z.hp > 0 && z.x < W - 70).sort((a, b) => a.x - b.x)[0]; if (p) o.push({ tur, c, r, p }); } } return o;
}
function aracResim(k, x, y, b) { if (R3 && R3.thumbs[k]) { g.drawImage(R3.thumbs[k], x - b / 2, y - b / 2, b, b); return; } g.save(); g.translate(x, y + 2); g.scale(b / 84, b / 84); DRAW[k](0, 0, 0); g.restore(); }
function neyiCiz(t) {
  if (S.state !== 'play') return;
  // kart köşesinde etkili olduğu zararlının resmi (kalıcı)
  if (R3) shown().forEach((c, i) => { const h = BILGI[c.k] && BILGI[c.k].iyi && BILGI[c.k].iyi[0]; if (!h || !R3.thumbs[h] || !S.avail.includes(c.k) || c.k === 'bt') return; const r = cardRect(i), x = r.x + r.w - 11, y = r.y + 12; g.fillStyle = 'rgba(178,58,40,.95)'; g.beginPath(); g.arc(x, y, 12.5, 0, 7); g.fill(); g.strokeStyle = '#ffe9c4'; g.lineWidth = 1.5; g.stroke(); g.drawImage(R3.thumbs[h], x - 13, y - 13, 26, 26); });
  if (S.level === 1 && S.l1 && S.l1.step === 0) return;
  const a = acikSiralar(), sec = S.sel && S.sel !== 'kurek' ? a.filter(q => q.c === S.sel && ogreniyor(q.tur)) : [];
  // kart seçiliyken gideceği sıra parlar
  for (const q of sec) {
    const al = 0.2 + 0.12 * Math.sin(t * 6), z = R3 && R3.zRow(q.r), k = R3 ? [[X0 + 4, -0.46], [X0 + CW * 7, -0.46], [X0 + CW * 7, 0.46], [X0 + 4, 0.46]].map(([x, d]) => R3.proj(R3.wx(x), 0.03, z + d)) : [[X0, -1], [X0 + CW * 7, -1], [X0 + CW * 7, 1], [X0, 1]].map(([x, d]) => ({ x, y: rowY(q.r) + d * CH / 2 }));
    g.beginPath(); k.forEach((v, i) => i ? g.lineTo(v.x, v.y) : g.moveTo(v.x, v.y)); g.closePath(); g.fillStyle = `rgba(255,214,120,${al})`; g.fill(); g.strokeStyle = 'rgba(255,226,150,.9)'; g.lineWidth = 2.5; g.stroke();
  }
  // zararlının başında gereken araç
  if (S.sel || S.banner || tanit) return;
  for (const q of a) {
    if (!ogreniyor(q.tur)) continue; const y0 = yerP(q.p), y = { x: clamp(y0.x, 40, W - 40), y: y0.y }, by = Math.max(106, y.y - 70 + Math.sin(t * 4) * 3), kart = CARDS.find(c => c.k === q.c), ok = S.emek >= kart.cost && !(S.cd[q.c] > 0);
    g.globalAlpha = ok ? 1 : 0.72; g.fillStyle = 'rgba(32,44,35,.95)'; g.beginPath(); g.roundRect(y.x - 29, by - 29, 58, 55, 15); g.fill(); g.strokeStyle = ok ? '#a9d873' : '#cbbf9e'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.moveTo(y.x - 7, by + 26); g.lineTo(y.x + 7, by + 26); g.lineTo(y.x, by + 35); g.fillStyle = ok ? '#a9d873' : '#cbbf9e'; g.fill(); aracResim(q.c, y.x, by - 1, 52); g.globalAlpha = 1;
    if (ok) { const r = cardRect(slotOf(q.c)); g.strokeStyle = `rgba(169,216,115,${0.55 + 0.45 * Math.sin(t * 6)})`; g.lineWidth = 3.5; g.beginPath(); g.roundRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4, 11); g.stroke(); }
  }
}
// Yerleştirme sonrası: doğruysa öğrenme sayılır, yanlışsa nedeni ve doğrusu yazar
function neyiYerlesti(k, r, once) {
  const iyi = (BILGI[k] || {}).iyi || []; if (!iyi.length || k === 'trap' || k === 'korkuluk') return;
  const tur = [...new Set(S.pests.filter(p => p.r === r && p.hp > 0 && OGR_TUR[p.type]).map(p => p.type))];
  const d = tur.find(x => iyi.includes(x)); if (d) { if (!once && ogreniyor(d)) store.set('ogr_' + d, ogrSay(d) + 1); return; }
  const y = tur.find(x => !aracVar(BILGI[x].cozum[0], r) && S.avail.includes(BILGI[x].cozum[0])); if (!y) return;
  const kisa = { ladybug: 'Uğur böceği', bordo: 'Bordo', kukurt: 'Kükürt' }, ye = { aphid: 'bite', mildew: 'mildiyöye', kulleme: 'küllemeye' };
const c = BILGI[y].cozum[0]; bilKart = null; bilSon = performance.now() + 6500;
  bil.innerHTML = `${resim(y)}<div><p><b>${kisa[k]} ${ye[y]} işlemez.</b> Bu sıraya şunu koy:</p><div class="bst">${cip(c, 'iyi')}<span class="bnt">Yanlışı 6 sn içinde kürekle kaldırırsan emeği geri gelir</span></div></div>`;
  bil.className = 'on zararli'; document.body.classList.add('bilon'); vurgu = [c, 'kurek']; vurguT = performance.now() + 5500; SFX.no();
}
