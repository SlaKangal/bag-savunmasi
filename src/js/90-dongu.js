// ================= DÖNGÜ =================
let last = performance.now(), LOWFX = false, slowT = 0;
function loop(now) { const real = (now - last) / 1000, dt = Math.min(0.05, real); last = now; if (S && !S.paused && !document.hidden && real < 0.5) { slowT = real > 0.028 ? slowT + real : Math.max(0, slowT - real * 0.5); if (slowT > 3) { if (R3 && R3.lowRes()) { slowT = 0; view3 = ''; } else LOWFX = true; } } if (S && !S.paused) { if (S.state === 'play') update(dt); else { S.t += dt; for (const pa of S.parts) { pa.x += pa.vx * dt; pa.y += pa.vy * dt; pa.vy += 200 * dt; pa.life -= dt; } S.parts = S.parts.filter(p => p.life > 0); } } refit(); if (S) draw(); requestAnimationFrame(loop); }
newState(); S.paused = true; startScreen(); requestAnimationFrame(loop); start3D();
window.__b = { get R3() { return R3; }, get view3() { return view3; }, LEVELS, finishLevel, STORY, slotOf, get S() { return S; }, place: (c, r, k) => { S.sel = k; place({ c, r }); }, update, draw, useBt, prepBt, newState, CARDS, setBtLife: v => { BT_LIFE = v; }, get LOWFX() { return LOWFX; } };
// Çevrimdışı önbellek: yalnızca kendi adresinde (GitHub Pages gibi) çalışırken; Claude önizlemesinde ve dosyadan açınca kapalı.
// Kayıt bitince haritada "İnternetsiz oynamaya hazır" yazar; yazı ancak oyun dosyası gerçekten önbellekteyse çıkar.
if (swOk) {
  const check = async () => { await navigator.serviceWorker.ready; if (!await caches.match('./index.html')) throw 0; offState = 'hazir'; showOff(); };
  const fail = () => { if (offState !== 'hazir') { offState = 'hata'; showOff(); } };
  navigator.serviceWorker.register('sw.js').catch(fail); check().catch(fail); // kayıt güncellemesi ağda takılsa da eldeki kopya "hazır" sayılır
  try { navigator.storage.persist().catch(() => {}); } catch (e) {}
}
showOff();
}
