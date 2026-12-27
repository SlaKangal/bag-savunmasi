# Eski sürümü kurulu telefona yeni sürüm gelir: karışık dosya olmamalı, 3B açılmalı. Ayrıca grafik bağlamı kaybı ve dikey ekran.
# python3 tests/guncelleme.py <eski-dist-klasörü>
import asyncio, os, sys, time, threading, http.server, urllib.parse
from playwright.async_api import async_playwright
st = {'d': sys.argv[1], 'yavas': 0}
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def translate_path(self, p): return os.path.join(os.path.abspath(st['d']), urllib.parse.urlparse(p).path.lstrip('/') or 'index.html')
    def do_GET(self):
        if st['yavas'] and ('sahne' in self.path or self.path == '/'): time.sleep(st['yavas'])
        super().do_GET()
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); s.daemon_threads = True; threading.Thread(target=s.serve_forever, daemon=True).start(); url = f'http://localhost:{s.server_port}/'
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        def rep(ad, ok, x=''): print('PASS' if ok else 'FAIL', ad, x, flush=True)
        for ad, yv in [('hızlı ağ', 0), ('yavaş ağ', 4)]:
            st.update(d=sys.argv[1], yavas=0); c = await b.new_context(viewport={'width': 844, 'height': 390}, is_mobile=True, has_touch=True); await c.route(lambda u: 'google' in u, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hkOff','true')")
            pg = await c.new_page(); await pg.goto(url, wait_until='domcontentloaded'); await pg.evaluate("()=>navigator.serviceWorker.ready.then(()=>1)"); await pg.wait_for_timeout(2500)
            st.update(d='dist', yavas=yv); await pg.close(); pg = await c.new_page(); await pg.goto(url, wait_until='domcontentloaded')
            if yv: await pg.wait_for_timeout(16000); await pg.close(); pg = await c.new_page(); await pg.goto(url, wait_until='domcontentloaded')  # ilk açılış eski sayfa olabilir; ikinci açılış yeni olmalı
            t0 = time.time(); ok = False
            while time.time() - t0 < 50 and not ok:
                await pg.wait_for_timeout(1000)
                try: ok = await pg.evaluate("()=>!!(window.__b && window.__b.R3 && document.querySelector('.srm'))")
                except Exception: pass
            rep(f'eskiden yeniye geçiş, {ad}: yeni sürüm 3B açıldı', ok, f'{time.time()-t0:.0f} sn'); 
            if not yv: await c.close()
        await pg.click('#l1'); await pg.wait_for_timeout(800); u0 = await pg.evaluate("()=>{ const B=window.__b; B.S.emek=500; B.place(3,2,'trap'); return B.S.units.length; }")
        await pg.evaluate("()=>{ window.__c0=document.getElementById('cv3'); window.__c0.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); }"); await pg.wait_for_timeout(300)
        try: await pg.wait_for_function("()=>window.__b.R3 && document.getElementById('cv3')!==window.__c0", timeout=30000); ok = await pg.evaluate("()=>window.__b.S.units.length") == u0
        except Exception: ok = False
        rep('grafik belleği geri alınınca 3B kendini kurdu, oyun korundu', ok)
        await pg.set_viewport_size({'width': 390, 'height': 844}); await pg.wait_for_timeout(1200); g0 = await pg.evaluate("()=>window.__b.S.gt"); await pg.wait_for_timeout(1500)
        rep('dikeyde çevir ekranı görünür ve oyun bekler', await pg.is_visible('#dikTamam') and await pg.evaluate("()=>window.__b.S.gt") == g0); await pg.screenshot(path='/tmp/s/dik.png')
        await pg.set_viewport_size({'width': 844, 'height': 390}); await pg.wait_for_timeout(2500); rep('yatayda oyun sürer', not await pg.is_visible('#dikTamam') and await pg.evaluate("()=>window.__b.S.gt") > g0)
        await pg.keyboard.press('p'); await pg.wait_for_timeout(300); await pg.click('#pMenu'); await pg.wait_for_timeout(1500); print(await pg.inner_text('.mapft')); await pg.screenshot(path='/tmp/s/harita_alt.png'); await b.close()
asyncio.run(main())
