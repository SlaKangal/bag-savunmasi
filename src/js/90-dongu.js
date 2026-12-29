// ================= DÖNGÜ =================
// Dikey tutulan telefonda oyun bekler ve yan çevirme ekranı görünür.
let dikOk = store.get('dikOk', false); const dikMi = () => !dikOk && matchMedia('(orientation: portrait) and (pointer: coarse)').matches;
$('#dikTamam').onclick = () => { dikOk = true; document.body.classList.add('dikok'); }; if (dikOk) document.body.classList.add('dikok');
let last = performance.now(), LOWFX = false, slowT = 0, dtR = 0.016, fpsA = 60;
function loop(now) { const real = (now - last) / 1000, dt = Math.min(0.05, real); last = now; if (S && !S.paused && !document.hidden && real < 0.5) { slowT = real > 0.028 ? slowT + real : Math.max(0, slowT - real * 0.5); if (slowT > 3) { if (R3 && kaliteAyar() === 'oto' && R3.lowRes()) { slowT = 0; view3 = ''; } else LOWFX = true; } } if (S && !S.paused && !dikMi()) { if (S.state === 'play') update(dt); else { S.t += dt; for (const pa of S.parts) { pa.x += pa.vx * dt; pa.y += pa.vy * dt; pa.vy += 200 * dt; pa.life -= dt; } S.parts = S.parts.filter(p => p.life > 0); } } refit(); dtR = Math.min(real, 0.5); if (real < 0.5) fpsA += (1 / Math.max(real, 0.004) - fpsA) * 0.04; evre(dt); if (typeof ortamTick === 'function') ortamTick(dt); if (S) draw(); if (fpsShow) drawFps(); requestAnimationFrame(loop); }
newState(); S.paused = true; startScreen(); requestAnimationFrame(loop); start3D();
const fpsShow = /[?&]fps\b/.test(location.search);
function drawFps() { const i = R3 ? R3.info() : null; g.font = '700 12px system-ui'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(4, H - 22, 330, 18); g.fillStyle = '#fff'; g.fillText(`${Math.round(fpsA)} FPS · ${R3 ? '3B ' + R3.q + ' ×' + R3.pr.toFixed(2) + ' · ' + i.calls + ' çağrı · ' + Math.round(i.triangles / 1000) + 'b üçgen' : '2B'}`, 8, H - 9); }
window.__b = { get fps() { return fpsA; }, evre, get R3() { return R3; }, gunBolumu, gunKur, gelistir, gunPuan, gunMetin, endScreen, acikSiralar, ogreniyor, bozTopla, bozDokun, bozYer, duvarYer, duvarIs, BOZ, bozAc: r => { const i = duvarIs(r); if (i && S.emek >= i.b) { S.emek -= i.b; i.f(); S.duvN = (S.duvN || 0) + 1; return true; } return false; }, placeSec: (c, r) => place({ c, r }), damlaYer, yagmuraKalan, kusYer, kusDokun, agKur, spawn, rowY, get view3() { return view3; }, LEVELS, finishLevel, STORY, slotOf, get S() { return S; }, place: (c, r, k) => { S.sel = k; place({ c, r }); }, update, draw, useBt, prepBt, newState, CARDS, setBtLife: v => { BT_LIFE = v; }, get LOWFX() { return LOWFX; } };
// Çevrimdışı önbellek: yalnızca kendi adresinde (GitHub Pages gibi) çalışırken; Claude önizlemesinde ve dosyadan açınca kapalı.
// Kayıt bitince haritada "İnternetsiz oynamaya hazır" yazar; yazı ancak oyun dosyası gerçekten önbellekteyse çıkar.
if (swOk) {
  const check = async () => { await navigator.serviceWorker.ready; if (!await caches.match('./index.html')) throw 0; offState = 'hazir'; showOff(); };
  const fail = () => { if (offState !== 'hazir') { offState = 'hata'; showOff(); } };
  navigator.serviceWorker.register('sw.js').catch(fail); check().catch(fail); // kayıt güncellemesi ağda takılsa da eldeki kopya "hazır" sayılır
  // Sayfa eski sürümden açıldıysa, yenisi hazır olunca haritadayken kendiliğinden yenilenir (oyun ortasında asla).
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', async () => { if (await caches.has('bag-__SURUM__')) return; const t = setInterval(() => { if ($('#ov').classList.contains('hrt') && $('#ov').classList.contains('on')) { clearInterval(t); location.reload(); } }, 500); });
  try { navigator.storage.persist().catch(() => {}); } catch (e) {}
}
showOff();
}
