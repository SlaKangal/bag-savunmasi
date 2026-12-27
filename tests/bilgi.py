# Bilgi şeridi: karta, zararlıya, araca, asmaya, emeğe dokununca doğru açıklama; ilk karşılaşma etiketi; Bt ilk dokunuşta emek harcamaz; rehber.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/s'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hkOff','true')")
        pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        def rep(ad, ok, x=''): print('PASS' if ok else 'FAIL', ad, x, flush=True)
        await pg.goto(f'http://localhost:{s.server_port}/?hepsi', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && window.__b.R3 && !document.getElementById('yuk').classList.contains('on')", timeout=60000)
        await pg.click('#rehberAc'); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT + '/rehber_a.png'); n1 = await pg.locator('.rog').count(); await pg.click('#rZ'); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT + '/rehber_z.png'); n2 = await pg.locator('.rog').count(); await pg.click('#rKapat'); rep('rehber: 10 araç, 6 zararlı, haritaya döner', (n1, n2) == (10, 6) and await pg.is_visible('#l1'), (n1, n2))
        await pg.click('#l1'); await pg.wait_for_timeout(1500); await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; window.__b.S.tokens=[]; window.__b.S.emek=300; window.__b.S.pests=[]; document.getElementById('tip').classList.remove('on'); }")
        bx = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
        async def tap(q): await pg.touchscreen.tap(bx[0] + q['x'] * bx[2], bx[1] + q['y'] * bx[2]); await pg.evaluate("()=>window.__b.draw()"); return (await pg.inner_text('#bil')).replace('\n', ' ') if await pg.is_visible('#bil') else ''
        kart = lambda k: pg.evaluate("k=>({x:155+window.__b.slotOf(k)*75,y:50})", k)
        t = await tap(await kart('ladybug')); rep('kart: uğur böceği → yaprak biti', 'Yaprak biti' in t and 'Etkili' in t, t); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT + '/bilgi_kart.png')
        await pg.evaluate("()=>{ window.__b.S.sel=null; }"); await pg.evaluate("()=>window.__b.S.emek=20"); t = await tap(await kart('trap')); rep('emek yetmese de açıklama çıkar', 'Feromon' in t); await pg.evaluate("()=>window.__b.S.emek=300")
        t = await tap(await kart('bt')); r1 = await pg.evaluate("()=>[window.__b.S.emek, window.__b.S.btPrep]"); await tap(await kart('bt')); r2 = await pg.evaluate("()=>[window.__b.S.emek, window.__b.S.btPrep]"); rep('Bt: ilk dokunuş yalnızca anlatır, ikincisi hazırlar', 'Tırtıl' in t and r1[0] == 300 and r1[1] is None and r2[0] == 225 and r2[1] is not None, (r1, r2))
        await pg.evaluate("()=>{ const B=window.__b,S=B.S; S.sel=null; B.place(1,3,'ladybug'); S.pests=[{type:'aphid',r:1,x:640,y:200,hp:95,max:95,spd:16,ph:1,hit:0,eat:null}]; B.draw(); }"); await pg.screenshot(path=OUT + '/bilgi_ilk.png')
        rep('ilk karşılaşma bir kez kaydedildi', await pg.evaluate("()=>localStorage.getItem('bag.gor_aphid')") == 'true')
        t = await tap(await pg.evaluate("()=>window.__b.R3.proj(window.__b.R3.wx(640),.3,window.__b.R3.zRow(1))")); rep('zararlıya dokunma → çözüm', 'Yaprak biti' in t and 'Uğur böceği' in t, t); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT + '/bilgi_zararli.png')
        t = await tap(await pg.evaluate("()=>window.__b.R3.proj(3.5,.2,window.__b.R3.zRow(3))")); rep('kurulu araca dokunma', 'Uğur böceği evi' in t)
        t = await tap(await pg.evaluate("()=>window.__b.R3.proj(.8,.1,window.__b.R3.zRow(2))")); rep('asmaya dokunma', 'Asmaların' in t)
        t = await tap({'x': 60, 'y': 50}); rep('emek paneline dokunma', 'Emek' in t)
        n0 = await pg.evaluate("()=>window.__b.S.units.length"); await tap(await kart('trap')); await tap(await pg.evaluate("()=>window.__b.R3.proj(7.5,.12,window.__b.R3.zRow(4))")); rep('şerit dikmeyi engellemez (5. sıra) ve kapanır', await pg.evaluate("()=>window.__b.S.units.length") == n0 + 1 and not await pg.is_visible('#bil'))
        rep('sayfa hatası yok', not errs, errs[:3]); await b.close()
asyncio.run(main())
