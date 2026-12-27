# Açılışta eski (2B) çizim hiçbir karede görünmemeli: perde kalkmışsa 3B çizilmiş olmalı. Yavaş ağ ve bağlam kaybı dahil.
import asyncio, time, threading, http.server, functools
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if 'uc/' in self.path: time.sleep(1.5)
        super().do_GET()
IZ = "window.__iz=[];const f=()=>{const y=document.getElementById('yuk');if(y)window.__iz.push([y.classList.contains('on'),document.body.classList.contains('uc')]);requestAnimationFrame(f)};requestAnimationFrame(f);localStorage.setItem('bag.hkOff','true')"
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start(); u = f'http://localhost:{s.server_port}/'
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 844, 'height': 390}, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script(IZ); pg = await c.new_page()
        async def bak(ad):
            await pg.wait_for_function("()=>window.__b && window.__b.R3 && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(500)
            iz = await pg.evaluate('()=>window.__iz'); kotu = sum(1 for y, uc in iz if not y and not uc); print('PASS' if iz and not kotu else 'FAIL', ad, f'{len(iz)} kare, eski çizim görünen {kotu}')
        await pg.goto(u, wait_until='domcontentloaded'); await bak('ilk açılış')
        await pg.evaluate("()=>{ window.__iz=[]; document.getElementById('cv3').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); }"); await pg.wait_for_timeout(1500); await bak('grafik belleği kaybı')
        await pg.goto(u + '?2b', wait_until='domcontentloaded'); await pg.wait_for_timeout(800); print('PASS' if not await pg.is_visible('#yuk') else 'FAIL', 'çizgi görünümde perde takılmaz'); await b.close()
asyncio.run(main())
