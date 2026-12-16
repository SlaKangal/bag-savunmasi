import asyncio, json, sys
from playwright.async_api import async_playwright
JS = open('l1test.py').read().split('JS = """')[1].split('"""')[0]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); window.__btc=75; }")
        seeds=list(range(1,25))
        for hd in [8,10,12]:
            await pg.evaluate(f"()=>{{ window.__hd={hd}; }}")
            line=f"tırtıl gecikmesi {hd} sn (yoğun uçuş, 24 tohum): "
            for strat in ['T2','T1','T0','BLIND2']:
                rs=[await pg.evaluate(JS,[strat,23,s]) for s in seeds]
                late=sum(1 for r in rs if r['late']>0); h=sum(r['h'] for r in rs)/len(rs)
                line+=f"{strat}: kaçıran {late}/24, ort. hasat {h:.1f} | "
            print(line)
        await b.close()
asyncio.run(main())
