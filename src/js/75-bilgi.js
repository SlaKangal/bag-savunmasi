// ================= BİLGİ =================
// Dokununca "bu ne, neye etki eder" şeridi; ilk kez gelen zararlının etiketi; Bağ Rehberi.
const BILGI = {
  kompost: { tur: 'arac', n: 'Kompost', kisa: 'Emek üretir. En sola koy, düşen altın yaprakları topla.', iyi: [], not: 'Zararlılara etkisi yok' },
  ladybug: { tur: 'arac', n: 'Uğur böceği evi', kisa: 'Kendi sırasındaki yaprak bitlerini yer.', iyi: ['aphid'], not: 'Güveye ve mantara etkisiz' },
  trap: { tur: 'arac', n: 'Feromon tuzağı', kisa: 'Erkek güveleri kokuyla çeker ve sayar. Sayı 1,5\'i geçerse tırtıl gelir.', iyi: ['moth'], not: 'Tırtılı durdurmaz, haber verir' },
  bordo: { tur: 'arac', n: 'Bordo bulamacı', kisa: 'Önündeki 3 kareye bakırlı ilaç püskürtür.', iyi: ['mildew'], not: 'Böceklere ve küllemeye etkisiz' },
  kukurt: { tur: 'arac', n: 'Kükürt makinesi', kisa: 'Önündeki 3 kareyi korur. 32°C üstünde yaprağı yakar: dokun, kapat.', iyi: ['kulleme'], not: 'Böceklere ve mildiyöye etkisiz' },
  bt: { tur: 'arac', n: 'Bt', kisa: '20 sn\'de hazırlanır, 15 sn dayanır. Sarı halkaları görünce bağa uygula.', iyi: ['larva'], not: 'Yumurtaya ve tanenin içine işlemez' },
  ilac: { tur: 'arac', n: 'Geniş spektrumlu ilaç', kisa: '3×3 karedeki böcekleri öldürür ama kalanlar dayanıklı olur.', iyi: ['aphid', 'moth'], not: 'Uğur böceğini de öldürür. Son çare' },
  korkuluk: { tur: 'arac', n: 'Korkuluk', kisa: 'Kendi sırasını ve iki komşusunu korur. Kuşlar 3 kez sonra ona alışır.', iyi: ['kus'], not: 'Böceğe ve mantara etkisiz' },
  ag: { tur: 'arac', n: 'Kuş ağı', kisa: 'Dokunduğun sıranın asmalarını örter. Kalıcıdır, kuşlar alışamaz.', iyi: ['kus'], not: 'Böcekler altından geçer' },
  kurek: { tur: 'arac', n: 'Kürek', kisa: 'Yanlış koyduğun aracı kaldırır. İlk 6 saniyede emeği geri verir.', iyi: [], not: '' },
  aphid: { tur: 'zararli', n: 'Yaprak biti', kisa: 'Yürüyerek gelir, yolundaki araçları kemirir, asmaya ulaşırsa hasadı düşürür.', cozum: ['ladybug'] },
  moth: { tur: 'zararli', n: 'Salkım güvesi', kisa: 'Gece uçar ve salkımlara yumurta bırakır. Yumurtadan tırtıl çıkar.', cozum: ['trap', 'bt'] },
  larva: { tur: 'zararli', n: 'Tırtıl', kisa: 'Yumurtadan çıkınca birkaç saniye açıkta kalır, sonra taneye girip üzümü yer.', cozum: ['bt'] },
  mildew: { tur: 'zararli', n: 'Mildiyö', kisa: 'Yağmurdan sonra yayılan mantar hastalığı. Yaprağı ve salkımı hasta eder.', cozum: ['bordo'] },
  kulleme: { tur: 'zararli', n: 'Külleme', kisa: 'Ilık ve kuru havada yayılan beyaz, unlu mantar.', cozum: ['kukurt'] },
  kus: { tur: 'zararli', n: 'Sığırcık sürüsü', kisa: 'Araçların üstünden uçup salkıma konar. Dokununca ürker, ama her çırpıştan sonra soluklanman gerekir.', cozum: ['korkuluk', 'ag'] },
  tavuk: { tur: 'diger', n: 'Pamuk', kisa: 'Bağın tavuğu. Asmalara ulaşan ilk böceği görünce o sırayı baştan sona temizler. Bölümde bir kez koşar, mantara karışmaz.' },
  bag: { tur: 'diger', n: 'Asmaların', kisa: 'Koruman gereken yer. Zararlı buraya ulaşırsa hasat düşer, yapraklar sararır.' },
  duvar: { tur: 'diger', n: 'Taş duvar', kisa: 'Böcekleri asmaya ulaşmadan oyalar. Güçlendir, zarar görünce onar. Mantarı durdurmaz.' },
  emek: { tur: 'diger', n: 'Emek', kisa: 'Araçların bedeli. Düşen altın yapraklara dokundukça artar.' },
  hasat: { tur: 'diger', n: 'Hasat', kisa: 'Bağın durumu. Bayrağın altına, yani %70\'e düşerse verim kaybedersin.' }
};
const bil = $('#bil'), RES = {}; let bilSon = 0, bilKart = null, vurgu = [], vurguT = 0;
function resim(k) { // 3B modelin fotoğrafı; çizgi görünümde baş harf
  if (R3 && R3.thumbs[k]) { if (!RES[k]) RES[k] = R3.thumbs[k].toDataURL(); return `<img src="${RES[k]}" alt="">`; }
  return `<span class="bhf">${BILGI[k].n[0]}</span>`;
}
const gelNot = k => GEL[k] ? `<span class="gnt">★ ${GEL[k].ne}</span>` : '';
const cip = (k, c) => `<span class="bcp ${c}">${resim(k)}${BILGI[k].n}</span>`;
function etki(k) { // aracın hedefi ya da zararlının çözümü
  const b = BILGI[k];
  if (b.tur === 'zararli') { const v = b.cozum.filter(c => !S || S.state === 'menu' || !S.avail || S.avail.includes(c)); return `<span class="bet">Çözüm</span>${(v.length ? v : b.cozum).map(c => cip(c, 'iyi')).join('')}`; }
  return (b.iyi && b.iyi.length ? `<span class="bet">Etkili</span>${b.iyi.map(c => cip(c, 'iyi')).join('')}` : '') + (b.not ? `<span class="bnt">${b.not}</span>` : '');
}
function bilgi(k, kart) {
  const b = BILGI[k]; if (!b) return; bilKart = kart ? k : null; bilSon = performance.now() + (kart ? 6500 : 5500);
  bil.innerHTML = `${b.tur === 'diger' ? '' : resim(k)}<div><p><b>${b.n}</b> ${b.kisa}</p><div class="bst">${etki(k)}</div></div>`;
  bil.className = 'on ' + b.tur; document.body.classList.add('bilon');
  if (b.tur === 'zararli') { vurgu = b.cozum; vurguT = performance.now() + 5500; }
}
function bilgiKapat() { bil.classList.remove('on'); document.body.classList.remove('bilon'); bilKart = null; }
// Ekrandaki yer: 3B'de izdüşüm, çizgi görünümde doğrudan
const yerP = p => R3 ? R3.proj(R3.wx(p.x), p.type === 'moth' || havada(p) ? 0.95 : 0.3, R3.zRow(p.r)) : { x: p.x, y: p.y };
const yerL = l => { const q = larvaPos(l); return R3 ? R3.proj(...R3.vineP(q.x, q.y, l.r)) : q; };
const gorunur = p => !p.night || S.nightA < 0.25 || S.units.some(u => u.k === 'trap' && u.r === p.r && Math.abs(u.x - p.x) < 110);
// Elinde kart yokken dokunulan şeyi açıklar. q: ekran noktası, p: oyun alanı noktası. İşlendiyse true.
function bilgiDokun(q, p) {
  let en = null, ed = 40; const bak = (y, k) => { const d = Math.hypot(y.x - q.x, y.y - q.y); if (d < ed) { ed = d; en = k; } };
  for (const z of S.pests) if (z.hp > 0 && gorunur(z)) bak(yerP(z), z.type);
  for (const l of S.larvae) if (l.st !== 'dead' && !(l.st === 'egg' && (S.nightOn || l.hatch == null))) { const d = yerL(l); if (Math.hypot(d.x - q.x, d.y - q.y) < 24) bak(d, 'larva'); }
  if (R3 && S.tavuk && S.tavuk.st === 'bekle') { const d = R3.proj(1.9, 0.35, R3.zRow(2) + 0.8); if (Math.hypot(d.x - q.x, d.y - q.y) < 32) { bilgi('tavuk'); return true; } }
  if (en) { bilgi(en); return true; }
  if (q.y < (R3 ? 72 : 100)) { if (q.x < 140) { bilgi('emek'); return true; } if (q.x > 630 && q.x < 900) { bilgi('hasat'); return true; } return false; }
  const ce = cellAtP(p), u = ce && unitAt(ce.c, ce.r); if (u) { if (u.k === 'kukurt') return false; bilgi(u.k); gelSec(u); return true; }
  if (p.x > 0 && p.x < X0 - 6 && p.y > Y0) { bilgi('bag'); return true; }
  bilgiKapat(); return false;
}
// Zararlı ilk kez geldiğinde adı ve çözümü başının üstünde yazar, doğru kart parlar (tür başına bir kez).
let tanit = null;
function tanitTick() {
  const n = performance.now(); if (bil.classList.contains('on') && (S.state !== 'play' || (n > bilSon && !(bilKart && S.sel === bilKart)))) bilgiKapat();
  if (tanit && (tanit.S !== S || n > tanit.b || (tanit.p && tanit.p.hp <= 0) || (tanit.l && tanit.l.st !== 'open'))) tanit = null;
  if (tanit || S.state !== 'play' || S.paused) return;
  const p = S.pests.find(z => z.hp > 0 && z.x < W - 90 && gorunur(z) && !store.get('gor_' + z.type, false)), l = !p && !store.get('gor_larva', false) && S.larvae.find(z => z.st === 'open'), k = p ? p.type : l ? 'larva' : null;
  if (!k || !BILGI[k].cozum.some(c => S.avail.includes(c))) return;
  store.set('gor_' + k, true); tanit = { S, k, p, l, b: n + 6500 }; vurgu = BILGI[k].cozum; vurguT = n + 6500;
}
function bilgiCiz(t) {
  if (!S || S.state !== 'play') return; tanitTick(); const n = performance.now();
  if (n < vurguT) for (const k of vurgu) { const i = slotOf(k); if (i < 0) continue; const r = cardRect(i), a = 0.55 + 0.45 * Math.sin(t * 7); g.strokeStyle = `rgba(230,188,104,${a})`; g.lineWidth = 4; g.beginPath(); g.roundRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 11); g.stroke(); }
  if (!tanit) return; const y = tanit.p ? yerP(tanit.p) : yerL(tanit.l), b = BILGI[tanit.k], c = b.cozum.filter(k => S.avail.includes(k)).map(k => BILGI[k].n).join(' + ');
  g.font = `800 17px ${F3}`; const w1 = g.measureText(b.n).width; g.font = `600 15px ${F3}`; const tx = 'Çözüm: ' + c, w = Math.max(w1, g.measureText(tx).width) + 24, x = clamp(y.x, w / 2 + 8, W - w / 2 - 8), alt = y.y - 104 < (S.banner ? 160 : 76), ty = alt ? y.y + 34 : y.y - 88;
  g.fillStyle = 'rgba(32,44,35,.95)'; g.beginPath(); g.roundRect(x - w / 2, ty, w, 48, 11); g.fill(); g.strokeStyle = '#e6bc68'; g.lineWidth = 1.5; g.stroke();
  g.fillStyle = '#e6bc68'; g.beginPath(); const oy = alt ? ty : ty + 48, d = alt ? -9 : 9; g.moveTo(y.x - 8, oy); g.lineTo(y.x + 8, oy); g.lineTo(y.x, oy + d); g.fill();
  g.textAlign = 'center'; g.font = `800 17px ${F3}`; g.fillStyle = '#ffd98a'; g.fillText(b.n, x, ty + 20); g.font = `600 15px ${F3}`; g.fillStyle = '#fff4d8'; g.fillText(tx, x, ty + 39); g.textAlign = 'left';
}
// Bağ Rehberi: bütün araçlar ve zararlılar tek yerde
function rehber(geri, sek) {
  sek = sek || 'arac'; const L = Object.keys(BILGI).filter(k => BILGI[k].tur === sek);
  overlay(`<div class="rbas"><h2>Bağ Rehberi</h2><div class="sec" role="tablist"><button role="tab" id="rA" aria-selected="${sek === 'arac'}" class="${sek === 'arac' ? 'on' : ''}">Araçlar</button><button role="tab" id="rZ" aria-selected="${sek !== 'arac'}" class="${sek !== 'arac' ? 'on' : ''}">Zararlılar</button></div><button class="btn" id="rKapat">Tamam</button></div>
  <div class="rlis">${L.map(k => `<div class="rog">${resim(k)}<div><b>${BILGI[k].n}</b><p>${BILGI[k].kisa}</p><div class="bst">${etki(k)}</div>${gelNot(k)}</div></div>`).join('')}</div>${geri === startScreen ? `<div class="rtek">${store.get('hk_in1', false) ? '<button class="lnk" id="storyAgain">Hikâyeyi yinele</button>' : ''}${store.get('tut', 0) ? '<button class="lnk" id="tutAgain">Öğreticiyi yinele</button>' : ''}</div>` : ''}`, 'rhb');
  const sa = $('#storyAgain'); if (sa) sa.onclick = () => { resetStory(); SFX.drum(); startScreen(); };
  const ta = $('#tutAgain'); if (ta) ta.onclick = () => { store.set('tut', 0); ac(); closeOv(); newState(2); };
  $('#rA').onclick = () => rehber(geri, 'arac'); $('#rZ').onclick = () => rehber(geri, 'zararli'); $('#rKapat').onclick = () => { SFX.drum(); geri(); };
}
