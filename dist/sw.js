// Çevrimdışı oynamak için önbellek. Sürüm derlemede değişir; yeni sürüm gelince eski önbellek silinir.
const V = 'bag-9f1c23857f', FONTS = 'bag-yazi';
const CORE = ['./', './index.html'];
const EXTRA = ['./uc/sahne.js?v=550b669b57', './uc/three.module.min.js', './uc/three.core.min.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon.png'];
const WAIT = 2500; // ağ bu sürede yanıt vermezse kayıtlı kopya açılır (iPhone'da istek askıda kalabiliyor)
const fresh = u => new Request(u, { cache: 'reload' });
self.addEventListener('install', e => {
  // Oyunun kendisi mutlaka kaydedilmeli; bir ikon inemezse kurulum bozulmasın.
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(fresh)).then(() => Promise.all(EXTRA.map(u => c.add(fresh(u)).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bag-') && k !== V && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// '?v=' taşıyan dosya yalnızca tam aynı sürümüyle eşleşir: yeni sayfa asla eski 3B dosyasını almaz.
const saved = r => caches.match(r, { ignoreSearch: !/[?&]v=/.test(r.url) }).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : undefined));
async function game(e) {
  const r = e.request, hit = await saved(r);
  if (hit && (self.navigator.onLine === false || /[?&]v=/.test(r.url))) return hit;
  const net = fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : r).then(res => { if (res.ok && !res.redirected) { const cp = res.clone(); e.waitUntil(caches.open(V).then(c => c.put(r, cp)).catch(() => {})); } return res; });
  if (!hit) return net;
  const late = new Promise(ok => setTimeout(() => ok(hit), WAIT));
  return Promise.race([net.then(res => res.ok ? res : hit, () => hit), late]);
}
async function font(e) {
  const r = e.request, hit = await caches.match(r); if (hit) return hit;
  try { const res = await fetch(r); const cp = res.clone(); e.waitUntil(caches.open(FONTS).then(c => c.put(r, cp)).catch(() => {})); return res; } catch (x) { return Response.error(); }
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) e.respondWith(game(e));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(font(e));
});
