# Ertesi bahar dengesi: tahmine göre önceden kuran / yağmurda kuran / rastgele sıraya kuran / bordosuz; yaprakları insan gibi geç toplar. Bot sonucudur.
import asyncio, sys, json
from playwright.async_api import async_playwright
JS = """([tip,seed,o])=>{ const B=window.__b; let a=seed; const R=Math.random; Math.random=()=>{a=(a*16807)%2147483647;return (a-1)/2147483646};
  if(o.emek) B.LEVELS[4].emek=o.emek; B.newState(4); const S=B.S; S.paused=false; window.__yh=o.yh||0; if(o.tavuk===0) S.tavuk=null; let kk=0,kz=0,top=0,n=0,plan=[0,1,2,3,4].sort(()=>Math.random()-.5);
  const has=(k,r)=>S.units.some(u=>u.k===k&&u.r===r), say=(k,r)=>S.units.filter(u=>u.k===k&&u.r===r).length;
  const koy=(k,r,cs)=>{ const c=B.CARDS.find(x=>x.k===k); if(S.emek<c.cost||S.cd[k]>0) return false; for(const q of cs) if(!S.units.some(u=>u.c===q&&u.r===r)){ B.place(q,r,k); return true; } return false; };
  for(let i=0;i<60*420&&S.state==='play';i++){ B.update(1/60);
    for(const t of S.tokens){ if(t.fly||t.y<t.ty) continue; if(t.hd==null){t.hd=Math.random()<.2?999:1.5+Math.random()*4.5;t.ag=0;} t.ag+=1/60; if(t.ag>=t.hd){t.fly=true;S.emek+=t.v;} }
    for(const m of S.pests) if(m.type==='mildew'){ if(m.kor==null) m.kor=m.max<200; if(m.x<154&&!m.say){m.say=1; m.kor?kk++:kz++;} }
    if(i%30) continue; if(i%60===0){top+=S.emek;n++;}
    const bit=S.pests.filter(p=>p.type==='aphid').sort((x,y)=>x.x-y.x).find(p=>!has('ladybug',p.r)); const yag=S.weather==='yağmurlu';
    let is=false; const komp=S.units.filter(u=>u.k==='kompost').length;
    if(komp<2){ koy('kompost',komp,[0]); continue; }
    if(tip==='hazir'&&S.risk&&!yag){ const r=S.risk.find(r=>!has('bordo',r)); if(r!=null){ if(bit&&bit.x<640){ koy('ladybug',bit.r,[1,2]); if(S.emek<175) continue; } koy('bordo',r,[2,3,1]); continue; } }
    if(tip==='gec'){ const m=S.pests.filter(p=>p.type==='mildew').sort((x,y)=>x.x-y.x).find(p=>!has('bordo',p.r)); if(m){ koy('bordo',m.r,[2,3,1]); if(!(bit&&bit.x<420)) continue; } }
    if(tip==='kor'&&S.gt>20){ const r=plan.find(r=>!has('bordo',r)); if(r!=null&&S.units.filter(u=>u.k==='bordo').length<(S.gt>108?3:2)){ koy('bordo',r,[2,3,1]); } }
    if(bit) koy('ladybug',bit.r,[1,2,3]);
    if(tip!=='yok'&&!S.risk||yag){ const m=S.pests.filter(p=>p.type==='mildew').sort((x,y)=>x.x-y.x).find(p=>say('bordo',p.r)<(tip==='yok'?0:tip==='kor'?1:2)); if(m) koy('bordo',m.r,[2,3,1]); }
    if(S.emek>150&&komp<5) koy('kompost',[0,1,2,3,4].find(r=>!has('kompost',r)),[0]); }
  Math.random=R; return {kk,kz,s:S.state,h:S.harvest,ok:(S.riskOk||0)+'/'+(S.riskAll||0),top:top/n,gt:S.gt,y:S.tavukYedi||0,mi:(S.lossBy||{}).mildew||0,bi:(S.lossBy||{}).aphid||0,k:S.units.filter(u=>u.k==='kompost').length}; }"""
async def main():
    o = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?hepsi', wait_until='domcontentloaded'); await pg.wait_for_timeout(300); await pg.evaluate("()=>{document.getElementById('ov').classList.remove('on');window.requestAnimationFrame=()=>0}")
        for tip in ['hazir', 'gec', 'kor', 'yok']:
            r = [await pg.evaluate("("+JS+")", [tip, 7919*s, o]) for s in range(1, 17)]; w = [x for x in r if x['s'] == 'win']
            print(f"SONUC {tip}: {len(w)}/16 kazandı, ort %{sum(x['h'] for x in r)/16:.0f}, 3 yıldız {sum(x['h']>=91.5 and len(set(x['ok'].split('/')))==1 for x in w)}, biriken emek {sum(x['top'] for x in r)/16:.0f}, süre {sum(x['gt'] for x in r)/16:.0f} sn, bitmeyen {sum(x['s']=='play' for x in r)}, kayıp mildiyö {sum(x['mi'] for x in r)/16:.0f} bit {sum(x['bi'] for x in r)/16:.0f}, kompost {sum(x['k'] for x in r)/16:.1f}, koruma ort {sum(int(x['ok'].split('/')[0]) for x in r)}/{sum(int(x['ok'].split('/')[1]) for x in r)}, kaçan korumalı {sum(x['kk'] for x in r)} korumasız {sum(x['kz'] for x in r)}", flush=True)
        await b.close()
asyncio.run(main())
