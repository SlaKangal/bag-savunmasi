# Kısa seviyeler (5-1, 5-2, 5-3): kilit sırası, Sonraki, yıldızlar, tekrar oyna, eski oyuncunun kaydı.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        def rep(t, ok, x=''): print('PASS' if ok else 'FAIL', t, x, flush=True)
        async def ac(ek, q=''):
            c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort())
            await c.add_init_script("if(!localStorage.getItem('kur')){localStorage.setItem('kur','1');localStorage.setItem('bag.hkOff','true');for(const k of ['best1','best3','best','best4'])localStorage.setItem('bag.'+k,'2');" + ek + "}"); pg = await c.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); await pg.goto(f'http://localhost:{s.server_port}/{q}', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(500); return pg
        errs = []; pg = await ac(''); J = pg.evaluate; kil = lambda: J("()=>[...document.querySelectorAll('.alt')].map(e=>e.disabled)")
        await pg.screenshot(path=OUT+'/alt_harita.png'); await pg.tap('#l6'); await pg.wait_for_timeout(300); k = await kil(); rep('yalnız 5-1 açık', k == [False, True, True], k); await pg.screenshot(path=OUT+'/alt_sec.png')
        async def kazan(h=92): await J("h=>{const S=window.__b.S;S.harvest=h;S.state='win';window.__b.endScreen();}", h); await pg.wait_for_timeout(1500)
        await pg.tap('#alt1'); await pg.wait_for_timeout(300); r = await J("()=>[window.__b.S.level,window.__b.S.alt,window.__b.S.avail.includes('ag')]"); rep('5-1 başladı, ağ yok', r == [6, 1, False], r)
        await kazan(84); await pg.screenshot(path=OUT+'/alt_son.png'); await pg.tap('#again'); await pg.wait_for_timeout(200); rep('tekrar oyna 5-1', await J("()=>window.__b.S.alt===1&&window.__b.S.state==='play'")); await kazan(84)
        await pg.tap('#next'); await pg.wait_for_timeout(300); r = await J("()=>[window.__b.S.level,window.__b.S.alt,window.__b.S.kusSev.length]"); rep('Sonraki → 5-2, üç sıra seçili', r == [6, 2, 3], r)
        await kazan(); await pg.tap('#next'); await pg.wait_for_timeout(300); r = await J("()=>[window.__b.S.alt,window.__b.S.plan.length]"); rep('Sonraki → 5-3 (bölümün tamamı)', r[0] == 3 and r[1] > 40, r)
        await kazan(); await pg.tap('#menu'); await pg.wait_for_timeout(400); y = await J("()=>[localStorage.getItem('bag.best61'),localStorage.getItem('bag.best62'),localStorage.getItem('bag.best6')].join()"); rep('yıldızlar ayrı saklanır', y == '2,3,3', y); t = await pg.inner_text('.tot'); rep('toplam 16 / 21', '16 / 21' in t, t); await pg.screenshot(path=OUT+'/alt_harita2.png'); await pg.tap('#l6'); await pg.wait_for_timeout(200); rep('hepsi açık', not any(await kil())); await pg.screenshot(path=OUT+'/alt_sec2.png')
        pg = await ac("localStorage.setItem('bag.best6','2');", '?2b'); J = pg.evaluate; kil = lambda: J("()=>[...document.querySelectorAll('.alt')].map(e=>e.disabled)"); await pg.tap('#l6'); await pg.wait_for_timeout(200); k = await kil(); rep('5. bölümü önceden geçene hepsi açık', not any(k), k); await pg.screenshot(path=OUT+'/alt_2b.png')
        rep('sayfa hatası yok', not errs, errs[:3]); await b.close()
asyncio.run(main())
