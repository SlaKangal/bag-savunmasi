# Eski ve yeni sürümü aynı tohum ve aynı bot hamleleriyle oynatıp sonuçları karşılaştırır.
import asyncio, json, sys
from playwright.async_api import async_playwright
JS = """([level, seed, force])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__forceN=force;
  const B=window.__b; B.newState(level); const S=B.S; S.paused=false; S.tut=99; const plan=JSON.stringify(S.plan);
  const want=level===1?[['trap',3,2],['ladybug',1,1],['ladybug',1,3]]:[['kompost',0,0],['kompost',0,2],['ladybug',1,2],['trap',3,2],['kompost',0,4],['ladybug',1,1],['ladybug',1,3],['bordo',2,2],['bordo',2,1],['bordo',2,3],['ladybug',1,0],['ladybug',1,4],['trap',3,0]];
  const cost={kompost:50,ladybug:100,trap:25,bordo:75};
  for (let i=0;i<60*400 && S.state==='play';i++){ B.update(1/60); for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;}
    const k=S.units.filter(u=>u.k==='trap').length; if (S.nightOn && k && S.nightCount/k>=1.5 && !S.btReady && S.btPrep==null) B.prepBt();
    if (S.btReady && S.larvae.some(l=>l.st==='open') && !S.larvae.some(l=>l.st==='egg'&&l.hatch!=null)) B.useBt();
    for (const [kk,c,r] of want) { if (S.units.some(u=>u.c===c&&u.r===r)) continue; if (S.emek>=cost[kk] && S.cd[kk]<=0) B.place(c,r,kk); break; } }
  return {plan, st:S.state, gt:+S.gt.toFixed(3), h:+S.harvest.toFixed(4), emek:S.emek, units:S.units.length, fl:S.flights}; }"""
async def run(pg, path, args):
    await pg.goto('file://'+path); await pg.wait_for_timeout(250)
    await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); }")
    return await pg.evaluate(JS, args)
async def main():
    old, new = sys.argv[1], sys.argv[2]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        ok=0; total=0
        for args in [[1,11,0],[1,222,0],[1,3333,23],[2,11,0],[2,222,0],[2,4444,0]]:
            a=await run(pg, old, args); c=await run(pg, new, args); total+=1
            same = a==c; ok+=same
            print(('AYNI ' if same else 'FARKLI ')+str(args), {k:a[k] for k in ['st','gt','h','emek','units']}, '' if same else {k:c[k] for k in ['st','gt','h','emek','units']})
        print(f'{ok}/{total} aynı', errs); await b.close()
asyncio.run(main())
