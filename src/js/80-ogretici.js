// ================= ÖĞRETİCİ =================
// Tek satırlık ipucu şeridi: en altta, son sıranın toprağının altında durur; dokunuşlar altındaki bağa geçer.
const tip = $('#tip');
function showTip(text, rect, who) {
  const f = FACE[who || 'zeynep'], ogr = S.tut < 99, x = $('#tipX');
  $('#tipF').innerHTML = f.svg; $('#tipF').style.background = f.bg; $('#tipT').textContent = text;
  x.textContent = ogr ? 'Geç' : '×'; x.setAttribute('aria-label', ogr ? 'Öğreticiyi geç' : 'İpucunu kapat'); tip.classList.toggle('ogr', ogr);
  tip.classList.toggle('ust', rect !== 'low'); tip.classList.add('on');
}
function hideTip() { tip.classList.remove('on'); S.tutPulse = null; }
// Yalnızca sezon öğreticisi sürerken öğreticiyi bitirir; öteki ipuçlarında sadece şeridi kapatır.
$('#tipX').onclick = () => { if (S.tut < 99) { S.tut = 99; store.set('tut', 1); } hideTip(); };
function tutTick() {
  if (S.tut >= 98) return;
  if (S.tut === 0) { S.tut = 1; S.tokens.push({ x: colX(3), y: -20, ty: rowY(2), v: 25, life: 99, sky: true }); showTip('Emek yaprağı düşüyor: dokun, topla.', 'low'); }
  if (S.tut === 2) { S.tut = 3; S.tutPulse = cardRect(slotOf('kompost')); showTip('Kompost emek üretir. Kartı seç, en soldaki sütuna koy.', 'low'); }
  if (S.tut === 4) { S.tut = 5; spawn('aphid', 2); S.tutPulse = cardRect(slotOf('ladybug')); showTip('Orta sıraya yaprak biti geliyor. Uğur böceği evini o sıraya koy.', 'low'); }
  if (S.tut === 6 && !S.pests.length) { S.tut = 7; spawn('moth', 1); S.tutPulse = cardRect(slotOf('trap')); showTip('Uğur böceği uçan güveye yetişemez. 2. sıraya feromon tuzağı koy, güveyi çeksin.', 'low'); }
  if (S.tut === 8 && !S.pests.length) { S.tut = 98; S.tutPulse = null; showTip('Hazırsın! Havayı izle, hasadı %70\'in üstünde tut.', 'low'); store.set('tut', 1); setTimeout(() => { hideTip(); S.tut = 99; }, 5200); }
}
function tutEvent(kind, k, cell) {
  if (S.tut >= 98) return;
  if (kind === 'collect' && S.tut === 1) { S.tut = 2; S.emek = Math.max(S.emek, 175); }
  if (kind === 'place' && k === 'kompost' && (S.tut === 2 || S.tut === 3)) { S.tut = 4; S.tutPulse = null; }
  if (kind === 'place' && k === 'ladybug' && S.tut === 5) { S.tut = 6; hideTip(); S.emek = Math.max(S.emek, 60); if (cell.r !== 2) showTip('Uğur böceği yalnızca kendi sırasını korur; bu bit kaçabilir.', 'low'); }
  if (kind === 'place' && k === 'trap' && S.tut === 7) { S.tut = 8; hideTip(); }
}

