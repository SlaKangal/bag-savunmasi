# Yaz sıcağı başlangıç emeği: insan gibi toplayan botla farklı başlangıçları karşılaştırır.
import asyncio, re
from playwright.async_api import async_playwright
src = open('tests/insan.py').read()
YAZ = re.search(r'YAZ = """(.*?)""".replace', src, re.S).group(1)
COLLECT = re.search(r'COLLECT = """(.*?)"""', src, re.S).group(1)
YAZ = YAZ.replace('COLLECT', COLLECT + " if (i%60===0){ es.push(S.emek); }")
YAZ = YAZ.replace("([seed, kr, tl])=>{", "([seed, kr, tl, e0])=>{ const es=[];").replace("B.newState(3);", "const L=B.LEVELS[3]; const old=L.emek; L.emek=e0; B.newState(3); L.emek=old;")
YAZ = YAZ.replace("e2:0}", "e2:0, max30:Math.max(...es.slice(0,30)), avg:Math.round(es.reduce((a,b)=>a+b,0)/es.length), at20:Math.round(es[20]||0), units20:0}")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); }")
        for e0 in [225, 200, 175, 150]:
            rs=[await pg.evaluate("("+YAZ+")",[sd,11,12,e0]) for sd in range(1,13)]
            print(f"başlangıç {e0}: {sum(r['st']=='win' for r in rs)}/12, ort %{sum(r['h'] for r in rs)/12:.1f}, ilk 30 sn en yüksek emek {sum(r['max30'] for r in rs)//12}, 20. sn emek {sum(r['at20'] for r in rs)//12}, oyun boyu ort emek {sum(r['avg'] for r in rs)//12}")
        await b.close()
asyncio.run(main())
