// ================= GÜNCELLEME =================
function spawn(type, r, extra) {
  if (type === 'kus') { kusGel(r); return; }
  if (r < 0) { // şeritleri dengeli dağıt
    const cnt = [0, 0, 0, 0, 0]; S.pests.forEach(p => cnt[p.r]++); const min = Math.min(...cnt); const opts = [0, 1, 2, 3, 4].filter(i => cnt[i] === min); r = opts[Math.floor(Math.random() * opts.length)];
  }
  if (extra && extra.risk && S.risk) r = S.risk[S.riskI++ % S.risk.length];
  const d = PEST[type], mult = type === 'mildew' ? (S.koru[r] ? 0.4 : 1) : 1 + S.res * 0.3; const boss = !!(extra && extra.boss), kanat = !!(extra && extra.kanat), big = boss || kanat || (extra && extra.big), hk = boss ? 24 : big ? 2.6 : 1;
  S.pests.push({ kanat, type, r, x: W + 30, y: rowY(r) + (type === 'moth' ? 0 : 6), boss, hp: d.hp * mult * hk, max: d.hp * mult * hk, spd: d.spd * (boss ? 0.62 : kanat ? 2.6 : big ? 0.8 : 1) * (extra && extra.night ? 1.5 : 1) * (extra && extra.fast ? 2.2 : 1) * (extra && extra.hiz || 1), ph: Math.random() * 6, hit: 0, eat: null, big, night: !!(extra && extra.night), male: !!(extra && extra.male) });
}
function update(dt) {
  S.t += dt; if (S.tut >= 99) S.gt += dt;
  for (const k in S.cd) S.cd[k] = Math.max(0, S.cd[k] - dt);
  // Son zararlı geldikten 40 sn sonra kalanlar bitkileri 4 kat hızlı yer: yeniden dikerek bölümü sonsuza uzatmak mümkün olmaz.
  if (S.pi >= S.plan.length && S.planEnd == null) S.planEnd = S.gt;
  const lateRush = S.planEnd != null && S.gt > S.planEnd + 40;
  // plan
  while (S.pi < S.plan.length && S.plan[S.pi].t <= S.gt && S.tut >= 99) {
    const e = S.plan[S.pi++];
    if (e.ev === 'night') { startNight(e.n); continue; }
    if (e.ev === 'temp') { const up = e.temp > S.temp; S.temp = e.temp; S.fx.push({ x: 800, y: R3 ? 92 : 120, t: 1.8, text: `${up ? 'Isınıyor' : 'Serinliyor'}: ${e.temp}°C`, c: e.temp >= 32 ? '#c0571f' : '#6b7a1e' }); tone(up ? 740 : 520, 0.12, 'triangle', 0.07); continue; }
    if (e.ev && e.risk) { const a = [0, 1, 2, 3, 4]; for (let i = 4; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } S.risk = Array.isArray(e.risk) ? e.risk.slice() : a.slice(0, e.risk).sort(); S.riskI = 0; }
    if (e.ev === 'day' && LEVELS[S.level].onceden) yagmurKorumasi(e.weather === 'yağmurlu');
    if (e.ev) { S.banner = { text: e.text, sub: e.sub, t: 0, fore: e.ev === 'fore', icon: e.ev === 'day' ? (e.weather || 'güneşli') : /yağmur/.test(e.text) ? 'yağmurlu' : /kelebek/.test(e.text) ? 'moth' : 'grape' }; if (e.ev === 'day') { SFX.drum(); S.dayLabel = e.text; S.weather = e.weather || 'güneşli'; S.final = !!e.fin; if (e.temp != null) S.temp = e.temp; } else tone(988, 0.2, 'sine', 0.08); }
    else spawn(e.type, e.r, e);
  }
  // gece uçuşu, sabah sayımı, tırtıllar
  while (S.nightQ.length && S.nightQ[0].t <= S.gt) { const q = S.nightQ.shift(); spawn('moth', -1, { night: true, male: q.male }); }
  if (S.nightOn && !S.nightQ.length && !S.pests.some(p => p.night)) morning();
  S.nightA += ((S.nightOn ? 1 : 0) - S.nightA) * Math.min(1, dt * 1.5);
  S.btFx = Math.max(0, S.btFx - dt);
  if (S.btReady && BT_LIFE > 0) { S.btLife -= dt; if (S.btLife <= 0) { S.btReady = false; S.btSpoiled++; if (S.sel === 'bt') S.sel = null; S.fx.push({ x: 120 + 4 * 75 + 35, y: R3 ? 92 : 112, t: 2, text: 'Bt karışımı bozuldu', c: '#b0452f' }); SFX.no(); } }
  if (S.btPrep != null) { S.btPrep -= dt; if (S.btPrep <= 0) { S.btPrep = null; S.btReady = true; S.btLife = BT_LIFE; S.fx.push({ x: 120 + 4 * 75 + 35, y: R3 ? 92 : 112, t: 2, text: `Bt hazır: ${BT_LIFE} sn içinde kullan`, c: '#2f7a4c' }); tone(784, 0.12, 'triangle', 0.08); tone(1046, 0.14, 'triangle', 0.08, 0.1); } }
  if (S.hatchAt != null && S.gt >= S.hatchAt) { S.eggs = [0, 0, 0, 0, 0]; S.hatchAt = null; S.hatchMsg = true; }
  for (const l of S.larvae) {
    if (l.st === 'egg' && l.hatch != null && S.gt >= l.hatch) { l.st = 'open'; l.t = 0; if (S.l1 && S.l1.firstOpen == null) S.l1.firstOpen = S.gt; if (S.hatchMsg) { S.hatchMsg = false; S.fx.push({ x: 300, y: Y0 + 40, t: 1.8, text: 'Tırtıllar çıkıyor!', c: '#6b7a1e' }); tone(660, 0.15, 'triangle', 0.08); tone(880, 0.15, 'triangle', 0.08, 0.12); } }
    else if (l.st === 'open') { l.t += dt; larvaDmg(l, 0.03 * dt); if (l.t >= 9) { l.st = 'in'; l.t = 0; S.flights[l.f].bored++; } }
    else if (l.st === 'in') { l.t += dt; larvaDmg(l, 0.1 * dt); if (l.t >= 20) l.st = 'done'; }
  }
  S.larvae = S.larvae.filter(l => l.st !== 'done' && l.st !== 'dead');
  // gökten emek
  S.skyT -= dt; if (S.skyT <= 0) { const sk = LEVELS[S.level].sky; S.skyT = (S.level === 1 ? window.__l1sky : window.__sky2) || (LEVELS[S.level].skyEarly && S.gt < LEVELS[S.level].skyEarly.until ? LEVELS[S.level].skyEarly.every : 0) || sk[S.weather] || sk.default; const x = X0 + 40 + Math.random() * (CW * COLS - 80); S.tokens.push({ x, y: -20, ty: Y0 + 40 + Math.random() * (CH * ROWS - 80), v: S.yv || 25, life: window.__tl || 12, sky: true }); }
  for (const tk of S.tokens) { if (tk.y < tk.ty) tk.y = Math.min(tk.ty, tk.y + 70 * dt); else tk.life -= dt; if (tk.fly) { tk.x += (60 - tk.x) * dt * 6; tk.y += (40 - tk.y) * dt * 6; if (Math.abs(tk.x - 60) < 8) { tk.dead = true; } } }
  for (const tk of S.tokens) if (tk.oto && !tk.fly && tk.y >= tk.ty) { tk.ot = (tk.ot || 0) + dt; if (tk.ot > 0.7) { tk.fly = true; S.emek += tk.v; } }
  S.tokens = S.tokens.filter(t => !t.dead && t.life > 0);
  // birimler
  for (const u of S.units) {
    u.t += dt; u.fire = Math.max(0, (u.fire || 0) - dt * 4); u.hurt = Math.max(0, (u.hurt || 0) - dt);
    if (u.k === 'kompost' && u.t >= u.rate) { u.t = 0; S.tokens.push({ x: u.x + (Math.random() - 0.5) * 20, y: u.y - 30, ty: u.y + 10, v: S.yv || 25, oto: !!u.sv, life: window.__tl || 12 }); tone(1046, 0.08, 'sine', 0.05); }
    if (u.k === 'ladybug' && u.t >= (u.sv ? 0.65 : 1.3)) { const tgt = S.pests.some(p => p.r === u.r && p.type === 'aphid' && !havada(p) && p.x > u.x - 10 && p.x < W + 10); if (tgt) { u.t = 0; u.fire = 1; S.shots.push({ x: u.x + 16, y: u.y - 20, r: u.r, ph: Math.random() * 6 }); SFX.shoot(); } }
    if (u.k === 'kukurt' && !u.off && u.t >= 1.8) { const tg = S.pests.filter(p => p.r === u.r && p.type === 'kulleme' && p.x > u.x && p.x < u.x + CW * (u.sv ? 5.2 : 3.4)); if (tg.length) { u.t = 0; u.fire = 1; const p0 = tg.reduce((a, b) => (a.x < b.x ? a : b)); p0.hp -= 45; p0.hit = 0.15; if (u.sv && tg.length > 1) { const p1 = tg.filter(z => z !== p0).reduce((a, b) => (a.x < b.x ? a : b)); p1.hp -= 45; p1.hit = 0.15; } S.sprays.push({ x: u.x + 30, y: u.y - 12, r: u.r, t: 0.5, uz: !!u.sv, sulfur: true }); SFX.spray(); if (S.temp >= 32) { const b = 0.8; S.harvest -= b; S.lossBurn = (S.lossBurn || 0) + b; S.rowDmg[u.r] += b; S.fx.push({ x: u.x, y: u.y - 46, t: 1.2, text: 'yaprak yanığı', c: '#c0571f' }); } } }
    if (u.k === 'bordo' && u.t >= 1.8 && !(LEVELS[S.level].onceden && S.weather === 'yağmurlu')) { const tg = S.pests.filter(p => p.r === u.r && p.type === 'mildew' && p.x > u.x && p.x < u.x + CW * (u.sv ? 5.2 : 3.4)); if (tg.length) { u.t = 0; u.fire = 1; tg.forEach(p => { p.hp -= u.sv ? 63 : 42; p.hit = 0.15; }); S.sprays.push({ x: u.x + 30, y: u.y - 9, r: u.r, uz: !!u.sv, t: 0.5 }); SFX.spray(); } }
  }
  if (S.tavuk && S.tavuk.st === 'kos') { const k = S.tavuk; k.x += 330 * dt; for (const p of S.pests) if (p.r === k.r && p.type === 'aphid' && p.x < k.x + 26 && p.hp > 0) { if (p.boss) { if (!p.pmk) { p.pmk = 1; p.hp -= 400; p.hit = 0.3; } continue; } p.hp = 0; S.tavukYedi = (S.tavukYedi || 0) + 1; } if (k.x > W + 40) k.st = 'gitti'; }
  // atışlar
  for (const s of S.shots) { s.x += 330 * dt; const p = S.pests.find(p => p.r === s.r && p.type === 'aphid' && !havada(p) && Math.abs(p.x - s.x) < 18 && p.hp > 0); if (p) { p.hp -= 20; p.hit = 0.12; s.dead = true; SFX.hit(); burst(s.x, s.y + 16, 5, '#e03a2e'); } if (s.x > W + 20) s.dead = true; }
  S.shots = S.shots.filter(s => !s.dead);
  for (const sp of S.sprays) sp.t -= dt; S.sprays = S.sprays.filter(s => s.t > 0);
  // zararlılar
  for (const p of S.pests) {
    p.hit = Math.max(0, p.hit - dt);
    if (p.type === 'moth') {
      let trap = null;
      if (p.night) { if (p.male) trap = S.units.find(u => u.r === p.r && u.k === 'trap' && u.caught < u.cap && Math.abs(u.x - p.x) < 22); }
      else trap = S.units.find(u => u.r === p.r && u.k === 'trap' && u.caught < u.cap && Math.abs(u.x - p.x) < 22);
      if (trap) { trap.caught++; p.hp = 0; p.caught = true; S.caught++; if (p.night) S.nightCount++; SFX.trap(); burst(trap.x, trap.y, 8, '#a07a52'); continue; }
      p.x -= p.spd * dt;
    } else {
      const u = !havada(p) && S.units.find(u => u.r === p.r && u.k !== 'trap' && p.x - u.x < 34 && p.x - u.x > -6);
      if (u) { p.eat = u; u.hurt = 0.15; u.hp -= PEST[p.type].dps * (p.boss ? 3 : 1) * (lateRush ? 4 : 1) * dt; if (Math.random() < dt * 4) SFX.munch(); if (u.hp <= 0) { u.dead = true; burst(u.x, u.y, 14, '#8a5a34'); SFX.pop(); } }
      else if (!duvarTut(p, dt, lateRush ? 4 : 1)) { p.eat = null; p.x -= p.spd * dt * (S.pi >= S.plan.length ? 1.6 : 1) * (p.type === 'kulleme' && S.temp >= 35 ? 0.35 : 1) * (p.type === 'mildew' && S.weather === 'yağmurlu' && LEVELS[S.level].onceden && !S.koru[p.r] ? (window.__yh || YAG_HIZ) : 1); }
    }
    if (p.x < 150 && p.night) { p.hp = 0; p.reached = true; if (!p.male) { S.eggs[p.r]++; S.larvae.push({ r: p.r, f: S.flights.length, slot: Math.floor(Math.random() * 3), ox: Math.random() * 2 - 1, oy: Math.random(), hatch: null, st: 'egg', t: 0, acc: 0, ph: Math.random() * 6 }); } }
    else if (p.x < 150 && p.type === 'aphid' && S.tavuk && S.tavuk.st === 'bekle' && S.tut >= 99 && !p.boss) { tavukKos(p.r); p.x = 151; }
    else if (p.x < 150) { p.hp = 0; p.reached = true; S.lossPest = (S.lossPest || 0) + PEST[p.type].harm * (p.boss ? 5 : p.big ? 2 : 1); S.lossBy = S.lossBy || {}; S.lossBy[p.type] = (S.lossBy[p.type] || 0) + PEST[p.type].harm * (p.boss ? 5 : p.big ? 2 : 1); S.harvest -= PEST[p.type].harm * (p.boss ? 5 : p.big ? 2 : 1); S.rowDmg[p.r] += PEST[p.type].harm * (p.boss ? 5 : p.big ? 2 : 1); S.shake = 8; SFX.harm(); burst(110, p.y, 14, '#7b3a8a'); S.fx.push({ x: 110, y: p.y - 30, t: 1.2, text: '-' + PEST[p.type].harm * (p.boss ? 5 : p.big ? 2 : 1) + '% hasat' }); }
    if (p.hp <= 0 && !p.counted) { p.counted = true; if (!p.reached && !p.caught) { S.killed++; S.corpses.push({ type: p.type, x: p.x, y: p.y, r: p.r, big: p.big, ph: p.ph, t: 0.6 }); SFX.pop(); burst(p.x, p.y, 12, p.type === 'mildew' || p.type === 'kulleme' ? '#e8ebe0' : '#8bc34a'); } }
  }
  S.pests = S.pests.filter(p => p.hp > 0); S.units = S.units.filter(u => !u.dead);
  for (const pa of S.parts) { pa.x += pa.vx * dt; pa.y += pa.vy * dt; pa.vy += (pa.gr || 200) * dt; pa.life -= dt; } S.parts = S.parts.filter(p => p.life > 0);
  for (const c of S.corpses) c.t -= dt; S.corpses = S.corpses.filter(c => c.t > 0);
  for (const f of S.fx) f.t -= dt; S.fx = S.fx.filter(f => f.t > 0);
  if (S.banner) { S.banner.t += dt; if (S.banner.t > (S.banner.dur || 4.2)) S.banner = null; }
  S.shake *= 0.88;
  if (S.elT > 0) S.elT -= dt; if (S.kus.length) kusTick(dt);
  // öğretici
  thrAlert();
  gelIpucu(dt);
  if (S.level === 1) level1Tick(); else if (S.level === 3) level3Tick(); else if (S.level === 4) level4Tick(); else if (S.level === 5) gunTick(); else if (S.level === 6) level6Tick(); else if (S.level === 7) bozTick(dt); else tutTick();
  // son
  if (S.level === 1) return;
  if (S.harvest < 70 && S.state === 'play') { S.state = 'lose'; setTimeout(finishLevel, 900); SFX.lose(); }
  if (S.state === 'play' && S.pi >= S.plan.length && !S.pests.length && !S.kus.length && !S.larvae.length && !S.nightOn && !S.nightQ.length && S.hatchAt == null && S.tut >= 99) { S.state = 'win'; setTimeout(finishLevel, 1200); SFX.win(); burst(480, 300, 60, '#ffb627'); }
}
function burst(x, y, n, c) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 40 + Math.random() * 140; S.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0.5 + Math.random() * 0.5, c, s: 2 + Math.random() * 3 }); } }

