# Damla kısayolu: dokununca o sıraya bordo; emek yetmezse nedeni yazar; geri sayım yağmura kadar iner.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for mod in ['?hepsi', '?hepsi&2b']:
            c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hikaye','0')")
            pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            def rep(ad, ok, x=''): print('PASS' if ok else 'FAIL', mod, ad, x, flush=True)
            await pg.goto(f'http://localhost:{s.server_port}/{mod}', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(500)
            await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; const B=window.__b; document.getElementById('ov').classList.remove('on'); B.newState(4); B.S.paused=false; for(let i=0;i<60*13;i++) B.update(1/60); B.S.tokens=[]; B.S.pests=[]; B.S.emek=100; B.S.banner=null; B.draw(); }")
            bx = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
            async def tap(r): q=await pg.evaluate("r=>window.__b.damlaYer(r,0)",r); await pg.touchscreen.tap(bx[0]+q['x']*bx[2], bx[1]+q['y']*bx[2]); await pg.evaluate("()=>window.__b.draw()")
            rk = await pg.evaluate("()=>[window.__b.S.risk, window.__b.yagmuraKalan(), innerWidth]"); rep('iki damla, geri sayım', len(rk[0])==2 and 45<rk[1]<60, rk)
            await pg.screenshot(path=OUT+f'/damla{len(mod)}_a.png'); await tap(rk[0][0]); u=await pg.evaluate("()=>window.__b.S.units.filter(u=>u.k==='bordo').map(u=>[u.c,u.r])"); rep('dokununca o sıraya bordo', len(u)==1 and u[0][1]==rk[0][0], u)
            await tap(rk[0][1]); n=await pg.evaluate("()=>[window.__b.S.units.length,window.__b.S.emek,window.__b.S.fx.filter(f=>f.why).map(f=>f.text)]"); rep('emek yetmezse nedeni yazar', n[0]==1 and n[1]==25 and len(n[2])==1, n); await pg.screenshot(path=OUT+f'/damla{len(mod)}_b.png')
            rep('sayfa hatası yok', not errs, errs[:2]); await c.close()
        await b.close()
asyncio.run(main())
