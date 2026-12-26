// ================= HİKÂYE =================
// Karakterler: Hasan Dede (bağın sahibi), Zeynep (ilçe tarımdan ziraat mühendisi), Rıza (her şeye ilaç basan komşu).
const FACE = {
  dede: { name: 'Hasan Dede', role: 'bağın sahibi', bg: '#f3dcae', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M14 100c2-20 16-30 36-30s34 10 36 30z" fill="#6d5a3e"/><path d="M38 72l12 16 12-16" fill="#e9e1cf"/><path d="M30 76l-4 24M70 76l4 24" stroke="#4f412c" stroke-width="3"/>
    <rect x="42" y="58" width="16" height="14" fill="#d9a477"/>
    <ellipse cx="50" cy="46" rx="21" ry="23" fill="#e8b48a"/><ellipse cx="29" cy="48" rx="4" ry="6" fill="#dca27a"/><ellipse cx="71" cy="48" rx="4" ry="6" fill="#dca27a"/>
    <path d="M26 34c0-14 11-20 24-20s25 6 25 20c-8-3-16-4-25-4s-17 1-24 4z" fill="#5b5048"/><path d="M24 35c8-4 18-5 27-5s20 1 28 6c-2 2-6 2-8 1-6-2-13-3-20-3s-15 1-21 3c-3 1-5 0-6-2z" fill="#463c35"/>
    <path d="M36 40q5-3 9 0M55 40q5-3 9 0" stroke="#f4f1ea" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="41" cy="46" r="2.4" fill="#3a2414"/><circle cx="59" cy="46" r="2.4" fill="#3a2414"/>
    <path d="M34 50q3 2 5 0M61 50q3 2 5 0M38 31q12-2 24 0" stroke="#c98d64" stroke-width="1.3" fill="none"/>
    <path d="M50 48q-3 6 0 8" stroke="#c98d64" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M33 60c4-6 11-6 17-3 6-3 13-3 17 3-5 4-11 2-17 0-6 2-12 4-17 0z" fill="#f4f1ea" stroke="#d8d2c4" stroke-width="1"/>
    <path d="M45 64q5 3 10 0" stroke="#a4664a" stroke-width="1.6" fill="none"/></svg>` },
  zeynep: { name: 'Zeynep', role: 'ziraat mühendisi', bg: '#d8ecc4', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M28 34c-6 16-6 34 2 44h40c8-10 8-28 2-44z" fill="#4a2c1c"/>
    <path d="M14 100c2-20 16-30 36-30s34 10 36 30z" fill="#f4efe2"/><path d="M22 100c1-16 8-24 18-27l10 12 10-12c10 3 17 11 18 27z" fill="#4f8a2b"/>
    <circle cx="66" cy="86" r="4.5" fill="#ffd34d" stroke="#b8770a" stroke-width="1.2"/><path d="M64 86q2-4 4 0q-2 3-4 0" fill="#4f8a2b"/>
    <rect x="43" y="58" width="14" height="14" fill="#c98f63"/>
    <ellipse cx="50" cy="46" rx="20" ry="22" fill="#dfa679"/>
    <path d="M29 46c-2-20 10-28 22-28s22 8 20 28c-4-10-10-15-20-16-6 6-14 10-22 16z" fill="#4a2c1c"/>
    <circle cx="50" cy="16" r="9" fill="#4a2c1c"/><path d="M43 19q7 3 14 0" stroke="#ffb627" stroke-width="2.4" fill="none"/>
    <circle cx="42" cy="47" r="2.4" fill="#2a1a10"/><circle cx="58" cy="47" r="2.4" fill="#2a1a10"/>
    <path d="M37 41q5-3 9-1M54 40q5-2 9 1" stroke="#3a2414" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="37" cy="54" r="3.4" fill="#f09a8a" opacity=".5"/><circle cx="63" cy="54" r="3.4" fill="#f09a8a" opacity=".5"/>
    <path d="M50 49q-2 5 1 6" stroke="#b47a52" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M43 59q7 5 14 0" stroke="#8c3b2e" stroke-width="2" fill="none" stroke-linecap="round"/></svg>` },
  riza: { name: 'Rıza', role: 'komşu bağcı', bg: '#f6cdb8', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="68" y="62" width="22" height="34" rx="7" fill="#c8402f" stroke="#7a2418" stroke-width="2"/><path d="M79 62V52q0-6 6-6" stroke="#555" stroke-width="3" fill="none"/>
    <path d="M12 100c2-20 16-30 36-30s34 10 36 30z" fill="#2f6f9e"/><path d="M28 74l10 26M66 74l-6 26" stroke="#1d4a6a" stroke-width="5"/>
    <rect x="41" y="58" width="14" height="14" fill="#c2875c"/>
    <ellipse cx="48" cy="46" rx="21" ry="22" fill="#d99a6c"/>
    <path d="M26 36c0-12 10-18 22-18s23 6 23 18z" fill="#f08a24"/><path d="M58 33c10 0 20 2 24 6-6 2-16 1-24-1z" fill="#d9701a"/><path d="M27 36h44" stroke="#c45f10" stroke-width="2"/>
    <rect x="31" y="40" width="14" height="9" rx="3" fill="#2a2a2a"/><rect x="51" y="40" width="14" height="9" rx="3" fill="#2a2a2a"/><path d="M45 44h6" stroke="#2a2a2a" stroke-width="2"/><path d="M34 42l4 0" stroke="#888" stroke-width="1.4"/>
    <path d="M48 50q-3 5 0 7" stroke="#a96c44" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M35 60c5-5 9-3 13-1 4-2 8-4 13 1-4 3-9 2-13 0-4 2-9 3-13 0z" fill="#2a1a12"/><path d="M41 65q7 4 14 0" stroke="#7a3a24" stroke-width="2" fill="none" stroke-linecap="round"/></svg>` }
};
// Sahneler. Her satır: [konuşan, metin]. Metin bir işlev olabilir (bölüm sonucuna göre değişir).
const STORY = {
  in1: { place: 'Haziran · Kalecik', lines: [
    ['dede', 'Geldin mi evlat? Ankara\'dan bu bağa döneceğin günü de görürmüşüm.'],
    ['dede', 'Dizlerim eskisi gibi tutmuyor. Bu yıl bağa sen bakacaksın. Bakamazsak... satarız artık.'],
    ['zeynep', 'Merhaba, ben Zeynep, ilçe tarımdan geliyorum. Bu gece salkım güvesi uçacak.'],
    ['zeynep', 'Hemen ilaç basmayalım, önce sayalım. Feromon tuzağı erkek güveleri yakalar; sayı eşiği geçerse Bt\'yi hazırla.'],
    ['dede', 'Ben takvime bakıp basardım ilacı. Hadi bakalım, bir de senin usulünü görelim.']
  ] },
  out1: { place: 'Sabah', lines: [
    ['dede', 'Bütün gece uyumadın ha? Salkımlar yerinde, eline sağlık.'],
    ['zeynep', 'Takvim böceğe ne zaman geleceğini sormaz, sayım söyler. Temmuzda yine uğrarım; sıcaklar başlayınca külleme gelir.']
  ] },
  in3: { place: 'Temmuz · öğle sıcağı', lines: [
    ['riza', 'Hayırlı işler! Ben Rıza, yan bağ benim. Ben kükürdü her hafta basarım, öğlen sıcağında bile. Bağ dediğin bembeyaz olacak!'],
    ['zeynep', 'Kükürt küllemeye iyi gelir Rıza Abi, ama 32 derecenin üstünde yaprağı yakar.'],
    ['zeynep', 'Hava ısınınca kükürt makinesine dokun, kapansın. Serinleyince yeniden aç. Yaprak bitine de uğur böceği.'],
    ['dede', 'Rıza\'nın bağı geçen yaz kavrulmuştu, haberin olsun.']
  ] },
  out3: { place: 'Temmuz sonu', lines: [
    ['riza', 'Yahu benim yapraklar yine kavruldu, seninkiler yemyeşil. Bu işin sırrı ne?'],
    ['zeynep', 'Sır yok: sıcakta kapattık, serinde açtık. Eylülde hasat var; asıl sınav orada.']
  ] },
  in2: { place: 'Eylül · hasattan önceki dört gün', lines: [
    ['dede', 'Kalecik Karası olgunlaşıyor. Dört gün dayanırsak hasat bizim.'],
    ['zeynep', 'Gündüz yaprak biti, yağmurdan sonra mildiyö, gece güve. Bu kez hepsi birden gelecek.'],
    ['riza', 'Benden söylemesi: geniş spektrumlu ilaç her şeyi öldürür!'],
    ['zeynep', 'Uğur böceklerini de öldürür, böcekler de zamanla dirençli olur. Son çare olsun.']
  ] },
  out2: { place: 'Hasat', lines: [
    ['dede', () => S.ilacUsed ? 'Hasat geldi ya, ona şükür. Seneye o ilacı da bırakırız inşallah.' : 'Elli yıldır bu bağdayım, ilk kez ilaç kokusu olmadan hasat ediyoruz.'],
    ['zeynep', 'Sayım kayıtlarını kooperatife getir. Seneye komşulara da anlatalım.'],
    ['riza', 'Seneye benim bağa da bir tuzak kursak mı... Sadece bakmak için ama!'],
    ['dede', 'Bağ artık senin evlat. Satmıyoruz.']
  ] }
};
// Bölüm sonu ekranında görünen kısa söz (her oynayışta)
function endQuote(level, win) {
  const q = !win ? ['dede', 'Olsun evlat. Bağ bir yere kaçmıyor; bir daha deneriz.']
    : level === 1 ? ['zeynep', S.flights[0] && S.flights[0].bored > 2 ? 'Taneye giren tırtıla artık bir şey işlemez. Sayım daha erken haber verebilirdi.' : 'Tuzak sayısı ile salkım kontrolü birlikte en iyi kararı verir.']
    : level === 3 ? ['riza', (S.lossBurn || 0) > 5 ? 'Bak, senin yapraklar da biraz kavruldu. Demek ki öğlen kükürdü bana özgü değilmiş!' : 'Kükürdü kapatmak da varmış. Hiç aklıma gelmemişti.']
    : ['dede', S.ilacUsed ? 'İlaç işi çözdü ama uğur böcekleri de gitti. Seneye onlar olmadan zor.' : 'Böcekler, tuzaklar, sayım... Senin usulün tuttu.'];
  const f = FACE[q[0]];
  return `<div class="quote"><span class="qf" style="background:${f.bg}">${f.svg}</span><div><b>${f.name}</b><br>${q[1]}</div></div>`;
}
const storyOff = () => store.get('hkOff', false);
function seen(key) { return store.get('hk_' + key, false); }
function playStory(key, done) {
  const sc = STORY[key]; if (!sc || storyOff() || seen(key)) { done(); return; }
  let i = 0;
  const show = () => {
    const [who, txt] = sc.lines[i], f = FACE[who], text = typeof txt === 'function' ? txt() : txt;
    overlay(`<div class="story">
      <div class="sthd"><span class="stplace">${sc.place}</span><span class="stdots">${sc.lines.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</span></div>
      <div class="stbody"><span class="stface" style="background:${f.bg}">${f.svg}</span>
        <div class="sttext"><b>${f.name}</b> <span class="strole">${f.role}</span><p>${text}</p></div></div>
      <div class="row"><button class="btn g" id="stSkip">Geç</button><button class="btn" id="stNext">${i < sc.lines.length - 1 ? 'Devam' : 'Başla'}</button></div></div>`);
    $('#card').classList.add('stcard');
    const next = () => { tone(520 + i * 40, 0.05, 'triangle', 0.05); if (++i < sc.lines.length) show(); else finish(); };
    $('#stNext').onclick = e => { e.stopPropagation(); next(); };
    $('#stSkip').onclick = e => { e.stopPropagation(); finish(); };
    $('#card').querySelector('.stbody').onclick = next;
    setTimeout(() => { const b = $('#stNext'); if (b) b.focus({ preventScroll: true }); }, 0);
  };
  const finish = () => { store.set('hk_' + key, true); $('#card').classList.remove('stcard'); done(); };
  show();
}
function startLevel(id) { goFull(); newState(id); S.paused = true; playStory('in' + id, () => { closeOv(); }); }
function finishLevel() { if (S.state === 'win') playStory('out' + S.level, () => { $('#card').classList.remove('stcard'); endScreen(); }); else endScreen(); }
function resetStory() { for (const k in STORY) store.set('hk_' + k, false); }

// ================= DURAKLATMA =================
function pauseMenu() {
  if (!S || S.state !== 'play' || $('#ov').classList.contains('on')) return;
  const lv = MAP.find(m => m.id === S.level);
  overlay(`<h2>Duraklatıldı</h2><p>${lv ? lv.title : ''} · Hasat %${Math.round(S.harvest)}</p>
  <div class="pmenu"><button class="btn" id="pResume">Devam et</button><button class="btn g" id="pRestart">Baştan başla</button>
  <button class="btn g" id="pSound">Ses: ${muted ? 'kapalı' : 'açık'}</button>${canBuzz ? `<button class="btn g" id="pBuzz">Titreşim: ${haptic ? 'açık' : 'kapalı'}</button>` : ''}<button class="btn g" id="pGfx">Görüntü: ${want3() ? '3B' : 'çizgi'}</button><button class="btn g" id="pMenu">Bölümler</button></div>`);
  $('#pResume').onclick = () => { ac(); closeOv(); };
  $('#pRestart').onclick = () => { ac(); SFX.drum(); hideTip(); closeOv(); newState(S.level); };
  $('#pSound').onclick = () => { muted = !muted; store.set('muted', muted); $('#pSound').textContent = 'Ses: ' + (muted ? 'kapalı' : 'açık'); };
  const pb = $('#pBuzz'); if (pb) pb.onclick = () => { haptic = !haptic; store.set('haptic', haptic); buzz(20); pb.textContent = 'Titreşim: ' + (haptic ? 'açık' : 'kapalı'); };
  $('#pGfx').onclick = () => { store.set('gfx', want3() ? '2b' : '3b'); location.reload(); };
  $('#pMenu').onclick = () => { ac(); hideTip(); S.state = 'menu'; startScreen(); };
  setTimeout(() => $('#pResume').focus({ preventScroll: true }), 0);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseMenu(); });
