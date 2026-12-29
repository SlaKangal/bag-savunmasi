// ================= EKRANLAR =================
const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" class="${on ? 'yv' : 'yk'}" fill="${on ? '#ffb627' : '#e9d7b0'}" stroke="${on ? '#b8770a' : '#cdb789'}" stroke-width="1.3" stroke-linejoin="round"/>${on ? '<path d="M12 4.6l2.1 4.5-7.3 7.2.8-3-3.6-3.3 5.3-.7z" fill="#ffe08a" opacity=".75"/>' : ''}</svg>`;
// ek: perdenin görünüm sınıfı ('hk' hikâye: alta yaslı, arka plan açık; 'hrt' harita).
function overlay(h, ek) { $('#card').className = 'card'; $('#card').innerHTML = h; $('#card').scrollTop = 0; $('#ov').onclick = null; $('#ov').className = 'ov on ' + (ek || ''); document.body.classList.add('ovon'); S.paused = true; }
function closeOv() { $('#ov').classList.remove('on'); document.body.classList.remove('ovon'); S.paused = false; }
const MAP = [
  { id: 1, el: 'l1', month: 'Haziran', icon: 'gece', title: 'İlk gece', dur: '~1 dk', desc: 'Tuzakla gece uçuşunu izle, Bt\'yi tam zamanında kullan.', best: 'best1' },
  { id: 3, el: 'l3', month: 'Temmuz', icon: 'sicak', title: 'Yaz sıcağı', dur: '~3,5 dk', desc: 'Külleme ve kükürt: sıcakta yanık mı, külleme mi?', best: 'best3' },
  { id: 2, el: 'go', month: 'Eylül', icon: 'uzum', title: 'Dört günlük sezon', dur: '~5 dk', desc: 'Hepsi bir arada: yaprak biti, mildiyö, güve ve ilacın bedeli.', best: 'best' },
  { id: 4, el: 'l4', month: 'Nisan', icon: 'yagmur', title: 'Ertesi bahar', dur: '~4 dk', desc: 'Tahmini oku: yağmurdan önce doğru sıraları koru.', best: 'best4' },
  { id: 6, el: 'l6', month: 'Ağustos', icon: 'kus', title: 'Sığırcık sürüsü', dur: '~4 dk', desc: 'Kuşlar üzüme göz dikti: kovala, korkut ya da ağ ger.', best: 'best6' },
  { id: 7, el: 'l7', month: 'Eylül', icon: 'kasa', title: 'Bağ bozumu', dur: '~4,5 dk', desc: 'Topla, lekeyi bul, duvarı ör. Büyük dalga geliyor.', best: 'best7' }
];
const MAP_ICON = {
  kasa: '<svg viewBox="0 0 40 40"><g stroke="#3b1048" stroke-width="1.5"><circle cx="12" cy="16" r="5" fill="#8a44a0"/><circle cx="20" cy="13" r="5" fill="#6b2d7e"/><circle cx="28" cy="16" r="5" fill="#8a44a0"/><circle cx="16" cy="20" r="5" fill="#6b2d7e"/><circle cx="24" cy="20" r="5" fill="#8a44a0"/></g><path d="M20 9c2-5 7-6 11-4-2 4-6 6-11 4z" fill="#7cb342" stroke="#3c6a1d" stroke-width="1.5"/><path d="M4 20h32l-3 15H7z" fill="#c98d52" stroke="#6a4022" stroke-width="2" stroke-linejoin="round"/><path d="M5 25h30M6.500 30h27" stroke="#6a4022" stroke-width="1.8"/></svg>',
  kus: '<svg viewBox="0 0 40 40"><path d="M7 22c2-8 9-12 16-10 3-4 9-4 11 0l4 2-4 2c0 9-7 15-16 14L6 34l5-6c-2-1-4-3-4-6z" fill="#3d3a52" stroke="#1f1d2c" stroke-width="2" stroke-linejoin="round"/><path d="M13 21c5-3 10-2 13 1-3 5-9 6-13-1z" fill="#68408c"/><circle cx="30" cy="14" r="1.7" fill="#fff"/><path d="M34 13l5 1.500-5 2z" fill="#e6a93c"/></svg>',
  yagmur: '<svg viewBox="0 0 40 40"><path d="M11 24a7 7 0 0 1 1-14 9 9 0 0 1 17 2 6 6 0 0 1 0 12z" fill="#b9c9d6" stroke="#6f8596" stroke-width="2"/><g stroke="#4a90c2" stroke-width="3" stroke-linecap="round"><path d="M14 29l-2 5M21 29l-2 5M28 29l-2 5"/></g></svg>',
  gece: '<svg viewBox="0 0 40 40"><path d="M25 6a14 14 0 1 0 9 22A12 12 0 0 1 25 6z" fill="#ffe9a8" stroke="#c9a24a" stroke-width="2"/></svg>',
  sicak: '<svg viewBox="0 0 40 40"><g stroke="#ff7a2a" stroke-width="3" stroke-linecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M8 32l3.5-3.5M28.5 11.5L32 8"/></g><circle cx="20" cy="20" r="9" fill="#ff9a3c" stroke="#c2410c" stroke-width="2"/></svg>',
  uzum: '<svg viewBox="0 0 40 40"><path d="M22 4c6-4 13-2 15 3-5 0-9 3-11 7" fill="#7cb342" stroke="#3c6a1d" stroke-width="2"/><g stroke="#3b1048" stroke-width="1.6"><circle cx="13" cy="14" r="5" fill="#8a44a0"/><circle cx="23" cy="14" r="5" fill="#6b2d7e"/><circle cx="18" cy="22" r="5" fill="#8a44a0"/><circle cx="28" cy="22" r="5" fill="#6b2d7e"/><circle cx="8" cy="22" r="5" fill="#6b2d7e"/><circle cx="13" cy="30" r="5" fill="#8a44a0"/><circle cx="23" cy="30" r="5" fill="#8a44a0"/><circle cx="18" cy="37" r="4" fill="#6b2d7e"/></g></svg>'
};
const unlockAll = () => store.get('unlockAll', false) || /[?&]hepsi\b/.test(location.search);
function levelOpen(i) { return i === 0 || unlockAll() || store.get(MAP[i - 1].best, 0) >= 1; }
const swOk = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.top === window;
let offState = swOk ? 'bekle' : '';
function showOff() { not3(); const e = $('#offl'); if (e) { e.textContent = offState === 'hazir' ? '✓ İnternetsiz hazır' : offState === 'bekle' ? 'Kaydediliyor…' : offState === 'hata' ? 'İnternetsiz kayıt yapılamadı' : ''; } }
const KILIT = '<svg viewBox="0 0 40 40"><path d="M13 19v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#cbbf9e" stroke-width="3.5" stroke-linecap="round"/><rect x="9" y="18" width="22" height="16" rx="5" fill="#cbbf9e"/><circle cx="20" cy="26" r="2.6" fill="#4a4636"/></svg>';
// Sıradaki bölüm: yıldızı olmayan ilk açık bölüm; hepsi oynandıysa yıldızı eksik ilk bölüm.
function siradaki() { const a = MAP.filter((m, i) => levelOpen(i)); return a.find(m => !store.get(m.best, 0)) || a.find(m => store.get(m.best, 0) < 3) || null; }
// Mevsim yolu: düğümler YOL noktalarında durur, son noktadan sonra patika tepelerin ardına kıvrılır (yeni bölümlere yer).
const YOL = [[8.7, 40], [25, 37], [41.5, 46], [58, 37], [74.5, 46], [90.5, 37]], YOL_D = ['M-10 122C16 116 40 86 66 80', 'M66 80C106 70 148 70 190 74', 'M190 74C232 78 274 90 315 92', 'M315 92C358 94 398 76 441 74', 'M441 74C482 74 524 90 566 92', 'M566 92C608 94 648 76 688 74', 'M688 74C716 72 742 62 770 52'];
function yolCiz(acik, yeni) { // yeni: kilidi şimdi açılan düğümün sırası
  // telli asma sırası: direkler, yaprak kümesi, birkaç salkım
  const sira = (x, y, n, k, c, c2) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="${Array.from({ length: Math.floor(n / 2) + 1 }, (_, i) => `M${i * 24} 0v-22`).join('')}" stroke="#5f4029" stroke-width="2.6" stroke-linecap="round"/>${Array.from({ length: n * 2 + 1 }, (_, i) => `<ellipse cx="${i * 6}" cy="${-17 - (i * 5 % 4)}" rx="6.5" ry="${6 + i * 3 % 3}" fill="${i % 3 ? c : c2}"/>`).join('')}${Array.from({ length: n }, (_, i) => `<path d="M${i * 12 + 3}-12h6l-3 8z" fill="#5a3479" stroke="#5a3479" stroke-width="2.4" stroke-linejoin="round"/>`).join('')}</g>`;
  return `<svg class="yolsvg" viewBox="0 0 760 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mvs"><stop offset="0" stop-color="#557f3e"/><stop offset=".5" stop-color="#a08a3f"/><stop offset="1" stop-color="#8a5148"/></linearGradient><linearGradient id="gky"><stop offset="0" stop-color="#3b5583"/><stop offset=".28" stop-color="#8b86a0"/><stop offset=".5" stop-color="#f0c67c"/><stop offset=".74" stop-color="#e09a78"/><stop offset="1" stop-color="#8f648f"/></linearGradient><linearGradient id="glg" x2="0" y2="1"><stop offset="0" stop-color="#1d2a20" stop-opacity="0"/><stop offset="1" stop-color="#1d2a20" stop-opacity=".62"/></linearGradient></defs>
    <rect width="760" height="200" fill="url(#gky)"/><path d="M0 50Q110 16 230 40T470 30T760 34V200H0z" fill="url(#mvs)" opacity=".5"/><path d="M0 74Q150 42 330 60T760 54V200H0z" fill="url(#mvs)" opacity=".75"/><path d="M0 118Q200 92 400 106T760 102V200H0z" fill="url(#mvs)"/>
    ${sira(212, 62, 5, 0.8, '#6d9a46', '#86b058')}${sira(430, 58, 5, 0.8, '#a99a42', '#c4b257')}${sira(14, 84, 5, 0.8, '#6d9a46', '#86b058')}${sira(158, 150, 6, 0.9, '#78a24c', '#93bb62')}${sira(352, 150, 5, 0.9, '#b39a45', '#ceb65c')}${sira(546, 150, 5, 0.85, '#a4603f', '#bf7a50')}
    <path d="M0 60H760V200H0z" fill="url(#glg)"/>
    <g fill="none" stroke-linecap="round"><path d="${YOL_D.join('')}" stroke="#3a2416" stroke-opacity=".4" stroke-width="19"/><path d="${YOL_D.join('')}" stroke="#b77c4c" stroke-width="14"/><path d="${YOL_D.join('')}" stroke="#d9a878" stroke-width="3" stroke-dasharray="1 13"/>${YOL_D.map((d, i) => i < acik ? `<path d="${d}" stroke="#f0ca7c" stroke-width="6"${i === yeni ? ' pathLength="1" class="yolac"' : ''}/>` : '').join('')}</g></svg>`;
}
function startScreen() {
  const sr = siradaki(), acik = MAP.reduce((a, m, i) => levelOpen(i) ? i + 1 : a, 0);
  // Kilidi yeni açılan bölüm bir kez, oyuncunun gözü önünde açılır
  const gor = store.get('acik', null), yeni = !unlockAll() && gor != null && acik > gor ? acik - 1 : -1; if (!unlockAll() && acik !== gor) store.set('acik', acik);
  const nodes = MAP.map((m, i) => { const open = levelOpen(i), st = store.get(m.best, 0), cur = m === sr;
    return `<button class="lv${open ? '' : ' locked'}${cur ? ' cur' : ''}${st ? ' ok' : ''}${i === yeni ? ' yeniac' : ''}" id="${m.el}" style="left:${YOL[i][0]}%;top:${YOL[i][1]}%" ${open ? '' : 'disabled'} aria-label="${i + 1}. bölüm, ${m.month}: ${m.title}${open ? `, ${st} yıldız` : ' (kilitli)'}">
      <span class="lvic">${open ? MAP_ICON[m.icon] : KILIT}<i class="lvno">${i + 1}</i>${i === yeni ? `<span class="kac">${KILIT}</span>` : ''}</span><span class="lvyz"><span class="lvmo">${i + 1}. Bölüm · ${m.month}</span><b>${m.title}</b>
      ${open && (st || !cur) ? `<span class="lvstars">${[1, 2, 3].map(k => STAR(k <= st)).join('')}</span>` : ''}${cur ? `<span class="lvgo">${st ? 'Yeniden oyna' : 'Oyna'}</span>` : ''}${open ? '' : `<span class="lvkl">Önce ${i}. bölümü bitir</span>`}</span></button>`; }).join('');
  overlay(`<div class="hd"><svg class="logo" viewBox="0 0 110 70" aria-hidden="true"><path d="M58 14c10-12 30-10 38 0-8 2-16 10-18 18-6-8-14-14-20-18z" fill="#7cb342" stroke="#3c6a1d" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 8c2 6 4 10 4 16" stroke="#5a7a22" stroke-width="3.5" fill="none" stroke-linecap="round"/><g stroke="#3b1048" stroke-width="2"><circle cx="40" cy="28" r="8" fill="#8a44a0"/><circle cx="56" cy="28" r="8" fill="#6b2d7e"/><circle cx="72" cy="28" r="8" fill="#8a44a0"/><circle cx="48" cy="42" r="8" fill="#6b2d7e"/><circle cx="64" cy="42" r="8" fill="#8a44a0"/><circle cx="56" cy="56" r="8" fill="#6b2d7e"/></g><g fill="#fff" opacity=".55"><circle cx="37" cy="25" r="2"/><circle cx="53" cy="25" r="2"/><circle cx="69" cy="25" r="2"/><circle cx="45" cy="39" r="2"/><circle cx="61" cy="39" r="2"/><circle cx="53" cy="53" r="2"/></g><ellipse cx="16" cy="52" rx="12" ry="10" fill="#e3342a" stroke="#3a2414" stroke-width="2.5"/><circle cx="27" cy="53" r="6" fill="#2a1f1a" stroke="#3a2414" stroke-width="2"/><path d="M4 52h18" stroke="#3a2414" stroke-width="2"/><g fill="#3a2414"><circle cx="10" cy="47" r="2.2"/><circle cx="10" cy="57" r="2.2"/><circle cx="17" cy="47" r="1.8"/><circle cx="17" cy="57" r="1.8"/></g><circle cx="28.5" cy="51.5" r="1.6" fill="#fff"/></svg><div><h2>Bağ Savunması</h2><p>${sr ? `<b>${sr.title}</b> · ${sr.dur} · ${sr.desc}` : 'Bütün yıldızlar toplandı. Bağ sana emanet!'}</p></div><span class="tot" aria-label="Toplam yıldız">${STAR(true)} ${MAP.reduce((a, m) => a + store.get(m.best, 0), 0)} / ${MAP.length * 3}</span></div>
  <div class="map">${yolCiz(acik, yeni)}${nodes}<span id="gls"></span></div>
  <div class="mapft"><button class="lnk" id="rehberAc">Bağ Rehberi</button><span id="offl"></span><span id="gor3"></span><span class="srm">Sürüm __SURUM6__</span><button id="gun"></button><span class="kb">Klavye: 1-7 kart · P duraklat</span></div>`, 'hrt');
  $('#rehberAc').onclick = () => rehber(startScreen);
  { const t = topYildiz(), s = GELISIM.find(([n]) => n > t); $('#gls').textContent = s ? `Bağına sıradaki: ${s[1]} (${s[0] - t} yıldız kaldı)` : 'Bağın tamamlandı!'; if (R3) R3.gelisim(t); }
  if (yeni > 0) { const c = $('#card'); setTimeout(() => { if (c.querySelector('.yeniac')) { SFX.ready(); buzz(25); } }, 1050); }
  gunKart();
  showOff();
  const lg = document.querySelector('#card .logo'); let taps = 0; if (lg) lg.onclick = () => { if (++taps >= 5) { store.set('unlockAll', !store.get('unlockAll', false)); SFX.drum(); startScreen(); } };
  MAP.forEach(m => { const b = $('#' + m.el); if (b && !b.disabled) b.onclick = () => { ac(); SFX.drum(); startLevel(m.id); }; });
}
function nextOf(id) { const i = MAP.findIndex(m => m.id === id); return i < 0 ? null : MAP[i + 1] || null; }
function endButtons(id, win) {
  const nx = nextOf(id), canNext = nx && (win || unlockAll()) && levelOpen(MAP.indexOf(nx)), ileri = canNext && win;
  return `<div class="row"><button class="btn${ileri ? ' g' : ''}" id="again">Tekrar oyna</button>${canNext ? `<button class="btn${ileri ? '' : ' g'}" id="next" aria-label="Sonraki: ${nx.title}">Sonraki</button>` : ''}<button class="btn g" id="menu">Bölümler</button></div>`;
}
// ----- Sonuç ekranı -----
// Sepet: 74 üzüm yeri, alttan yukarı dolar; dolan tane sayısı hasat yüzdesiyle orantılıdır.
const SEPET = (() => {
  const P = [], sat = [[166, 62], [152, 66], [138, 71], [124, 75], [110, 79], [96, 83], [82, 86], [68, 74], [55, 55], [43, 30]];
  sat.forEach(([y, hw], k) => { const n = [7, 7, 8, 8, 9, 9, 9, 8, 6, 3][k]; for (let i = 0; i < n; i++) { const q = (i * 7 + k * 5) % 11; P.push([120 - hw + 2 * hw * i / (n - 1) + (q - 5) * 0.5, y + (q % 4) - 1.5, (i * 3 + k) % 4]); } });
  return P;
})();
function sepet(hv) {
  const n = Math.round(SEPET.length * clamp(hv, 0, 100) / 100), yan = (y, o) => 97 - (y - 78) * 0.29 + (o || 0);
  const orgu = (y, h, faz) => { let o = ''; const w = yan(y + h / 2, 2), m = 12, a = 2 * w / m; for (let i = 0; i < m; i++) { const d = (i + faz) % 2; o += `<rect x="${(120 - w + i * a).toFixed(1)}" y="${y + (d ? 1.5 : 0)}" width="${(a + 1.5).toFixed(1)}" height="${h - (d ? 1.5 : 0)}" rx="${h / 2.2}" fill="${d ? '#a56b3d' : '#c98f58'}"/><path d="M${(120 - w + i * a + 4).toFixed(1)} ${y + 3.5}h${(a - 7).toFixed(1)}" stroke="#f0c592" stroke-opacity="${d ? 0.25 : 0.55}" stroke-width="1.6" stroke-linecap="round"/>`; } return o; };
  return `<svg class="sepet" viewBox="0 0 240 190" role="img" aria-label="Hasat sepeti, yüzde ${hv} dolu"><defs>${[['#b58ad6', '#7a4a9e', '#43235c'], ['#a273c6', '#68408c', '#381c50'], ['#8f7fd0', '#574a94', '#2c2358'], ['#c98cc6', '#8a4584', '#4c1f4c']].map((c, i) => `<radialGradient id="uz${i}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset=".5" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}</defs>
    <ellipse cx="120" cy="181" rx="86" ry="7" fill="#000" opacity=".28"/><path d="M30 84C30-8 210-8 210 84" fill="none" stroke="#7d4c29" stroke-width="10"/><path d="M30 84C30-8 210-8 210 84" fill="none" stroke="#c98f58" stroke-width="5" stroke-dasharray="9 6"/>
    <path d="M24 78h192l-26 88q-3 12-16 12H66q-13 0-16-12z" fill="#33211a"/><ellipse cx="120" cy="79" rx="96" ry="11" fill="#4a3022"/>
    ${SEPET.slice(0, n).map(([x, y, r], i) => `<g class="uzm" style="--g:${(i * 1.05 / SEPET.length).toFixed(3)}s"><circle cx="${x.toFixed(1)}" cy="${y}" r="11" fill="url(#uz${r})"/><ellipse cx="${(x - 3.6).toFixed(1)}" cy="${y - 4}" rx="2.6" ry="1.8" fill="#fff" opacity=".5"/></g>`).join('')}
    <g stroke="#8a5830" stroke-width="5" stroke-linecap="round">${[-72, -43, -14, 14, 43, 72].map(x => `<path d="M${120 + x * 1.18} 84L${120 + x * 0.92} 172"/>`).join('')}</g>${orgu(76, 13, 0)}${orgu(107, 10, 1)}${orgu(134, 10, 0)}${orgu(160, 17, 1)}
    <path d="M196 74c10-14 26-12 32-3-9 1-13 5-15 12-6-4-11-7-17-9z" fill="#73974a"/><path d="M199 75c9-2 16-3 26-4" stroke="#4c6a2c" stroke-width="1.6" fill="none"/></svg>`;
}
const azHareket = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Zararlı türü sahneye çıktıysa ve hiçbiri bağa ulaşmadıysa doğru.
const durdu = tur => S.plan.slice(0, S.pi).some(e => e.type === tur) && !((S.lossBy || {})[tur]) && !S.pests.some(p => p.type === tur);
// Bölümün bütün sonuç ekranı. o: { id, win, hv, stars, prev, title, alt, iyi, sonra, analiz }
function sonuc(o) {
  const { id, win, hv, stars, prev } = o, m = MAP.find(x => x.id === id) || { month: '', title: 'Günün Bağı' }, nx = nextOf(id), yeni = id === 5 ? 0 : Math.max(0, stars - prev), gec = win ? 0 : clamp(Math.round(100 * S.gt / Math.max(1, S.plan[S.plan.length - 1].t)), 1, 99);
  const odul = [], ty = topYildiz(), yg = GELISIM.filter(([n]) => n <= ty && n > ty - yeni).pop(); if (R3) R3.gelisim(ty);
  if (yg) odul.push(`<span class="odl"><svg viewBox="0 0 24 24"><path d="M3 12l9-8 9 8M6 10v10h12V10" fill="none" stroke="#a9d873" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Bağına geldi: ${yg[1]}</span>`);
  if (o.odul) odul.push(o.odul); else if (yeni) odul.push(`<span class="odl">${STAR(true)}${yeni} yeni yıldız</span>`); else if (prev) odul.push(`<span class="odl s">En iyi sonucun: ${prev} yıldız</span>`);
  if (nx && !unlockAll() && prev < 1 && stars >= 1) odul.push(`<span class="odl"><svg viewBox="0 0 24 24"><path d="M8 11V8a4 4 0 0 1 7.6-1.7" fill="none" stroke="#e6bc68" stroke-width="2.4" stroke-linecap="round"/><rect x="5" y="11" width="14" height="10" rx="3" fill="#e6bc68"/></svg>${MAP.indexOf(nx) + 1}. bölüm açıldı</span>`);
  if (!win) odul.push(`<span class="odl s">Bölümün %${gec} kadarını geçtin</span>`);
  const satir = (c, ic, b, t) => `<div class="krr ${c}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><p><b>${b}</b>${t}</p></div>`;
  overlay(`<div class="son" id="son"><div class="sonsol">${win ? `<div class="stars" aria-label="${stars} yıldız">${[1, 2, 3].map(i => `<span class="yl">${STAR(false)}${i <= stars ? `<span class="yd" style="--y:${i}">${STAR(true)}</span>` : ''}</span>`).join('')}</div>` : ''}${sepet(hv)}<p class="hsy"><b id="sonYuzde" data-son="${hv}">%${hv}</b> hasat</p></div>
    <div class="sonsag"><div class="sonhd"><div><h2>${o.title}</h2><p>${o.alt || `${m.month} · ${m.title}`}</p></div><button class="lnk" id="anaAc" aria-expanded="false" aria-controls="analiz">Ayrıntılı analiz</button></div>
    ${satir('iyi', '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', 'En iyi kararın', o.iyi)}${satir('snr', '<path d="M12 21v-9M12 13C12 8 8 6 4 6c0 5 3 7 8 7zM12 11c0-4 3-7 8-7 0 5-3 7-8 7z" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>', 'Bir dahaki sefere', o.sonra)}
    ${odul.length ? `<div class="odul">${odul.join('')}</div>` : ''}${endQuote(id, win)}${endButtons(id, win)}</div></div>
    <div class="analiz" id="analiz" hidden><div class="anahd"><h3>Ayrıntılı analiz</h3><button class="lnk" id="anaKap">Özete dön</button></div>${o.analiz}</div>`, 'snc');
  wireEnd(id);
  const kok = $('#son'), an = $('#analiz'), yz = $('#sonYuzde'), zs = [];
  const bitir = () => { zs.forEach(clearTimeout); zs.length = 0; kok.classList.add('hzl'); yz.textContent = '%' + hv; };
  const ac_ = on => { bitir(); kok.hidden = on; an.hidden = !on; $('#anaAc').setAttribute('aria-expanded', on); $('#card').scrollTop = 0; $(on ? '#anaKap' : '#anaAc').focus({ preventScroll: true }); };
  $('#anaAc').onclick = () => ac_(true); $('#anaKap').onclick = () => ac_(false);
  if (azHareket()) { bitir(); return; }
  // Ses ve sayaç: 1,2 sn dolum, ardından yıldızlar; dokununca hemen son hâline gelir.
  const sonra = (ms, f) => zs.push(setTimeout(() => { if (kok.isConnected) f(); }, ms)), N = 24;
  yz.textContent = '%0'; if (hv > 0 && SFX.basket) SFX.basket();
  for (let i = 1; i <= N; i++) sonra(i * 50, () => { const k = i / N; yz.textContent = '%' + Math.round(hv * (1 - (1 - k) * (1 - k))); if (i % 4 === 0 && SFX.count) SFX.count(); });
  for (let i = 1; i <= stars; i++) sonra(1050 + i * 260, () => { if (SFX.star) SFX.star(i - 1); });
  sonra(2300, bitir); sonra(60, () => { $('#ov').onclick = bitir; });
}
function wireEnd(id) {
  $('#again').onclick = () => { ac(); SFX.drum(); if (id === 5) { gunBasla(); return; } closeOv(); newState(id); };
  const n = $('#next'); if (n) n.onclick = () => { ac(); SFX.drum(); const nx = nextOf(id); if (!unlockAll() && MAP.indexOf(nx) + 1 > store.get('acik', 1)) startScreen(); else startLevel(nx.id); };
  $('#menu').onclick = () => { ac(); startScreen(); };
}
// Yanlış yoksa verilecek makul hedef.
const hedef = (hv, stars, esik) => stars < 3 ? `3 yıldız için hasadı en az %${esik} ile bitir.` : hv < 100 ? 'Hedefi büyüt: hasadı hiç kayıpsız bitirmeyi dene.' : 'Aynı sonucu daha az araçla almayı dene.';
function endScreen() { if (S.level === 1) return endScreen1(); if (S.level === 3) return endScreen3(); if (S.level === 4) return endScreen4(); if (S.level === 5) return endScreen5(); if (S.level === 6) return endScreen6(); if (S.level === 7) return endScreen7(); endScreen2(); }
function endScreen4() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), lb = S.lossBy || {}, mil = Math.round(lb.mildew || 0), bit = Math.round(lb.aphid || 0), ok = S.riskOk || 0, al = S.riskAll || 0;
  const prev = store.get('best4', 0), stars = win ? (hv >= 92 && ok === al ? 3 : hv >= 80 ? 2 : 1) : 0; if (stars > prev) store.set('best4', stars);
  const iyi = al && ok === al ? 'Yağmur gelmeden bütün riskli sıraları korudun.' : ok ? `Riskli ${al} sıranın ${ok} tanesine bordoyu zamanında kurdun.` : S.killed ? `${S.killed} zararlıyı bağa ulaşmadan durdurdun.` : 'Tahminin nasıl çalıştığını gördün.';
  const sonra = ok < al ? `3 yıldız için iki yağmurda da damla işaretli bütün sıraları zamanında koru (şimdi ${ok}/${al}).` : mil >= bit && mil > 3 ? 'Riskli sıraya ikinci bir bordo ekle; güneş açınca ikisi birden temizler.' : bit > 3 ? 'Yağmura hazırlanırken yaprak bitini unutma: o sıralara uğur böceği koy.' : hedef(hv, stars, 92);
  sonuc({ id: 4, win, hv, stars, prev, title: !win ? 'Bu kez olmadı' : stars === 3 ? 'Baharı kusursuz karşıladın!' : 'Bağ baharı atlattı', alt: win ? '' : 'Hasat %70\'in altına düştü.', iyi, sonra, analiz: `<div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>${ok}/${al}</b><span>zamanında korunan sıra</span></div><div><b>%${mil}</b><span>mildiyö kaybı</span></div><div><b>%${bit}</b><span>yaprak biti kaybı</span></div></div>
  <div class="facts"><div>Yağmur başladığında bordosu olan sıraya mildiyö yarıdan zayıf gelir. Yağmur sırasında kurulan bordo ise güneş açana kadar işe yaramaz.</div>
  <div><b>Gerçekte de böyle:</b> Bordo bulamacı koruyucudur, yaprağın içine yerleşmiş hastalığı iyileştirmez. Bu yüzden bağcılar yağmur tahminine göre önceden uygular; yağmurla yıkanan ilaç da yenilenir.</div></div>` });
}
function endScreen6() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), lb = S.lossBy || {}, ku = Math.round(lb.kus || 0), di = Math.round((lb.aphid || 0) + (lb.kulleme || 0)), ag = S.ag.filter(x => x).length, ko = S.korTut || 0, at = S.agTut || 0, kv = S.kusKov || 0;
  const prev = store.get('best6', 0), stars = win ? (hv >= 88 ? 3 : hv >= 80 ? 2 : 1) : 0; if (stars > prev) store.set('best6', stars);
  const iyi = at >= ko && at ? `Ağların ${at} sürüyü salkıma hiç değdirmeden geri çevirdi.` : ko ? `Korkuluğun ${ko} sürüyü ürküttü.` : kv ? `${kv} sürüyü kendi elinle kovaladın.` : 'Kuşların nasıl geldiğini gördün.';
  const sonra = di > ku && di > 3 ? 'Kuşlara bakarken böcek ve küllemeyi unutma: o sıralara doğru aracı koy.' : ku > 3 ? (ag < 2 ? 'Korkuluğa alışacaklar: kazandırdığı sürede en az iki sıraya ağ ger.' : 'Sürü konar konmaz dokun; ikinci dokunuşta tamamen giderler.') : hedef(hv, stars, 88);
  sonuc({ id: 6, win, hv, stars, prev, title: !win ? 'Bu kez olmadı' : stars === 3 ? 'Salkımlar sapasağlam!' : 'Bağ sürüyü atlattı', alt: win ? '' : 'Hasat %70\'in altına düştü.', iyi, sonra, analiz: `<div class="stat"><div><b>${S.kusN || 0}</b><span>gelen sürü</span></div><div><b>${at} / ${ko}</b><span>ağ / korkuluk çevirdi</span></div><div><b>${kv}</b><span>elinle kovaladığın</span></div><div><b>%${ku}</b><span>kuş kaybı</span></div></div>
  <div class="facts"><div>Korkuluk ucuzdur ama üç uçuştan sonra kuşlar ona alışır. Ağ pahalıdır, bir kez gerilir ve hep korur.</div>
  <div><b>Gerçekte de böyle:</b> Sığırcık sürüleri olgun üzüme gelir. Korkuluk ve ses gibi ürkütücülerin etkisi, kuşlar alıştıkça azalır; bu yüzden yeri ve türü sık sık değiştirilir. En güvenilir yöntem ağdır.</div></div>` });
}
function endScreen7() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), lb = S.lossBy || {}, mil = Math.round(lb.mildew || 0), bit = Math.round(lb.aphid || 0), ok = S.riskOk || 0, al = S.riskAll || 0, ka = S.kasa;
  const prev = store.get('best7', 0), stars = win ? (hv >= 85 && ka >= BOZ.hedef3 ? 3 : ka >= BOZ.hedef2 ? 2 : 1) : 0; if (stars > prev) store.set('best7', stars);
  const iyi = S.bossOl && win ? `Ana biti durdurdun ve ${ka} kasa üzüm topladın.` : al && ok === al ? 'Lekeli sıraların hepsini kendin buldun ve zamanında korudun.' : ka ? `${ka} kasa üzüm topladın.` : 'Bozumun nasıl işlediğini gördün.';
  const sonra = mil > 5 && ok < al ? `Tahmin çıkınca yapraklara bak: ${al} lekeli sıranın ${ok} tanesini koruyabildin.` : bit > 5 ? (S.duvN ? 'Büyük dalgadan önce uğur böceği evlerini geliştir, ana bitin sırasına ikincisini koy.' : 'Büyük dalgadan önce taş duvarı güçlendir: duvara dokunman yeter.') : ka < BOZ.hedef3 ? `3 yıldız için ${BOZ.hedef3} kasa topla: ${S.kacan} salkım elinden kaçtı.` : hedef(hv, stars, 85);
  sonuc({ id: 7, win, hv, stars, prev, title: !win ? 'Bu kez olmadı' : stars === 3 ? 'Bereketli bir bozum!' : 'Bozum tamamlandı', alt: win ? `${ka} kasa üzüm` : 'Hasat %70\'in altına düştü.', iyi, sonra, analiz: `<div class="stat"><div><b>${ka}</b><span>toplanan kasa</span></div><div><b>${S.kacan}</b><span>kaçan salkım</span></div><div><b>${ok}/${al}</b><span>bulunan lekeli sıra</span></div><div><b>${S.duvN || 0}</b><span>duvar işi</span></div></div>
  <div class="facts"><div>Kayıplar: mildiyö %${mil}, yaprak biti %${bit}. 3 yıldız: ${BOZ.hedef3} kasa ve en az %85 hasat.</div>
  <div><b>Gerçekte de böyle:</b> Mildiyönün ilk belirtisi yaprağın üst yüzünde sarımsı, yağ damlamış gibi görünen lekelerdir. Yaprak bitleri döllenmeden canlı yavru doğurabildiği için sayıları kısa sürede katlanır.</div></div>` });
}
// ----- Bağın gelişimi: toplam yıldız arttıkça bağa yeni bir şey eklenir (yalnızca görünüm) -----
const GELISIM = [[1, 'Arı kovanları'], [3, 'Onarılan kulübe'], [5, 'Eski kuyu'], [7, 'Korkuluk'], [9, 'Bağ ışıkları'], [12, 'Hasat sofrası'], [15, 'Şenlik bayrakları'], [18, 'Şıra fıçıları']];
const topYildiz = () => MAP.reduce((a, m) => a + store.get(m.best, 0), 0);
function endScreen3() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), burn = S.lossBurn || 0, lb = S.lossBy || {};
  const prev = store.get('best3', 0), stars = win ? (hv >= 88 ? 3 : hv >= 80 ? 2 : 1) : 0; if (stars > prev) store.set('best3', stars);
  const r = x => Math.round(x);
  const worst = [['burn', burn], ['kul', lb.kulleme || 0], ['aph', lb.aphid || 0]].sort((x, y) => y[1] - x[1])[0];
  let lesson;
  if (worst[1] < 3) lesson = burn > 0 ? `İyi sezon. Sıcakta kükürt biraz yaktı (%${r(burn)}); dalga başlar başlamaz kapatırsan o kayıp da olmaz.` : 'Kükürdü doğru zamanda açıp kapattın: ılıkta küllemeyi durdurdun, sıcakta yaprağı korudun.';
  else if (worst[0] === 'burn') lesson = `Sıcak dalgada kükürt açık kaldı ve yaprakları yaktı: hasatın %${r(burn)}'i yanıklıktan gitti. 32°C üstünde kükürt makinelerine dokunup kapat; külleme o sıcakta zaten yavaşlar.`;
  else if (worst[0] === 'kul' && (S.offHeat || 0) > 10 && burn < 3) lesson = `Sıcakta kükürdü kapalı tuttun: yanık olmadı ama külleme serbest kaldı (%${r(lb.kulleme)} kayıp). İkisini dengelemenin yolu, külleme makineye yaklaşınca kısa süre açıp sonra yeniden kapatmak.`;
  else if (worst[0] === 'kul') lesson = `En büyük kayıp küllemeden geldi (%${r(lb.kulleme)}). Ilık günlerde küllemenin geldiği her sıraya kükürt koy ve açık tut; sıcak bitince yeniden açmayı unutma.`;
  else lesson = `En büyük kayıp yaprak bitlerinden geldi (%${r(lb.aphid)}). Kükürt yaprak bitine işlemez; o sıralara uğur böceği koy.`;
  const iyi = (S.offHeat || 0) > 10 && burn < 3 ? (burn ? 'Sıcakta kükürdü kapattın; yanık kaybı çok az kaldı.' : 'Sıcakta kükürdü kapattın, tek yaprak yanmadı.')
    : durdu('kulleme') ? 'Külleme bağa hiç ulaşamadı: kükürt doğru sıralardaydı.' : durdu('aphid') ? 'Hiçbir yaprak biti bağa ulaşamadı.'
    : S.killed ? `${S.killed} zararlıyı bağa ulaşmadan durdurdun.` : 'Sıcağın ve küllemenin nasıl geldiğini gördün; bu da bir sayım.';
  const sonra = worst[1] < 3 ? (burn > 0 ? 'Sıcak dalga başlar başlamaz kükürdü kapat; o küçük yanık da olmaz.' : hedef(hv, stars, 88))
    : worst[0] === 'burn' ? '32°C\'yi geçince kükürt makinelerine dokunup kapat.'
    : worst[0] === 'kul' ? ((S.offHeat || 0) > 10 && burn < 3 ? 'Sıcakta külleme yaklaşırsa kükürdü kısa süre aç, sonra yeniden kapat.' : 'Ilık günlerde külleme gelen her sıraya kükürt koy ve açık tut.')
    : 'Yaprak biti gelen sıralara uğur böceği koy; kükürt bite işlemez.';
  sonuc({ id: 3, win, hv, stars, prev, title: !win ? 'Bu kez olmadı' : stars === 3 ? 'Yazı kusursuz atlattın!' : 'Yaz atlatıldı', alt: win ? '' : 'Hasat %70\'in altına düştü.', iyi, sonra, analiz: `<p>${win ? `Bağ yazı %${hv} hasatla tamamladı.` : 'Bu senaryoda hasat %70\'in altına düştüğü için bölüm kaybedildi.'}</p>
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>%${r(lb.kulleme || 0)}</b><span>külleme kaybı</span></div><div><b>%${r(burn)}</b><span>kükürt yanığı</span></div><div><b>%${r(lb.aphid || 0)}</b><span>yaprak biti kaybı</span></div></div>
  <div class="facts"><div>${lesson}</div>
  <div><b>Gerçekte de böyle:</b> Külleme, mildiyöden farklı olarak yağmura ihtiyaç duymaz; ılık havada yayılır, çok sıcak günlerde gelişimi yavaşlar. Kükürt küllemeye karşı yaygın kullanılır, ama yaklaşık 30–32°C üstünde yapraklarda yanıklık yapabilir; bu yüzden sıcak saatlerde uygulanmaz.</div></div>` });
}
function endScreen1() {
  const f = S.flights[0] || { k: 0, per: null, larvae: 0, bt: 0, bored: 0 }, L = S.l1, hv = Math.max(0, Math.round(S.harvest));
  const prev = store.get('best1', 0), stars = hv >= 88 ? 3 : hv >= 80 ? 2 : 1; if (stars > prev) store.set('best1', stars); const fmt = x => x == null ? '–' : (x - L.t0).toFixed(0) + '. sn';
  const heavy = f.larvae >= 4;
  const tl = [
    ['Uçuşun yoğunluğunu öğrendin', L.thrAt != null ? `${fmt(L.thrAt)} · gece, tuzak eşiği aştı` : f.k ? `${fmt(L.morningAt)} · sabah (tuzaklar gece eşiği geçmedi)` : `${fmt(L.morningAt)} · sabah, salkıma bakınca`],
    ['Bt hazırlamaya başladın', L.prepAt != null ? fmt(L.prepAt) : 'hazırlamadın'],
    ['İlk tırtıl çıktı', L.firstOpen != null ? fmt(L.firstOpen) : 'tırtıl çıkmadı'],
    ['Bt püskürttün', L.btAt != null ? fmt(L.btAt) : S.btSpoiled ? 'karışım bozuldu' : 'kullanmadın']
  ];
  let lesson;
  if (L.btAt != null && f.bt === 0 && f.larvae > 0) lesson = 'Bt\'yi tırtıllar açığa çıkmadan püskürttün; yumurtaya ve taneye girmiş tırtıla işlemez.';
  else if (S.btSpoiled && L.btAt == null) lesson = `Bt'yi erken hazırladın: karışım tırtıllar çıkmadan bozuldu ve ${CARDS.find(c => c.k === 'bt').cost} emek boşa gitti. ${!f.k ? 'Tuzak kursaydın uçuşun yoğunluğunu gece öğrenip doğru anda başlayabilirdin.' : 'Sabah kartındaki "~X sn sonra tırtıl çıkacak" bilgisine göre başlamak daha güvenli.'}`;
  else if (heavy && L.prepAt == null) lesson = 'Yoğun bir uçuştu ama Bt hazırlamadın; tırtılların hepsi taneye girdi.';
  else if (heavy && L.firstOpen != null && L.prepAt + BT_PREP > L.firstOpen + 4) lesson = `Bt'yi geç hazırlamaya başladın: hazır olduğunda tırtılların bir kısmı taneye girmişti. ${!f.k ? 'Tuzak kursaydın yoğun uçuşu gece öğrenip erken başlayabilirdin.' : L.thrAt == null ? 'Tuzaklar gece eşiği hiç geçmedi: az tuzak, az erkek yakalar. Farklı sıralara daha çok tuzak kurmak daha güvenilir sayım verir.' : L.prepAt - L.thrAt < 3 ? `Eşik ancak ${fmt(L.thrAt)} aşıldı; tuzaklarının olduğu sıralardan az erkek geçti. Farklı sıralara daha çok tuzak daha erken haber verir.` : 'Tuzak sayımı eşiği geçer geçmez başlamak daha iyi olurdu.'}`;
  else if (heavy) lesson = L.thrAt != null ? 'Tuzaklar yoğun uçuşu gece haber verdi; Bt tırtıllar çıktığında hazırdı.' : 'Yoğun uçuşu tahmin edip erken hazırladın ve işe yaradı. Tuzak bu tahmini bilgiye çevirir.';
  else if (L.prepAt != null) lesson = `Hafif bir uçuştu (${f.larvae} yumurta). Bt'ye harcadığın ${CARDS.find(c => c.k === 'bt').cost} emek, yaprak bitlerine karşı daha çok işe yarardı. Eşiğin anlamı bu: az zararlıya ilaç, ilacın kendisinden pahalıya gelir.`;
  else lesson = `Hafif bir uçuştu (${f.larvae} yumurta) ve Bt'ye emek harcamadın. Doğru karar: birkaç tırtılın zararı ilaçtan ucuz.`;
  const bit = S.lossPest || 0, tir = S.lossLarva || 0, per = f.per == null ? '' : f.per.toFixed(1).replace('.', ',');
  const iyi = f.bt > 0 && f.bored === 0 ? (L.thrAt != null ? `Uçuşu tuzakla gece sezdin, Bt'yi tam zamanında kullandın.` : `Bt'yi tam zamanında püskürttün: ${f.bt} tırtıl taneye giremedi.`)
    : f.bt > 0 ? `Bt ile ${f.bt} tırtılı taneye girmeden durdurdun.`
    : !heavy && L.prepAt == null ? (f.k && f.per < THR ? 'Sayım eşiğin altındaydı ve Bt\'ye emek harcamadın.' : 'Yumurta azdı ve Bt\'ye emek harcamadın.')
    : f.k ? `Uçuşu tuzakla saydın: tuzak başına ${per} erkek güve.` : durdu('aphid') ? 'Hiçbir yaprak biti bağa ulaşamadı.'
    : S.killed ? `${S.killed} yaprak bitini bağa ulaşmadan durdurdun.` : 'Geceyi sonuna kadar izledin; artık güvenin nasıl geldiğini biliyorsun.';
  const sonra = bit >= 8 && bit > tir ? 'Yaprak biti gelen sıralara uğur böceği için emek ayır.'
    : L.btAt != null && f.bt === 0 && f.larvae > 0 ? 'Bt\'yi sarı halkaları görünce püskürt; yalnızca açıktaki tırtıla işler.'
    : S.btSpoiled && L.btAt == null ? `Bt'yi biraz daha geç hazırla: karışım ${BT_LIFE} sn içinde bozuluyor.`
    : heavy && L.prepAt == null ? (f.k ? 'Uçuş yoğunsa Bt\'yi daha gece bitmeden hazırlamaya başla.' : 'Bir feromon tuzağı kur; yoğun uçuşta Bt\'yi gece hazırlarsın.')
    : heavy && L.firstOpen != null && L.prepAt + BT_PREP > L.firstOpen + 4 ? (!f.k ? 'Gece başlamadan feromon tuzağı kur; yoğun uçuşu erken öğrenirsin.' : L.thrAt == null || L.prepAt - L.thrAt < 3 ? 'Tuzakları farklı sıralara dağıt; eşiği daha erken görürsün.' : 'Eşik aşılır aşılmaz Bt\'yi hazırlamaya başla.')
    : heavy && f.bored > 0 ? (L.btAt == null ? 'Hazır Bt\'yi tırtıllar çıkınca kullanmayı unutma.' : `${f.bored} tırtıl taneye girdi; Bt'yi sarı halkalar bitmeden püskürt.`)
    : !heavy && L.prepAt != null && f.k && L.thrAt == null ? 'Sayım eşiğin altındaysa Bt yerine uğur böceğine emek ayır.'
    : bit >= 4 ? 'Yaprak biti gelen sıralara uğur böceği için emek ayır.'
    : !f.k ? 'Bir de tuzak kurarak dene: uçuşun yoğunluğunu gece öğrenirsin.' : hedef(hv, stars, 88);
  sonuc({ id: 1, win: true, hv, stars, prev, title: stars === 3 ? 'İyi bir gece!' : stars === 2 ? 'Bağ kurtuldu' : 'Zor bir gece', iyi, sonra, analiz: `
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>${f.k ? f.per.toFixed(1).replace('.', ',') : '–'}</b><span>tuzak başına erkek</span></div><div><b>${f.larvae}</b><span>yumurta</span></div><div><b>${f.bt}</b><span>Bt ile tırtıl</span></div><div><b>${f.bored}</b><span>taneye giren</span></div></div>
  <div class="facts"><div>${lesson}</div>
  <div><b>Kayıplar:</b> tırtıl %${Math.round(S.lossLarva || 0)}, yaprak biti %${Math.round(S.lossPest || 0)}.${(S.lossPest || 0) >= 8 ? ' Yaprak bitlerinin geldiği sıralara uğur böceği koymak için emek ayırmak gerekiyordu.' : ''}</div>
  <div>${tl.map(([a, b]) => `<b>${a}:</b> ${b}`).join('<br>')}</div>
  <div><b>Gerçekte de böyle:</b> Feromon tuzakları erkek güveleri sayarak uçuşu erkenden haber verir. Bt tırtıl yiyerek aldığında etki eder; yumurtaya ve taneye girmiş tırtıla ulaşamaz.</div></div>` });
}
function endScreen2() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest));
  const stars = win ? (hv >= 90 && S.ilacUsed === 0 ? 3 : hv >= 90 ? 2 : 1) : 0;
  const best = store.get('best', 0); if (stars > best) store.set('best', stars);
  const lb = S.lossBy || {}, tam = S.flights.find(f => f.k && f.bt > 0 && !f.bored), worst = [['larva', S.lossLarva || 0], ['aphid', lb.aphid || 0], ['mildew', lb.mildew || 0], ['moth', lb.moth || 0]].sort((x, y) => y[1] - x[1])[0];
  const iyi = win && !S.ilacUsed ? 'Sezonu geniş spektrumlu ilaca hiç başvurmadan bitirdin.' : tam ? `Uçuşu tuzakla saydın, Bt'yi tam zamanında kullandın.`
    : durdu('mildew') ? 'Mildiyö bağa hiç ulaşamadı.' : durdu('aphid') ? 'Hiçbir yaprak biti bağa ulaşamadı.' : S.larvaKilled ? `Bt ile ${S.larvaKilled} tırtılı taneye girmeden durdurdun.`
    : S.caught ? `Tuzakların ${S.caught} güve yakaladı.` : S.killed ? `${S.killed} zararlıyı bağa ulaşmadan durdurdun.` : 'Zararlıların hangi sırayla geldiğini gördün; bu da bir sayım.';
  const sonra = S.ilacUsed && (hv >= 90 || worst[1] < 3) ? 'İlaca uzanmadan dene; 3. yıldız ilaçsız sezon ister.' : worst[1] < 3 ? hedef(hv, stars, 90)
    : worst[0] === 'aphid' ? 'Yaprak biti gelen sıralara uğur böceğini daha erken koy.' : worst[0] === 'mildew' ? 'Mildiyö yağmurla gelir; yağmurdan önce sıralara bordo bulamacı koy.'
    : worst[0] === 'moth' ? 'Gündüz güvesi için o sıraya feromon tuzağı kur; uğur böceği yetişemez.' : S.flights.some(f => f.k) ? 'Eşik aşılınca Bt\'yi hemen hazırla, tırtıllar çıkınca püskürt.' : 'Geceden önce feromon tuzağı kur; Bt\'yi ne zaman hazırlayacağını söyler.';
  sonuc({ id: 2, win, hv, stars, prev: best, title: win ? (stars === 3 ? 'Entegre mücadele ustası!' : 'Hasat kurtarıldı') : 'Bu kez olmadı', alt: win ? '' : 'Hasat %70\'in altına düştü.', iyi, sonra, analiz: `<p>${win ? `Bağın sezonu %${hv} hasatla kapattı.` : 'Bu senaryoda hasat %70\'in altına düştüğü için sezon kaybedildi.'}</p>
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>${S.killed}</b><span>zararlı</span></div><div><b>${S.caught}</b><span>tuzağa düşen güve</span></div><div><b>${S.larvaKilled}</b><span>Bt ile tırtıl</span></div><div><b>${S.ilacUsed}</b><span>geniş spektrum ilaç</span></div></div>
  <div class="facts">${win && stars < 3 ? `<div>${S.ilacUsed ? `İlaç kullandığın için 3. yıldız gelmedi: <b>${S.killedGood}</b> faydalı böcek kolonisi öldü, sonradan gelen böceklerin canı <b>%${S.res * 30}</b> arttı, ürün kalıntısı <b>${S.residue}</b>.` : 'Hasat %90\'ın altında kaldı. Daha erken kompost kurmak ekonomiyi rahatlatır.'}</div>` : ''}
  ${S.flights.map((f, i) => `<div><b>${i + 1}. uçuş:</b> ${f.k ? `${f.k} tuzak, tuzak başına ${f.per.toFixed(1).replace('.', ',')} erkek kelebek (eşik ${THRs}).` : 'Tuzak yoktu, sayım yapılamadı.'} Salkımlara ${f.larvae} yumurta bırakıldı: Bt ile ölen ${f.bt}, taneye giren ${f.bored}.${f.bored > 2 && f.bored >= f.bt ? ' Bt\'yi tırtıllar çıkar çıkmaz kullan; yumurtaya ve tanedeki tırtıla işlemez.' : ''}</div>`).join('')}
  <div><b>Gerçekte de böyle:</b> Entegre Zararlı Yönetimi önce izlemeyi ve biyolojik mücadeleyi kullanır; kimyasal ilaçlama son çaredir.</div>
  <div><b>Feromon tuzakları</b> erkek güveleri çeker; bağlarda uçuşu izlemek için kullanılır. Yumurtayı dişiler bırakır, bu yüzden tuzak tek başına yumurtayı önlemez.</div>
  <div><b>Bordo bulamacı</b> bakır ve kireçten oluşur, mildiyöye karşı koruyucu olarak kullanılır. Mildiyö nemli ve yağışlı havada yayılır.</div></div>` });
}

