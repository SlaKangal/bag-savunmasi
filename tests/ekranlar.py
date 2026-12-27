# Arayüz ekranları: harita, hikâye, ipucu, duraklatma, sonuç. Her birini fotoğraflar; taşma, güvenli alan ve doğruluk denetler.
# python3 tests/ekranlar.py [çıktı klasörü] [844x390,667x375,...] [--2b] [--yalniz=harita,son1]
import asyncio, sys, os, threading, http.server, functools
from playwright.async_api import async_playwright
ARG = [a for a in sys.argv[1:] if not a.startswith('--')]; OUT = ARG[0] if ARG else '/tmp/s/ui'; os.makedirs(OUT, exist_ok=True)
BOY = [tuple(map(int, v.split('x'))) for v in (ARG[1] if len(ARG) > 1 else '844x390').split(',')]; IKI = '--2b' in sys.argv
YAL = next((a[9:].split(',') for a in sys.argv if a.startswith('--yalniz=')), None)
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
# Diğer modüllerin ayar işlevleri henüz yoksa sahteleri kullanılır (varsa modül içindekiler öne geçer).
SAHTE = """localStorage.setItem('bag.tut','1'); { const a={efekt:true,ortam:true,muzik:false}; window.sesAyar=k=>a[k]; window.sesKur=(k,v)=>{a[k]=v;}; let q='oto'; window.kaliteAyar=()=>q; window.kaliteKur=v=>{q=v;}; window.__ses=[]; }"""
KAP = "document.getElementById('ov').classList.remove('on');document.body.classList.remove('ovon');"
BAS = "const B=window.__b;" + KAP
def son(lv, js, durum='win'): return BAS + f"B.newState({lv}); {{const S=B.S; S.pi=S.plan.length; S.gt=200; {js}; S.state='{durum}'; localStorage.setItem('bag.hkOff','true'); B.finishLevel();}}"
L1 = "Object.assign(S.l1,{thrAt:22,morningAt:30,firstOpen:39,prepAt:23,btAt:44});"
EK = [
  ('harita_ilk', BAS + "for(const k of ['best','best1','best3','hk_in1','tut'])localStorage.removeItem('bag.'+k); B.newState(1);__menu();", 0),
  ('harita_orta', BAS + "localStorage.setItem('bag.best1','2');localStorage.setItem('bag.hk_in1','true');localStorage.setItem('bag.tut','1');B.newState(1);__menu();", 0),
  ('harita_dolu', BAS + "localStorage.setItem('bag.best4','1');localStorage.setItem('bag.best1','3');localStorage.setItem('bag.best3','3');localStorage.setItem('bag.best','2');B.newState(1);__menu();", 0),
  ('hikaye_1', BAS + "localStorage.setItem('bag.hkOff','false');localStorage.removeItem('bag.hk_in1');B.newState(1);__menu();document.querySelector('#l1').click();", 0),
  ('hikaye_2', "document.querySelector('#stNext').click()", 0),
  ('hikaye_3', "document.querySelector('#stNext').click()", 0),
  ('hikaye_riza', BAS + "localStorage.removeItem('bag.hk_in3');localStorage.setItem('bag.best1','2');B.newState(1);__menu();document.querySelector('#l3').click();", 0),
  ('hikaye_uzun', "document.querySelector('#stNext').click();document.querySelector('#stNext').click()", 0),
  ('ipucu_1', BAS + "localStorage.setItem('bag.hkOff','true');B.newState(1);{const S=B.S;S.emek=900;for(const [c,r,k] of [[1,4,'ladybug'],[3,4,'trap'],[1,2,'ladybug'],[4,1,'trap']]){S.cd[k]=0;B.place(c,r,k);}for(let i=0;i<40;i++)B.update(1/60);}", 0),
  ('ipucu_3', BAS + "B.newState(3);{const S=B.S;S.temp=33;S.emek=900;B.place(1,4,'kukurt');for(let i=0;i<4;i++)B.update(1/60);}", 0),
  ('ipucu_2', BAS + "localStorage.removeItem('bag.tut');B.newState(2);B.S.tut=6;for(let i=0;i<4;i++)B.update(1/60);localStorage.setItem('bag.tut','1');", 0),
  ('duraklat', BAS + "localStorage.setItem('bag.hkOff','true');B.newState(3);B.S.paused=false;dispatchEvent(new KeyboardEvent('keydown',{key:'p'}));", 0),
  ('son1_iyi', "localStorage.setItem('bag.best1','0');" + son(1, L1 + "S.harvest=93.2;S.lossPest=4;S.killed=5;S.caught=7;S.flights=[{n:23,k:2,count:7,per:3.5,larvae:11,bt:11,bored:0}]"), 1),
  ('son1_kotu', "localStorage.setItem('bag.best1','2');" + son(1, "Object.assign(S.l1,{morningAt:30,firstOpen:39});S.harvest=71;S.lossLarva=21;S.lossPest=8;S.lossBy={aphid:8};S.killed=4;S.flights=[{n:23,k:0,count:0,per:null,larvae:12,bt:0,bored:12}]"), 1),
  ('son4', "localStorage.setItem('bag.best4','0');" + son(4, "S.harvest=91;S.riskOk=5;S.riskAll=5;S.lossBy={mildew:9};S.killed=22"), 1),
  ('son3_iki', "localStorage.setItem('bag.best3','0');" + son(3, "S.harvest=82;S.lossBurn=10.4;S.lossBy={kulleme:8};S.killed=14"), 1),
  ('son3_kayip', son(3, "S.pi=20;S.gt=120;S.harvest=66;S.lossBurn=2;S.offHeat=24;S.lossBy={kulleme:32};S.killed=6", 'lose'), 1),
  ('son2_usta', "localStorage.setItem('bag.best','0');" + son(2, "S.harvest=100;S.killed=41;S.caught=9;S.larvaKilled=14;S.flights=[{k:3,per:2.3,larvae:7,bt:7,bored:0},{k:3,per:1,larvae:3,bt:0,bored:3}]"), 1),
  ('son2_ilac', "localStorage.setItem('bag.best','0');" + son(2, "S.harvest=91;S.ilacUsed=2;S.killedGood=3;S.res=2;S.residue=3;S.killed=38;S.lossBy={aphid:8};S.flights=[{k:0,per:null,larvae:7,bt:0,bored:7}]"), 1),
  ('son_analiz', "document.querySelector('#anaAc').click()", 0),
]
DEN = """()=>{ const h=[],V={w:innerWidth,h:innerHeight},c=document.getElementById('card'),on=document.getElementById('ov').classList.contains('on'),tip=document.getElementById('tip'),mob=matchMedia('(pointer:coarse)').matches&&V.w>V.h&&V.w>800, L=mob?46:0;
  const ad=e=>e.id||e.className||e.tagName, kutu=on?c:tip.classList.contains('on')?tip:null; if(!kutu) return ['kutu yok'];
  const k=kutu.getBoundingClientRect(); if(k.left<L||k.right>V.w-L||k.top<0||k.bottom>V.h) h.push('ekran dışı '+[k.left,k.top,k.right,k.bottom].map(Math.round));
  const uzun=document.getElementById('analiz')&&!document.getElementById('analiz').hidden; if(on&&!uzun&&V.w>V.h&&c.scrollHeight>c.clientHeight+1&&!c.classList.contains('stcard')) h.push('kaydırma gerekiyor '+c.scrollHeight+'>'+c.clientHeight);
  if(!uzun) for(const e of kutu.querySelectorAll('p,b,h2,span,button')){ const r=e.getBoundingClientRect(); if(!r.width||e.closest('svg,.stface,.yd')||getComputedStyle(e).position==='absolute') continue; if(r.left<k.left-1||r.right>k.right+1||r.bottom>k.bottom+1&&V.w>V.h) h.push('taşma '+ad(e)); if(!/stSkip|tipX/.test(e.id)&&e.scrollWidth>e.clientWidth+1&&e.clientWidth&&getComputedStyle(e).display!=='inline') h.push('yazı sığmıyor '+ad(e)); }
  const hr=document.querySelector('.map'); if(on&&hr) for(const e of hr.querySelectorAll('.lvgo,.lvstars,.lvkl')) if(e.getBoundingClientRect().bottom>hr.getBoundingClientRect().bottom) h.push('haritadan taşma '+ad(e));
  if(on) for(const e of kutu.querySelectorAll('button')){ const r=e.getBoundingClientRect(); if(r.width&&(r.height<39.5||r.width<44)&&!e.disabled&&e.id!=='stSkip') h.push('küçük düğme '+ad(e)+' '+Math.round(r.width)+'x'+Math.round(r.height)); }
  return h; }"""
