import asyncio, json
from playwright.async_api import async_playwright
JS = """([strat, n, seed])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__forceN=n;
  const B=window.__b; window.__btc=window.__btc||75; B.setBtLife(window.__life||15); B.LEVELS[1].hatchDelay=window.__hd||8; B.newState(1); const S=B.S; S.paused=false; const L=S.l1; let lady=0, aphidHit=0; const h0=()=>S.harvest;
  const traps = strat==='T2'?[1,3]:strat==='T1'?[2]:[];
  for (let i=0;i<60*150 && S.state==='play';i++){
    const hb=S.harvest; B.update(1/60);
    for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;}
    if (S.gt>1) traps.forEach(r=>{ if(!S.units.some(u=>u.r===r&&u.k==='trap') && S.emek>=25){ S.cd.trap=0; B.place(3,r,'trap'); } });
    const k=S.units.filter(u=>u.k==='trap').length, eggsSeen=S.flights.length?S.flights[0].larvae:null;
    const wantBt = strat==='BLIND' ? S.nightOn : strat==='BLIND2' ? (S.nightOn && S.gt - (S.l1.nightStart||(S.l1.nightStart=S.gt)) > 10) : strat==='NOBT' ? false : ((k && S.nightOn && S.nightCount/k>=1.5) || (eggsSeen!=null && eggsSeen>=4));
    if (wantBt && !S.btReady && S.btPrep==null && S.btUsed===0) B.prepBt();
    const undecided = strat!=='BLIND' && strat!=='BLIND2' && strat!=='NOBT' && S.btPrep==null && !S.btReady && S.btUsed===0 && (S.nightOn || (S.pi>=1 && !S.flights.length && S.gt>10)); const reserve = ((wantBt && !S.btReady && S.btPrep==null && S.btUsed===0) || undecided) ? window.__btc : 0;
    const open=S.larvae.filter(l=>l.st==='open'), eggs=S.larvae.filter(l=>l.st==='egg'&&l.hatch!=null).length;
    if (S.btReady && open.length && (eggs===0 || Math.max(...open.map(l=>l.t))>6.5)) B.useBt();
    for (const p of S.pests) if (p.type==='aphid' && p.x<900 && !S.units.some(u=>u.r===p.r&&u.k==='ladybug') && S.emek-reserve>=100) { S.cd.ladybug=0; B.place(1,p.r,'ladybug'); lady++; }
  }
  const f=S.flights[0]; return {late: S.flights[0].bored, strat, n, learned: L.infoAt!=null?+L.infoAt.toFixed(1):null, morning:+L.morningAt.toFixed(1), prep: L.prepAt!=null?+L.prepAt.toFixed(1):null, btAt: L.btAt!=null?+L.btAt.toFixed(1):null, firstOpen: L.firstOpen&&+L.firstOpen.toFixed(1), per: f.per!=null?+f.per.toFixed(2):null, eggs:f.larvae, bt:f.bt, bored:f.bored, lady, h:+S.harvest.toFixed(1), end:+S.gt.toFixed(1), emek:S.emek}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/bag/bag.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); }")
        res=[]
        for n in [22, 6]:
            for strat in ['T2','T1','T0','BLIND','NOBT']:
                hs=[]
                for seed in [101,202,303,404,505,606]:
                    r = await pg.evaluate(JS, [strat, n, seed]); hs.append(r)
                avg=lambda k: round(sum(x[k] for x in hs)/len(hs),1)
                print(json.dumps(hs[0], ensure_ascii=False)); print(f"   -> {strat} n={n}: ort. hasat {avg('h')}, bt {avg('bt')}, tanede {avg('bored')}, uğur {avg('lady')}, süre {avg('end')}")
        print(errs); await b.close()
asyncio.run(main())
