import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width':667,'height':375}, device_scale_factor=2, is_mobile=True, has_touch=True)
        m = await ctx.new_page(); errs=[]; m.on('pageerror', lambda e: errs.append(str(e)))
        await m.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await m.wait_for_timeout(300)
        for i in range(5): await m.tap('#card .logo'); await m.wait_for_timeout(80)
        await m.wait_for_timeout(200)
        print(await m.evaluate("()=>[...document.querySelectorAll('.lv')].map(b=>b.id+':'+b.disabled)"), errs)
        await m.tap('#go'); await m.wait_for_timeout(300); print(await m.evaluate("()=>[window.__b.S.level, window.__b.S.state]"))
        await b.close()
asyncio.run(main())
