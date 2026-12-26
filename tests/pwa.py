# PWA: manifest ve ikonlar yüklenir, servis çalışanı kurulur, ağ kesilince oyun yine açılır.
import asyncio, subprocess, time, json
from playwright.async_api import async_playwright
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8765', '-d', 'dist'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.8)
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
            await pg.click('#l1'); await pg.wait_for_timeout(300); pl = await pg.evaluate("()=>window.__b.S.level===1"); print('PASS' if pl else 'FAIL', 'çevrimdışı bölüm başladı')
            print('hatalar', errs); await b.close()
    finally: srv.terminate()
asyncio.run(main())
