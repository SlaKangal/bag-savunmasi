#!/usr/bin/env python3
"""Bağ Savunması uçtan uca test paketi.  Kullanım: python3 run_suite.py [html_yolu]"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright

SRC = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'dist', 'index.html'))
# Dosyadan açınca Chrome localStorage'ı yenilemede bazen yitiriyor; bu yüzden telefondaki gibi sunucudan açılır. ?2b: hızlı 2B görünüm.
import threading, http.server, functools
class _H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
_srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(_H, directory=os.path.dirname(SRC))); threading.Thread(target=_srv.serve_forever, daemon=True).start()
URL = f'http://localhost:{_srv.server_port}/{os.path.basename(SRC)}?2b'
RES = []
HUMAN_MS = 120
def rep(name, ok, why=''):
    RES.append((name, ok, why)); print(('PASS ' if ok else 'FAIL ') + name + (' — ' + why if why else ''), flush=True)

X0, Y0, CW, CH = 168, 108, 84, 84
def cell(c, r): return (X0 + c * CW + CW / 2, Y0 + r * CH + CH / 2)
def card(i): return (120 + i * 75 + 35, 52)
CI = {k: i for i, k in enumerate(['kompost', 'ladybug', 'trap', 'bordo', 'bt', 'ilac', 'kurek'])}

async def tap(pg, x, y):
    r = await pg.evaluate("()=>{const b=document.getElementById('cv').getBoundingClientRect();return [b.left,b.top,b.width/960];}")
    await pg.mouse.click(r[0] + x * r[2], r[1] + y * r[2])
    await pg.wait_for_timeout(HUMAN_MS)
async def adv(pg, secs, collect=True, stop=None):
    """sayfa içinde toplu update; stop: JS koşul ifadesi (S üzerinde)"""
    return await pg.evaluate("""([secs, collect, stop])=>{ const B=window.__b, S=B.S; const f = stop ? new Function('S','return ('+stop+')') : null;
      for (let i=0;i<secs*60;i++){ if (S.state!=='play') break; if (f && f(S)) break; B.update(1/60);
        if (collect) for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;} } return S.gt; }""", [secs, collect, stop])
async def S(pg, expr): return await pg.evaluate("()=>{const S=window.__b.S; return (" + expr + ");}")
async def ov_text(pg): return await pg.inner_text('#card') if await pg.is_visible('#ov.on') else ''

def attach(pg, errs):
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' and 'Failed to load resource' not in m.text and 'net::' not in m.text else None)

async def wait_end(pg, timeout=4000):
    for _ in range(timeout // 100):
        if await pg.is_visible('#ov.on'): return True
        await pg.wait_for_timeout(100)
    return False

async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await br.new_context(viewport={'width': 1280, 'height': 720}, service_workers='block')
        await ctx.add_init_script("try{localStorage.setItem('bag.unlockAll','true');localStorage.setItem('bag.hkOff','true')}catch(e){}")
        pg = await ctx.new_page(); errs = []; attach(pg, errs)

        # 1 İlk açılış
        await pg.goto(URL); await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(400)
        ok = await pg.is_visible('#ov.on') and await pg.is_visible('#l1') and await pg.is_visible('#go')
        rep('1 İlk açılış', ok and not errs, 'overlay/düğmeler ' + ('var' if ok else 'YOK') + ('; hatalar: ' + '; '.join(errs) if errs else ''))

        # 2 Sezon öğreticisi (gerçek tıklamalar)
        errs.clear()
        try:
            await pg.click('#go'); await pg.wait_for_timeout(150)
            await adv(pg, 6, False, "S.tokens.some(t=>t.y>=t.ty)")
            tk = await S(pg, "S.tokens.map(t=>[t.x,t.y])[0]")
            await tap(pg, *tk); st1 = await S(pg, 'S.tut')
            await tap(pg, *card(CI['kompost'])); await tap(pg, *cell(0, 2)); st2 = await S(pg, 'S.tut')
            await adv(pg, 1, False)
            await tap(pg, *card(CI['ladybug'])); await tap(pg, *cell(1, 2)); st3 = await S(pg, 'S.tut')
            await adv(pg, 40, True, "S.tut===7")
            await tap(pg, *card(CI['trap'])); await tap(pg, *cell(3, 1)); st4 = await S(pg, 'S.tut')
            await adv(pg, 40, True, "S.tut>=98")
            await pg.wait_for_timeout(5600)
            tut = await S(pg, 'S.tut'); gt0 = await S(pg, 'S.gt'); await adv(pg, 3, True); gt1 = await S(pg, 'S.gt')
            units = await S(pg, "S.units.map(u=>u.k).join(',')")
            ok = st1 >= 2 and st2 >= 4 and st3 >= 6 and st4 >= 8 and tut == 99 and gt1 > gt0 and not errs
            rep('2 Sezon öğreticisi', ok, f'adımlar {st1}→{st2}→{st3}→{st4}→{tut}, birimler [{units}], sezon saati {gt0:.1f}→{gt1:.1f}' + ('; hatalar: ' + '; '.join(errs) if errs else ''))
        except Exception as e: rep('2 Sezon öğreticisi', False, 'istisna: ' + str(e)[:200])

        # 6a yerel kayıt: tut
        await pg.wait_for_timeout(500); await pg.reload(); await pg.wait_for_timeout(400)
        await pg.click('#rehberAc'); rep('6a Kayıt: öğretici bitti bilgisi', await pg.is_visible('#tutAgain') and (await pg.evaluate("()=>localStorage.getItem('bag.tut')")) == '1', 'reload sonrası #tutAgain görünür mü')
        # 2b hızlı ardışık dokunuş (aynı kare içinde)
        global HUMAN_MS
        try:
            stuck = 0
            for _ in range(5):
                await pg.goto(URL); await pg.evaluate("()=>localStorage.clear()"); await pg.reload(); await pg.wait_for_timeout(300)
                await pg.click('#go'); await pg.wait_for_timeout(150); HUMAN_MS = 0
                await adv(pg, 6, False, "S.tokens.some(t=>t.y>=t.ty)")
                tk = await S(pg, "S.tokens.map(t=>[t.x,t.y])[0]")
                await tap(pg, *tk); await tap(pg, *card(CI['kompost'])); await tap(pg, *cell(0, 2)); HUMAN_MS = 120
                await pg.wait_for_timeout(300)
                if await S(pg, "S.tut===3 && S.units.some(u=>u.k==='kompost')"): stuck += 1
            rep('2b Öğretici – hızlı ardışık dokunuş', stuck == 0, f'5 denemede {stuck} kez öğretici "kompost koy" adımında takıldı (kompost yerleşmiş olsa da)')
        except Exception as e: rep('2b Öğretici – hızlı ardışık dokunuş', False, 'istisna: ' + str(e)[:200])
        HUMAN_MS = 120
        # öğretici bitti kaydını garanti et (2 başarısızsa 6a'yı ayrı ölç)
        await pg.evaluate("()=>localStorage.setItem('bag.tut','1')") if False else None


        # 3 İlk Gece: erken / doğru / hiç
        async def l1_run(kind):
            await pg.goto(URL); await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{window.__forceN=23; let s=7; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; };}"); await pg.click('#l1'); await pg.wait_for_timeout(150)
            if kind == 'doğru':
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'trap'))); await tap(pg, *cell(3, 1))
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'trap'))); await tap(pg, *cell(3, 3))
                await adv(pg, 40, True, "S.nightOn && S.units.filter(u=>u.k==='trap').length && S.nightCount/S.units.filter(u=>u.k==='trap').length>=1.5")
                await adv(pg, 30, True, "S.emek>=75")
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'bt')))
                await adv(pg, 40, True, "S.btReady")
                await adv(pg, 40, True, "S.larvae.some(l=>l.st==='open') && (!S.larvae.some(l=>l.st==='egg') || Math.max(...S.larvae.filter(l=>l.st==='open').map(l=>l.t))>6.5)")
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'bt'))); await tap(pg, 76, Y0 + 2 * CH + 30)
            elif kind == 'erken':
                await adv(pg, 40, True, "S.nightOn")
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'bt')))
                await adv(pg, 40, True, "S.btReady")
                await tap(pg, *card(await pg.evaluate("k=>window.__b.slotOf(k)", 'bt'))); await tap(pg, 76, Y0 + 2 * CH + 30)
            prep = await S(pg, 'S.l1.prepAt'); bt = await S(pg, 'S.l1.btAt'); fo0 = await S(pg, 'S.l1.firstOpen')
            await adv(pg, 120, True)
            ended = await wait_end(pg); txt = await ov_text(pg)
            lesson = await pg.evaluate("()=>{const d=document.querySelector('#card .facts div');return d?d.innerText:'';}")
            stars = await pg.evaluate("()=>[...document.querySelectorAll('#card .stars svg path')].filter(p=>p.getAttribute('fill')==='#ffb627').length")
            fl = await S(pg, 'S.flights[0]'); fo = await S(pg, 'S.l1.firstOpen')
            return ended, txt, stars, fl, prep, bt, fo, lesson
        for kind in ['erken', 'doğru', 'hiç']:
            errs.clear()
            try:
                ended, txt, stars, fl, prep, bt, fo, lesson = await l1_run(kind)
                line = txt.replace('\n', ' | ')
                if kind == 'erken': ok = ended and fl['bt'] == 0 and ('erken' in lesson.lower() or 'çıkmadan' in lesson or 'yumurta' in lesson.lower()) and 'işe yaradı' not in lesson
                if kind == 'doğru': ok = ended and fl['bt'] == fl['larvae'] and fl['bored'] == 0 and 'haber verdi' in lesson
                if kind == 'hiç': ok = ended and fl['bt'] == 0 and 'hazırlamadın' in lesson
                rep(f'3 İlk Gece – {kind} Bt', ok and not errs, f"yıldız {stars}, yumurta {fl['larvae']}, Bt {fl['bt']}, tanede {fl['bored']}, hazırlık {prep}, püskürtme {bt}, ilk tırtıl {fo}; ders metni: {lesson[:160]}" + ('; hatalar: ' + '; '.join(errs) if errs else ''))
            except Exception as e: rep(f'3 İlk Gece – {kind} Bt', False, 'istisna: ' + str(e)[:200])
        # 3d düğmeler
        try:
            await pg.click('#again'); await pg.wait_for_timeout(200)
            a = await S(pg, "[S.level, S.state, Math.round(S.gt), S.emek, S.flights.length, S.units.length]")
            await adv(pg, 120, True); await wait_end(pg)
            await pg.click('#next'); await pg.wait_for_timeout(200)
            b = await S(pg, "[S.level, S.state, Math.round(S.gt), S.emek, S.flights.length, S.units.length]")
            rep('3d Tekrar oyna / Sonraki bölüm', a[0] == 1 and a[1] == 'play' and a[4] == 0 and b[0] == 3 and b[1] == 'play' and b[4] == 0, f'tekrar: {a}, sonraki (Yaz): {b}')
        except Exception as e: rep('3d Tekrar oyna / Sezona geç', False, 'istisna: ' + str(e)[:200])

        # 4 Sezon kazanma / kaybetme
        WIN = """()=>{ const B=window.__b, S=B.S; S.tut=99; const want=[['kompost',0,0],['kompost',0,2],['kompost',0,4],['ladybug',1,2],['trap',3,2],['kompost',0,1],['kompost',0,3],['ladybug',1,1],['ladybug',1,3],['ladybug',1,0],['ladybug',1,4],['bordo',2,2],['bordo',2,1],['bordo',2,3],['bordo',2,0],['bordo',2,4],['trap',3,0],['trap',3,4],['ladybug',4,0],['ladybug',4,2],['ladybug',4,4]];
          const cost={kompost:50,ladybug:100,trap:25,bordo:75};
          for (let i=0;i<60*420 && S.state==='play';i++){ B.update(1/60); for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;}
            const k=S.units.filter(u=>u.k==='trap').length, f=S.flights.length;
            const want_bt=(S.nightOn && k && S.nightCount/k>=1.5) || (f && S.flights[f-1].larvae>=4 && S.larvae.some(l=>l.f===f-1&&l.st==='egg'));
            if (want_bt && !S.btReady && S.btPrep==null) B.prepBt();
            const reserve=((want_bt||S.nightOn) && !S.btReady && S.btPrep==null)?75:0;
            const open=S.larvae.filter(l=>l.st==='open'), eggs=S.larvae.filter(l=>l.st==='egg'&&l.hatch!=null).length;
            if (S.btReady && open.length && (eggs===0 || Math.max(...open.map(l=>l.t))>6.5)) B.useBt();
            for (const [kk,c,r] of want){ const key=kk+c+r; window.__done=window.__done||{}; if (window.__done[key] || S.units.some(u=>u.c===c&&u.r===r)) continue; if (S.emek-reserve>=cost[kk] && S.cd[kk]<=0) { B.place(c,r,kk); if (S.units.some(u=>u.c===c&&u.r===r)) window.__done[key]=1; } break; } }
          return [S.state, +S.harvest.toFixed(1), Math.round(S.gt)]; }"""
        for kind in ['kazanma', 'kaybetme']:
            errs.clear()
            try:
                await pg.goto(URL); await pg.wait_for_timeout(300)
                await pg.evaluate("()=>{ localStorage.setItem('bag.tut','1'); let s=11; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }")
                await pg.reload(); await pg.wait_for_timeout(300)
                await pg.evaluate("()=>{ let s=11; Math.random=()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }")
                await pg.click('#go'); await pg.wait_for_timeout(150)
                r = await pg.evaluate(WIN) if kind == 'kazanma' else await pg.evaluate("()=>{const B=window.__b,S=B.S;S.tut=99;for(let i=0;i<60*420&&S.state==='play';i++)B.update(1/60);return [S.state,+S.harvest.toFixed(1),Math.round(S.gt)];}")
                ended = await wait_end(pg); txt = await ov_text(pg)
                await pg.click('#again'); await pg.wait_for_timeout(200)
                z = await S(pg, "[S.level,S.state,S.emek,S.harvest,S.units.length,S.flights.length,S.larvae.length,S.pests.length,Math.round(S.gt),S.btReady,S.btPrep]")
                exp = 'win' if kind == 'kazanma' else 'lose'
                ok = r[0] == exp and ended and z[:8] == [2, 'play', 150, 100, 0, 0, 0, 0] and z[9] is False and z[10] is None
                rep(f'4 Sezon {kind}', ok and not errs, f'sonuç {r}, ekran: {txt.splitlines()[0] if txt else "YOK"}; tekrar oyna sonrası durum {z}' + ('; hatalar: ' + '; '.join(errs) if errs else ''))
            except Exception as e: rep(f'4 Sezon {kind}', False, 'istisna: ' + str(e)[:200])
        best = await pg.evaluate("()=>localStorage.getItem('bag.best')")
        rep('6c Kayıt: best', best is not None and int(best) >= 1, f'bag.best={best} (sezon galibiyetinden sonra); not: İlk Gece sonucu best kaydetmiyor' )

        # 5 sekmeden ayrılıp dönme
        errs.clear()
        try:
            await pg.goto(URL); await pg.wait_for_timeout(300); await pg.click('#l1'); await pg.wait_for_timeout(1000)
            g0 = await S(pg, 'S.gt'); other = await ctx.new_page(); await other.goto('about:blank'); await other.bring_to_front()
            await pg.wait_for_timeout(4000); hid = await pg.evaluate('()=>document.hidden')
            await pg.bring_to_front(); await other.close(); await pg.wait_for_timeout(500)
            g1 = await S(pg, 'S.gt'); st = await S(pg, 'S.state')
            # zorla gizli olay simülasyonu: uzun kare boşluğu
            jump = await pg.evaluate("""async()=>{ const S=window.__b.S; const a=S.gt; await new Promise(r=>setTimeout(r,50)); const t0=performance.now(); while(performance.now()-t0<1500){} await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); return S.gt-a; }""")
            ok = st == 'play' and (g1 - g0) <= 5.0 and jump < 0.3 and not errs
            rep('5 Sekmeden ayrılıp dönme', ok, f'arka planda gizli={hid}, 4,5 sn gerçek zamanda oyun saati +{g1-g0:.2f} sn; 1,5 sn donma sonrası sıçrama +{jump:.3f} sn' + ('; hatalar: ' + '; '.join(errs) if errs else ''))
        except Exception as e: rep('5 Sekmeden ayrılıp dönme', False, 'istisna: ' + str(e)[:200])

        # 6b muted kalıcılığı
        try:
            m0 = await pg.evaluate("()=>localStorage.getItem('bag.muted')")
            if not await pg.is_visible('#pSound'): await tap(pg, 648 + 284, 28); await pg.wait_for_timeout(100)
            await pg.click('#pSound'); m1 = await pg.evaluate("()=>localStorage.getItem('bag.muted')")
            await pg.wait_for_timeout(500); await pg.reload(); await pg.wait_for_timeout(300); m2 = await pg.evaluate("()=>localStorage.getItem('bag.muted')")
            await pg.click('#l1'); await pg.wait_for_timeout(100)
            rep('6b Kayıt: ses kapalı', m1 != m0 and m2 == m1, f'önce {m0}, tıklayınca {m1}, reload sonrası {m2}')
        except Exception as e: rep('6b Kayıt: ses kapalı', False, 'istisna: ' + str(e)[:200])

        # 7 oyun ortasında reload
        errs.clear()
        try:
            await pg.click('#ov.on #l1') if await pg.is_visible('#ov.on') else None
            await adv(pg, 25, True); await pg.reload(); await pg.wait_for_timeout(500)
            ok = await pg.is_visible('#ov.on') and await pg.is_visible('#l1')
            await pg.click('#go'); await pg.wait_for_timeout(300); st = await S(pg, 'S.state')
            rep('7 Oyun ortasında yeniden açma', ok and st == 'play' and not errs, f'açılış ekranı {"geldi" if ok else "GELMEDİ"}, yeni oyun durumu {st}' + ('; hatalar: ' + '; '.join(errs) if errs else ''))
        except Exception as e: rep('7 Oyun ortasında yeniden açma', False, 'istisna: ' + str(e)[:200])

        await br.close()
    n = sum(1 for r in RES if r[1]); print(f'\nÖZET: {n}/{len(RES)} PASS'); [print('  FAIL:', r[0]) for r in RES if not r[1]]
asyncio.run(main())
