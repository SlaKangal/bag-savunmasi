# Günün Bağı ve araç geliştirme: haritadaki düğme, dokunarak geliştirme, sonuç, puan, seri, paylaşım, aynı gün = aynı bölüm.
import asyncio, sys, threading, http.server, functools
from playwright.async_api import async_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/g'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory='dist')); threading.Thread(target=s.serve_forever, daemon=True).start(); U=f'http://localhost:{s.server_port}/'
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True, service_workers='block', permissions=['clipboard-read','clipboard-write']); await c.route(lambda x: 'google' in x, lambda r: r.abort())
        await c.add_init_script("localStorage.setItem('bag.hikaye','0'); Object.defineProperty(navigator,'share',{value:undefined,configurable:true});")
        pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        def rep(ad, ok, x=''): print('PASS' if ok else 'FAIL', ad, x, flush=True)
        ac = "()=>window.__b && window.__b.R3 && !document.getElementById('yuk').classList.contains('on')"
        await pg.goto(U, wait_until='domcontentloaded'); await pg.wait_for_function(ac, timeout=60000); await pg.wait_for_timeout(400); rep('İlk gece geçilmeden kapalı', await pg.is_disabled('#gun')); await pg.screenshot(path=OUT+'/harita_kapali.png')
        await pg.evaluate("()=>localStorage.setItem('bag.best1','2')"); await pg.goto(U, wait_until='domcontentloaded'); await pg.wait_for_function(ac, timeout=60000); await pg.wait_for_timeout(400); await pg.screenshot(path=OUT+'/harita.png'); rep('düğme açık', not await pg.is_disabled('#gun'), (await pg.inner_text('#gun')).replace('\n',' | '))
        r = await pg.evaluate("()=>{const B=window.__b,a=JSON.stringify(B.gunBolumu('2027-01-05')),b=JSON.stringify(B.gunBolumu('2027-01-05')),x=JSON.stringify(B.gunBolumu('2027-01-06'));return [a===b,a!==x]}"); rep('aynı gün aynı, farklı gün farklı', all(r))
        await pg.tap('#gun'); await pg.wait_for_timeout(1800); rep('bölüm başladı', await pg.evaluate("()=>window.__b.S.level===5 && window.__b.S.state==='play'")); await pg.screenshot(path=OUT+'/gun_bas.png')
        await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; const B=window.__b,S=B.S; S.emek=600; S.tokens=[]; S.banner=null; document.getElementById('tip').classList.remove('on'); B.place(0,1,'kompost'); S.cd={kompost:0,ladybug:0}; for(const k of S.avail)S.cd[k]=0; B.place(2,2,'ladybug'); B.place(1,0,'ladybug'); S.fx=[]; B.draw(); }")
        bx = await pg.evaluate("()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width/960]}")
        async def tap(q): await pg.touchscreen.tap(bx[0]+q['x']*bx[2], bx[1]+q['y']*bx[2]); await pg.evaluate("()=>window.__b.draw()")
        yer = lambda cc,rr: pg.evaluate("([c,r])=>{const u=window.__b.S.units.find(u=>u.c===c&&u.r===r);return window.__b.R3.proj(window.__b.R3.wx(u.x),.2,window.__b.R3.zRow(r))}",[cc,rr])
        n0 = await pg.evaluate("()=>window.__b.S.units.length"); rep('araçlar kuruldu', n0>=2, n0)
        q = await yer(2,2); await tap(q); await pg.wait_for_timeout(300); await pg.screenshot(path=OUT+'/gelistir.png')
        q = await pg.evaluate("()=>window.__b.R3.proj(window.__b.R3.wx(window.__b.S.units.find(u=>u.c===2&&u.r===2).x),1.15,window.__b.R3.zRow(2))"); e0=await pg.evaluate("()=>window.__b.S.emek"); await tap({'x':q['x'],'y':q['y']-23}); r=await pg.evaluate("()=>{const u=window.__b.S.units.find(u=>u.c===2&&u.r===2);return [u.sv,window.__b.S.emek,u.hp===u.max]}"); rep('dokunarak geliştirildi', r[0]==1 and r[1]<e0 and r[2], [e0,r])
        await pg.evaluate("()=>{const B=window.__b;for(let i=0;i<70;i++)B.update(1/60);B.draw();}"); await pg.screenshot(path=OUT+'/gelisti.png')
        r=await pg.evaluate("()=>{const B=window.__b,S=B.S;S.emek=10;const u=S.units.find(u=>!u.sv);return [B.gelistir(u),S.emek,!!u.sv]}"); rep('emek yetmezse geliştirmez', r==[False,10,False], r)
        async def bitir(hv,win): await pg.evaluate("([h,w])=>{const S=window.__b.S;S.harvest=h;S.killed=30;S.hvK=[100,97,90,86,h];S.state=w?'win':'lose';window.__b.endScreen();}",[hv,win]); await pg.wait_for_timeout(1500)
        await bitir(84,True); await pg.screenshot(path=OUT+'/son.png'); await pg.tap('#gunPay'); await pg.wait_for_timeout(200); m=await pg.evaluate("()=>navigator.clipboard.readText()"); rep('paylaşım metni', 'Günün Bağı' in m and '%84' in m and '🟪' in m, '\n'+m)
        rep('seri 1', await pg.evaluate("()=>JSON.parse(localStorage.getItem('bag.gunSeri')).n")==1)
        kes=await pg.evaluate("()=>{const c=document.getElementById('card'),r=c.getBoundingClientRect();return [r.top>=-1,r.bottom<=innerHeight+1,[...c.querySelectorAll('button')].filter(b=>b.offsetParent&&(b.getBoundingClientRect().bottom>innerHeight)).length]}"); rep('sonuç ekrana sığıyor', kes[0] and kes[1] and kes[2]==0, kes)
        await pg.evaluate("()=>{const d=new Date();d.setDate(d.getDate()-1);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');localStorage.setItem('bag.gunSeri',JSON.stringify({son:k,n:4}))}"); await bitir(70,True); rep('dünden devam eden seri 5', await pg.evaluate("()=>JSON.parse(localStorage.getItem('bag.gunSeri')).n")==5); rep('düşük puan rekoru ezmez', 'Bugünkü rekorun' in await pg.inner_text('#card')); 
        await bitir(40,False); rep('kaybetmede hata yok', 'olmadı' in await pg.inner_text('#card')); await pg.screenshot(path=OUT+'/son_kayip.png')
        await pg.tap('#again'); await pg.wait_for_timeout(300); rep('tekrar dene yine Günün Bağı', await pg.evaluate("()=>window.__b.S.level===5&&window.__b.S.state==='play'"))
        await pg.evaluate("()=>{const B=window.__b;B.newState(1);B.place(1,1,'ladybug');}"); rep('İlk gece yıldızı etkilenmedi', await pg.evaluate("()=>localStorage.getItem('bag.best1')")=='2')
        rep('sayfa hatası yok', not errs, errs[:3]); await b.close()
asyncio.run(main())
