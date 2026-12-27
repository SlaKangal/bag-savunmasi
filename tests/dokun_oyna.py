# Gerçek dokunuşla (kart → kare) baştan oynar: her dikme denemesinin sonucunu ve emek akışını yazar.
import asyncio, threading, http.server, functools, sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, service_workers='block'); await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
        await ctx.add_init_script("localStorage.setItem('bag.hkOff','true');localStorage.setItem('bag.dikOk','true')")
        pg = await ctx.new_page(); await pg.goto(f'http://localhost:{srv.server_port}/?hepsi', wait_until='domcontentloaded'); await pg.wait_for_function('()=>window.__b && window.__b.R3', timeout=60000)
        await pg.set_viewport_size({'width': 844, 'height': 390}); await pg.wait_for_timeout(1200)
        for lv, el, cards in [x for x in [(1, '#l1', ['trap', 'ladybug']), (3, '#l3', ['kompost', 'kompost', 'kukurt', 'ladybug'])] if len(sys.argv) < 2 or str(x[0]) == sys.argv[1]]:
            await pg.evaluate("()=>{ window.__raf=window.__raf||window.requestAnimationFrame; }")
            await pg.click(el); await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{ window.__adv=(s)=>{ const B=window.__b; for(let i=0;i<s*60&&B.S.state==='play';i++) B.update(1/60); B.draw(); } }")
            box = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
            tap = lambda x, y: pg.touchscreen.tap(box[0] + x * box[2], box[1] + y * box[2])
            n = 0
            for step in range(7):
                st = await pg.evaluate("()=>{ const B=window.__b,S=B.S; const tk=S.tokens.filter(t=>!t.fly&&t.y>=t.ty).map(t=>B.R3.proj(...B.R3.tokP(t))); return {e:S.emek,gt:Math.round(S.gt),tk,cd:S.cd,st:S.state,h:Math.round(S.harvest)}; }")
                if st['st'] != 'play': break
                for q in st['tk']: await tap(q['x'], q['y'])
                k = cards[min(n, len(cards) - 1)]; i = await pg.evaluate("k=>window.__b.slotOf(k)", k); c, r = (0, n) if k == 'kompost' else (5 if k == 'trap' else 1, n % 5)
                e0 = await pg.evaluate("()=>window.__b.S.emek"); await tap(155 + i * 75, 50); q = await pg.evaluate("([c,r])=>window.__b.R3.proj(2.5+c,.12,window.__b.R3.zRow(r))", [c, r]); await tap(q['x'], q['y'])
                ok = await pg.evaluate("([c,r])=>window.__b.S.units.some(u=>u.c===c&&u.r===r)", [c, r]); cost = {'trap': 25, 'ladybug': 100, 'kompost': 50, 'kukurt': 75}[k]
                print(f'bölüm {lv} t={st["gt"]} emek {e0} {k}({cost}):', 'DİKİLDİ' if ok else ('yetmedi' if e0 < cost else f'bekleme {st["cd"][k]:.0f} sn' if st['cd'][k] > 0 else 'HATA: emek var ama dikilmedi'), f'hasat {st["h"]}')
                if not ok and lv == 1 and step < 9: await pg.evaluate('()=>window.__b.draw()'); await pg.screenshot(path='/tmp/s/eksik.png')
                if ok: n += 1
                else: await pg.evaluate("()=>{window.__b.S.sel=null}")
                await pg.evaluate("()=>window.__adv(3)")
            await pg.evaluate("()=>{ window.__b.S.state='play'; }"); await pg.keyboard.press('p'); await pg.wait_for_timeout(200)
            if await pg.is_visible('#pMenu'): await pg.click('#pMenu')
            else: await pg.reload(); await pg.wait_for_function('()=>window.__b.R3', timeout=60000)
            await pg.wait_for_timeout(500)
        await b.close()
asyncio.run(main())
