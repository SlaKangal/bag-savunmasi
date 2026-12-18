import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(400); await pg.screenshot(path='h_ilk.png')
        print('kilitli mi:', await pg.evaluate("()=>[...document.querySelectorAll('.lv')].map(b=>b.id+':'+b.disabled)"))
        await pg.evaluate("()=>{ localStorage.setItem('bag.best1','2'); localStorage.setItem('bag.best3','3'); }"); await pg.reload(); await pg.wait_for_timeout(400); await pg.screenshot(path='h_acik.png')
        print('sonra:', await pg.evaluate("()=>[...document.querySelectorAll('.lv')].map(b=>b.id+':'+b.disabled)"))
        ctx = await b.new_context(viewport={'width':667,'height':375}, device_scale_factor=2, is_mobile=True, has_touch=True)
        m = await ctx.new_page(); m.on('pageerror', lambda e: errs.append(str(e)))
        await m.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await m.wait_for_timeout(400); await m.screenshot(path='h_mobil.png')
        await m.tap('#l1'); await m.wait_for_timeout(300)
        await m.evaluate("()=>{ window.__forceN=23; const B=window.__b,S=B.S; for(let i=0;i<60*120 && S.state==='play';i++) B.update(1/60); }"); await m.wait_for_timeout(1500); await m.screenshot(path='h_mobil_son.png')
        print('son ekran butonları:', await m.evaluate("()=>[...document.querySelectorAll('#card .row button')].map(b=>b.id+'='+b.innerText)"))
        print(errs); await b.close()
asyncio.run(main())
