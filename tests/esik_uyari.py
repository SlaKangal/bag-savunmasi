# Eşik uyarısı: 1 tuzakla yoğun gecede uyarı çıkmalı, Bt hazırlanınca kapanmalı; tuzaksız/hafif gecede çıkmamalı.
import asyncio
from playwright.async_api import async_playwright
URL = 'file:///home/claude/bag-savunmasi/dist/index.html?hepsi'
RUN = """async([traps, heavy, prep])=>{ const B=window.__b; B.newState(1); const S=B.S; document.getElementById('ov').classList.remove('on'); S.paused=false;
  const n=S.plan.find(e=>e.ev==='night'); n.n = heavy ? 24 : 3;
  for(let i=0;i<traps;i++){ S.emek+=25; B.place(5, 1+i, 'trap'); }
  let warned=null, closed=null; for(let i=0;i<60*40;i++){ B.update(1/60); const on=document.getElementById('tip').classList.contains('on') && document.getElementById('tipT').textContent.startsWith('Eşik');
    if(on && warned==null){ warned=S.gt; if(prep){ S.emek+=75; B.prepBt(); } } if(warned!=null && closed==null && !on) closed=S.gt; if(!S.nightOn && S.flights.length) break; }
  return {warned, closed, fl:S.flights.length, f:S.flights[0], tr:S.units.filter(u=>u.k==='trap').map(u=>[u.r,u.c])}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(); await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
        pg = await ctx.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(300); await pg.evaluate("()=>localStorage.setItem('bag.hkOff','true')")
        for traps, heavy, prep, want in [(1,True,True,'uyarı+kapanır'),(2,True,False,'uyarı'),(0,True,False,'yok'),(1,False,False,'yok')]:
            r = await pg.evaluate("("+RUN+")", [traps, heavy, prep])
            ok = (r['warned'] is not None) == (want != 'yok') and (not prep or r['closed'] is not None)
            print('PASS' if ok else 'FAIL', f'{traps} tuzak, {"yoğun" if heavy else "hafif"} gece: beklenen {want}; uyarı {r["warned"]}, kapandı {r["closed"]} {r["f"]} {r["tr"]}')
        print('hatalar', errs); await b.close()
asyncio.run(main())
