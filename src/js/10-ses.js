// ================= SES =================
let AC = null, muted = store.get('muted', false);
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
function tone(f, d, type, vol, when, f2) { if (muted || !ac()) return; const t = AC.currentTime + (when || 0), o = AC.createOscillator(), gg = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(vol, t + 0.01); gg.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(gg).connect(AC.destination); o.start(t); o.stop(t + d + 0.05); }
function nz(d, vol, f, type, when) { if (muted || !ac()) return; const t = AC.currentTime + (when || 0), n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = AC.createBufferSource(); s.buffer = b; const fl = AC.createBiquadFilter(); fl.type = type || 'bandpass'; fl.frequency.value = f; const gg = AC.createGain(); gg.gain.value = vol; s.connect(fl).connect(gg).connect(AC.destination); s.start(t); }
const SFX = {
  pick() { tone(880, 0.07, 'triangle', 0.12); tone(1320, 0.12, 'triangle', 0.1, 0.06); },
  plant() { tone(160, 0.15, 'sine', 0.3, 0, 80); nz(0.12, 0.25, 500, 'lowpass'); tone(660, 0.1, 'triangle', 0.08, 0.08); },
  shoot() { tone(900, 0.08, 'triangle', 0.05, 0, 600); },
  hit() { tone(300, 0.06, 'square', 0.04, 0, 200); },
  pop() { tone(500, 0.12, 'sine', 0.12, 0, 1200); nz(0.08, 0.15, 2500); },
  munch() { nz(0.06, 0.12, 900); },
  spray() { nz(0.35, 0.18, 4200, 'highpass'); },
  trap() { tone(1200, 0.05, 'sine', 0.08); tone(700, 0.1, 'sine', 0.06, 0.04); },
  boom() { nz(0.7, 0.5, 600, 'lowpass'); tone(90, 0.5, 'sine', 0.35, 0, 40); },
  drum() { [0, 0.22, 0.33, 0.55].forEach((w, i) => { tone(i % 2 ? 180 : 95, 0.18, 'sine', 0.35, w, 60); nz(0.08, 0.25, i % 2 ? 2500 : 400, 'bandpass', w); }); tone(660, 0.5, 'sawtooth', 0.04, 0.7, 700); },
  harm() { tone(220, 0.25, 'sawtooth', 0.08, 0, 140); },
  win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.3, 'triangle', 0.13, i * 0.11)); },
  lose() { [392, 349, 311, 262].forEach((f, i) => tone(f, 0.45, 'triangle', 0.12, i * 0.25)); },
  no() { tone(200, 0.12, 'square', 0.06); }
};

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
