# Ekran dönmesi: dikey açılış → yatay, ve yerleşimin 'resize' olayından sonra oturması (iPhone). 3B kamera arayüzle hizalı kalmalı.
import asyncio, threading, http.server, functools, sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1, is_mobile=True, has_touch=True, service_workers='block'); await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
        pg = await ctx.new_page(); await pg.goto(f'http://localhost:{srv.server_port}/?hepsi', wait_until='domcontentloaded'); await pg.wait_for_function('()=>window.__b && window.__b.R3', timeout=60000)
        chk = """()=>{ const r=document.getElementById('cv').getBoundingClientRect(), c=document.getElementById('cv3').getBoundingClientRect(), v=window.__b.view3.split(',').map(Number); return [Math.abs(v[0]-r.left)<1&&Math.abs(v[1]-r.top)<1&&Math.abs(v[2]-r.width)<1, Math.abs(c.width-innerWidth)<1&&Math.abs(c.height-innerHeight)<1, r.width<=innerWidth&&r.height<=innerHeight, [r.left,r.top,r.width,r.height].map(Math.round)] }"""
        async def rep(ad): await pg.wait_for_timeout(5000); r = await pg.evaluate(chk); print('PASS' if all(r[:3]) else 'FAIL', ad, r)
        await rep('dikey açılış'); await pg.set_viewport_size({'width': 844, 'height': 390}); await rep('yataya dönüş')
        await pg.evaluate("()=>{ const w=document.getElementById('wrap'); w.style.bottom='auto'; w.style.height='844px'; dispatchEvent(new Event('resize')); setTimeout(()=>{ w.style.height=''; w.style.bottom=''; }, 400); }"); await rep('yerleşim olaydan sonra oturuyor')
        await pg.evaluate("()=>{ const w=document.getElementById('wrap'); w.style.paddingLeft=w.style.paddingRight='47px'; dispatchEvent(new Event('resize')); }"); await rep('çentik payı 47px')
        await pg.evaluate("()=>{ localStorage.setItem('bag.hkOff','true'); }"); await pg.click('#l1'); await pg.wait_for_timeout(2500); await pg.screenshot(path=(sys.argv[1] if len(sys.argv) > 1 else '/tmp/s') + '/donme.png'); await b.close()
asyncio.run(main())
