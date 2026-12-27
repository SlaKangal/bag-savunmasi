# Sığırcık sürüsü: dokunma, ağ, korkuluk, alışma, parlak bant ve ekran görüntüleri (telefon boyu, 3B ve çizgi görünüm).
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for ad, q in [('3b', '?hepsi'), ('2b', '?hepsi&2b')]:
            c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hkOff','true')")
            pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            def rep(t, ok, x=''): print('PASS' if ok else 'FAIL', ad, t, x, flush=True)
            sh = lambda n: pg.screenshot(path=f'{OUT}/kus_{ad}_{n}.png'); J = pg.evaluate
            await pg.goto(f'http://localhost:{s.server_port}/{q}', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(600); await sh('harita')
            await pg.tap('#l6'); await pg.tap('#alt3'); await pg.wait_for_timeout(1800); rep('bölüm açıldı', await J("()=>window.__b.S.level===6&&window.__b.S.state==='play'"))
            await J("()=>{ window.requestAnimationFrame=()=>0; window.ileri=n=>{const B=window.__b;for(let i=0;i<n*60;i++){B.update(1/60);}B.S.tokens=[];B.S.banner=null;B.draw();}; const S=window.__b.S; S.plan=S.plan.filter(e=>e.ev&&e.t<1).concat([{t:999,type:'aphid',r:0}]); S.pi=0; S.emek=900; S.tavuk=null; document.getElementById('tip').classList.remove('on'); }")
            bx = await J("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
            async def tap(q): await pg.touchscreen.tap(bx[0]+q['x']*bx[2], bx[1]+q['y']*bx[2])
            r=await J("()=>{const B=window.__b; B.spawn('kus',2); ileri(3); const k=B.S.kus[0]; B.kusDokun(B.kusYer(k)); const o=[k.st,!k.kez]; B.draw(); return o}"); rep('uzaktayken kovalanmaz', r==['gel',True], r); await sh('ucus')
            await J("()=>ileri(3)"); await pg.wait_for_timeout(100); await sh('gaga'); rep('kondu, hasat düşüyor', await J("()=>window.__b.S.kus[0].st==='gaga'&&window.__b.S.harvest<100"))
            await tap(await J("()=>window.__b.kusYer(window.__b.S.kus[0])")); r=await J("()=>[window.__b.S.kus[0].st,window.__b.S.kus[0].r]"); rep('ilk dokunuş: başka sıraya', r[0]=='gec' and r[1]!=2, r)
            r=await J("()=>{const B=window.__b,k=B.S.kus[0],r=k.r,z=k.kez;B.kusDokun(B.kusYer(k));return [k.kez===z,B.S.elT>0]}"); rep('soluklanırken kovalanmaz', all(r), r); await J("()=>ileri(1.9)"); await tap(await J("()=>window.__b.kusYer(window.__b.S.kus[0])")); rep('ikinci dokunuş: gider', await J("()=>window.__b.S.kus[0].st")=='kac')
            await J("()=>{ileri(3);const S=window.__b.S;S.cd.ag=0;S.cd.korkuluk=0;}")
            i=await J("()=>window.__b.slotOf('ag')"); await tap({'x':155+i*75,'y':50}); v=await J("()=>window.__b.R3?window.__b.R3.proj(.8,.1,window.__b.R3.zRow(3)):{x:70,y:window.__b.rowY?window.__b.rowY(3):null}")
            if v['y'] is None: v['y']=await J("()=>{const S=window.__b.S;return 0}")
            if ad=='2b': await J("()=>window.__b.agKur(3)")
            else: await tap(v)
            rep('asmaya dokununca ağ gerildi', await J("()=>window.__b.S.ag[3]>0"), await J("()=>window.__b.S.ag"))
            h0=await J("()=>{ileri(1);window.__b.spawn('kus',3);const h=window.__b.S.harvest;ileri(5.6);return h-window.__b.S.harvest}"); rep('ağ korur', h0==0, h0)
            await J("()=>{ileri(2);const B=window.__b;B.place(3,1,'korkuluk');ileri(1);}"); await sh('korkuluk')
            r=await J("()=>{const B=window.__b,o=[];for(const q of [0,1,2,1]){const h=B.S.harvest;B.spawn('kus',q);ileri(5.6);o.push(+(h-B.S.harvest).toFixed(2));B.S.kus=[];}return o}"); rep('korkuluk 3 kez korur, sonra alışırlar', r[:3]==[0,0,0] and r[3]>0, r)
            r=await J("()=>{const B=window.__b,u=B.S.units.find(u=>u.k==='korkuluk');B.S.emek=900;B.gelistir(u);const h=B.S.harvest;B.spawn('kus',1);ileri(5.6);return [u.sv,h-B.S.harvest]}"); rep('parlak bant yeniden ürkütür', r==[1,0], r)
            await J("()=>{const B=window.__b;B.S.kus=[];B.S.sel=null;for(const r of [0,2,4])B.spawn('kus',r);ileri(5.6);}"); await sh('kalabalik')
            await J("()=>{const S=window.__b.S;S.harvest=91;S.state='win';window.__b.endScreen();}"); await pg.wait_for_timeout(1500); await sh('son'); k=await J("()=>{const r=document.getElementById('card').getBoundingClientRect(),e=document.getElementById('card');return [r.top>=0,r.bottom<=innerHeight,e.scrollHeight<=e.clientHeight+1]}"); rep('sonuç sığıyor', all(k), k)
            rep('sayfa hatası yok', not errs, errs[:3]); await c.close()
        await b.close()
asyncio.run(main())
