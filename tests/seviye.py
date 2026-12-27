# Seviye akışı: kilit, numara, bitirince haritada kilidin açılması (bir kez), Sonraki düğmesi.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort())
        await c.add_init_script("localStorage.setItem('bag.hkOff','true')"); pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); J = pg.evaluate
        def rep(t, ok, x=''): print('PASS' if ok else 'FAIL', t, x, flush=True)
        kil = lambda: J("()=>[...document.querySelectorAll('.lv')].map(e=>e.disabled)")
        await pg.goto(f'http://localhost:{s.server_port}/?2b', wait_until='domcontentloaded'); await pg.wait_for_timeout(700); k = await kil(); rep('yalnız 1. bölüm açık', k == [False, True, True, True, True], k); rep('ilk açılışta kilit animasyonu yok', await pg.locator('.yeniac').count() == 0); await pg.screenshot(path=OUT+'/sev_ilk.png')
        async def kazan(): await J("()=>{const S=window.__b.S;S.harvest=92;S.state='win';window.__b.endScreen();}"); await pg.wait_for_timeout(1300)
        sira = [1, 3, 2, 4, 6]; el = ['l1', 'l3', 'go', 'l4', 'l6']
        for n in range(4):
            await pg.tap('#' + el[n]); await pg.wait_for_timeout(250); lv = await J("()=>window.__b.S.level"); await kazan()
            if n == 0: await pg.screenshot(path=OUT+'/sev_son.png')
            await pg.tap('#next'); await pg.wait_for_timeout(120)
            if n == 0: await pg.wait_for_timeout(560); await pg.screenshot(path=OUT+'/sev_aciliyor.png')
            y = await J("()=>[...document.querySelectorAll('.yeniac')].map(e=>e.id)"); k = await kil(); rep(f'{n+1} bitince {n+2} haritada açılıyor', lv == sira[n] and y == [el[n+1]] and k == [i > n+1 for i in range(5)], [lv, y, k]); await pg.wait_for_timeout(1900)
            if n == 0: await pg.screenshot(path=OUT+'/sev_acildi.png')
        await pg.reload(); await pg.wait_for_timeout(700); rep('animasyon tekrar etmez', await pg.locator('.yeniac').count() == 0); await pg.screenshot(path=OUT+'/sev_hepsi.png')
        await pg.tap('#l1'); await pg.wait_for_timeout(200); await kazan(); await pg.tap('#next'); await pg.wait_for_timeout(300); rep('açık bölümde Sonraki doğrudan başlatır', await J("()=>window.__b.S.level===3&&!document.getElementById('ov').classList.contains('on')"))
        rep('sayfa hatası yok', not errs, errs[:3]); await b.close()
asyncio.run(main())
