import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append('c:'+m.text))
        await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        print(await pg.evaluate("()=>{ try { window.__b.newState(3); const S=window.__b.S; return [S.state, S.level, S.plan.length, S.paused, S.avail]; } catch(e) { return 'HATA '+e.stack; } }"))
        await pg.click('#l3') if False else None
        print(errs[:5]); await b.close()
asyncio.run(main())
