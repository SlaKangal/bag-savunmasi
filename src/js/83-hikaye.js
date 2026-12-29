// ================= HİKÂYE =================
// Karakterler: Hasan Dede (bağın sahibi), Zeynep (ilçe tarımdan ziraat mühendisi), Rıza (her şeye ilaç basan komşu).
// Portreler: ışık sol üstten; gölgeler yarı saydam katman (degrade kimliği yok, aynı yüz sayfada birkaç yerde durabilir).
const GOZ = (x1, x2, y, c) => `<g fill="#fffdf6"><ellipse cx="${x1}" cy="${y}" rx="3.7" ry="3.9"/><ellipse cx="${x2}" cy="${y}" rx="3.7" ry="3.9"/></g><g fill="${c}"><circle cx="${x1 + 0.4}" cy="${y + 0.3}" r="2.7"/><circle cx="${x2 + 0.4}" cy="${y + 0.3}" r="2.7"/></g><g fill="#fff"><circle cx="${x1 - 0.5}" cy="${y - 0.8}" r="1"/><circle cx="${x2 - 0.5}" cy="${y - 0.8}" r="1"/></g>`;
const FACE = {
  dede: { name: 'Hasan Dede', role: 'bağın sahibi', bg: '#e6bc68', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M10 102c1-20 14-30 27-32h26c13 2 26 12 27 32z" fill="#efe4cb"/><path d="M10 102c1-20 13-29 25-32l9 32zM90 102c-1-20-13-29-25-32l-9 32z" fill="#6f5636"/><path d="M90 102c-1-20-13-29-25-32l-3 11c12 4 17 12 18 21z" fill="#4d3a22" opacity=".55"/>
    <path d="M41 60h18v13c-4 6-14 6-18 0z" fill="#cf9468"/><path d="M41 64c6 5 12 5 18 0v5c-6 5-12 5-18 0z" fill="#8f5a38" opacity=".45"/>
    <ellipse cx="28.5" cy="47" rx="4.5" ry="6.5" fill="#d99b6e"/><ellipse cx="71.5" cy="47" rx="4.5" ry="6.5" fill="#c98a5e"/>
    <path d="M29 40c0-14 9-21 21-21s21 7 21 21c0 17-8 29-21 29S29 57 29 40z" fill="#e9b387"/><path d="M71 40c0 17-8 29-21 29-3 0-6-1-8-2 16-2 23-13 22-36z" fill="#b8744a" opacity=".28"/>
    <path d="M30 47c-2 14 6 25 20 25s22-11 20-25c-2 6-4 8-7 9-8-3-18-3-26 0-3-1-5-3-7-9z" fill="#f3eee2"/><path d="M70 47c1 14-6 25-20 25-3 0-5 0-7-1 14-2 20-9 20-15 3-1 5-3 7-9z" fill="#b9ad97" opacity=".4"/>
    <path d="M22 35c-1-16 11-24 28-24s29 8 28 24c-9-5-18-6-28-6s-19 1-28 6z" fill="#6a5b4c"/><path d="M78 35c1-16-9-22-20-24 6 5 9 11 9 19 4 1 8 3 11 5z" fill="#3a2f26" opacity=".4"/><path d="M19 37c7-7 19-9 31-9s24 2 31 9c-3 3-7 3-10 1-6-3-13-4-21-4s-15 1-21 4c-3 2-7 2-10-1z" fill="#4c4036"/><path d="M29 17c5-3 11-4 17-4" stroke="#9a8873" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M35 41q5-4 10-1M55 40q5-3 10 1" stroke="#f8f4ea" stroke-width="3.2" fill="none" stroke-linecap="round"/>${GOZ(41, 59, 46.5, '#4a3018')}
    <path d="M33 50q2 2 4 2M67 50q-2 2-4 2" stroke="#b97c53" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="35" cy="54" r="3.6" fill="#e07f62" opacity=".35"/><circle cx="65" cy="54" r="3.6" fill="#e07f62" opacity=".35"/>
    <path d="M49 47c-3 5-4 8-1 9.500q2 1 5 0c2-1 1-5-1-9.500z" fill="#d6956a"/><path d="M45 64q5 4 10 0z" fill="#8c4030"/><path d="M50 57c-4-2-12-1-16 5 5 3 11 3 16 0 5 3 11 3 16 0-4-6-12-7-16-5z" fill="#fffaf0"/><path d="M50 62c5 3 11 3 16 0l-3-3c-4 2-9 2-13 1z" fill="#b9ad97" opacity=".45"/></svg>` },
  zeynep: { name: 'Zeynep', role: 'ziraat mühendisi', bg: '#a9c983', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M27 42c-7 16-6 30 0 40h46c6-10 7-24 0-40z" fill="#3f2719"/><circle cx="50" cy="13.5" r="10" fill="#4a2e1d"/><path d="M43 11q4-5 9-4" stroke="#80573a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M12 102c1-20 13-29 26-32h24c13 3 25 12 26 32z" fill="#f4ecd8"/><path d="M12 102c1-20 11-28 22-31l12 31zM88 102c-1-20-11-28-22-31l-12 31z" fill="#5d8a3c"/><path d="M88 102c-1-20-11-28-22-31l-2 7c9 5 13 13 13 24z" fill="#33561d" opacity=".55"/>
    <path d="M65 89c1-6 6-8 10-8 0 6-4 10-10 8z" fill="#e6bc68"/>
    <path d="M42 58h16v14c-4 6-12 6-16 0z" fill="#c78a5f"/><path d="M42 64c5 5 11 5 16 0v5c-5 4-11 4-16 0z" fill="#8a5030" opacity=".45"/>
    <path d="M30 40c0-13 8-20 20-20s20 7 20 20c0 16-8 28-20 28S30 56 30 40z" fill="#e6ad80"/><path d="M70 40c0 16-8 28-20 28-3 0-5-1-7-2 15-2 21-14 20-35z" fill="#b06a42" opacity=".26"/>
    <path d="M27 48c-3-22 8-32 23-32s26 10 23 32c-3-3-5-8-6-14-9 1-18-1-24-6-3 9-8 16-16 20z" fill="#4a2e1d"/><path d="M73 48c2-17-4-27-14-31 5 6 8 12 8 17 1 6 3 11 6 14z" fill="#24140b" opacity=".4"/><path d="M34 26c4-5 9-7 14-7" stroke="#80573a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M29 30c7-9 14-12 21-12s14 3 21 12l-2 4c-6-8-12-11-19-11s-13 3-19 11z" fill="#8258a6"/><path d="M71 30c-4-5-8-8-12-10l1 5c4 2 6 5 9 9z" fill="#4c2d69" opacity=".6"/>
    <path d="M37 41q5-3.5 9-1M54 40q5-2.5 9 1" stroke="#3f2719" stroke-width="2" fill="none" stroke-linecap="round"/>${GOZ(42, 58, 46.5, '#3a2110')}<path d="M37.5 44.500q4-3.5 8.5-.5M54 44q4.5-3 8.5.5" stroke="#2a170c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="37" cy="53.5" r="3.8" fill="#e8785f" opacity=".38"/><circle cx="63" cy="53.5" r="3.8" fill="#e8785f" opacity=".38"/><path d="M49.5 49q-2 4 1 5" stroke="#b97650" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M43 58q7 2 14 0-2 6-7 6t-7-6z" fill="#8f3a34"/><path d="M44.5 58.500q5.5 1.5 11 0l-.8 1.800q-4.7 1-9.4 0z" fill="#fff8ee"/></svg>` },
  riza: { name: 'Rıza', role: 'komşu bağcı', bg: '#d99a6c', svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="71" y="60" width="21" height="36" rx="8" fill="#b8432f"/><path d="M84 60q8 1 8 8v20q0 8-8 8z" fill="#6f2014" opacity=".45"/><path d="M80 60V50q0-7 7-7" stroke="#4a4f4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M9 102c1-20 14-30 27-32h26c13 2 25 12 26 32z" fill="#3f6f94"/><path d="M88 102c-1-20-13-30-26-32l-3 8c11 4 16 12 16 24z" fill="#1d3f59" opacity=".5"/><path d="M36 70l13 13 13-13 4 5-14 16h-6L32 75z" fill="#2f587a"/><path d="M26 74l7 28M70 74l-5 28" stroke="#6a4a2c" stroke-width="5.5"/>
    <path d="M40 60h18v13c-4 6-14 6-18 0z" fill="#b97b50"/><path d="M40 64c6 5 12 5 18 0v5c-6 5-12 5-18 0z" fill="#7a4526" opacity=".45"/>
    <ellipse cx="27.5" cy="47" rx="4.2" ry="6" fill="#c98a5c"/><ellipse cx="70.5" cy="47" rx="4.2" ry="6" fill="#b87a4e"/>
    <path d="M28 40c0-13 9-20 21-20s21 7 21 20c0 17-8 29-21 29S28 57 28 40z" fill="#d99b6b"/><path d="M70 40c0 17-8 29-21 29-3 0-5-1-7-2 15-2 22-14 21-36z" fill="#99582f" opacity=".3"/>
    <path d="M32 55c1 9 8 14 17 14s16-5 17-14c-4 6-9 8-17 8s-13-2-17-8z" fill="#4a3324" opacity=".28"/>
    <path d="M25 36c-1-16 9-24 24-24s25 8 24 24c-15-4-33-4-48 0z" fill="#d9802f"/><path d="M73 36c1-14-6-21-16-23 5 5 7 12 7 21z" fill="#8a4510" opacity=".4"/><path d="M26 33c14-5 32-5 46 0 7 1 13 3 15 7-6 2-13 1-18-1-13-3-29-3-43 0z" fill="#b8611c"/><path d="M33 19c4-3 8-4 13-4" stroke="#f6b878" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".8"/>
    <path d="M34 42.500q5-3 10-.5M54 42q5-2.5 10 .5" stroke="#2a1a10" stroke-width="3" fill="none" stroke-linecap="round"/>${GOZ(40, 58, 47.5, '#33200f')}
    <circle cx="34" cy="55" r="3.8" fill="#d9654a" opacity=".32"/><circle cx="64" cy="55" r="3.8" fill="#d9654a" opacity=".32"/><path d="M48 48c-3 5-4 8-1 9.500q2 1 5 0c2-1 1-5-1-9.500z" fill="#c58252"/>
    <path d="M42 63q7 6 14 0-7 1.5-14 0z" fill="#fff6ea"/><path d="M49 58.500c-4-2-10-1-15 4 5 2 10 2 15 .5 5 1.5 10 1.5 15-.5-5-5-11-6-15-4z" fill="#2c1b11"/></svg>` }
};
// Sahneler. Her satır: [konuşan, metin]. Metin bir işlev olabilir (bölüm sonucuna göre değişir). Satır başına en çok iki kısa cümle.
const STORY = {
  in1: { place: 'Haziran · Kalecik', lines: [
    ['dede', 'Hoş geldin evlat! Bağ da yoruldu, ben de. Satmayalım diyorsan gel, birlikte canlandıralım.'],
    ['zeynep', 'Merhaba, ben Zeynep. Bu gece salkım güvesi uçacak; ilaca koşmadan önce tuzakla sayalım.'],
    ['dede', 'Ben takvime bakar, ilacı basardım. Hadi, bir de senin usulünü görelim.']
  ] },
  out1: { place: 'Sabah', lines: [
    ['dede', 'Bütün gece uyumadın ha? Eline sağlık evlat.'],
    ['zeynep', 'Güve takvime bakmaz, onu sayım söyler. Temmuzda yine uğrarım; sıcakla birlikte külleme gelir.']
  ] },
  in3: { place: 'Temmuz · öğle sıcağı', lines: [
    ['riza', 'Hayırlı işler, ben yan bağdan Rıza! Ben kükürdü her hafta basarım, öğlen sıcağında bile.'],
    ['zeynep', 'Kükürt küllemeyi durdurur Rıza Abi, ama 32 derecenin üstünde yaprağı yakar.'],
    ['zeynep', 'Hava ısınınca kükürt makinesine dokunup kapat, serinleyince aç. Yaprak bitine de uğur böceği.'],
    ['dede', 'Rıza\'nın bağı geçen yaz kavrulmuştu, haberin olsun.']
  ] },
  out3: { place: 'Temmuz sonu', lines: [
    ['riza', 'Yahu benim yapraklar yine kavruldu, seninkiler ayakta. Bu işin sırrı ne?'],
    ['zeynep', 'Sır yok: sıcağı ve küllemeyi birlikte izledik. Asıl sınav eylülde, hasatta.']
  ] },
  in2: { place: 'Eylül · hasada dört gün', lines: [
    ['dede', 'Kalecik Karası olgunlaşıyor. Dört gün dayanırsak hasat bizim.'],
    ['zeynep', 'Gündüz yaprak biti, yağmurdan sonra mildiyö, gece güve. Bu kez hepsi birden gelecek.'],
    ['riza', 'Benden söylemesi: geniş spektrumlu ilaç her şeyi öldürür!'],
    ['zeynep', 'Uğur böceğini de öldürür, zararlı da zamanla direnç kazanır. O son çare olsun.']
  ] },
  out2: { place: 'Hasat', lines: [
    ['dede', () => S.ilacUsed ? 'Hasat geldi ya, ona şükür. Seneye o ilacı da bırakırız inşallah.' : 'Elli yıldır bu bağdayım, ilk kez ilaç kokusu olmadan hasat ediyoruz.'],
    ['zeynep', 'Kayıtlarını kooperatife getir, seneye komşulara da anlatalım.'],
    ['riza', 'Seneye benim bağa da bir tuzak kursak mı... Sadece bakmak için ama!'],
    ['dede', 'Bağ artık senin evlat. Satmıyoruz.']
  ] },
  in4: { place: 'Ertesi yıl · Nisan', lines: [
    ['dede', 'Bak hele, asmalar sürmüş! Kışın bağı satmadık ya, içim nasıl rahat.'],
    ['zeynep', 'Yağmur geliyor. Mildiyö yağmurla yayılır; bordo ancak önceden kurulursa korur.'],
    ['riza', 'Ben yağmurdan sonra basıyordum hep... Ondan mı işe yaramıyormuş?']
  ] },
  out4: { place: 'Mayıs', lines: [
    ['riza', 'Tahmine bakıp önceden ilaçladım, ilk kez bağım hastalanmadı! Usta dedim ben sana.'],
    ['dede', 'Bağ eskisinden güzel oldu evlat. Akşama masayı asmanın altına kuralım.']
  ] },
  in6: { place: 'Ağustos · üzüm tatlanıyor', lines: [
    ['dede', 'Üzüm tatlandı ya, sığırcıklar bizden önce tadına bakmaya geliyor!'],
    ['riza', 'Ben bağın ortasına bir korkuluk diktim. Üçüncü gün üstüne kondular.'],
    ['zeynep', 'Kuşlar alışır Rıza Abi. Korkuluk vakit kazandırır, ağ ise sırayı tamamen kapatır.'],
    ['zeynep', 'Kuşları öldürmek yok, onlar da bu tarlanın canlısı. Yalnızca salkımdan uzak tutacağız.']
  ] },
  out6: { place: 'Ağustos sonu', lines: [
    ['riza', 'Seninkiler salkım salkım duruyor. Benim korkuluğun şapkasına yuva yapmışlar!'],
    ['dede', 'Kuş da doysun, bağ da dursun. Ayarını bulmuşsun evlat.']
  ] },
  in7: { place: 'Eylül · bağ bozumu', lines: [
    ['dede', 'Geldi çattı bağ bozumu! Kasaları dizdim, sepetler hazır. Olgunu bekletme, dökülür.'],
    ['zeynep', 'Bu sefer tahmin sırayı söylemiyor. Yaprağa bak: sarı, yağ damlamış gibi leke varsa mildiyö oradadır.'],
    ['riza', 'Bir de şu taş duvarı sağlamlaştır derim. Bizim tarafta kocaman bir ana bit gördüm, yanında yavruları!'],
    ['zeynep', 'Yaprak biti yumurtasız da çoğalır, canlı yavru doğurur. Ana biti durdurmazsan sürü bitmez.']
  ] },
  out7: { place: 'Eylül akşamı', lines: [
    ['dede', 'Şu kasalara bak! Dedemin zamanında böyle bozum görmedim.'],
    ['riza', 'Duvarı da örmüşsün, kale gibi olmuş. Gel bu akşam şıra benden.'],
    ['zeynep', 'Lekeyi kimse göstermeden sen gördün. Bağcılık tam olarak bu.']
  ] }
};
// Bölüm sonu ekranında görünen kısa söz (her oynayışta)
function endQuote(level, win) {
  const q = !win ? ['dede', 'Olsun evlat. Bağ bir yere kaçmıyor, yine deneriz.']
    : level === 1 ? ['zeynep', S.flights[0] && S.flights[0].bored > 2 ? 'Taneye giren tırtıla artık bir şey işlemez.' : 'Tuzak sayımı ile salkım kontrolü en iyi ikilidir.']
    : level === 3 ? ['riza', (S.lossBurn || 0) > 5 ? 'Bak, senin yapraklar da kavruldu. Demek bir ben değilmişim!' : S.offHeat ? 'Kükürdü kapatmak da varmış, hiç aklıma gelmemişti.' : 'Bu sıcakta bağı ayakta tuttun ya, helal olsun.']
    : level === 7 ? ['dede', S.kasa >= BOZ.hedef3 ? 'Kasalar doldu taştı! Bu bozumun lafı kış boyu edilir.' : 'Bozum bereketli geçti. Seneye bir kasa fazlasını isterim.']
    : level === 6 ? ['riza', S.ag.some(x => x) ? 'Ağı pahalı diye almamıştım, meğer asıl pahalısı almamakmış.' : 'Benim korkuluğa üç günde alıştılar, seninkine de alışırlar bak.']
    : level === 5 ? ['dede', S.harvest >= 95 ? 'Bugünü de tertemiz bitirdin. Yarın da beklerim!' : 'Bugün de bağ ayakta. Yarın başka bir hava var.']
    : level === 4 ? ['zeynep', S.riskAll && S.riskOk === S.riskAll ? 'Bütün riskli sıralar hazırdı. Tahmini okumak budur!' : 'Yağmurdan önce kurulan bordo, sonra kurulandan kıymetlidir.']
    : ['dede', S.killedGood ? 'İlaç işi çözdü ama uğur böcekleri de gitti.' : S.ilacUsed ? 'Hasat tamam. Seneye o ilacı da bırakırız.' : 'İlaçsız da oluyormuş evlat. Usulün tuttu.'];
  const f = FACE[q[0]];
  return `<div class="quote"><span class="qf" style="background:${f.bg}">${f.svg}</span><p><b>${f.name}:</b> ${q[1]}</p></div>`;
}
const storyOff = () => store.get('hkOff', false);
function seen(key) { return store.get('hk_' + key, false); }
// Konuşma, ekranın altına yaslanan ince bir panelde akar; bağ arkada görünür kalır. Ekranın herhangi bir yerine dokunmak ilerletir.
function playStory(key, done) {
  const sc = STORY[key]; if (!sc || storyOff() || seen(key)) { done(); return; }
  let i = 0, t0 = 0;
  const show = () => {
    const [who, txt] = sc.lines[i], f = FACE[who], text = typeof txt === 'function' ? txt() : txt, son = i === sc.lines.length - 1;
    overlay(`<div class="story${i && sc.lines[i - 1][0] === who ? ' ayni' : ''}"><span class="stface" style="--fb:${f.bg}">${f.svg}</span>
      <div class="sttext"><div class="sthd"><b>${f.name}</b><span class="strole">${f.role}</span><span class="stplace">${sc.place}</span></div><p aria-live="polite">${text}</p></div>
      <div class="stbtn"><button class="btn" id="stNext">${son ? (key[0] === 'i' ? 'Başla' : 'Bitir') : 'Devam'}</button><span class="stdots">${sc.lines.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</span><button class="lnk" id="stSkip">Geç</button></div></div>`, 'hk');
    $('#card').classList.add('stcard'); t0 = performance.now();
    const next = () => { tone(520 + i * 40, 0.05, 'triangle', 0.05); if (++i < sc.lines.length) show(); else finish(); };
    $('#stNext').onclick = e => { e.stopPropagation(); next(); };
    $('#stSkip').onclick = e => { e.stopPropagation(); finish(); };
    $('#ov').onclick = () => { if (performance.now() - t0 > 250) next(); }; // 250 ms: sahneyi açan ya da çift dokunuş satır atlatmasın
    setTimeout(() => { const b = $('#stNext'); if (b) b.focus({ preventScroll: true }); }, 0);
  };
  const finish = () => { store.set('hk_' + key, true); $('#ov').onclick = null; $('#card').classList.remove('stcard'); done(); };
  show();
}
function startLevel(id) { goFull(); newState(id); S.paused = true; playStory('in' + id, () => { closeOv(); }); }
function finishLevel() { if (S.state === 'win') playStory('out' + S.level, () => { $('#card').classList.remove('stcard'); endScreen(); }); else endScreen(); }
function resetStory() { for (const k in STORY) store.set('hk_' + k, false); }

// ================= DURAKLATMA =================
// Ayar işlevleri (sesAyar/sesKur, kaliteAyar/kaliteKur, gorunumKur) yoksa: efekt sesi eski `muted` ile çalışır, karşılığı olmayan satır gösterilmez.
const sesVar = () => typeof sesAyar === 'function' && typeof sesKur === 'function';
const sesOku = k => sesVar() ? !!sesAyar(k) : !muted;
function sesYaz(k, on) { if (sesVar()) sesKur(k, on); else { muted = !on; store.set('muted', muted); } }
const KALITE = [['oto', 'Otomatik'], ['dusuk', 'Düşük'], ['orta', 'Orta'], ['yuksek', 'Yüksek']];
function pauseMenu() {
  if (!S || S.state !== 'play' || $('#ov').classList.contains('on')) return;
  const lv = MAP.find(m => m.id === S.level), kal = typeof kaliteAyar === 'function' && typeof kaliteKur === 'function';
  const anahtar = (id, ad) => `<button class="ayr" id="${id}" role="switch"><span>${ad}</span><i></i></button>`;
  overlay(`<div class="durak"><div class="dsol"><h2>Duraklatıldı</h2><p>${lv ? lv.title : S.level === 5 ? 'Günün Bağı' : ''} · Hasat %${Math.max(0, Math.round(S.harvest))}</p>
    <button class="btn" id="pResume">Devam et</button><button class="btn g" id="pRestart">Baştan başla</button><button class="btn g" id="pMenu">Bölümler</button><button class="btn g" id="pRehber">Bağ Rehberi</button></div>
  <div class="dsag"><div class="ayrs">${anahtar('pSound', 'Ses efektleri')}${sesVar() ? anahtar('pOrtam', 'Ortam sesi') + anahtar('pMuzik', 'Müzik') : ''}${canBuzz ? anahtar('pBuzz', 'Titreşim') : ''}</div>
    ${kal ? `<div class="ayl"><span id="pKalAd">Grafik kalitesi</span><div class="sec" id="pKalite" role="radiogroup" aria-labelledby="pKalAd">${KALITE.map(([q, ad]) => `<button role="radio" data-q="${q}">${ad}</button>`).join('')}</div></div>` : ''}
    <div class="ayl"><span>Görünüm</span><button class="sec" id="pGfx"><span data-g="3b">3B</span><span data-g="2b">Çizgi</span></button></div><p class="ayn" id="pNot" role="status"></p></div></div>`);
  const kart = $('#pResume').closest('.durak'); let bekle = false;
  const isle = () => { // düğmeler her zaman gerçekte çalışan durumu gösterir
    const an = (id, on) => { const b = $('#' + id); if (b) b.setAttribute('aria-checked', !!on); };
    an('pSound', sesOku('efekt')); an('pBuzz', haptic); if (sesVar()) { an('pOrtam', sesOku('ortam')); an('pMuzik', sesOku('muzik')); }
    if (kal) { const q = kaliteAyar(); document.querySelectorAll('#pKalite button').forEach(b => b.setAttribute('aria-checked', b.dataset.q === q)); }
    const uc = !!R3; document.querySelectorAll('#pGfx span').forEach(x => x.classList.toggle('on', (x.dataset.g === '3b') === uc)); $('#pGfx').setAttribute('aria-label', 'Görünüm: ' + (uc ? '3B' : 'Çizgi') + '. Değiştirmek için dokun.');
    $('#pNot').textContent = bekle ? 'Görünüm değiştiriliyor…' : want3() && !uc ? '3B seçili ama şu an açılamadı; oyun çizgi görünümle sürüyor.' : '';
  };
  const cevir = (id, f) => { const b = $('#' + id); if (b) b.onclick = () => { ac(); f(b.getAttribute('aria-checked') !== 'true'); isle(); }; };
  cevir('pSound', on => { sesYaz('efekt', on); if (on) tone(660, 0.08, 'triangle', 0.08); }); cevir('pOrtam', on => sesYaz('ortam', on)); cevir('pMuzik', on => sesYaz('muzik', on));
  cevir('pBuzz', on => { haptic = on; store.set('haptic', on); buzz(20); });
  if (kal) document.querySelectorAll('#pKalite button').forEach(b => b.onclick = () => { kaliteKur(b.dataset.q); isle(); });
  $('#pGfx').onclick = async () => {
    if (bekle) return; const yeni = R3 ? '2b' : '3b';
    if (typeof gorunumKur !== 'function') { store.set('gfx', yeni); location.reload(); return; }
    bekle = true; isle(); try { await gorunumKur(yeni); } catch (e) { console.warn('görünüm değişmedi', e); } bekle = false; if (kart.isConnected) isle();
  };
  isle(); const iv = setInterval(() => { if (!kart.isConnected || !$('#ov').classList.contains('on')) clearInterval(iv); else isle(); }, 500);
  $('#pResume').onclick = () => { ac(); closeOv(); };
  $('#pRehber').onclick = () => rehber(() => { closeOv(); pauseMenu(); });
  $('#pRestart').onclick = () => { ac(); SFX.drum(); hideTip(); if (S.level === 5) { gunBasla(); return; } closeOv(); newState(S.level); };
  $('#pMenu').onclick = () => { ac(); hideTip(); S.state = 'menu'; startScreen(); };
  setTimeout(() => { const b = $('#pResume'); if (b) b.focus({ preventScroll: true }); }, 0);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseMenu(); });