// Gece tuzak sayısı eşiği geçince Zeynep uyarır: Bt'yi hemen hazırla (hazırlık 20 sn sürer).
function thrAlert() {
  if (!S.nightOn) { S.thrTip = false; return; }
  if (S.thrTip && (S.btPrep != null || S.btReady)) { S.thrTip = false; hideTip(); return; }
  if (S.thrWarned === S.flights.length || !S.avail.includes('bt') || S.btReady || S.btPrep != null || (S.level === 2 && S.tut < 99)) return;
  const k = S.units.filter(u => u.k === 'trap').length; if (!k || S.nightCount / k < THR) return;
  S.thrWarned = S.flights.length; S.thrTip = true; S.tutPulse = cardRect(slotOf('bt'));
  showTip(`Eşik aşıldı: tuzak başına ${(S.nightCount / k).toFixed(1).replace('.', ',')} erkek güve. Bt'yi şimdi hazırla, ${BT_PREP} sn sürer!`, 'low');
  tone(880, 0.12, 'square', 0.06); tone(1175, 0.16, 'square', 0.06, 0.13);
}
function level1Tick() {
  const L = S.l1, traps = S.units.filter(u => u.k === 'trap').length;
  if (L.infoAt == null && S.nightOn && S.nightCount > 0) L.infoAt = S.gt;
  if (L.thrAt == null && S.nightOn && traps && S.nightCount / traps >= THR) L.thrAt = S.gt;
  if (L.morningAt == null && S.flights.length) L.morningAt = S.gt;
  if (L.step === 0) { L.step = 1; S.tutPulse = cardRect(slotOf('trap')); showTip('Hava kararmadan bir feromon tuzağı kur: gece uçan güveleri o sayacak.', 'low'); }
  if (L.step === 1 && !S.nightOn && traps >= 2) { const e = S.plan.find(e => e.ev === 'night'); if (e && e.t > S.gt + 2.5 && S.plan.indexOf(e) >= S.pi) e.t = S.gt + 2.5; }
  if (L.step === 1 && S.nightOn) { L.step = 2; S.tutPulse = cardRect(slotOf('bt')); showTip(traps ? 'Tuzaklar sayıyor. Sayı eşiği geçerse Bt\'yi hemen hazırla (20 sn sürer).' : 'Tuzak yok, gece kaç güve uçtuğunu bilemezsin. Kararı sabaha kaldı.', 'low'); }
  if (L.step === 2 && !S.nightOn && S.flights.length && S.banner && tip.classList.contains('on')) hideTip();
  if (L.step === 2 && !S.nightOn && S.flights.length && !S.banner) { L.step = 3; S.tutPulse = cardRect(slotOf('bt')); showTip('Bt yumurtaya işlemez. Tırtıllar çıkınca Bt\'yi seç, bağa dokun.', 'low'); setTimeout(() => { if (S.l1 === L && L.step === 3) hideTip(); }, 6000); }
  if (L.step === 3 && L.firstOpen != null) { L.step = 4; showTip(S.btReady ? 'Şimdi! Bt\'yi seç ve bağa dokun. Halka bitince taneye girerler.' : S.btPrep != null ? 'Tırtıllar açıkta. Bt hazır olur olmaz bağa uygula.' : S.larvae.length < 4 ? 'Yalnızca birkaç tırtıl var. Bt\'ye emek harcamamak da doğru bir karar.' : 'Tırtıllar açıkta ama Bt hazırlanmadı. Taneye girmek üzereler.', 'low'); }
  if (L.step === 4 && (L.btAt != null || !S.larvae.some(l => l.st === 'open'))) { L.step = 5; hideTip(); }
  if (L.step >= 3 && L.endAt == null && S.hatchAt == null && !S.larvae.some(l => l.st === 'egg' || l.st === 'open') && S.pi >= S.plan.length && !S.pests.length) L.endAt = S.gt + 4;
  if (L.endAt != null && S.gt >= L.endAt && S.state === 'play') {
    for (const l of S.larvae) if (l.st === 'in') { const rest = (20 - l.t) * 0.1; S.lossLarva = (S.lossLarva || 0) + rest; S.harvest -= rest; S.rowDmg[l.r] += rest; }
    S.state = 'win'; hideTip(); setTimeout(finishLevel, 600); SFX.win();
  }
}
function level3Tick() {
  const L = S.l3 || (S.l3 = { step: 0 }), kk = S.units.filter(u => u.k === 'kukurt');
  if (S.temp >= 32 && kk.some(u => u.off)) S.offHeat = (S.offHeat || 0) + 1 / 60;
  if (L.step === 0) { L.step = 1; S.tutPulse = cardRect(slotOf('kukurt')); showTip('Külleme gelen sıraya kükürt koy: önündeki 3 kareyi temizler.', 'low'); }
  if (L.step === 1 && kk.length) { L.step = 2; S.tutPulse = null; setTimeout(() => { if (S.l3 === L && L.step === 2) hideTip(); }, 3500); }
  if (L.step <= 2 && S.temp >= 32) { L.step = 3; showTip('32°C üstünde kükürt yaprağı yakar. Makineye dokunup kapat, gerekince aç.', 'low'); setTimeout(() => { if (S.l3 === L && L.step === 3) hideTip(); }, 7000); }
  if (L.step === 3 && S.temp >= 32 && kk.length && kk.some(u => u.off)) { L.step = 4; hideTip(); }
  if (L.step >= 3 && L.step < 5 && S.temp < 32) { L.step = 5; if (kk.some(u => u.off)) showTip('Hava serinledi. Kapalı kükürt makinelerine dokunup yeniden aç.', 'low'); }
  if (L.step === 5 && !kk.some(u => u.off) && tip.classList.contains('on')) { L.step = 6; hideTip(); }
}
// Pamuk bölümde bir kez koşar: mantara karışmaz, yalnızca böcek yer.
function tavukKos(r) { S.tavuk = { st: 'kos', r, x: 120 }; S.fx.push({ x: 260, y: rowY(r) - 10, t: 2, text: 'Pamuk yetişti!', c: '#e09a12' }); for (let i = 0; i < 4; i++) tone(620 + (i % 2) * 260, 0.07, 'square', 0.05, i * 0.09); }
const YAG_HIZ = 2.2; // yağmurda korumasız sırada mildiyö bu kat hızlı yayılır
// Bordo koruyucudur: yağmur başladığında bordosu olan sıraya mildiyö zayıf gelir.
function yagmurKorumasi(yagmur) {
  if (!yagmur) { S.koru = S.koru.map(() => false); if (S.pi > 1) S.risk = null; return; }
  S.koru = S.koru.map((_, r) => S.units.some(u => u.k === 'bordo' && u.r === r)); S.yagN = (S.yagN || 0) + 1; const rk = S.risk || [], ok = rk.filter(r => S.koru[r]).length;
  S.riskOk = (S.riskOk || 0) + ok; S.riskAll = (S.riskAll || 0) + rk.length; S.fx.push({ x: 480, y: R3 ? 92 : 118, t: 2.6, text: `Beklenen ${rk.length} sıranın ${ok} tanesi korundu`, c: ok === rk.length ? '#2f7a4c' : '#b0452f' });
}
function level4Tick() {
  const L = S.l4 || (S.l4 = { step: 0 }), bo = S.units.filter(u => u.k === 'bordo');
  if (L.step === 0 && S.risk) { L.step = 1; S.tutPulse = cardRect(slotOf('bordo')); showTip('Sağdaki damlaya dokun: o sıraya bordo kurulur. Üstündeki sayı yağmura kalan saniye.', 'low'); }
  if (L.step === 1 && (S.weather === 'yağmurlu' || (S.risk && S.risk.every(r => bo.some(u => u.r === r))))) { L.step = 2; hideTip(); }
}
function startNight(n) {
  S.nightOn = true; S.nightN = n; S.nightCount = 0; S.eggs = [0, 0, 0, 0, 0]; S.nightQ = [];
  const sex = Array.from({ length: n }, (_, i) => i % 2 === 0); for (let i = sex.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [sex[i], sex[j]] = [sex[j], sex[i]]; }
  for (let i = 0; i < n; i++) S.nightQ.push({ t: S.gt + 2 + i * (9 / n), male: sex[i] });
  S.banner = { text: 'Gece: güve uçuşu', sub: 'Tuzaklar erkek güveleri çeker ve sayar. Yumurtayı dişiler bırakır.', t: 0, fore: true, icon: 'gece', dur: 5 };
  tone(220, 0.6, 'sine', 0.08); tone(330, 0.8, 'sine', 0.05, 0.2);
}
function morning() {
  S.nightOn = false; const traps = S.units.filter(u => u.k === 'trap'), k = traps.length, per = k ? S.nightCount / k : null;
  const fi = S.flights.length, mine = S.larvae.filter(l => l.f === fi), delay = LEVELS[S.level].hatchDelay;
  mine.forEach(l => l.hatch = S.gt + delay + Math.random() * 6);
  S.flights.push({ n: S.nightN, k, count: S.nightCount, per, larvae: mine.length, bt: 0, bored: 0 }); S.hatchF = fi;
  traps.forEach(u => { u.last = u.caught; u.caught = 0; }); S.hatchAt = S.gt + delay;
  const pf = per == null ? '' : per.toFixed(1).replace('.', ',');
  const r1 = !k ? ['Gece uçuşu', 'Tuzak yok: uçuşun yoğunluğunu bilmiyorsun.'] : per >= THR ? ['Gece uçuşu', `Tuzak başına ${pf} erkek kelebek. Eşik ${THRs} aşıldı: yoğun uçuş.`] : ['Gece uçuşu', `Tuzak başına ${pf} erkek kelebek. Eşiğin (${THRs}) altında: hafif uçuş.`];
  const r2 = mine.length ? ['Salkım kontrolü', `${mine.length} yumurta görüyorsun. ~${delay} sn sonra tırtıl çıkacak.`] : ['Salkım kontrolü', 'Salkımlarda yumurta yok.'];
  S.banner = { t: 0, fore: true, icon: 'trap', dur: 7.5, text: 'Sabah kontrolü', rows: [r1, r2], hot: k && per >= THR };
  SFX.drum();
}
function larvaPos(l) { return { x: 76 + [-34, 14, 42][l.slot] + l.ox * 5, y: rowY(l.r) - 2 + l.oy * 14 }; }
function larvaDmg(l, a) { S.lossLarva = (S.lossLarva || 0) + a; S.harvest -= a; S.rowDmg[l.r] += a; l.acc += a; if (l.acc >= 1) { l.acc -= 1; const p = larvaPos(l); S.fx.push({ x: Math.max(60, p.x), y: p.y - 26, t: 1, text: '-1% hasat', c: '#b0452f' }); } }
function prepBt() {
  const cost = CARDS.find(c => c.k === 'bt').cost; if (S.btReady || S.btPrep != null) return false; if (S.emek < cost) { why(CARDS.find(c => c.k === 'bt')); return false; }
  S.emek -= cost; S.btPrep = BT_PREP; S.btPrepAt = S.gt; if (S.l1 && S.l1.prepAt == null) S.l1.prepAt = S.gt; S.sel = null;
  S.fx.push({ x: 120 + 4 * 75 + 35, y: R3 ? 92 : 112, t: 1.6, text: `Bt hazırlanıyor (${BT_PREP} sn)`, c: '#2f7a4c' }); SFX.plant(); return true;
}
function useBt() {
  if (!S.btReady) { SFX.no(); return; }
  if (!S.larvae.some(l => l.st === 'open')) { S.sel = null; SFX.no(); S.fx.push({ x: 230, y: Y0 + 60, t: 1.9, text: S.larvae.some(l => l.st === 'egg') || S.hatchAt != null ? 'Erken! Açıkta tırtıl yok, Bt bekliyor' : S.larvae.some(l => l.st === 'in') ? 'Tırtıllar taneye girmiş, Bt işlemez' : 'Açıkta tırtıl yok', c: '#b0452f' }); if (S.l1 && S.l1.earlyTry == null) S.l1.earlyTry = S.gt; return; }
  S.btReady = false; S.sel = null; S.btUsed++; S.btFx = 1.4; SFX.spray();
  let n = 0; for (const l of S.larvae) if (l.st === 'open') { l.st = 'dead'; n++; S.larvaKilled++; S.flights[l.f].bt++; const p = larvaPos(l); burst(p.x, p.y, 6, '#a3b25e'); }
  if (S.l1 && S.l1.btAt == null) S.l1.btAt = S.gt;
  const msg = n ? `Bt: ${n} tırtıl öldü` : (S.hatchAt != null || S.larvae.some(l => l.st === 'egg')) ? 'Erken! Tırtıllar henüz çıkmadı' : S.larvae.some(l => l.st === 'in') ? 'Geç! Tırtıllar taneye girdi' : 'Boşa gitti: tırtıl yok';
  S.fx.push({ x: 230, y: Y0 + 60, t: 1.9, text: msg, c: n ? '#2f7a4c' : '#b0452f' });
}
