# İlk Gece ayar taraması: başlangıç emeği x gökten yaprak aralığı; insan gibi geç toplayan bot (insan testi değildir).
# T1: 1 tuzak, BLIND: sayımsız hemen Bt, NOBT: hiç Bt. Tuzak avantajı korunmalı, bekleme süresi azalmalı.
import asyncio, json
from playwright.async_api import async_playwright
JS = """([strat, n, seed])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__forceN=n;
  const B=window.__b; window.__btc=window.__btc||75; B.setBtLife(window.__life||15); B.LEVELS[1].hatchDelay=window.__hd||8; B.newState(1); const S=B.S; S.paused=false; const L=S.l1; let lady=0, aphidHit=0; const h0=()=>S.harvest;
  const traps = strat==='T2'?[1,3]:strat==='T1'?[2]:[];
  for (let i=0;i<60*150 && S.state==='play';i++){
    const hb=S.harvest; B.update(1/60);
    for (const tk of S.tokens) { if (tk.fly||tk.y<tk.ty) continue; if (tk.hd==null) { tk.hd=Math.random()<.2?999:1.5+Math.random()*4.5; tk.age=0; } tk.age+=1/60; if (tk.age>=tk.hd) { tk.fly=true; S.emek+=tk.v; } } if (S.emek<75) window.__bek=(window.__bek||0)+1/60;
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
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?hepsi', wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{document.getElementById('ov').classList.remove('on'); window.requestAnimationFrame=()=>0;}")
        for e, sky in [(150,10),(150,7),(175,7),(200,7),(200,6),(175,5),(200,5)]:
            out = []
            for st in ['T1','T2','BLIND','NOBT']:
                hs = []; bk = 0
                for n in (24, 3):
                    for sd in range(1, 13):
                        r = await pg.evaluate("a=>{window.__l1emek=a[0];window.__l1sky=a[1];window.__bek=0; ("+JS+")([a[2],a[3],a[4]]); return [window.__b.S.harvest,window.__bek]}", [e, sky, st, n, sd*991]); hs.append(r[0]); bk += r[1]
                out.append(f"{st} yoğun {sum(hs[:12])/12:.0f} hafif {sum(hs[12:])/12:.0f} bekleme {bk/24:.0f}sn")
            print(f"SONUC {e}/{sky}: " + ' | '.join(out), flush=True)
        await b.close()
asyncio.run(main())
