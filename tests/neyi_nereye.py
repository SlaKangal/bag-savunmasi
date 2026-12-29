# Neyi nereye: zararlı başında gereken araç, seçilince parlayan sıra, yanlış yerde neden, kürekle geri alma, öğrenince kaybolma.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for ad, q in [('3b', '?hepsi'), ('2b', '?hepsi&2b')]:
            c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hkOff','true');for(const k of ['aphid','kulleme','mildew'])localStorage.setItem('bag.gor_'+k,'true')")
            pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); J = pg.evaluate
            def rep(t, ok, x=''): print('PASS' if ok else 'FAIL', ad, t, x, flush=True)
            await pg.goto(f'http://localhost:{s.server_port}/{q}', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(500)
            await J("()=>{ window.requestAnimationFrame=()=>0; const B=window.__b; document.getElementById('ov').classList.remove('on'); document.body.classList.remove('ovon'); B.newState(3); const S=B.S; S.paused=false; S.emek=500; S.plan=[{t:999,type:'aphid',r:0}]; S.pi=0; S.tokens=[]; S.banner=null; B.spawn('kulleme',1); B.spawn('aphid',3); S.pests.forEach(p=>{p.x=620;}); S.weather='güneşli'; B.draw(); }")
            n = await J("()=>window.__b.acikSiralar().map(q=>[q.c,q.r])"); rep('gereken araç ve sıra', sorted(n) == [['kukurt', 1], ['ladybug', 3]], n); await pg.screenshot(path=f'{OUT}/ney_{ad}_a.png')
            await J("()=>{const B=window.__b;B.S.sel='kukurt';B.draw();}"); await pg.screenshot(path=f'{OUT}/ney_{ad}_b.png')
            r = await J("()=>{const B=window.__b,S=B.S;S.sel='ladybug';B.placeSec(2,1);const m=document.getElementById('bil').innerText;B.draw();return [S.emek,m]}"); rep('yanlış araç: nedeni yazar', 'küllemeye işlemez' in r[1] and 'Kükürt' in r[1], r); await pg.wait_for_timeout(400); await pg.screenshot(path=f'{OUT}/ney_{ad}_c.png')
            r = await J("()=>{const B=window.__b,S=B.S;S.sel='kurek';B.placeSec(2,1);B.update(1/60);return [S.emek,S.units.length]}"); rep('kürek 6 sn içinde emeği geri verir', r == [500, 0], r)
            r = await J("()=>{const B=window.__b,S=B.S;S.cd.ladybug=0;S.sel='ladybug';B.placeSec(2,3);S.t+=7;S.sel='kurek';const e=S.emek;B.placeSec(2,3);return [e,S.emek]}"); rep('6 sn sonra geri vermez', r[0] == r[1], r)
            r = await J("()=>{const B=window.__b,S=B.S,o=[];for(let i=0;i<4;i++){S.units=[];S.cd.kukurt=0;S.emek=500;S.sel='kukurt';B.placeSec(2,1);o.push(localStorage.getItem('bag.ogr_kulleme'));}return [o,B.ogreniyor('kulleme'),B.ogreniyor('mildew')]}"); rep('3 doğrudan sonra yardım çekilir', r == [['1', '2', '3', '3'], False, True], r)
            rep('sayfa hatası yok', not errs, errs[:3]); await c.close()
        await b.close()
asyncio.run(main())
