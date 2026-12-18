# Ekran görüntüleri: python3 tests/ekran.py <çıktı-klasörü>
import asyncio, sys
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/s'
URL = 'file:///home/claude/bag-savunmasi/dist/index.html?hepsi'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        await (await b.new_context()).route('**/*', lambda r: r.continue_())
        errs = []
        for name, vp, mob in [('pc', {'width': 1280, 'height': 720}, False), ('mob', {'width': 740, 'height': 360}, True)]:
            ctx = await b.new_context(viewport=vp, device_scale_factor=2 if mob else 1, is_mobile=mob, has_touch=mob)
            await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto(URL); await pg.wait_for_timeout(500); await pg.screenshot(path=f'{OUT}/{name}_harita.png')
            await pg.click('#l1'); await pg.wait_for_timeout(600); await pg.screenshot(path=f'{OUT}/{name}_l1a.png')
            for i in range(8):
                if not await pg.is_visible('#stNext'): break
                await pg.click('#stNext'); await pg.wait_for_timeout(300)
                if i == 2: await pg.screenshot(path=f'{OUT}/{name}_l1c.png')
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{OUT}/{name}_l1oyun.png')
            bb = await pg.eval_on_selector('#cv', 'e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width/960]}')
            await pg.mouse.click(bb[0] + 932*bb[2], bb[1] + 29*bb[2]); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}/{name}_duraklat.png')
            await pg.click('#pMenu'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}/{name}_harita2.png')
        print('hatalar:', errs); await b.close()
asyncio.run(main())
