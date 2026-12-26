# Yaz sıcağı ayar taraması: başlangıç emeği x kompost hızı x ilk zararlıların gecikmesi x 3. günün sıklığı [külleme aralık, adet, bit aralık, adet] (insan gibi geç toplayan bot; insan testi değildir).
import asyncio, re, sys, json
from playwright.async_api import async_playwright
src = open('tests/insan.py').read()
Y = re.search(r'YAZ = """(.*?)""".replace', src, re.S).group(1); C = re.search(r'COLLECT = """(.*?)"""', src, re.S).group(1)
Y = Y.replace('COLLECT', C + " if (i%60===0){ es.push(S.emek); hs.push(S.harvest); }")
Y = Y.replace("([seed, kr, tl])=>{", "([seed, kr, tl, e0, dl, ks, kc, as, ac])=>{ const es=[], hs=[];")
Y = Y.replace("B.newState(3);", "const L=B.LEVELS[3], o=L.emek, op=L.plan; L.emek=e0; L.plan=JSON.parse(JSON.stringify(op)); for (const e of L.plan) if (e.type && Array.isArray(e.t) && e.t[0]<30) e.t=e.t.map((x,i)=>x+Math.max(0,dl-i*dl/3)); for (const e of L.plan) if (e.type && !Array.isArray(e.t) && ks) { if (e.type==='kulleme') { e.t.step=ks; e.t.count=kc; } else { e.t.step=as; e.t.count=ac; } } B.newState(3); L.emek=o; L.plan=op;")
Y = Y.replace("const S=B.S; S.paused=false;", "const S=B.S; S.paused=false; const sk0=(window.__sk||0);",1)
Y = Y.replace("B.update(1/60);", "if (sk0 && S.gt<45 && S.skyT>sk0) S.skyT=sk0; if (S.emek<50) window.__kom=(window.__kom||0)+1/60; B.update(1/60);",1)
Y = Y.replace("e2:0}", "es, hs}")
assert 'es, hs}' in Y and 'dl-i' in Y
# 'akilli': önce kompost kurar, sıcakta çalışmayacak kükürde emek harcamaz. Yaprak toplama gecikmesi aynı.
if len(sys.argv) > 3 and sys.argv[3] == 'akilli':
    a = "const k = p.type==='aphid'?'ladybug':'kukurt';"; assert a in Y
    Y = Y.replace(a, a + " if (k==='kukurt' && S.temp>=32) continue; if (p.x>620 && S.units.filter(u=>u.k==='kompost').length<3) continue;")
    assert "S.emek>=cost[kk]+40" in Y; Y = Y.replace("S.emek>=cost[kk]+40", "S.emek>=cost[kk]+(S.gt<40?0:40)")
cfg = json.loads(sys.argv[1]); N = int(sys.argv[2]) if len(sys.argv) > 2 else 16
import os
SK = float(os.environ.get('SK', '0'))  # ilk 45 sn'de gökten yaprak aralığı (0: değişmez)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html', wait_until='domcontentloaded'); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>document.getElementById('ov').classList.remove('on')")
        await pg.evaluate('v=>{window.__sk=v}', SK)
        av = lambda x: sum(x)/max(1,len(x))
        for e0, kr, dl, *fin in cfg:
            ks, kc, as_, ac = fin or (0, 0, 0, 0)
            rs = [await pg.evaluate("("+Y+")", [sd*37, kr, 12, e0, dl, ks, kc, as_, ac]) for sd in range(1, N+1)]
            g = lambda a, z: av([av(r['es'][a:z]) for r in rs if len(r['es']) > a])
            hh = lambda t: av([r['hs'][min(t, len(r['hs'])-1)] for r in rs])
            print(f"SONUC ilk45sn {SK} emek {e0} kompost {kr} gecikme {dl} 3.gün {fin}: {sum(r['st']=='win' for r in rs)}/{N} ort %{av([r['h'] for r in rs]):.1f} en kötü %{min(r['h'] for r in rs):.0f} | hasat 80.sn %{hh(80):.0f} 132.sn %{hh(132):.0f} | emek 0-30sn {g(0,30):.0f}, 30-80 {g(30,80):.0f}, 80-132 {g(80,132):.0f}, 132+ {g(132,999):.0f}", flush=True)
        await b.close()
asyncio.run(main())
