// ================= SES =================
// Yol: efekt / ortam / müzik kanalları -> kompresör -> yumuşak sınırlayıcı -> çıkış. Ortam ve müzik 12-ortam.js'te.
let AC = null, muted = store.get('muted', false), SES = null;
function ac() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); sesYol(); } catch (e) {} }
  if (AC && AC.state !== 'running' && AC.state !== 'closed' && !document.hidden) try { const r = AC.resume(); if (r && r.catch) r.catch(() => {}); } catch (e) {} // iPhone aramadan sonra 'interrupted' da olabilir
  return AC;
}
// Sesin kendi rastgeleliği: Math.random'ı tüketip oyunun (ve sabit tohumlu testlerin) akışını değiştirmesin.
let sesT = (Date.now() % 2147483646) + 1;
const sesR = (a = 0, b = 1) => { sesT = sesT * 16807 % 2147483647; return a + (b - a) * (sesT - 1) / 2147483646; };
function sesYol() {
  if (SES && SES.ctx === AC) return SES;
  const gir = AC.createGain(), ko = AC.createDynamicsCompressor(), son = AC.createGain(), ws = AC.createWaveShaper(), kanal = v => { const k = AC.createGain(); k.gain.value = v; k.connect(gir); return k; };
  ko.threshold.value = -14; ko.knee.value = 10; ko.ratio.value = 5; ko.attack.value = 0.004; ko.release.value = 0.2; son.gain.value = 0.55; // tarayıcının eklediği telafi kazancını geri alır
  const eg = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1, a = Math.abs(x); eg[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.32 * Math.tanh((a - 0.6) / 0.32)); } ws.curve = eg; // çıkış hiçbir zaman 0,92'yi geçemez
  gir.connect(ko).connect(son).connect(ws).connect(AC.destination);
  const n = Math.floor(AC.sampleRate * 4), gur = AC.createBuffer(1, n, AC.sampleRate), c = gur.getChannelData(0); for (let i = 0; i < n; i++) c[i] = sesR(-1, 1);
  return SES = { ctx: AC, gir, gur, efekt: kanal(1), ortam: kanal(0), muzik: kanal(0), n: 0, on: 0, son: {} };
}
// Eşzamanlı ses sınırı: efektler (n) ve ortam/müzik (on) ayrı sayılır. Bağlam uyurken birikip topluca patlamasın diye sınır düşer.
const sesDolu = () => sesYol().n >= (AC.state === 'running' ? 48 : 12);
function sesTut(src, dug, k = 'n') { const s = SES; s[k]++; src.onended = () => { s[k]--; src.disconnect(); for (const d of dug) d.disconnect(); }; }
function tone(f, d, type, vol, when, f2) {
  if (muted || !ac() || sesDolu()) return; const t = AC.currentTime + (when || 0), o = AC.createOscillator(), gg = AC.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.01, d / 3)); gg.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(gg).connect(SES.efekt); sesTut(o, [gg]); o.start(t); o.stop(t + d + 0.05);
}
// Gürültü: tek ortak tampondan rastgele bir parça. f2: süzgeç kayması, atk: yumuşak giriş, q: darlık
function nz(d, vol, f, type, when, f2, atk, q) {
  if (muted || !ac() || sesDolu()) return; const t = AC.currentTime + (when || 0), s = AC.createBufferSource(), fl = AC.createBiquadFilter(), gg = AC.createGain();
  s.buffer = SES.gur; s.loop = true; fl.type = type || 'bandpass'; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d); if (q) fl.Q.value = q;
  if (atk) { gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(vol, t + atk); } else gg.gain.setValueAtTime(vol, t); gg.gain.linearRampToValueAtTime(0, t + d);
  s.connect(fl).connect(gg).connect(SES.efekt); sesTut(s, [fl, gg]); s.start(t, sesR(0, 3.5)); s.stop(t + d + 0.02);
}
// Çekme tel (Karplus-Strong): her perde bir kez hesaplanıp saklanır. Müzik ve sonuç ezgileri aynı sazı kullanır.
const TEL = {};
function telTampon(f) {
  const k = Math.round(f); if (TEL[k]) return TEL[k];
  const sr = 22050, N = Math.round(sr / f + 0.5), n = Math.floor(sr * clamp(500 / f, 1, 2.4)), b = AC.createBuffer(1, n, sr), c = b.getChannelData(0), h = new Float32Array(N), kay = Math.max(1, Math.round(N * 0.17)), g0 = Math.pow(0.001, 1 / (f * 2.4));
  let p = 0, tepe = 0; for (let i = 0; i < N; i++) { p += (sesR(-1, 1) - p) * 0.55; h[i] = p; } const ham = h.slice(); for (let i = 0; i < N; i++) h[i] = ham[i] - ham[(i + kay) % N]; // tezene yeri
  const ort = h.reduce((a, x) => a + x, 0) / N; for (let i = 0; i < N; i++) h[i] -= ort;
  for (let i = 0, j = 0; i < n; i++) { const q = (j + 1) % N, v = h[j]; h[j] = g0 * (0.5 * v + 0.5 * h[q]); j = q; c[i] = v * Math.min(1, (n - i) / (sr * 0.25), i / 20); tepe = Math.max(tepe, Math.abs(c[i])); }
  for (let i = 0; i < n; i++) c[i] /= tepe || 1;
  return TEL[k] = { b, r: f * (N - 0.5) / sr };
}
function telCal(f, vol, t, yol, k) { // çift tel: ikincisi biraz geç ve çok az tiz
  const tb = telTampon(f), gg = AC.createGain(); gg.gain.value = vol; gg.connect(yol);
  [[0, 0.9992], [0.011, 1.0012]].forEach(([g1, r], i) => { const s = AC.createBufferSource(); s.buffer = tb.b; s.playbackRate.value = tb.r * r; s.connect(gg); sesTut(s, i ? [gg] : [], k); s.start(t + g1); });
}
const tel = (f, vol, when) => { if (muted || !ac() || sesDolu()) return; telCal(f, vol, AC.currentTime + (when || 0), SES.efekt, 'n'); };
// Sık çalan efektler: aynı ses ms içinde yinelenmez, kalabalıkta önemli seslere yer bırakır.
const sik = (ad, ms) => { if (muted || !ac()) return false; const s = sesYol(), t = performance.now(); if (s.n > 26 || t - (s.son[ad] || -1e9) < ms) return false; s.son[ad] = t; return true; };
let topT = -1e9, topN = 0; // art arda toplamada perde yükselir
const SFX = {
  pick() { const t = performance.now(); topN = t - topT < 1100 ? Math.min(topN + 1, 5) : 0; topT = t; const f = 784 * [1, 1.122, 1.26, 1.498, 1.682, 2][topN]; tone(f, 0.09, 'triangle', 0.12); tone(f * 1.5, 0.2, 'triangle', 0.1, 0.06); tone(f * 3, 0.14, 'sine', 0.025, 0.07); },
  plant() { tone(170, 0.16, 'sine', 0.3, 0, 75); nz(0.06, 0.5, 780, 'bandpass', 0, 520, 0, 5); nz(0.16, 0.22, 900, 'lowpass', 0.03, 350); nz(0.14, 0.05, 3200, 'bandpass', 0.1, 4600, 0.05); tone(392, 0.09, 'triangle', 0.08, 0.02, 330); },
  shoot() { if (sik('shoot', 60)) tone(sesR(820, 940), 0.08, 'triangle', 0.045, 0, 560); },
  hit() { if (!sik('hit', 45)) return; tone(sesR(480, 560), 0.06, 'triangle', 0.07, 0, 240); nz(0.035, 0.08, 1900, 'bandpass', 0, 1200, 0, 2); },
  pop() { if (!sik('pop', 50)) return; tone(sesR(430, 520), 0.12, 'sine', 0.12, 0, 1150); nz(0.07, 0.1, 2300); },
  munch() { if (!sik('munch', 110)) return; const f = sesR(850, 1250); nz(0.05, 0.13, f, 'bandpass', 0, f * 0.6, 0.008, 1.5); nz(0.06, 0.09, f * 0.8, 'bandpass', 0.075, f * 0.5, 0.01, 1.5); },
  spray() { if (!sik('spray', 80)) return; nz(0.42, 0.13, 3200, 'highpass', 0, 5600, 0.05); nz(0.34, 0.07, 1700, 'bandpass', 0.02, 2600, 0.06); },
  trap() { if (!sik('trap', 50)) return; tone(1050, 0.05, 'sine', 0.08, 0, 820); tone(620, 0.11, 'sine', 0.08, 0.045, 480); nz(0.05, 0.1, 1400, 'bandpass', 0.04, 700, 0, 3); },
  boom() { nz(0.7, 0.5, 700, 'lowpass', 0, 160); tone(90, 0.5, 'sine', 0.35, 0, 40); nz(0.5, 0.05, 2600, 'bandpass', 0.08, 900, 0.1); },
  drum() { [0, 0.22, 0.33, 0.55].forEach((w, i) => { tone(i % 2 ? 190 : 100, 0.2, 'sine', 0.34, w, 58); nz(i % 2 ? 0.05 : 0.09, 0.22, i % 2 ? 2300 : 420, 'bandpass', w); }); tel(440, 0.12, 0.7); },
  harm() { tone(233, 0.26, 'triangle', 0.14, 0, 147); tone(247, 0.24, 'triangle', 0.08, 0.02, 156); nz(0.14, 0.14, 420, 'lowpass', 0, 180); },
  win() { [440, 494, 587, 659, 587, 740, 880].forEach((f, i) => { const w = [0, 0.13, 0.26, 0.42, 0.62, 0.76, 0.92][i]; tel(f, 0.19, w); tone(f * 2, 0.35, 'triangle', 0.045, w); }); [440, 659].forEach(f => tone(f, 1.1, 'triangle', 0.06, 0.94)); tone(110, 0.3, 'sine', 0.25, 0.92, 70); },
  lose() { [440, 392, 349, 294].forEach((f, i) => { tel(f, 0.18, i * 0.3); tone(f / 2, 0.5, 'triangle', 0.07, i * 0.3); }); tone(147, 1.1, 'triangle', 0.08, 1.2, 140); },
  no() { tone(196, 0.09, 'triangle', 0.13, 0, 165); tone(165, 0.12, 'triangle', 0.12, 0.09, 139); },
  // yeni sesler
  star(i) { const f = [659, 880, 1175][clamp(i | 0, 0, 2)]; tone(f, 0.5, 'triangle', 0.13); tone(f * 2, 0.4, 'sine', 0.05, 0.03); tone(f * 3.01, 0.22, 'sine', 0.025, 0.04); nz(0.12, 0.03, 6000, 'highpass', 0, 0, 0.02); if (i >= 2) [1319, 1760].forEach((q, j) => tone(q, 0.4, 'sine', 0.05, 0.12 + j * 0.09)); },
  basket() { [0, 0.06, 0.1, 0.17, 0.21].forEach((w, i) => { const f = sesR(300, 420) - i * 12; tone(f, 0.07, 'sine', 0.14 - i * 0.018, w, f * 0.55); nz(0.03, 0.09, 1100, 'bandpass', w, 700, 0, 3); }); nz(0.12, 0.05, 2100, 'bandpass', 0.24, 1500, 0.03, 6); },
  dawn() { [294, 440, 494, 659].forEach((f, i) => tel(f, 0.13, i * 0.24)); tone(440, 1.4, 'sine', 0.04, 0.5); [0, 0.13, 0.24].forEach((w, i) => tone(2700 + i * 260, 0.08, 'sine', 0.03, 1.15 + w, 3300 - i * 200)); },
  dusk() { [659, 523, 494, 440].forEach((f, i) => tel(f / 2, 0.14, i * 0.32)); tone(220, 1.6, 'sine', 0.06, 0.6, 208); },
  ready() { [0, 0.07, 0.13].forEach((w, i) => tone(380 + i * 90, 0.06, 'sine', 0.08, w, 760 + i * 120)); tone(988, 0.16, 'triangle', 0.1, 0.24); tone(1319, 0.34, 'triangle', 0.1, 0.36); },
  count() { tone(1400, 0.03, 'triangle', 0.045, 0, 1100); },
  kus() { if (!sik('kus', 300)) return; for (let i = 0; i < 6; i++) { const f = sesR(2300, 3400); tone(f, 0.07, 'sine', 0.035, i * 0.09 + sesR(0, 0.03), f * sesR(0.75, 1.3)); } },
  kanat() { if (!sik('kanat', 80)) return; for (let i = 0; i < 6; i++) nz(0.05, 0.12, 900 + i * 120, 'bandpass', i * 0.065, 500, 0.01, 1.5); tone(2600, 0.09, 'sine', 0.04, 0.05, 3300); },
  warn() { [0, 0.16, 0.42, 0.58].forEach((w, i) => tone(i % 2 ? 1047 : 784, 0.13, 'triangle', 0.12, w)); }
};
// Ses ayarları: 'efekt' eski `muted` değişkeninin tersidir (başka kod onu doğrudan okuyup yazar); diğer ikisi ayrı saklanır.
const sesKapali = { ortam: !!store.get('ortamOff', false), muzik: !!store.get('muzikOff', false) };
function sesAyar(k) { return k === 'efekt' ? !muted : k in sesKapali && !sesKapali[k]; }
function sesKur(k, on) {
  if (k === 'efekt') { muted = !on; store.set('muted', muted); } else if (k in sesKapali) { sesKapali[k] = !on; store.set(k + 'Off', !on); if (!on && SES) { const p = SES[k].gain, t = SES.ctx.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(0, t, 0.04); if (ORT) ORT.son[k] = 0; } }
}

// Titreşim (Android tarayıcılar; iPhone Safari desteklemez). Duraklatma menüsünden kapatılabilir.
let haptic = store.get('haptic', true);
const canBuzz = typeof navigator.vibrate === 'function';
function buzz(p) { if (haptic && canBuzz) try { navigator.vibrate(p); } catch (e) {} }
for (const [k, p] of Object.entries({ pick: 8, plant: 14, no: [18, 40, 18], boom: 45, win: [30, 60, 30, 60, 80], lose: 140 })) { const f = SFX[k]; SFX[k] = (...a) => { buzz(p); return f(...a); }; }
// Telefonda bölüm başlarken tam ekran ve yatay kilit (destekleyen tarayıcılarda)
const touchDev = matchMedia('(pointer: coarse)').matches;
const standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone;
function goFull() {
  if (!touchDev || standalone || window.top !== window || document.fullscreenElement || !document.fullscreenEnabled) return;
  try { document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => {}); } catch (e) {}
}
