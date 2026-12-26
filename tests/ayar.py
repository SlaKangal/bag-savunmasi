# Ayarlar: gerçek menüden kalite ve görünüm değişimi, oyun durumu korunur; hızlı çift dokunma; arka plana gidip dönme.
import asyncio, threading, http.server, functools
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 844, 'height': 390}, is_mobile=True, has_touch=True, service_workers='block'); await ctx.route(lambda u: 'google' in u, lambda r: r.abort()); await ctx.add_init_script("localStorage.setItem('bag.hkOff','true')")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        def rep(ad, ok, x=''): print('PASS' if ok else 'FAIL', ad, x, flush=True)
        await pg.goto(f'http://localhost:{srv.server_port}/?hepsi', wait_until='domcontentloaded'); await pg.wait_for_function('()=>window.__b && window.__b.R3', timeout=60000)
        await pg.click('#l3'); await pg.wait_for_timeout(1500); await pg.evaluate("()=>{ const B=window.__b; B.S.emek=600; B.place(0,2,'kompost'); B.S.cd.kompost=0; B.place(0,3,'kompost'); }")
        st = "()=>{ const S=window.__b.S; return [S.units.length, S.level, S.state] }"; s0 = await pg.evaluate(st)
        await pg.evaluate("()=>{ Object.defineProperty(document,'hidden',{configurable:true,get:()=>true}); document.dispatchEvent(new Event('visibilitychange')); }"); await pg.wait_for_timeout(300)
        g0 = await pg.evaluate("()=>window.__b.S.gt"); await pg.evaluate("()=>{ Object.defineProperty(document,'hidden',{configurable:true,get:()=>false}); document.dispatchEvent(new Event('visibilitychange')); }"); await pg.wait_for_timeout(900)
        rep('arka planda duraklar, dönünce menüde bekler', await pg.is_visible('#pResume') and await pg.evaluate("()=>window.__b.S.gt") == g0)
        for ad, q, pr in [('Düşük', 'dusuk', 1), ('Yüksek', 'yuksek', None), ('Orta', 'orta', None), ('Otomatik', 'orta', None)]:
            await pg.click(f'#pKalite >> text={ad}'); await pg.wait_for_timeout(400); rep('kalite ' + ad, await pg.evaluate('()=>window.__b.R3.q') == q, await pg.evaluate('()=>[window.__b.R3.info().triangles, localStorage.getItem("bag.kalite")]'))
        await pg.click('#pGfx'); await pg.wait_for_timeout(900); rep('çizgiye geçiş, oyun korunur', (await pg.evaluate('()=>window.__b.R3')) is None and await pg.evaluate(st) == s0)
        await pg.click('#pGfx'); await pg.wait_for_timeout(1500); rep('3B\'ye dönüş, oyun korunur', bool(await pg.evaluate('()=>!!window.__b.R3')) and await pg.evaluate(st) == s0)
        await pg.click('#pResume'); await pg.wait_for_timeout(1500); rep('devam edince saat ilerler', await pg.evaluate("()=>window.__b.S.gt") > g0)
        await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; const S=window.__b.S; S.emek=1000; for(const k in S.cd) S.cd[k]=0; }")
        bx = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}"); n0 = (await pg.evaluate(st))[0]; e0 = await pg.evaluate("()=>window.__b.S.emek")
        q = await pg.evaluate("()=>window.__b.R3.proj(6.5,.12,window.__b.R3.zRow(4))"); i = await pg.evaluate("()=>window.__b.slotOf('kukurt')")
        await pg.touchscreen.tap(bx[0] + (155 + i * 75) * bx[2], bx[1] + 50 * bx[2])
        for _ in range(3): await pg.touchscreen.tap(bx[0] + q['x'] * bx[2], bx[1] + q['y'] * bx[2])
        rep('hızlı üç dokunma tek kez diker', (await pg.evaluate(st))[0] == n0 + 1 and await pg.evaluate("()=>window.__b.S.emek") == e0 - 75)
        rep('konsol hatası yok', not errs, errs[:3]); await b.close()
asyncio.run(main())
