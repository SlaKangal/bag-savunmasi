// ================= 3B GÖRÜNTÜ =================
// R3 hazırsa bağ 3B çizilir, 2B tuval yalnızca arayüzü gösterir. Açılmazsa (eski cihaz, dosyadan açma) oyun 2B sürer.
let R3 = null; const want3 = () => store.get('gfx', '3b') !== '2b' && !/[?&]2b\b/.test(location.search);
const F3 = '"Inter","SF Pro Text",system-ui,sans-serif';
let view3 = '', seen3 = null;
// ---- kalite ve görünüm ayarı (duraklatma menüsü kullanır) ----
const kaliteAyar = () => store.get('kalite', 'oto');
function kaliteUygula() { if (!R3) return; const k = kaliteAyar(); R3.quality(k === 'oto' ? 'orta' : k); view3 = ''; slowT = 0; }
function kaliteKur(k) { store.set('kalite', k); kaliteUygula(); }
let busy3 = false, hata3 = '', deneme3 = 0;
async function gorunumKur(m) { // oyun durumu korunur, sayfa yenilenmez
  store.set('gfx', m); if (m === '2b') { if (R3) { R3 = null; $('#cv3').style.display = 'none'; document.body.classList.remove('uc'); for (const k in SPC) delete SPC[k]; } return; }
  if (R3 || busy3) return; if (old3) { R3 = old3; $('#cv3').style.display = ''; document.body.classList.add('uc'); for (const k in SPC) delete SPC[k]; view3 = ''; return; } await start3D();
}
let old3 = null;
// ---- günün evresi: yalnızca görüntü ve ses kullanır, kuralları etkilemez ----
function evre(dt) {
  if (!S || S.state === 'menu') return; let d = 0; for (let i = S.pi; i < S.plan.length; i++) if (S.plan[i].ev === 'night') { d = clamp(1 - (S.plan[i].t - S.gt - 1) / 13, 0, 1); break; }
  if (S.level === 1 && !S.flights.length && !S.nightOn) d = Math.max(d, 0.42); if (S.nightOn) d = 1;
  if (S.fl0 == null) S.fl0 = S.flights.length; if (S.flights.length > S.fl0) { S.fl0 = S.flights.length; S.dawnT = S.t; S.dusk = 0; }
  const w = S.dawnT != null ? clamp(1 - (S.t - S.dawnT - 7) / 12, 0, 1) : 0, k = Math.min(1, dt * 1.2); S.dawn = (S.dawn || 0) + (w - (S.dawn || 0)) * Math.min(1, dt * 3); S.dusk = S.dusk == null ? d : S.dusk + ((w > 0 ? 0 : d) - S.dusk) * k;
  // hasat kaybının nedeni: kısa etiket
  const lb = S.lossBy || {}, now = { 'yaprak biti': lb.aphid || 0, 'mildiyö': lb.mildew || 0, 'külleme': lb.kulleme || 0, 'güve': lb.moth || 0, 'tırtıl': S.lossLarva || 0, 'kükürt yanığı': S.lossBurn || 0 };
  if (!S.lsN) S.lsN = now; else { let bk = null, bv = 1.9; for (const k in now) if (now[k] - S.lsN[k] > bv) { bv = now[k] - S.lsN[k]; bk = k; } if (bk) { S.fx.push({ x: 800, y: R3 ? 92 : 121, t: 1.9, text: `−%${Math.round(bv)} hasat · ${bk}`, c: '#b0452f' }); S.lsN[bk] = now[bk]; } }
  if (S.btReady && !S.btSaid) { S.btSaid = true; if (SFX.ready) SFX.ready(); } if (!S.btReady) S.btSaid = false; if (S.flights.length && !S.dawnSaid) { S.dawnSaid = true; if (SFX.dawn) SFX.dawn(); }
  if (d > 0.55 && !S.duskSaid && !S.nightOn) { S.duskSaid = true; if (SFX.dusk) SFX.dusk(); } if (S.nightOn) S.duskSaid = false;
}
// Her karede arayüz tuvalinin yeri 3B kamerayla karşılaştırılır; kaydıysa kamera hemen yeniden hizalanır.
function sync3() { const r = cv.getBoundingClientRect(), w = $('#wrap').getBoundingClientRect(), k = [r.left, r.top, r.width, r.height, w.width, w.height].join(); if (k !== view3) { view3 = k; R3.resize({ left: r.left - w.left, top: r.top - w.top, width: r.width, height: r.height }, w.width, w.height); } }
let kayip3 = 0;
const perde = () => $('#yuk').classList.contains('on');
function yukle(on) { $('#yuk').classList.toggle('on', on); }
// Haritanın altında: sürüm ve gerçekten çalışan görünüm; 3B değilse tek dokunuşla açma.
function not3() { const e = $('#gor3'); if (!e) return; e.innerHTML = R3 ? '3B' : /^https?:$/.test(location.protocol) ? `<button class="lnk" id="ac3">${hata3 ? '3B açılamadı, yeniden dene' : '3B görünüme geç'}</button>` : 'Çizgi'; e.title = hata3; const b = $('#ac3'); if (b) b.onclick = async () => { deneme3 = 0; kayip3 = 0; await gorunumKur('3b'); not3(); }; }
async function start3D() {
  if (busy3) return; if (!want3() || !/^https?:$/.test(location.protocol)) { yukle(false); return; }
  busy3 = true; hata3 = ''; yukle(true); const bek = setTimeout(() => yukle(false), 20000); try {
    const m = await import(new URL('uc/sahne.js?v=__SAHNE__' + (deneme3 ? '&d=' + deneme3 : ''), location.href).href); await new Promise(ok => setTimeout(ok, 60)); const c = document.createElement('canvas'); c.id = 'cv3'; $('#wrap').prepend(c);
    const r3 = m.init(c, { W, H, X0, Y0, CW, CH, ROWS, COLS, larvaPos, rowY });
    R3 = old3 = r3; kaliteUygula(); R3.gelisim(topYildiz()); document.body.classList.add('uc'); for (const k in SPC) delete SPC[k];
    deneme3 = 0;
    // iPhone arka plandaki oyunun grafik belleğini geri alabiliyor: 2B'de kalmak yerine 3B yeniden kurulur.
    c.addEventListener('webglcontextlost', () => { if (old3 !== r3) return; if (R3) yukle(true); R3 = old3 = null; c.remove(); document.body.classList.remove('uc'); for (const k in SPC) delete SPC[k]; if (kayip3++ < 4) { const yine = () => { if (document.hidden) return; document.removeEventListener('visibilitychange', yine); setTimeout(() => start3D(), 300); }; document.addEventListener('visibilitychange', yine); yine(); } else { hata3 = 'grafik belleği yetmedi'; yukle(false); not3(); } });
  } catch (e) { console.warn('3B açılamadı, 2B sürüyor', e); const c = $('#cv3'); if (c) c.remove(); R3 = old3 = null; hata3 = String(e && e.message || e).slice(0, 120); deneme3++; if (deneme3 < 3) { busy3 = false; clearTimeout(bek); setTimeout(() => start3D(), 700); return; } }
  // Perde ancak ilk 3B kare gerçekten çizildikten sonra kalkar; eski çizim hiç görünmez.
  if (R3) { try { draw(); } catch (e) { console.warn(e); } await new Promise(ok => { let n = 0; const f = () => ++n > 2 ? ok() : requestAnimationFrame(f); requestAnimationFrame(f); setTimeout(ok, 1500); }); }
  clearTimeout(bek); busy3 = false; yukle(false); not3();
}
// Ekran noktasını oyun alanına çevirir: önce emek yaprakları, sonra zemin.
function pick3(p) {
  if (!R3 || !S) return p;
  let best = null, bd = 46; for (const tk of S.tokens) if (!tk.fly) { const q = R3.proj(...R3.tokP(tk)), d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = tk; } }
  if (best) return { x: best.x, y: best.y };
  return p.y < 74 ? p : R3.toField(p);
}
function draw3D(t) {
  const wt = S.weather === 'yağmurlu' ? 1 : S.weather === 'nemli' ? 0.5 : 0; S.wxv = S.wxv == null ? wt : S.wxv + (wt - S.wxv) * 0.03;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(DPR * SC, 0, 0, DPR * SC, 0, 0);
  if (seen3 !== S) { seen3 = S; if (S.state === 'play' && S.gt < 1) R3.intro(); }
  sync3(); R3.render(S, t, dtR);
  const P = (lx, ly, h) => R3.proj(R3.wx(lx), h || 0, R3.wz(ly));
  // can çubukları
  const bar = (q, f, w, c) => { g.fillStyle = 'rgba(10,12,10,.6)'; g.beginPath(); g.roundRect(q.x - w / 2, q.y, w, 5, 2.5); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(q.x - w / 2 + 1, q.y + 1, Math.max(0, (w - 2) * f), 3, 1.5); g.fill(); };
  for (const u of S.units) if (u.hp < u.max) { const f = clamp(u.hp / u.max, 0, 1); bar(R3.proj(R3.wx(u.x), 0, R3.zRow(u.r) + 0.5), f, 46, f > 0.4 ? '#9ad05a' : '#ff6a4d'); }
  for (const p of S.pests) if (p.hp < p.max && p.hp > 0 && p.type !== 'moth') bar(R3.proj(R3.wx(p.x), 0.72, R3.zRow(p.r)), clamp(p.hp / p.max, 0, 1), 34, '#ffb35c');
  if (S.risk) for (const r of S.risk) { const ok = S.weather === 'yağmurlu' ? S.koru[r] : S.units.some(u => u.k === 'bordo' && u.r === r), q = R3.proj(10.55, 0.35 + 0.06 * Math.sin(t * 3), R3.zRow(r)); g.fillStyle = 'rgba(32,44,35,.9)'; g.beginPath(); g.arc(q.x, q.y, 16, 0, 7); g.fill(); g.strokeStyle = ok ? '#a9d873' : '#7cc0f0'; g.lineWidth = 2.5; g.stroke(); if (ok) { g.lineWidth = 3.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(q.x - 6, q.y); g.lineTo(q.x - 1.5, q.y + 5); g.lineTo(q.x + 7, q.y - 5); g.stroke(); g.lineCap = 'butt'; } else { g.fillStyle = '#7cc0f0'; g.beginPath(); g.moveTo(q.x, q.y - 9); g.bezierCurveTo(q.x + 9, q.y + 2, q.x + 6, q.y + 9, q.x, q.y + 9); g.bezierCurveTo(q.x - 6, q.y + 9, q.x - 9, q.y + 2, q.x, q.y - 9); g.fill(); } }
  // açıktaki tırtıl halkaları
  for (const l of S.larvae) if (l.st === 'open') { const lp = larvaPos(l), q = R3.proj(...R3.vineP(lp.x, lp.y, l.r)); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, 14, 0, 7); g.stroke(); g.strokeStyle = `rgba(255,214,80,${0.75 + 0.25 * Math.sin(t * 8)})`; g.lineWidth = 3; g.beginPath(); g.arc(q.x, q.y, 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - l.t / 9)); g.stroke(); }
  if (S.sel === 'bt') { const a = R3.proj(-0.05, 0, 0.05), b = R3.proj(1.8, 0, 0.05), c = R3.proj(1.8, 0, R3.zMax - 0.05), d = R3.proj(-0.05, 0, R3.zMax - 0.05); g.beginPath(); g.moveTo(a.x, a.y); for (const q of [b, c, d]) g.lineTo(q.x, q.y); g.closePath(); g.fillStyle = 'rgba(120,230,160,.14)'; g.fill(); g.strokeStyle = 'rgba(150,240,180,.9)'; g.lineWidth = 2; g.stroke(); }
  for (const pa of S.parts) { const q = P(pa.x, pa.y + 20, 0.25); g.globalAlpha = clamp(pa.life * 1.6, 0, 0.85); g.fillStyle = pa.c; g.beginPath(); g.arc(q.x, q.y, pa.s * 0.6, 0, 7); g.fill(); } g.globalAlpha = 1;
  for (const tk of S.tokens) if (tk.fly) { if (tk.px == null) { const q = R3.proj(...R3.tokP(tk)); tk.px = q.x; tk.py = q.y; } tk.px += (60 - tk.px) * 0.13; tk.py += (38 - tk.py) * 0.13; g.drawImage(R3.thumbs.gold, tk.px - 20, tk.py - 20, 40, 40); }
  // tuzak sayacı: gece kaç erkek güve yakalandı
  if (S.nightA > 0.3 || S.dawn > 0.5) for (const u of S.units) if (u.k === 'trap') { const q = R3.proj(R3.wx(u.x), 1.28, R3.zRow(u.r)); g.font = `800 14px ${F3}`; const tx = String(S.nightOn ? u.caught : (u.last || 0)), w = 20 + g.measureText(tx).width; g.fillStyle = 'rgba(32,44,35,.88)'; g.beginPath(); g.roundRect(q.x - w / 2, q.y - 11, w, 20, 10); g.fill(); g.strokeStyle = 'rgba(214,170,255,.7)'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#e3c4ff'; g.beginPath(); g.arc(q.x - w / 2 + 9, q.y - 1, 3.4, 0, 7); g.fill(); g.fillStyle = '#fff4d8'; g.fillText(tx, q.x - w / 2 + 15, q.y + 4); }
  g.textAlign = 'center';
  for (const f of S.fx) { const q = f.y > 125 ? P(f.x, f.y + 34, 0.6) : f, a = clamp(f.t, 0, 1); g.globalAlpha = a; g.font = `700 16px ${F3}`; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = 'rgba(12,14,10,.75)'; const x = clamp(q.x, 90, W - 90), y = q.y - (1.2 - f.t) * 26; g.strokeText(f.text, x, y); g.fillStyle = FXC[f.c] || '#fff4d8'; g.fillText(f.text, x, y); } g.globalAlpha = 1; g.textAlign = 'left';
}
const FXC = { '#e09a12': '#ffd062', '#2f7a4c': '#a9f0c0', '#b0452f': '#ffa08a', '#c0571f': '#ffb17a', '#c79a00': '#ffe05c' };
// Kartlar ve paneller: 3B görüntüde koyu cam yüzey + gerçek sahneden alınmış resim
function glassPanel(x, y, w, h, r) { const k = g.getTransform().a; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8 * k; g.shadowOffsetY = 2 * k; g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = lg(x, y, x, y + h, ['rgba(44,58,46,.88)', 'rgba(26,36,29,.93)']); g.fill(); g.restore(); g.lineWidth = 1; g.strokeStyle = 'rgba(255,240,200,.3)'; g.beginPath(); g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r); g.stroke(); }
function cardBody3(c, i) {
  const r = cardRect(i), cx = r.x + r.w / 2; glassPanel(r.x, r.y, r.w, r.h, 9);
  g.save(); g.beginPath(); g.roundRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2, 8); g.clip(); g.fillStyle = rg(cx, r.y + 24, 4, 42, ['rgba(214,220,180,.42)', 'rgba(214,220,180,0)']); g.fillRect(r.x, r.y, r.w, r.h);
  g.drawImage(R3.thumbs[c.k], cx - 27, r.y - 4, 54, 54); g.fillStyle = 'rgba(12,14,10,.6)'; g.fillRect(r.x, r.y + r.h - 18, r.w, 18); g.restore();
  g.font = `700 13px ${F3}`; g.textAlign = 'center'; g.fillStyle = '#fff4d8'; if (c.k === 'kurek') g.fillText('Kaldır', cx, r.y + r.h - 5); else { g.drawImage(R3.thumbs.gold, cx - 24, r.y + r.h - 17, 16, 16); g.fillText(c.cost, cx + 7, r.y + r.h - 5); } g.textAlign = 'left';
}
