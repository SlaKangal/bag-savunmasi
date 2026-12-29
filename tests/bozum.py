# Bağ bozumu: toplama, dökülme, leke (damla yok), duvar güçlendirme/yıkılma, ana bit, sonuç; telefon boyunda dokunarak.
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
            c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block'); await c.route(lambda x: 'google' in x, lambda r: r.abort()); await c.add_init_script("localStorage.setItem('bag.hkOff','true');for(const k of ['aphid','kulleme','mildew'])localStorage.setItem('bag.gor_'+k,'true')")
            pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); J = pg.evaluate
            def rep(t, ok, x=''): print('PASS' if ok else 'FAIL', ad, t, x, flush=True)
            sh = lambda n: pg.screenshot(path=f'{OUT}/boz_{ad}_{n}.png')
            await pg.goto(f'http://localhost:{s.server_port}/{q}', wait_until='domcontentloaded'); await pg.wait_for_function("()=>window.__b && !document.getElementById('yuk').classList.contains('on')", timeout=60000); await pg.wait_for_timeout(500); await sh('harita')
            await pg.tap('#l7'); await pg.wait_for_timeout(1700); rep('bölüm açıldı', await J("()=>window.__b.S.level===7&&window.__b.S.state==='play'"))
            await J("()=>{ window.requestAnimationFrame=()=>0; window.ileri=n=>{const B=window.__b;for(let i=0;i<n*60;i++)B.update(1/60);B.S.tokens=[];B.S.banner=null;B.draw();}; const S=window.__b.S; S.tavuk=null; S.plan=[{t:999,type:'aphid',r:0}]; S.pi=0; S.emek=900; S.boz.forEach((b,i)=>{b.o=i===1?1:i===3?.8:.2;b.t=0}); ileri(1); document.getElementById('tip').classList.remove('on'); window.__b.draw(); window.__b.draw(); }")
            bx = await J("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
            async def tap(q): await pg.touchscreen.tap(bx[0]+q['x']*bx[2], bx[1]+q['y']*bx[2]); await J("()=>window.__b.draw()")
            await sh('olgun'); await tap(await J("()=>window.__b.bozYer(1)")); r = await J("()=>[window.__b.S.kasa,window.__b.S.emek]"); rep('olgun salkım toplandı', r == [1, 910], r)
            await tap(await J("()=>window.__b.bozYer(3)")); rep('ham salkım toplanmaz', await J("()=>window.__b.S.kasa") == 1)
            r = await J("()=>{const S=window.__b.S;S.boz[0].o=1;S.boz[0].t=0;const k=S.kacan;ileri(12);return S.kacan-k}"); rep('bekletilen salkım dökülür', r >= 1, r)
            await tap(await J("()=>window.__b.duvarYer(2)")); await sh('duvar_dugme'); d = await J("()=>{const q=window.__b.duvarYer(2);return {x:Math.max(80,q.x),y:Math.max(76,q.y-60)+23}}"); await tap(d); r = await J("()=>[window.__b.S.duvar[2].sv,window.__b.S.duvar[2].hp]"); rep('duvar dokunarak güçlendi', r == [1, 320], r)
            r = await J("()=>{const B=window.__b,S=B.S;S.pests=[];B.spawn('aphid',2);B.spawn('aphid',4);S.pests.forEach(p=>p.x=200);ileri(5);return [S.pests.length,S.duvar[2].hp<320,S.duvar[4].hp<120,S.harvest>98]}"); rep('böcekler duvarda duruyor', r == [2, True, True, True], r)
            await sh('duvar'); r = await J("()=>{const S=window.__b.S;ileri(5);return [S.duvar[4].hp,S.duvar[2].hp>0,S.lossBy&&S.lossBy.aphid]}"); rep('zayıf duvar yıkılır, güçlü dayanır', r[0] == 0 and r[1] and r[2] == 4, r)
            r = await J("()=>{const B=window.__b,S=B.S;B.place(3,2,'ladybug');const n=S.pests.length;ileri(6);return [n,S.pests.filter(p=>p.r===2).length]}"); rep('uğur böceği duvardaki biti temizler', r[1] == 0, r)
            await J("()=>{const S=window.__b.S;S.pests=[];S.gt=30;S.plan=[{t:31,ev:'fore',text:'Tahmin: yağmur',sub:'',risk:[1,3]},{t:71,ev:'day',text:'Yağmur',sub:'',weather:'yağmurlu',temp:15},{t:999,type:'aphid',r:0}];S.pi=0;ileri(2);ileri(6);for(const r of [0,2,4]){S.duvar[r].sv=1;S.duvar[r].max=S.duvar[r].hp=320;}document.getElementById('tip').classList.remove('on');window.__b.draw();}"); await sh('leke')
            await J("()=>{const B=window.__b,S=B.S;S.risk=null;S.boz.forEach(b=>b.o=.3);S.spawnT=0;S.pests=[];S.plan=[{t:S.gt+.1,type:'aphid',r:2,boss:true},{t:S.gt+12,type:'aphid',r:4,kanat:true},{t:S.gt+16,type:'aphid',r:0,kanat:true},{t:999,type:'aphid',r:0}];S.pi=0;ileri(20);document.getElementById('tip').classList.remove('on');B.draw();}"); r = await J("()=>[window.__b.S.pests.filter(p=>p.boss).length,window.__b.S.pests.length]"); rep('ana bit yavruluyor', r[0] == 1 and r[1] >= 3, r); await sh('anabit')
            r = await J("()=>{const B=window.__b,S=B.S;S.pests=[];S.units=[];S.duvar.forEach(d=>{d.hp=d.max=320;d.sv=1});B.place(3,1,'kompost');B.spawn('aphid',1,{kanat:true});ileri(21);const p=S.pests[0];return [Math.round(p.x),S.units.length,S.units[0].hp===S.units[0].max,S.duvar[1].hp<320]}"); rep('kanatlı bit aracı geçip duvara konar', r[0] < 195 and r[1] == 1 and r[2] and r[3], r)
            await J("()=>{const S=window.__b.S;S.harvest=91;S.kasa=25;S.bossOl=1;S.riskAll=5;S.riskOk=4;S.state='win';window.__b.endScreen();}"); await pg.wait_for_timeout(1500); await sh('son'); k = await J("()=>{const r=document.getElementById('card').getBoundingClientRect(),e=document.getElementById('card');return [r.top>=0,r.bottom<=innerHeight,e.scrollHeight<=e.clientHeight+1,localStorage.getItem('bag.best7')]}"); rep('sonuç sığıyor, 3 yıldız', k == [True, True, True, '3'], k)
            rep('sayfa hatası yok', not errs, errs[:3]); await c.close()
        await b.close()
asyncio.run(main())
