# 3B görüntü: gerçek dokunuşla kart seçip kareye diker, sahneleri fotoğraflar. python3 tests/uc.py [klasör] [mob|pc]
import asyncio, sys, time, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/s'; M = (sys.argv[2] if len(sys.argv) > 2 else 'mob') == 'mob'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=srv.serve_forever, daemon=True).start(); url = f'http://localhost:{srv.server_port}/?hepsi'
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 844, 'height': 390} if M else {'width': 1280, 'height': 720}, device_scale_factor=2 if M else 1, is_mobile=M, has_touch=M, service_workers='block'); await ctx.route(lambda u: 'google' in u, lambda r: r.abort())
        await ctx.add_init_script("localStorage.setItem('bag.hkOff','true');localStorage.setItem('bag.tut','1');['aphid','moth','larva','mildew','kulleme','bt'].forEach(k=>localStorage.setItem('bag.gor_'+k,'true'))")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type in ('error', 'warning') and 'ERR_FAILED' not in m.text and 'GPU stall' not in m.text else None)
        t0 = time.time(); await pg.goto(url, wait_until='domcontentloaded')
        try: await pg.wait_for_function("()=>window.__b && window.__b.R3", timeout=60000)
        except Exception: print('FAIL 3B açılmadı', errs[:5]); return
        print(f'3B hazır {time.time()-t0:.1f} sn')
        # döngüyü durdur, kareleri elle ilerlet
        await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; }"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ const B=window.__b; B.newState(3); document.getElementById('ov').classList.remove('on'); document.body.classList.remove('ovon'); B.S.paused=false; B.S.emek=2000; B.update(1/60); B.draw(); }")
        box = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
        async def tap(x, y): await (pg.touchscreen.tap if M else pg.mouse.click)(box[0] + x * box[2], box[1] + y * box[2])
        bad = []
        for i, (c, r) in enumerate([(0, 0), (8, 0), (4, 2), (0, 4), (8, 4)]):
            q = await pg.evaluate("([c,r])=>window.__b.R3.proj(2.5+c,.12,window.__b.R3.zRow(r))", [c, r]); await tap(155, 50); await tap(q['x'], q['y'])
            if not await pg.evaluate("([c,r])=>window.__b.S.units.some(u=>u.c===c&&u.r===r)", [c, r]): bad.append((c, r))
            await pg.evaluate("()=>{ for (const k in window.__b.S.cd) window.__b.S.cd[k]=0; }")
        print('PASS' if not bad else 'FAIL', 'beş karede dokunarak dikme', bad)
        tk = await pg.evaluate("()=>{ const B=window.__b,S=B.S; S.tokens=[{x:500,y:300,ty:300,v:25,life:9}]; return B.R3.proj(...B.R3.tokP(S.tokens[0])); }"); await tap(tk['x'], tk['y'])
        print('PASS' if await pg.evaluate("()=>window.__b.S.tokens[0].fly===true") else 'FAIL', 'yaprağa dokunma')
        setup = """(m)=>{ const B=window.__b; B.newState(2); const S=B.S; S.tut=99; S.paused=false; S.emek=325; S.dayLabel='1. gün'; S.plan=[{t:9999,type:'aphid',r:0}]; S.pi=0; S.harvest=m==='gece'?93:88; S.rowDmg=[0,0,7,0,0]; S.temp=26;
          const P=(c,r,k)=>{ S.emek+=200; for(const q in S.cd) S.cd[q]=0; B.place(c,r,k); S.emek=325; }; for(let r=0;r<5;r++) P(0,r,'kompost'); P(1,0,'ladybug'); P(1,2,'ladybug'); P(1,4,'ladybug'); P(2,1,'kukurt'); P(2,3,'bordo'); P(5,1,'trap'); P(5,3,'trap'); for(const q in S.cd) S.cd[q]=0;
          const pe=(type,r,x,o)=>S.pests.push(Object.assign({type,r,x,y:108+84*r+42,hp:200,max:240,spd:14,ph:x,hit:0,eat:null},o)); pe('aphid',0,620); pe('aphid',2,760,{big:true}); pe('aphid',4,540); pe('kulleme',1,560); pe('mildew',3,600); pe('moth',2,690,{night:m==='gece'}); if(m==='gece'){ pe('moth',1,640,{night:true}); pe('moth',3,655,{night:true}); }
          S.tokens=[{x:470,y:330,ty:330,v:25,life:9},{x:800,y:470,ty:470,v:25,life:9}];
          if(m==='gece'){ S.nightA=1; S.nightOn=true; S.units.forEach(u=>{if(u.k==='trap')u.caught=2+u.r;}); S.nightCount=3; S.dayLabel='Gece'; } if(m==='aksam'){ S.dusk=1; } if(m==='safak'){ S.dawn=1; } if(m==='yagmur'){ S.weather='yağmurlu'; S.wxv=1; }
          if(m==='tirtil') for(let r=0;r<5;r++) for(let s=0;s<3;s++) S.larvae.push({r,slot:s,ox:0,oy:.2*s,st:['open','egg','in'][(r+s)%3],hatch:9999,t:3,ph:r+s,f:0,acc:0});
          S.banner=m==='safak'?{t:1,fore:true,icon:'trap',dur:7.5,text:'Sabah kontrolü',hot:true,rows:[['Gece uçuşu','Tuzak başına 2,5 erkek kelebek. Eşik 1,5 aşıldı: yoğun uçuş.'],['Salkım kontrolü','7 yumurta bulundu. Yaklaşık 8 sn sonra tırtıl çıkacak.']]}:m==='aksam'?{t:1,fore:true,icon:'gece',text:'Tahmin: güve uçuşu',sub:'Bu gece salkım güvesi uçacak. Tuzaklarını kontrol et.'}:null; S.gt=30; for(let i=0;i<50;i++){ S.t+=1/60; } B.draw(); B.R3.render(S,S.t,9); S.shots=[{x:480,y:0,r:0,ph:1}]; S.sprays=[{x:S.units.find(u=>u.k==='kukurt').x+30,y:0,r:1,t:.25,sulfur:true},{x:S.units.find(u=>u.k==='bordo').x+30,y:0,r:3,t:.25}]; B.draw(); B.draw(); return B.R3.info(); }"""
        await pg.evaluate("()=>{document.getElementById('tip').classList.remove('on')}")
        for m in ['gunduz', 'aksam', 'gece', 'safak', 'yagmur', 'tirtil']:
            i = await pg.evaluate("(" + setup + ")", m); await pg.screenshot(path=f'{OUT}/uc_{"mob" if M else "pc"}_{m}.png'); print(m, 'çizim çağrısı', i['calls'], 'üçgen', i['triangles'])
        # üç bölümü baştan sona 3B çizerek oynat (her 45. adımda bir kare)
        play = '''(lv)=>{ const B=window.__b; B.newState(lv); const S=B.S; S.tut=99; S.paused=false; const K=lv===1?['ladybug','trap']:lv===2?['kompost','ladybug','trap','bordo']:['kompost','ladybug','kukurt']; let i=0,geo=0;
          for(;i<60*420&&S.state==='play';i++){ B.update(1/60); if(i%60===0){ S.emek+=6; const k=K[Math.floor(Math.random()*K.length)],r=Math.floor(Math.random()*5),c=k==='kompost'?0:k==='trap'?5:1+Math.floor(Math.random()*2); if(!S.units.some(u=>u.r===r&&u.c===c)&&S.emek>=100) B.place(c,r,k); for(const t of S.tokens) if(!t.fly){t.fly=true;S.emek+=t.v;} if(S.avail.includes('bt')&&!S.btReady&&S.btPrep==null&&S.nightOn) B.prepBt(); if(S.btReady&&S.larvae.some(l=>l.st==='open')) B.useBt(); if(lv===2&&i%3000===0){ S.emek+=25; B.place(6,2,'ilac'); } } if(i%45===0) B.draw(); }
          return [S.state,Math.round(S.harvest),Math.round(S.gt)]; }'''
        if '--oyna' in sys.argv:
            for lv in (1, 3, 2): t0 = time.time(); r = await pg.evaluate('(' + play + ')', lv); print('PASS' if r[0] in ('win', 'lose') else 'FAIL', 'bölüm', lv, 'sonuna kadar', r, f'{time.time()-t0:.0f} sn')
        await pg.evaluate("()=>{ const B=window.__b; B.newState(3); B.S.harvest=84; B.S.state='win'; B.finishLevel(); B.draw(); }"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{OUT}/uc_{"mob" if M else "pc"}_son.png')
        await pg.reload(wait_until='domcontentloaded'); await pg.wait_for_function('()=>window.__b.R3', timeout=60000); await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{OUT}/uc_{"mob" if M else "pc"}_harita.png')
        print('hatalar', errs[:6]); await b.close()
asyncio.run(main())
