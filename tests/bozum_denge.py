# Bağ bozumu dengesi (bot, insan değil). Salkıma 1,2-5 sn sonra dokunur, %15'ini kaçırır; lekeyi 5 sn sonra fark eder.
import asyncio, sys
from playwright.async_api import async_playwright
JS="""([tip,seed])=>{ const B=window.__b; let a=seed*7919; const R=Math.random; Math.random=()=>{a=(a*16807)%2147483647;return (a-1)/2147483646}; B.newState(7); const S=B.S; S.paused=false; const cost={kompost:50,ladybug:100,bordo:75}, at=(c,r)=>S.units.some(u=>u.c===c&&u.r===r), say=(k,r)=>S.units.filter(u=>u.k===k&&u.r===r).length; let rs=null,rt=0,top=0,n=0,al=-1;
 const koy=(k,r,cs)=>{ if(S.emek<cost[k]||S.cd[k]>0) return false; for(const c of cs) if(!at(c,r)){B.placeSec2(k,c,r);return true;} return false; };
 for(let i=0;i<60*480&&S.state==='play';i++){ B.update(1/60);
  for(const t of S.tokens){ if(t.fly||t.y<t.ty||t.oto) continue; if(t.hd==null){t.hd=Math.random()<.2?999:1.5+Math.random()*4.5;t.ag=0;} t.ag+=1/60; if(t.ag>=t.hd){t.fly=true;S.emek+=t.v;} }
  if(tip.topla) S.boz.forEach((b,r)=>{ if(b.o>=1){ if(b.t<.02) b.tep=Math.random()<.15?99:1.2+Math.random()*3.8; if(b.t>=b.tep) B.bozTopla(r); } });
  if(S.risk!==rs){rs=S.risk;rt=S.gt;}
  if(i%(tip.yavas?150:20)) continue; top+=S.emek;n++; const kn=S.units.filter(u=>u.k==='kompost').length; if(kn<2){koy('kompost',kn*4,[0]);continue;}
  const bit=S.pests.filter(p=>p.type==='aphid'&&p.x<800).sort((x,y)=>x.x-y.x), acil=bit.find(p=>!say('ladybug',p.r)); if(acil&&acil.x<620){ koy('ladybug',acil.r,[1,2]); continue; }
  if(tip.leke&&S.risk&&S.weather!=='yağmurlu'&&S.gt-rt>(tip.yavas?22:5)){ const r=S.risk.find(r=>!say('bordo',r)); if(r!=null){ koy('bordo',r,[3,2,4]); continue; } }
  if(acil){ koy('ladybug',acil.r,[1,2]); continue; }
  if(S.weather!=='yağmurlu'){ const m=S.pests.find(p=>p.type==='mildew'&&!say('bordo',p.r)); if(m){koy('bordo',m.r,[3,2,4]);continue;} }
  const bs=S.pests.find(p=>p.boss); if(bs){ if(say('ladybug',bs.r)<3&&koy('ladybug',bs.r,[1,2,4])) continue; if(tip.gel){const u=S.units.find(u=>u.k==='ladybug'&&u.r===bs.r&&!u.sv); if(u&&B.gelistir2(u)) continue;} }
  if(tip.duvar&&S.gt>95&&S.emek>=130){ const r=[0,1,2,3,4].find(r=>S.duvar[r].hp<S.duvar[r].max*.5||!S.duvar[r].sv); if(r!=null&&B.bozAc(r)) continue; }
  if(tip.gel&&S.emek>=230){ const u=S.units.find(u=>u.k==='ladybug'&&!u.sv); if(u&&B.gelistir2(u)) continue; }
  if(kn<4&&S.emek>=150) koy('kompost',[0,1,2,3,4].find(r=>!say('kompost',r)),[0]); }
 Math.random=R; const l=S.lossBy||{}; return {s:S.state,h:S.harvest,ka:S.kasa,kac:S.kacan,m:l.mildew||0,b:l.aphid||0,t:S.gt,ok:(S.riskOk||0)/5,e:top/n,y:S.yikik||0}; }"""
T={'yavaş ama bilen':dict(topla=1,leke=1,duvar=1,gel=1,yavas=1),'dikkatli (hepsi)':dict(topla=1,leke=1,duvar=1,gel=1),'duvarsız':dict(topla=1,leke=1,gel=1),'geliştirmesiz':dict(topla=1,leke=1,duvar=1),'lekeyi görmeyen':dict(topla=1,duvar=1,gel=1),'toplamayan':dict(leke=1,duvar=1,gel=1),'yalnız temel':dict(topla=1)}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?2b'); await pg.wait_for_timeout(300); await pg.evaluate("()=>{document.getElementById('ov').classList.remove('on');window.requestAnimationFrame=()=>0;const B=window.__b;B.placeSec2=(k,c,r)=>{B.S.sel=k;B.placeSec(c,r);B.S.sel=null;};B.gelistir2=u=>B.S.emek>=100&&B.gelistir(u);}")
        for ad,o in T.items():
            r=[await pg.evaluate(JS,[o,i+1]) for i in range(12)]; m=lambda k:sum(x[k] for x in r)/len(r)
            print(f"{ad:18} {sum(x['s']=='win' for x in r)}/12, hasat %{m('h'):.0f}, 3 yıldız {sum(x['s']=='win' and x['h']>=84.5 and x['ka']>=22 for x in r)}, kasa {m('ka'):.0f} kaçan {m('kac'):.0f}, mildiyö {m('m'):.0f} bit {m('b'):.0f}, korunan {m('ok')*100:.0f}%, yıkık {m('y'):.1f}, emek {m('e'):.0f}, {m('t'):.0f} sn",flush=True)
        print('hata',errs[:2]); await b.close()
asyncio.run(main())