async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=KOK)); threading.Thread(target=srv.serve_forever, daemon=True).start(); top = gec = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for w, h in BOY:
            mob = w < 1000; ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if mob else 1, is_mobile=mob, has_touch=mob, service_workers='block'); await ctx.route(lambda u: 'google' in u, lambda r: r.abort()); await ctx.add_init_script(SAHTE)
            pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            if mob and w > 800: await (await ctx.new_cdp_session(pg)).send('Emulation.setSafeAreaInsetsOverride', {'insets': {'left': 47, 'right': 47, 'bottom': 21}})
            await pg.goto(f'http://localhost:{srv.server_port}/' + ('?2b' if IKI else ''), wait_until='domcontentloaded')
            if not IKI: await pg.wait_for_function('()=>window.__b&&window.__b.R3', timeout=60000)
            await pg.evaluate("()=>{ window.requestAnimationFrame=()=>0; document.getElementById('rot').classList.remove('need'); window.__menu=()=>{ const B=window.__b; B.S.state='play'; B.S.paused=false; dispatchEvent(new KeyboardEvent('keydown',{key:'p'})); document.querySelector('#pMenu').click(); }; }"); await pg.wait_for_timeout(300)
            for ad, js, sonuc in EK:
                if YAL and not any(ad.startswith(y) for y in YAL): continue
                if not ad.startswith('son'): await pg.evaluate("()=>document.getElementById('tip').classList.remove('on')")
                await pg.evaluate('()=>{' + js + '; window.__b.draw(); }'); await pg.wait_for_timeout(150)
                if ad == 'son1_iyi': await pg.wait_for_timeout(700); await pg.screenshot(path=f'{OUT}/{w}x{h}{"_2b" if IKI else ""}_son1_doluyor.png')
                await pg.wait_for_timeout(2500 if sonuc else 900); await pg.evaluate("()=>document.getAnimations().forEach(a=>{ try { a.finish(); } catch (e) {} })"); d = await pg.evaluate(DEN)
                if sonuc:
                    z = await pg.evaluate("()=>[document.querySelector('#sonYuzde').textContent,'%'+Math.max(0,Math.round(window.__b.S.harvest)),document.querySelectorAll('.uzm').length,document.querySelector('.iyi p').innerText+' / '+document.querySelector('.snr p').innerText]")
                    if z[0] != z[1]: d.append(f'yüzde {z[0]} != {z[1]}')
                    if abs(z[2] / 74 - int(z[1][1:]) / 100) > 0.01: d.append(f'sepet {z[2]}/74')
                await pg.screenshot(path=f'{OUT}/{w}x{h}{"_2b" if IKI else ""}_{ad}.png'); top += 1; gec += not d
                print('PASS' if not d else 'FAIL', f'{w}x{h}', ad, '; '.join(dict.fromkeys(d)), z[3].replace('\n', ' ') if sonuc else '', flush=True)
            # dokununca canlandırma atlanır; 'hareketi azalt' seçiliyse hiç başlamaz
            await pg.evaluate('()=>{' + EK[12][1] + '}'); await pg.wait_for_timeout(200); await pg.evaluate("()=>document.querySelector('.sepet').dispatchEvent(new MouseEvent('click',{bubbles:true}))")
            at = await pg.evaluate("()=>document.querySelector('#son').classList.contains('hzl')&&document.querySelector('#sonYuzde').textContent==='%93'"); await pg.emulate_media(reduced_motion='reduce'); await pg.evaluate('()=>{' + EK[12][1] + '}')
            az = await pg.evaluate("()=>document.querySelector('#son').classList.contains('hzl')&&document.querySelector('#sonYuzde').textContent==='%93'"); top += 2; gec += at + az; print('PASS' if at else 'FAIL', 'dokununca atla'); print('PASS' if az else 'FAIL', 'hareketi azalt')
            print('hatalar', errs); await ctx.close()
        await b.close()
    print(f'ÖZET {gec}/{top}')
asyncio.run(main())
