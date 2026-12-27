# Hikâye akışı: giriş sahnesi oyunu bekletir, kazanınca kapanış sahnesi ve son ekranda söz; ikinci kez gösterilmez.
import asyncio
from playwright.async_api import async_playwright
URL = 'file:///home/claude/bag-savunmasi/dist/index.html?hepsi'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 1280, 'height': 720}); await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(300)
        res = []
        for el, lv, n_in, n_out in [('l1', 1, 3, 2), ('l3', 3, 4, 2), ('go', 2, 4, 4), ('l4', 4, 3, 2), ('l6', 6, 4, 2)]:
            await pg.click('#' + el); await pg.wait_for_timeout(200)
            if lv == 6: await pg.click('#alt3'); await pg.wait_for_timeout(200)
            gt0 = await pg.evaluate("()=>window.__b.S.gt"); await pg.wait_for_timeout(700); gt1 = await pg.evaluate("()=>window.__b.S.gt")
            k = 0
            while await pg.is_visible('#stNext'): await pg.click('#stNext'); k += 1; await pg.wait_for_timeout(120)
            lvl = await pg.evaluate("()=>window.__b.S.level"); await pg.wait_for_timeout(500); gt2 = await pg.evaluate("()=>window.__b.S.gt")
            await pg.evaluate("()=>{ const S=window.__b.S; S.state='win'; if(!S.flights.length) S.flights.push({k:1,per:2,larvae:3,bt:3,bored:0}); window.__b.finishLevel(); }"); await pg.wait_for_timeout(200)
            ko = 0
            while await pg.is_visible('#stNext'): await pg.click('#stNext'); ko += 1; await pg.wait_for_timeout(120)
            q = await pg.is_visible('.quote'); await pg.screenshot(path=f'/tmp/s/son_{lv}.png')
            await pg.click('#again'); await pg.wait_for_timeout(200); again_story = await pg.is_visible('#stNext')
            ok = k == n_in and ko == n_out and gt1 == gt0 and (gt2 > gt1 or lv == 2) and lvl == lv and q and not again_story
            res.append(ok); print(('PASS' if ok else 'FAIL'), lv, f'giriş {k}/{n_in} satır, hikâyede saat {gt0:.2f}->{gt1:.2f}, sonra {gt2:.2f}, kapanış {ko}/{n_out}, söz {q}, tekrar oynayınca hikâye {again_story}')
            await pg.keyboard.press('p'); await pg.wait_for_timeout(100); await pg.click('#pMenu'); await pg.wait_for_timeout(200)
        # Geç tuşu tüm sahneyi atlar; "baştan göster" sıfırlar
        await pg.click('#rehberAc'); await pg.click('#storyAgain'); await pg.wait_for_timeout(200); await pg.click('#l1'); await pg.wait_for_timeout(200); await pg.click('#stSkip'); await pg.wait_for_timeout(200)
        sk = not await pg.is_visible('#ov.on'); print(('PASS' if sk else 'FAIL'), 'Geç ve baştan göster'); res.append(sk)
        # Sekme gizlenince duraklatma menüsü
        await pg.evaluate("()=>{ Object.defineProperty(document,'hidden',{configurable:true,get:()=>true}); document.dispatchEvent(new Event('visibilitychange')); }")
        pv = await pg.is_visible('#pResume'); print(('PASS' if pv else 'FAIL'), 'gizlenince duraklat'); res.append(pv)
        print('hatalar:', errs, '| sonuç', sum(res), '/', len(res)); await b.close()
asyncio.run(main())
