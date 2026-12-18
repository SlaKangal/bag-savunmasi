# Yaprakları insan gibi toplayan bot: her yaprağı 1,5–6 sn gecikmeyle alır, %20'sini kaçırır.
import asyncio, json
from playwright.async_api import async_playwright
COLLECT = """for (const tk of S.tokens) { if (tk.fly || tk.y < tk.ty) continue; if (tk.hd == null) { tk.hd = Math.random() < 0.2 ? 999 : 1.5 + Math.random() * 4.5; tk.age = 0; } tk.age += 1/60; if (tk.age >= tk.hd) { tk.fly = true; S.emek += tk.v; } }"""
SEASON = """([seed, kr, tl])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__kr=kr; window.__tl=tl;
  const B=window.__b; B.newState(2); const S=B.S; S.paused=false; S.tut=99;
  const want=[['kompost',0,0],['kompost',0,2],['kompost',0,4],['ladybug',1,2],['trap',3,2],['kompost',0,1],['kompost',0,3],['ladybug',1,1],['ladybug',1,3],['ladybug',1,0],['ladybug',1,4],['bordo',2,2],['bordo',2,1],['bordo',2,3],['bordo',2,0],['bordo',2,4],['trap',3,0],['trap',3,4]];
  const cost={kompost:50,ladybug:100,trap:25,bordo:75}; const done={}; let half=[];
  for (let i=0;i<60*420 && S.state==='play';i++){ B.update(1/60); COLLECT
    const k=S.units.filter(u=>u.k==='trap').length, f=S.flights.length;
    const wb=(S.nightOn && k && S.nightCount/k>=1.5) || (f && S.flights[f-1].larvae>=4 && S.larvae.some(l=>l.f===f-1&&l.st==='egg'));
    if (wb && !S.btReady && S.btPrep==null) B.prepBt();
    const reserve=((wb||S.nightOn) && !S.btReady && S.btPrep==null)?75:0;
    const open=S.larvae.filter(l=>l.st==='open'), eggs=S.larvae.filter(l=>l.st==='egg'&&l.hatch!=null).length;
    if (S.btReady && open.length && (eggs===0 || Math.max(...open.map(l=>l.t))>6.5)) B.useBt();
    for (const [kk,c,r] of want){ const key=kk+c+r; if (done[key] || S.units.some(u=>u.c===c&&u.r===r)) continue; if (S.emek-reserve>=cost[kk] && S.cd[kk]<=0) { B.place(c,r,kk); if (S.units.some(u=>u.c===c&&u.r===r)) done[key]=1; } break; }
    if (i%600===0 && S.gt>150) half.push(S.emek); }
  return {st:S.state, h:+S.harvest.toFixed(1), e2: half.length? Math.round(half.reduce((a,b)=>a+b,0)/half.length):0}; }""".replace('COLLECT', COLLECT)
YAZ = """([seed, kr, tl])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; window.__kr=kr; window.__tl=tl;
  const B=window.__b; B.newState(3); const S=B.S; S.paused=false; const CW=84;
  const cost={kompost:50,ladybug:100,kukurt:75}; const want=[['kompost',0,2],['kompost',0,0],['kompost',0,4],['kompost',0,1],['kompost',0,3]];
  for (let i=0;i<60*400 && S.state==='play';i++){ B.update(1/60); COLLECT
    for (const p of S.pests) { if (p.x>900) continue; const k = p.type==='aphid'?'ladybug':'kukurt'; const c = k==='ladybug'?1:2;
      if (!S.units.some(u=>u.r===p.r&&u.k===k) && !S.units.some(u=>u.c===c&&u.r===p.r) && S.emek>=cost[k] && S.cd[k]<=0) B.place(c,p.r,k); }
    for (const [kk,c,r] of want) { if (S.units.some(u=>u.c===c&&u.r===r)) continue; if (S.emek>=cost[kk]+40 && S.cd[kk]<=0) B.place(c,r,kk); break; }
    for (const u of S.units) if (u.k==='kukurt') u.off = S.temp>=32; }
  return {st:S.state, h:+S.harvest.toFixed(1), e2:0}; }""".replace('COLLECT', COLLECT)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.getElementById('ov').classList.remove('on'); }")
        for kr, tl in [(11,12)]:
            line=f"kompost {kr} sn, yaprak ömrü {tl} sn → "
            for name, js in [('sezon', SEASON), ('yaz', YAZ)]:
                rs=[await pg.evaluate(js,[sd,kr,tl]) for sd in [1,2,3,4,5,6]]
                line+=f"{name}: {sum(r['st']=='win' for r in rs)}/6 kazanır, ort. %{sum(r['h'] for r in rs)/6:.1f}" + (f", 2. yarı emek {sum(r['e2'] for r in rs)//6}" if name=='sezon' else '') + " | "
            print(line)
        await b.close()
asyncio.run(main())
