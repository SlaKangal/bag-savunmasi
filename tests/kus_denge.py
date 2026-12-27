# Sığırcık sürüsü dengesi (bot, insan değil): yaprakları geç toplar, kuşa 0,9-2 sn sonra dokunur, %15'ini hiç görmez.
import asyncio, sys
from playwright.async_api import async_playwright
JS="""([tip,seed,alt])=>{ const B=window.__b; let a=seed*7919; const R=Math.random; Math.random=()=>{a=(a*16807)%2147483647;return (a-1)/2147483646}; B.newState(6,alt); const S=B.S; S.paused=false; const cost={kompost:50,ladybug:100,kukurt:75,korkuluk:50,ag:125}, at=(c,r)=>S.units.some(u=>u.c===c&&u.r===r), has=(k,r)=>S.units.some(u=>u.k===k&&u.r===r); let top=0,n=0;
 const koy=(k,r,cs)=>{ if(!S.avail.includes(k)||S.emek<cost[k]||S.cd[k]>0) return false; for(const c of cs) if(!at(c,r)){B.place(c,r,k);return true;} return false; };
 for(let i=0;i<60*400&&S.state==='play';i++){ B.update(1/60);
  for(const t of S.tokens){ if(t.fly||t.y<t.ty||t.oto) continue; if(t.hd==null){t.hd=Math.random()<.2?999:1.5+Math.random()*4.5;t.ag=0;} t.ag+=1/60; if(t.ag>=t.hd){t.fly=true;S.emek+=t.v;} }
  if(tip.dokun) for(const k of S.kus) if(k.st==='gaga'){ if(k.t<0.03) k.tep=Math.random()<.15?99:.9+Math.random()*1.1; if(k.t>=k.tep){ B.kusDokun(B.kusYer(k)); } }
  if(tip.hizli&&!(S.elT>0)) { const k=S.kus.filter(k=>k.st!=='kac'&&k.x<900).sort((x,y)=>(y.st==='gaga')-(x.st==='gaga')||x.x-y.x)[0]; if(k){ k.gz=(k.gz||0)+1/60; if(k.gz>.45){ k.gz=0; B.kusDokun(B.kusYer(k)); } } }
  if(i%20) continue; top+=S.emek;n++;
  const kn=S.units.filter(u=>u.k==='kompost').length; if(kn<2){koy('kompost',kn*4,[0]);continue;}
  const p=S.pests.filter(p=>p.x<760).sort((x,y)=>x.x-y.x).find(p=>!has(p.type==='aphid'?'ladybug':'kukurt',p.r)); if(p&&tip.bocek){ koy(p.type==='aphid'?'ladybug':'kukurt',p.r,p.type==='aphid'?[1,2]:[2,3,1]); if(p.x<500) continue; }
  if(tip.kor){ const u=S.units.filter(u=>u.k==='korkuluk'); if(!u.some(u=>u.r<=1)&&S.gt>30){koy('korkuluk',1,[4,5,3]);continue;} if(!u.some(u=>u.r>=3)&&S.gt>50){koy('korkuluk',3,[4,5,3]);continue;} if(tip.bant) for(const q of u) if((q.alis||0)>=3&&!q.sv) B.gelistir(q); }
  if(tip.ag&&S.avail.includes('ag')&&S.gt>(alt===2?22:60)&&S.emek>=125&&S.cd.ag<=0){ const r=(S.kusSev||[0,4,2,1,3]).find(r=>!S.ag[r]); if(r!=null&&S.ag.filter(x=>x).length<tip.ag){B.agKur(r);continue;} if(S.ag.filter(x=>x).length<tip.ag) continue; }
  if(kn<4&&S.emek>=(tip.ag?100:150)) koy('kompost',[0,1,2,3,4].find(r=>!has('kompost',r)),[0]); }
 Math.random=R; const l=S.lossBy||{}; return {s:S.state,h:S.harvest,k:l.kus||0,b:(l.aphid||0)+(l.kulleme||0),t:S.gt,ag:S.ag.filter(x=>x).length,e:top/n}; }"""
T={'HIZLI OYUNCU yalnız dokunma':dict(bocek=1,hizli=1),'HIZLI OYUNCU korkuluk+dokunma':dict(bocek=1,hizli=1,kor=1,bant=1),'HIZLI OYUNCU hepsi':dict(bocek=1,hizli=1,kor=1,bant=1,ag=4),'hepsi (korkuluk+ağ+dokunma)':dict(bocek=1,dokun=1,kor=1,bant=1,ag=4),'korkuluk+ağ, dokunmadan':dict(bocek=1,kor=1,bant=1,ag=4),'yalnız ağ':dict(bocek=1,ag=5),'yalnız korkuluk+bant':dict(bocek=1,kor=1,bant=1),'yalnız dokunma':dict(bocek=1,dokun=1),'korkuluk+dokunma':dict(bocek=1,kor=1,bant=1,dokun=1),'kuşa hiç karışmadan':dict(bocek=1)}
ALT=int(sys.argv[1]) if len(sys.argv)>1 else 0  # 1, 2: kısa seviyeler
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?2b'); await pg.wait_for_timeout(300); await pg.evaluate("()=>{document.getElementById('ov').classList.remove('on');window.requestAnimationFrame=()=>0}")
        for ad,o in T.items():
            r=[await pg.evaluate(JS,[o,i+1,ALT]) for i in range(12)]; m=lambda k:sum(x[k] for x in r)/len(r)
            print(f"{ad:32} {sum(x['s']=='win' for x in r)}/12, hasat %{m('h'):.0f}, 3 yıldız {sum(x['s']=='win' and x['h']>=88 for x in r)}, kuş kaybı {m('k'):.0f}, böcek {m('b'):.0f}, ağ {m('ag'):.1f}, emek {m('e'):.0f}, {m('t'):.0f} sn",flush=True)
        print('hata',errs[:2]); await b.close()
asyncio.run(main())
