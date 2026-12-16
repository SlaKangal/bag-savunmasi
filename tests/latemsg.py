import asyncio
from playwright.async_api import async_playwright
JS = open('l1test.py').read().split('JS = """')[1].split('"""')[0]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); window.__btc=75; }")
        for s in range(1,25):
            r = await pg.evaluate(JS, ['T1', 23, s])
            if r['late']>0:
                await pg.wait_for_timeout(1500)
                print('tohum', s, 'kaçan', r['late']); print((await pg.inner_text('#card')).replace('\n',' | ')[:700]); break
        await b.close()
asyncio.run(main())
