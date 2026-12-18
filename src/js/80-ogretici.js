// ================= ÖĞRETİCİ =================
const tip = $('#tip');
function showTip(text, rect, who) { const f = FACE[who || 'zeynep']; $('#tipF').innerHTML = f.svg; $('#tipF').style.background = f.bg; $('#tipT').textContent = text; tip.classList.add('on'); tip.style.top = rect === 'low' ? 'auto' : '12px'; tip.style.bottom = rect === 'low' ? '14px' : 'auto'; }
function hideTip() { tip.classList.remove('on'); S.tutPulse = null; }
$('#tipX').onclick = () => { if (S.level === 1) { hideTip(); return; } S.tut = 99; store.set('tut', 1); hideTip(); };
function tutTick() {
  if (S.tut >= 98) return;
  if (S.tut === 0) { S.tut = 1; S.tokens.push({ x: colX(3), y: -20, ty: rowY(2), v: 25, life: 99, sky: true }); showTip('Gökten emek yaprağı düşüyor. Ona dokunup topla.', 'low'); }
  if (S.tut === 2) { S.tut = 3; S.tutPulse = cardRect(slotOf('kompost')); showTip('Kompost emek üretir. Kompost kartını seç, sonra en soldaki sütuna koy.', 'low'); }
  if (S.tut === 4) { S.tut = 5; spawn('aphid', 2); S.tutPulse = cardRect(slotOf('ladybug')); showTip('Bir yaprak biti geliyor (orta sıra). Uğur böceği evini o sıraya koy.', 'low'); }
  if (S.tut === 6 && !S.pests.length) { S.tut = 7; spawn('moth', 1); S.tutPulse = cardRect(slotOf('trap')); showTip('Salkım güvesi uçar, uğur böcekleri ona yetişemez. Feromon tuzağını güvenin sırasına (2. sıra) koy: tuzak erkek güveleri çeker.', 'low'); }
  if (S.tut === 8 && !S.pests.length) { S.tut = 98; S.tutPulse = null; showTip('Hazırsın. Dört günlük sezon başlıyor: hava durumunu izle, hasadı %70\'in üstünde tut.', 'low'); store.set('tut', 1); setTimeout(() => { hideTip(); S.tut = 99; }, 5200); }
}
function tutEvent(kind, k, cell) {
  if (S.tut >= 98) return;
  if (kind === 'collect' && S.tut === 1) { S.tut = 2; S.emek = Math.max(S.emek, 175); }
  if (kind === 'place' && k === 'kompost' && (S.tut === 2 || S.tut === 3)) { S.tut = 4; S.tutPulse = null; }
  if (kind === 'place' && k === 'ladybug' && S.tut === 5) { S.tut = 6; hideTip(); S.emek = Math.max(S.emek, 60); if (cell.r !== 2) showTip('Uğur böceği yalnızca kendi sırasına atar; bu biti kaçırabilirsin. Sonraki sefere dikkat!', 'low'); }
  if (kind === 'place' && k === 'trap' && S.tut === 7) { S.tut = 8; hideTip(); }
}

