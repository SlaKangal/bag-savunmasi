# Günün Bağı dengesi: her tema × kural için insan benzeri bot (yaprakları 1,5-6 sn geç alır, %20'sini kaçırır).
# Bot sonucu insan sonucu değildir; yalnızca günün oynanabilir olduğunu gösterir.
import asyncio, sys, collections
from playwright.async_api import async_playwright
BOT = """([key, seed, gel, hasatsiz])=>{ let s=seed; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; };
 const B=window.__b, L=B.gunBolumu(key); B.LEVELS[5]=L; B.newState(5); const S=B.S; S.paused=false; const av=L.cards;
 const cost={kompost:50,ladybug:100,bordo:75,kukurt:75}, at=(c,r)=>S.units.some(u=>u.c===c&&u.r===r); let gelN=0, art=[];
 const koy=(k,r)=>{ for(const c of ({ladybug:[1,2,0],bordo:[2,3,1],kukurt:[3,2,4]})[k]) if(!at(c,r)){ if(S.emek>=cost[k]&&S.cd[k]<=0) B.place(c,r,k); return; } };
 const ilac={aphid:'ladybug',mildew:'bordo',kulleme:'kukurt'};
 for(let i=0;i<60*400&&S.state==='play';i++){ B.update(1/60);
  for (const tk of S.tokens) { if (tk.fly || tk.y < tk.ty || tk.oto) continue; if (tk.hd == null) { tk.hd = Math.random() < 0.2 ? 999 : 1.5 + Math.random() * 4.5; tk.age = 0; } tk.age += 1/60; if (tk.age >= tk.hd) { tk.fly = true; S.emek += tk.v; } }
  if(i%20||hasatsiz) continue;
  for(const u of S.units) if(u.k==='kukurt') u.off=S.temp>=32;
  for(const p of S.pests){ if(p.x>950) continue; const k=ilac[p.type], v=S.units.filter(u=>u.r===p.r&&u.k===k).length, n=S.pests.filter(q=>q.r===p.r&&q.type===p.type&&q.x<950).length; if(v<1||(n>=3&&v<2)) koy(k,p.r); }
  if(av.includes('bordo')) for(const r of (S.risk||[])) if(!S.units.some(u=>u.r===r&&u.k==='bordo')) koy('bordo',r);
  const ko=S.units.filter(u=>u.k==='kompost').length; if(ko<4&&S.emek>=60+(ko>1?50:0)) for(let r=0;r<5;r++) if(!at(0,r)){ B.place(0,r,'kompost'); break; }
  if(gel&&S.emek>=225){ const u=S.units.filter(u=>!u.sv&&!u.dead&&u.k!=='kompost').sort((a,b)=>S.pests.filter(p=>p.r===b.r).length-S.pests.filter(p=>p.r===a.r).length)[0]; if(u&&B.gelistir(u)) gelN++; }
 }
 return {st:S.state,h:Math.round(S.harvest),e:S.emek,gelN,t:Math.round(S.gt),g:L.gun.tema.k,k:L.gun.kural.k,p:Math.round(B.gunPuan(S.state==='win'))}; }"""
async def main():
    import datetime
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html?2b'); await pg.wait_for_timeout(400); await pg.evaluate("()=>document.getElementById('ov').classList.remove('on')")
        G=int(sys.argv[1]) if len(sys.argv)>1 else 60; d0=datetime.date(2026,12,27); T=collections.defaultdict(list); K=collections.defaultdict(list); kotu=[]
        for i in range(G):
            key=str(d0+datetime.timedelta(days=i))
            a=await pg.evaluate(BOT,[key,i+1,True,False]); n=await pg.evaluate(BOT,[key,i+1,False,False]); z=await pg.evaluate(BOT,[key,i+1,False,True])
            T[a['g']].append((a,n,z)); K[a['k']].append((a,n,z))
            if a['st']!='win': kotu.append((key,a['g'],a['k'],a['h']))
        for D in (T,K):
            for k,v in D.items():
                f=lambda j:f"{sum(x[j]['st']=='win' for x in v)}/{len(v)} %{sum(x[j]['h'] for x in v)/len(v):.0f}"
                print(f"{k:9} geliştirerek {f(0)} | geliştirmeden {f(1)} | hiç kurmadan {f(2)} | geliştirme {sum(x[0]['gelN'] for x in v)/len(v):.1f}, kalan emek {sum(x[0]['e'] for x in v)//len(v)}/{sum(x[1]['e'] for x in v)//len(v)}, süre {max(x[0]['t'] for x in v)} sn")
        print('kazanılamayan günler:',kotu); print('hata:',errs); await b.close()
asyncio.run(main())
