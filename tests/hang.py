import asyncio, json, sys, re
from playwright.async_api import async_playwright
src = open('run_suite.py').read()
WIN = re.search(r'WIN = """(.*?)"""', src, re.S).group(1).replace("return [S.state, +S.harvest.toFixed(1), Math.round(S.gt)]; }", "return {st:S.state,h:+S.harvest.toFixed(1),gt:Math.round(S.gt),pi:S.pi,plan:S.plan.length,pests:S.pests.map(p=>[p.type,p.r,Math.round(p.x),p.night,p.eat?p.eat.k:null,p.hp]),larvae:S.larvae.map(l=>[l.st,l.hatch,l.f]),night:S.nightOn,nq:S.nightQ.length,hatchAt:S.hatchAt,units:S.units.map(u=>u.k+u.c+u.r)}; }")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page()
        for path in [sys.argv[1]]:
            for seed in [11, 12, 13, 14, 15, 16, 17, 18]:
                await pg.goto('file://'+path); await pg.wait_for_timeout(200)
                await pg.evaluate("(s0)=>{ document.getElementById('ov').classList.remove('on'); let s=s0; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__b.newState(2); window.__b.S.paused=false; }", seed)
                r = await pg.evaluate(WIN)
                print(seed, json.dumps(r, ensure_ascii=False)[:600] if r['st']=='play' else (r['st'], r['h'], r['gt']))
        await b.close()
asyncio.run(main())
