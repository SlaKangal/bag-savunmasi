// ================= ORTAM SESİ VE MÜZİK =================
// ortamTick(dt) her karede çağrılır. Ses bağlamını kendisi asla açmaz: ilk dokunuştan sonra ac() açınca başlar.
let ORT = null, ortB = 0; const ORT_SINIR = 22; // aynı anda en çok bu kadar kısa ortam/müzik sesi
const hz = n => 440 * Math.pow(2, n / 12); // la'dan yarım ses uzaklığı
function ortamKur() {
  const s = sesYol(), hat = (yol, v) => { const k = AC.createGain(); k.gain.value = v; k.connect(yol); return k; };
  const suz = (tip, f, q, yol) => { const b = AC.createBiquadFilter(); b.type = tip; b.frequency.value = f; b.Q.value = q; b.connect(yol); return b; };
  const akis = (hiz, bas, ...yol) => { const k = AC.createBufferSource(); k.buffer = s.gur; k.loop = true; k.playbackRate.value = hiz; yol.forEach(y => k.connect(y)); k.start(0, bas); };
  const osc = (tip, f, yol) => { const o = AC.createOscillator(); o.type = tip; o.frequency.value = f; o.connect(yol); o.start(); };
  const yan = (p, yol) => { if (!AC.createStereoPanner) return yol; const k = AC.createStereoPanner(); k.pan.value = p; k.connect(yol); return k; };
  const o = { ctx: AC, w: null, son: {}, sira: { kus: 0, b0: 0, b1: 0, b2: 0, kanat: 0, damla: 0, nota: AC.currentTime + 2 }, ezgi: [], per: 7 };
  // sürekli yataklar: hepsi aynı gürültü tamponunu farklı hızlarda döndürür, tekrar kulağa gelmez
  o.ruzgar = hat(s.ortam, 0); o.ruzgarF = suz('bandpass', 420, 0.5, suz('lowpass', 1100, 0.3, o.ruzgar)); akis(0.61, 0, o.ruzgarF); akis(0.83, 1.7, o.ruzgarF);
  o.yagmur = hat(s.ortam, 0); const y2 = suz('lowpass', 5200, 0.3, o.yagmur), y1 = suz('highpass', 900, 0.3, y2); akis(1, 2.3, y1);
  o.cicada = hat(s.ortam, 0); const tit = hat(o.cicada, 0.5), l = hat(tit.gain, 0.5); osc('sine', 27, l); akis(0.93, 0.9, suz('bandpass', 4700, 9, tit));
  o.gerilim = hat(s.ortam, 0); const gs = suz('lowpass', 420, 0.4, o.gerilim); osc('triangle', 110, gs); osc('triangle', 110.7, gs); osc('triangle', 164.8, gs); osc('sine', 233.1, hat(gs, 0.25));
  o.yer = [-0.55, 0.05, 0.6].map(p => yan(p, s.ortam));
  // saz: hafif gövde tınısı ve kısa yankı
  o.saz = AC.createBiquadFilter(); o.saz.type = 'peaking'; o.saz.frequency.value = 620; o.saz.Q.value = 0.9; o.saz.gain.value = 4; o.saz.connect(s.muzik);
  const ge = AC.createDelay(1), don = hat(ge, 0.28); ge.delayTime.value = 0.31; o.saz.connect(ge); const gs2 = suz('lowpass', 1800, 0.3, don); ge.connect(gs2); ge.connect(hat(s.muzik, 0.22));
  return ORT = o;
}
const ortYer = () => SES.on < ORT_SINIR;
// Değer ancak kayda değer değişince yazılır; otomasyon listesi şişmez.
function ortYaz(ad, p, v, tc) { const e = ORT.son[ad]; if (e != null && Math.abs(e - v) < 0.004 * Math.max(Math.abs(e), 0.01)) return; ORT.son[ad] = v; p.setTargetAtTime(v, AC.currentTime, tc); }
// Tek osilatörlü ötüş. nota: [başlangıç, süre, f1, f2, ses]
function otus(nota, tip, yol) {
  if (!ortYer()) return; const t = AC.currentTime + 0.03, o = AC.createOscillator(), a = AC.createGain(); o.type = tip; a.gain.setValueAtTime(0, t); let son = 0;
  for (const [b, d, f1, f2, v] of nota) { o.frequency.setValueAtTime(f1, t + b); o.frequency.linearRampToValueAtTime(f2, t + b + d); a.gain.setValueAtTime(0, t + b); a.gain.linearRampToValueAtTime(v, t + b + d * 0.3); a.gain.linearRampToValueAtTime(0, t + b + d); son = b + d; }
  o.connect(a).connect(yol); sesTut(o, [a], 'on'); o.start(t); o.stop(t + son + 0.02);
}
function kus(v) {
  const tur = Math.floor(sesR(0, 5)), f = sesR(2300, 3400), n = [];
  if (tur === 0) for (let i = 0, k = Math.floor(sesR(2, 5)); i < k; i++) n.push([i * 0.19, 0.11, f * 1.15, f * 0.9, v]); // inen ıslık
  else if (tur === 1) for (let i = 0, k = Math.floor(sesR(6, 11)); i < k; i++) n.push([i * 0.062, 0.045, f, f * 1.12, v * (0.5 + i / k / 2)]); // tril
  else if (tur === 2) for (let i = 0, k = Math.floor(sesR(3, 6)); i < k; i++) n.push([i * 0.24, 0.1, f * (i % 2 ? 1.2 : 1), f * (i % 2 ? 1.12 : 1.06), v]); // iki sesli
  else if (tur === 3) n.push([0, 0.22, f * 0.8, f * 0.86, v * 0.8], [0.3, 0.09, f * 1.1, f * 1.3, v], [0.42, 0.16, f * 1.25, f * 0.85, v]); // cümle
  else for (let i = 0, t = 0; i < 6; i++) { const d = sesR(0.05, 0.12), q = f * sesR(0.8, 1.25); n.push([t, d, q, q * sesR(0.85, 1.2), v * sesR(0.5, 1)]); t += d + sesR(0.02, 0.07); } // cıvıltı
  otus(n, 'sine', ORT.yer[Math.floor(sesR(0, 3))]);
}
function bocek(i, v) { const f = [4150, 4480, 3850][i], k = [4, 3, 5][i], n = []; for (let j = 0; j < k; j++) n.push([j * 0.036, 0.024, f, f * 0.985, v * (0.6 + 0.4 * j / k)]); otus(n, 'sine', ORT.yer[[0, 2, 1][i]]); }
function kanat(v) { // gece güvesi: alçak, titrek kanat sesi
  if (!ortYer()) return; const t = AC.currentTime + 0.03, s = AC.createBufferSource(), fl = AC.createBiquadFilter(), a = AC.createGain(), k = Math.floor(sesR(8, 15)), ad = sesR(0.034, 0.044);
  s.buffer = SES.gur; s.loop = true; fl.type = 'bandpass'; fl.frequency.value = sesR(650, 1000); fl.Q.value = 1.1; a.gain.setValueAtTime(0, t);
  for (let i = 0; i < k; i++) { a.gain.linearRampToValueAtTime(v * Math.sin(Math.PI * (i + 0.7) / k), t + (i + 0.35) * ad); a.gain.linearRampToValueAtTime(0, t + (i + 0.95) * ad); }
  s.connect(fl).connect(a).connect(ORT.yer[Math.floor(sesR(0, 3))]); sesTut(s, [fl, a], 'on'); s.start(t, sesR(0, 3)); s.stop(t + k * ad + 0.03);
}
// Müzik: özgün, kuralla üretilir. Gündüz Hüseyni'ye (la si do re mi fa# sol), gece Uşşak'a (la si do re mi fa sol) 12 eşit sesle yaklaşır.
// Seyir: güçlü (5. derece) çevresinde açılır, gezinir, la'da karar verir. Usul ağır aksak: 2+2+3.
const DIZI = { gun: [0, 2, 3, 5, 7, 9, 10], gece: [0, 2, 3, 5, 7, 8, 10] };
const GIRIS = [[4, 5, 4], [4, 3, 4, 6], [2, 4, 5], [4, 6, 5, 4]], GEZI = [[3, 4, 2], [5, 4, 3], [2, 3, 1], [3, 2, 3, 4]], KARAR = [[2, 1, 0], [1, 2, 0], [3, 1, 0], [2, 1, -1, 0]];
function cumle(gece) {
  const sec = a => a[Math.floor(sesR(0, a.length))], dz = gece ? DIZI.gece : DIZI.gun, der = [...sec(GIRIS), ...(sesR() < (gece ? 0.35 : 0.7) ? sec(GEZI) : []), ...sec(KARAR)], br = gece ? 0.36 : 0.27, us = [2, 2, 3], q = []; let t = 0;
  const f = d => hz(dz[(d + 7) % 7] + (d < 0 ? -12 : 0) - 12);
  q.push([0, hz(gece ? -24 : -17), 0.5]); // dem teli
  der.forEach((d, i) => { const son = i === der.length - 1; if (!son && sesR() < 0.18) q.push([t - 0.07, f(d + 1), 0.35]); q.push([Math.max(0, t + sesR(-0.012, 0.012)), f(d), son ? 0.85 : sesR(0.6, 0.95)]); t += br * us[i % 3] * (sesR() < 0.15 ? 2 : 1); });
  q.push([t - br, hz(-24), 0.45]); q.forEach(n => { n[0] = Math.max(0, n[0]); }); q.sort((a, b) => a[0] - b[0]);
  return { q, sure: t };
}
function muzikTick(t, gece) {
  const o = ORT; if (!o.ezgi.length) { if (t < o.sira.nota) return; const c = cumle(gece > 0.5); o.ezgi = c.q.map(([b, f, v]) => [t + 0.15 + b, f, v]); o.sira.nota = t + c.sure + (gece > 0.5 ? sesR(9, 17) : sesR(6, 13)); }
  while (o.ezgi.length && o.ezgi[0][0] < t + 0.2) { const [b, f, v] = o.ezgi.shift(); if (b > t - 0.3 && ortYer()) telCal(f, v * 0.1, Math.max(t, b), o.saz, 'on'); } // geç kalan nota atlanır
}
const telSira = [440, 494, 587, 659, 740, 880, 392, 349, 294, 330, 262, 247, 220, 165, 110]; // teller karede bir tane önceden hesaplanır: kazanma ezgisinde takılma olmasın
function ortamTick(dt) {
  if (!AC || AC.state !== 'running' || !S) return;
  if (telSira.length) telTampon(telSira.shift());
  if (!ORT || ORT.ctx !== AC) { if (!sesAyar('ortam') && !sesAyar('muzik')) return; ortamKur(); }
  ortB += dt; if (ortB < 0.08 && ORT.w) return; const d = Math.min(ortB, 0.5), o = ORT, t = AC.currentTime, n = o.sira; ortB = 0;
  // hedef ağırlıklar: oyun durumundan oku, kendi içinde ~1,5 sn'de yumuşat
  const gece = clamp(S.nightA || 0, 0, 1), aks = clamp(S.dusk || 0, 0, 1) * (1 - gece), wx = S.wxv == null ? (S.weather === 'yağmurlu' ? 1 : 0) : S.wxv, h = { gece, aks, yag: clamp((wx - 0.5) * 2, 0, 1), sicak: S.weather === 'sıcak' || S.temp >= 32 ? 1 : 0 };
  if (!o.w) o.w = h; else for (const k in h) o.w[k] += (h[k] - o.w[k]) * (1 - Math.exp(-d / 1.5)); const w = o.w, gun = 1 - w.gece, kuru = 1 - w.yag;
  const kis = S.paused || document.body.classList.contains('ovon'), gizli = document.hidden, ses = (k, v) => gizli || !sesAyar(k) ? 0 : v;
  const oA = ses('ortam', kis ? 0.25 : 1), mA = ses('muzik', kis ? 0.4 : 1); ortYaz('ortam', SES.ortam.gain, oA, oA ? 0.35 : 0.05); ortYaz('muzik', SES.muzik.gain, mA, mA ? 0.35 : 0.05);
  if (gizli) return;
  if (oA) {
    const es = 0.65 + 0.25 * Math.sin(t * 0.23) + 0.15 * Math.sin(t * 0.61 + 1) + 0.08 * Math.sin(t * 1.37 + 2); // esinti
    ortYaz('rz', o.ruzgar.gain, es * (0.09 * gun * (1 - 0.45 * w.aks) + 0.05 * w.gece + 0.02 * w.yag), 0.3); ortYaz('rf', o.ruzgarF.frequency, 300 + 230 * es - 90 * w.gece, 0.3);
    ortYaz('yg', o.yagmur.gain, 0.042 * w.yag, 0.3); ortYaz('cc', o.cicada.gain, 0.09 * w.sicak * gun * kuru * (1 - 0.6 * w.aks) * clamp(0.6 + 0.6 * Math.sin(t * 0.31), 0, 1), 0.4);
    ortYaz('gr', o.gerilim.gain, 0.007 * w.gece * (0.8 + 0.2 * Math.sin(t * 0.4)), 0.6);
    if (t >= n.kus) { const cok = gun * (1 - 0.75 * w.aks) * (1 - 0.8 * w.yag) * (1 - 0.4 * w.sicak); if (n.kus && cok > 0.1 && sesR() < cok) kus(sesR(0.012, 0.03)); n.kus = t + sesR(1.6, 6); }
    const cir = Math.max(w.gece, w.aks * 0.4) * (1 - 0.75 * w.yag);
    for (let i = 0; i < 3; i++) if (t >= n['b' + i]) { if (cir > 0.08) bocek(i, 0.02 * cir * [1, 0.75, 0.5][i]); n['b' + i] = t + [0.62, 0.83, 1.9][i] * sesR(0.94, 1.08) + (sesR() < 0.07 ? sesR(1.5, 4) : 0); }
    if (t >= n.kanat) { const k = S.pests.filter(p => p.type === 'moth' && p.night).length; if (k) kanat(0.05 + 0.006 * Math.min(k, 5)); n.kanat = t + (k ? sesR(0.7, 2) / Math.sqrt(Math.min(k, 4)) : 0.5); }
    if (t >= n.damla) { if (w.yag > 0.2) { const f = sesR(900, 2100); otus([[0, 0.035, f, f * 1.35, 0.016 * w.yag]], 'sine', o.yer[Math.floor(sesR(0, 3))]); } n.damla = t + sesR(0.12, 0.6); }
  }
  if (mA && S.state !== 'win' && S.state !== 'lose') muzikTick(t, w.gece); else o.ezgi = [];
}
// Gizlenince kare döngüsü durur; sesi burada kısıp bağlamı uyuturuz (pil). Dönüşte ilk dokunuştaki ac() da uyandırır.
document.addEventListener('visibilitychange', () => {
  if (!AC || !SES || SES.ctx !== AC) return;
  if (!document.hidden) { ac(); return; }
  for (const k of ['ortam', 'muzik']) { SES[k].gain.cancelScheduledValues(AC.currentTime); SES[k].gain.setTargetAtTime(0, AC.currentTime, 0.03); if (ORT) ORT.son[k] = 0; }
  setTimeout(() => { if (document.hidden && AC && AC.state === 'running') try { const r = AC.suspend(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }, 250);
});
window.__ses = { ortamTick, sesAyar, sesKur, SFX, get AC() { return AC; }, set AC(v) { AC = v; }, get SES() { return SES; } }; // test kancası
