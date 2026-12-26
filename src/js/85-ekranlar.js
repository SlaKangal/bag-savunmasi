// ================= EKRANLAR =================
const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="${on ? '#ffb627' : '#e9d7b0'}" stroke="${on ? '#b8770a' : '#cdb789'}" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
function overlay(h) { $('#card').className = 'card'; $('#card').innerHTML = h; $('#ov').classList.add('on'); document.body.classList.add('ovon'); S.paused = true; }
function closeOv() { $('#ov').classList.remove('on'); document.body.classList.remove('ovon'); S.paused = false; }
const MAP = [
  { id: 1, el: 'l1', month: 'Haziran', icon: 'gece', title: 'İlk gece', dur: '~1 dk', desc: 'Tuzakla gece uçuşunu izle, Bt\'yi tam zamanında kullan.', best: 'best1' },
  { id: 3, el: 'l3', month: 'Temmuz', icon: 'sicak', title: 'Yaz sıcağı', dur: '~3,5 dk', desc: 'Külleme ve kükürt: sıcakta yanık mı, külleme mi?', best: 'best3' },
  { id: 2, el: 'go', month: 'Eylül', icon: 'uzum', title: 'Dört günlük sezon', dur: '~5 dk', desc: 'Hepsi bir arada: yaprak biti, mildiyö, güve ve ilacın bedeli.', best: 'best' }
];
const MAP_ICON = {
  gece: '<svg viewBox="0 0 40 40"><path d="M25 6a14 14 0 1 0 9 22A12 12 0 0 1 25 6z" fill="#ffe9a8" stroke="#c9a24a" stroke-width="2"/></svg>',
  sicak: '<svg viewBox="0 0 40 40"><g stroke="#ff7a2a" stroke-width="3" stroke-linecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5L32 32M8 32l3.5-3.5M28.5 11.5L32 8"/></g><circle cx="20" cy="20" r="9" fill="#ff9a3c" stroke="#c2410c" stroke-width="2"/></svg>',
  uzum: '<svg viewBox="0 0 40 40"><path d="M22 4c6-4 13-2 15 3-5 0-9 3-11 7" fill="#7cb342" stroke="#3c6a1d" stroke-width="2"/><g stroke="#3b1048" stroke-width="1.6"><circle cx="13" cy="14" r="5" fill="#8a44a0"/><circle cx="23" cy="14" r="5" fill="#6b2d7e"/><circle cx="18" cy="22" r="5" fill="#8a44a0"/><circle cx="28" cy="22" r="5" fill="#6b2d7e"/><circle cx="8" cy="22" r="5" fill="#6b2d7e"/><circle cx="13" cy="30" r="5" fill="#8a44a0"/><circle cx="23" cy="30" r="5" fill="#8a44a0"/><circle cx="18" cy="37" r="4" fill="#6b2d7e"/></g></svg>'
};
const unlockAll = () => store.get('unlockAll', false) || /[?&]hepsi\b/.test(location.search);
function levelOpen(i) { return i === 0 || unlockAll() || store.get(MAP[i - 1].best, 0) >= 1; }
const swOk = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && window.top === window;
let offState = swOk ? 'bekle' : '';
function showOff() { const e = $('#offl'); if (e) { e.textContent = offState === 'hazir' ? '✓ İnternetsiz oynamaya hazır' : offState === 'bekle' ? 'İnternetsiz oyun için kaydediliyor…' : offState === 'hata' ? 'İnternetsiz kayıt yapılamadı' : ''; } }
function startScreen() {
  const nodes = MAP.map((m, i) => { const open = levelOpen(i), st = store.get(m.best, 0);
    return `<button class="lv${open ? '' : ' locked'}" id="${m.el}" ${open ? '' : 'disabled'} aria-label="${m.title}${open ? '' : ' (kilitli)'}">
      <span class="lvno">${i + 1}</span><span class="lvmo">${m.month}</span><span class="lvic">${open ? MAP_ICON[m.icon] : '<svg viewBox="0 0 40 40"><path d="M13 18v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#8a7a62" stroke-width="3.5"/><rect x="9" y="18" width="22" height="17" rx="4" fill="#b5a68a"/><circle cx="20" cy="26" r="2.6" fill="#5a4a36"/></svg>'}</span>
      <b>${m.title}</b><span class="dur">${m.dur}</span>
      <span class="lvstars">${[1, 2, 3].map(k => STAR(k <= st)).join('')}</span>
      <span class="lvdesc">${open ? m.desc : `Açmak için ${MAP[i - 1].title} bölümünden en az 1 yıldız al.`}</span></button>`; }).join('');
  overlay(`<div class="hd"><h2>Bağ Savunması</h2><svg class="logo" viewBox="0 0 110 70" aria-hidden="true"><path d="M58 14c10-12 30-10 38 0-8 2-16 10-18 18-6-8-14-14-20-18z" fill="#7cb342" stroke="#3c6a1d" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 8c2 6 4 10 4 16" stroke="#5a7a22" stroke-width="3.5" fill="none" stroke-linecap="round"/><g stroke="#3b1048" stroke-width="2"><circle cx="40" cy="28" r="8" fill="#8a44a0"/><circle cx="56" cy="28" r="8" fill="#6b2d7e"/><circle cx="72" cy="28" r="8" fill="#8a44a0"/><circle cx="48" cy="42" r="8" fill="#6b2d7e"/><circle cx="64" cy="42" r="8" fill="#8a44a0"/><circle cx="56" cy="56" r="8" fill="#6b2d7e"/></g><g fill="#fff" opacity=".55"><circle cx="37" cy="25" r="2"/><circle cx="53" cy="25" r="2"/><circle cx="69" cy="25" r="2"/><circle cx="45" cy="39" r="2"/><circle cx="61" cy="39" r="2"/><circle cx="53" cy="53" r="2"/></g><ellipse cx="16" cy="52" rx="12" ry="10" fill="#e3342a" stroke="#3a2414" stroke-width="2.5"/><circle cx="27" cy="53" r="6" fill="#2a1f1a" stroke="#3a2414" stroke-width="2"/><path d="M4 52h18" stroke="#3a2414" stroke-width="2"/><g fill="#3a2414"><circle cx="10" cy="47" r="2.2"/><circle cx="10" cy="57" r="2.2"/><circle cx="17" cy="47" r="1.8"/><circle cx="17" cy="57" r="1.8"/></g><circle cx="28.5" cy="51.5" r="1.6" fill="#fff"/></svg></div>
  <p>Kalecik'te dedenin bağı. Bu yıl bağa sen bakacaksın: önce izle, sonra doğru anda doğru araçla müdahale et.</p>
  <div class="map">${nodes}</div>
  <div class="mapft"><span id="offl"></span><span class="tot">${STAR(true)} ${MAP.reduce((a, m) => a + store.get(m.best, 0), 0)} / 9</span>
  ${store.get('hk_in1', false) ? '<button class="lnk" id="storyAgain">Hikâyeyi baştan göster</button>' : ''}
  ${store.get('tut', 0) ? '<button class="lnk" id="tutAgain">Sezon öğreticisini tekrar oyna</button>' : ''}<span class="kb">Klavye: 1-7 kart · P duraklat</span></div>`);
  showOff();
  const lg = document.querySelector('#card .logo'); let taps = 0; if (lg) lg.onclick = () => { if (++taps >= 5 && !unlockAll()) { store.set('unlockAll', true); SFX.drum(); startScreen(); } };
  MAP.forEach(m => { const b = $('#' + m.el); if (b && !b.disabled) b.onclick = () => { ac(); SFX.drum(); startLevel(m.id); }; });
  const sa = $('#storyAgain'); if (sa) sa.onclick = () => { resetStory(); SFX.drum(); startScreen(); };
  const ta = $('#tutAgain'); if (ta) ta.onclick = () => { store.set('tut', 0); ac(); closeOv(); newState(2); };
}
function nextOf(id) { const i = MAP.findIndex(m => m.id === id); return MAP[i + 1] || null; }
function endButtons(id, win) {
  const nx = nextOf(id), canNext = nx && (win || unlockAll()) && levelOpen(MAP.indexOf(nx));
  return `<div class="row"><button class="btn" id="again">Tekrar oyna</button>${canNext ? `<button class="btn g" id="next">Sonraki: ${nx.title}</button>` : ''}<button class="btn g" id="menu">Bölümler</button></div>`;
}
function wireEnd(id) {
  $('#again').onclick = () => { ac(); SFX.drum(); closeOv(); newState(id); };
  const n = $('#next'); if (n) n.onclick = () => { ac(); SFX.drum(); startLevel(nextOf(id).id); };
  $('#menu').onclick = () => { ac(); startScreen(); };
}
function endScreen() { if (S.level === 1) return endScreen1(); if (S.level === 3) return endScreen3(); endScreen2(); }
function endScreen3() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest)), burn = S.lossBurn || 0, lb = S.lossBy || {};
  const stars = win ? (hv >= 88 ? 3 : hv >= 80 ? 2 : 1) : 0; if (stars > store.get('best3', 0)) store.set('best3', stars);
  const r = x => Math.round(x);
  const worst = [['burn', burn], ['kul', lb.kulleme || 0], ['aph', lb.aphid || 0]].sort((x, y) => y[1] - x[1])[0];
  let lesson;
  if (worst[1] < 3) lesson = burn > 0 ? `İyi sezon. Sıcakta kükürt biraz yaktı (%${r(burn)}); dalga başlar başlamaz kapatırsan o kayıp da olmaz.` : 'Kükürdü doğru zamanda açıp kapattın: ılıkta küllemeyi durdurdun, sıcakta yaprağı korudun.';
  else if (worst[0] === 'burn') lesson = `Sıcak dalgada kükürt açık kaldı ve yaprakları yaktı: hasatın %${r(burn)}'i yanıklıktan gitti. 32°C üstünde kükürt makinelerine dokunup kapat; külleme o sıcakta zaten yavaşlar.`;
  else if (worst[0] === 'kul' && (S.offHeat || 0) > 10 && burn < 3) lesson = `Sıcakta kükürdü kapalı tuttun: yanık olmadı ama külleme serbest kaldı (%${r(lb.kulleme)} kayıp). İkisini dengelemenin yolu, külleme makineye yaklaşınca kısa süre açıp sonra yeniden kapatmak.`;
  else if (worst[0] === 'kul') lesson = `En büyük kayıp küllemeden geldi (%${r(lb.kulleme)}). Ilık günlerde küllemenin geldiği her sıraya kükürt koy ve açık tut; sıcak bitince yeniden açmayı unutma.`;
  else lesson = `En büyük kayıp yaprak bitlerinden geldi (%${r(lb.aphid)}). Kükürt yaprak bitine işlemez; o sıralara uğur böceği koy.`;
  overlay(`<h2>${!win ? 'Hasat kaybedildi' : stars === 3 ? 'Yazı kusursuz atlattın!' : 'Yaz atlatıldı'}</h2>
  <p>${win ? `Bağ yazı %${hv} hasatla tamamladı.` : 'Bu senaryoda hasat %70\'in altına düştüğü için bölüm kaybedildi.'}</p>
  ${win ? `<div class="stars">${[1, 2, 3].map(i => STAR(i <= stars)).join('')}</div>` : ''}
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>%${r(lb.kulleme || 0)}</b><span>külleme kaybı</span></div><div><b>%${r(burn)}</b><span>kükürt yanığı</span></div><div><b>%${r(lb.aphid || 0)}</b><span>yaprak biti kaybı</span></div></div>
  <div class="facts"><div>${lesson}</div>
  <div><b>Gerçekte de böyle:</b> Külleme, mildiyöden farklı olarak yağmura ihtiyaç duymaz; ılık havada yayılır, çok sıcak günlerde gelişimi yavaşlar. Kükürt küllemeye karşı yaygın kullanılır, ama yaklaşık 30–32°C üstünde yapraklarda yanıklık yapabilir; bu yüzden sıcak saatlerde uygulanmaz.</div></div>
  ${endQuote(3, win)}
  ${endButtons(3, win)}`);
  wireEnd(3);
}
function endScreen1() {
  const f = S.flights[0] || { k: 0, per: null, larvae: 0, bt: 0, bored: 0 }, L = S.l1, hv = Math.max(0, Math.round(S.harvest));
  const stars = hv >= 88 ? 3 : hv >= 80 ? 2 : 1; if (stars > store.get('best1', 0)) store.set('best1', stars); const fmt = x => x == null ? '–' : (x - L.t0).toFixed(0) + '. sn';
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
  overlay(`<h2>${stars === 3 ? 'İyi bir gece!' : stars === 2 ? 'Bağ kurtuldu' : 'Zor bir gece'}</h2>
  <div class="stars">${[1, 2, 3].map(i => STAR(i <= stars)).join('')}</div>
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>${f.k ? f.per.toFixed(1).replace('.', ',') : '–'}</b><span>tuzak başına erkek</span></div><div><b>${f.larvae}</b><span>yumurta</span></div><div><b>${f.bt}</b><span>Bt ile tırtıl</span></div><div><b>${f.bored}</b><span>taneye giren</span></div></div>
  <div class="facts"><div>${lesson}</div>
  <div><b>Kayıplar:</b> tırtıl %${Math.round(S.lossLarva || 0)}, yaprak biti %${Math.round(S.lossPest || 0)}.${(S.lossPest || 0) >= 8 ? ' Yaprak bitlerinin geldiği sıralara uğur böceği koymak için emek ayırmak gerekiyordu.' : ''}</div>
  <div>${tl.map(([a, b]) => `<b>${a}:</b> ${b}`).join('<br>')}</div>
  <div><b>Gerçekte de böyle:</b> Feromon tuzakları erkek güveleri sayarak uçuşu erkenden haber verir. Bt tırtıl yiyerek aldığında etki eder; yumurtaya ve taneye girmiş tırtıla ulaşamaz.</div></div>
  ${endQuote(1, true)}
  ${endButtons(1, true)}`);
  wireEnd(1);
}
function endScreen2() {
  const win = S.state === 'win', hv = Math.max(0, Math.round(S.harvest));
  const stars = win ? (hv >= 90 && S.ilacUsed === 0 ? 3 : hv >= 90 ? 2 : 1) : 0;
  const best = store.get('best', 0); if (stars > best) store.set('best', stars);
  overlay(`<h2>${win ? (stars === 3 ? 'Entegre mücadele ustası!' : 'Hasat kurtarıldı') : 'Hasat kaybedildi'}</h2>
  <p>${win ? `Bağın sezonu %${hv} hasatla kapattı.` : 'Bu senaryoda hasat %70\'in altına düştüğü için sezon kaybedildi.'}</p>
  ${win ? `<div class="stars">${[1, 2, 3].map(i => STAR(i <= stars)).join('')}</div>` : ''}
  <div class="stat"><div><b>%${hv}</b><span>hasat</span></div><div><b>${S.killed}</b><span>zararlı</span></div><div><b>${S.caught}</b><span>tuzağa düşen güve</span></div><div><b>${S.larvaKilled}</b><span>Bt ile tırtıl</span></div><div><b>${S.ilacUsed}</b><span>geniş spektrum ilaç</span></div></div>
  <div class="facts">${win && stars < 3 ? `<div>${S.ilacUsed ? `İlaç kullandığın için 3. yıldız gelmedi: <b>${S.killedGood}</b> faydalı böcek kolonisi öldü, sonradan gelen böceklerin canı <b>%${S.res * 30}</b> arttı, ürün kalıntısı <b>${S.residue}</b>.` : 'Hasat %90\'ın altında kaldı. Daha erken kompost kurmak ekonomiyi rahatlatır.'}</div>` : ''}
  ${S.flights.map((f, i) => `<div><b>${i + 1}. uçuş:</b> ${f.k ? `${f.k} tuzak, tuzak başına ${f.per.toFixed(1).replace('.', ',')} erkek kelebek (eşik ${THRs}).` : 'Tuzak yoktu, sayım yapılamadı.'} Salkımlara ${f.larvae} yumurta bırakıldı: Bt ile ölen ${f.bt}, taneye giren ${f.bored}.${f.bored > 2 && f.bored >= f.bt ? ' Bt\'yi tırtıllar çıkar çıkmaz kullan; yumurtaya ve tanedeki tırtıla işlemez.' : ''}</div>`).join('')}
  <div><b>Gerçekte de böyle:</b> Entegre Zararlı Yönetimi önce izlemeyi ve biyolojik mücadeleyi kullanır; kimyasal ilaçlama son çaredir.</div>
  <div><b>Feromon tuzakları</b> erkek güveleri çeker; bağlarda uçuşu izlemek için kullanılır. Yumurtayı dişiler bırakır, bu yüzden tuzak tek başına yumurtayı önlemez.</div>
  <div><b>Bordo bulamacı</b> bakır ve kireçten oluşur, mildiyöye karşı koruyucu olarak kullanılır. Mildiyö nemli ve yağışlı havada yayılır.</div></div>
  ${endQuote(2, win)}
  ${endButtons(2, win)}`);
  wireEnd(2);
}

