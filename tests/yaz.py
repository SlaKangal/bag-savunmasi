# Yaz bölümü: üç strateji karşılaştırması (bot sonucu, insan testi değil)
import asyncio, json
from playwright.async_api import async_playwright
JS = """([mode, seed])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; };
  const B=window.__b; const CW=84; B.newState(3); const S=B.S; S.paused=false;
  const cost={kompost:50,ladybug:100,kukurt:75}; const want=[['kompost',0,2],['kompost',0,0],['kompost',0,4],['kompost',0,1],['kompost',0,3]];
  let burnT=0;
  for (let i=0;i<60*400 && S.state==='play';i++){ B.update(1/60); for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;}
    // reaktif savunma: gelen zararlının sırasına uygun birimi koy
    for (const p of S.pests) { if (p.x>900) continue; const k = p.type==='aphid'?'ladybug':(p.type==='kulleme' && mode!=='yok')?'kukurt':null; if(!k) continue; const c = k==='ladybug'?1:2;
      if (!S.units.some(u=>u.r===p.r&&u.k===k) && !S.units.some(u=>u.c===c&&u.r===p.r) && S.emek>=cost[k] && S.cd[k]<=0) B.place(c,p.r,k); }
    for (const [kk,c,r] of want) { if (S.units.some(u=>u.c===c&&u.r===r)) continue; if (S.emek>=cost[kk]+40 && S.cd[kk]<=0) B.place(c,r,kk); break; }
    if (mode==='kural32') for (const u of S.units) if (u.k==='kukurt') u.off = S.temp>=32;
    if (mode==='kural35') for (const u of S.units) if (u.k==='kukurt') u.off = S.temp>=35;
    if (mode==='akilli') for (const u of S.units) if (u.k==='kukurt') { const near = S.pests.some(p=>p.type==='kulleme'&&p.r===u.r&&p.x>u.x&&p.x<u.x+CW*1.6); u.off = S.temp>=35 || (S.temp>=32 && !near); }
  }
  const lb=S.lossBy||{}; return {st:S.state, h:+S.harvest.toFixed(1), gt:Math.round(S.gt), burn:+(S.lossBurn||0).toFixed(1), kul:lb.kulleme||0, aph:lb.aphid||0}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); }")
        for mode in ['akilli','kural32','kural35','hep-acik','yok']:
            rs=[await pg.evaluate(JS,[mode,s]) for s in [1,2,3,4,5,6,7,8]]
            n=len(rs); av=lambda k: round(sum(r[k] for r in rs)/n,1)
            print(f"{mode:9} kazanma {sum(r['st']=='win' for r in rs)}/{n} · ort. hasat {av('h')} · yanık {av('burn')} · külleme {av('kul')} · yaprak biti {av('aph')} · süre {av('gt')} sn")
        print(errs); await b.close()
asyncio.run(main())
