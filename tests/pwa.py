# PWA: manifest ve ikonlar yüklenir, servis çalışanı kurulur, ağ kesilince oyun yine açılır.
import asyncio, time, os, threading, http.server, functools
from playwright.async_api import async_playwright
async def main():
    # Sunucu kipleri: ok = normal, asili = yanıt vermez (iPhone'daki askıda kalma), hata = 500
    st = {'m': 'ok'}
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
        def do_GET(self):
            if st['m'] == 'asili': time.sleep(12); return
            if st['m'] == 'hata': self.send_error(500); return
            super().do_GET()
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), functools.partial(H, directory='dist')); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            ctx = await b.new_context(viewport={'width': 740, 'height': 360}, is_mobile=True, has_touch=True)
            await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
            pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://localhost:8765/'); await pg.wait_for_timeout(500)
            man = await pg.evaluate("async()=>{const m=await (await fetch(document.querySelector('link[rel=manifest]').href)).json(); const ic=await Promise.all(m.icons.map(async i=>(await fetch(i.src)).status)); return {name:m.name, disp:m.display, ori:m.orientation, ic}}")
            ok1 = man['ic'] == [200, 200, 200] and man['disp'] == 'fullscreen'; print('PASS' if ok1 else 'FAIL', 'manifest', man)
            sw = await pg.evaluate("async()=>{ const r = await navigator.serviceWorker.ready; return !!r.active }"); print('PASS' if sw else 'FAIL', 'servis çalışanı etkin')
            await pg.wait_for_timeout(800); await ctx.set_offline(True); await pg.reload(); await pg.wait_for_timeout(800)
            off = await pg.evaluate("()=>!!document.querySelector('#l1') && typeof window.__b === 'object'"); print('PASS' if off else 'FAIL', 'ağ kesikken açıldı')
            try: await pg.wait_for_function("()=>window.__b.R3", timeout=40000); print('PASS çevrimdışı 3B görüntü açıldı')
            except Exception: print('FAIL çevrimdışı 3B görüntü açılmadı')
            await pg.click('#l1'); await pg.wait_for_timeout(300); pl = await pg.evaluate("()=>window.__b.S.level===1"); print('PASS' if pl else 'FAIL', 'çevrimdışı bölüm başladı')
            await ctx.set_offline(False)
            for m, ad in [('asili', 'ağ askıdayken açılış'), ('hata', 'sunucu hata verirken açılış')]:
                st['m'] = m; t0 = time.time(); await pg.goto('http://localhost:8765/', wait_until='domcontentloaded'); dt = time.time() - t0
                ok = await pg.evaluate("()=>typeof window.__b === 'object'"); print('PASS' if ok and dt < 5 else 'FAIL', ad, f'{dt:.1f} sn')
            st['m'] = 'ok'; await pg.goto('http://localhost:8765/'); await pg.wait_for_timeout(600)
            tx = await pg.inner_text('#offl'); print('PASS' if 'hazır' in tx else 'FAIL', 'hazır yazısı:', tx); await pg.screenshot(path='/tmp/s/off.png')
            print('hatalar', errs); await b.close()
    finally: srv.shutdown()
asyncio.run(main())
