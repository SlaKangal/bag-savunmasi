# Pamuk: ilk kaçan bitte bir kez koşar, sırayı temizler, mantara karışmaz, İlk gece'de yoktur. Damla işaretleri yağmur bitene dek değişmez, mildiyö yalnızca o sıralara gelir.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?hepsi', wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        r = await pg.evaluate("""()=>{ window.requestAnimationFrame=()=>0; document.getElementById('ov').classList.remove('on'); const B=window.__b, z=(type,r,x)=>({type,r,x,y:200,hp:95,max:95,spd:16,ph:1,hit:0,eat:null}), ad=n=>{for(let i=0;i<n*60;i++)B.update(1/60)};
          B.newState(1); const yok=!B.S.tavuk; B.newState(3); let S=B.S; S.paused=false; S.plan=[{t:999}]; S.pi=0; S.pests=[z('aphid',2,152),z('aphid',2,500),z('kulleme',2,600),z('aphid',1,700)]; ad(4); const h1=S.harvest, k1=S.pests.map(p=>p.type+p.r).sort().join(), st=S.tavuk.st; S.pests.push(z('aphid',0,152)); ad(1); const h2=S.harvest;
          let ok=true; for(let s=0;s<20;s++){ B.newState(4); S=B.S; S.paused=false; S.tavuk=null; S.harvest=1e6; let son=null; for(let i=0;i<190*60;i++){ B.update(1/60); if(S.risk){ const k=S.risk.join(); if(S.weather==='yağmurlu'){ if(son&&son!==k) ok=false; son=k; for(const m of S.pests) if(m.type==='mildew'&&m.x>960&&!S.risk.includes(m.r)) ok=false; } else son=null; } } }
          return {yok,h1,k1,st,h2,ok}; }""")
        for ad, ok in [('İlk gece\'de yok', r['yok']), ('ilk kaçışta hasat düşmez', r['h1'] == 100), ('yalnız o sıranın böceği temizlenir, mantar kalır', r['k1'] == 'aphid1,kulleme2'), ('bir kez koşar', r['st'] == 'gitti' and r['h2'] == 96), ('damla işaretleri doğru ve sabit (20 oyun)', r['ok'])]: print('PASS' if ok else 'FAIL', ad, '' if ok else r)
        await b.close()
asyncio.run(main())
