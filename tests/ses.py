#!/usr/bin/env python3
"""Ses testi: ortam, müzik ve efektleri gerçekten işleyip ölçer.  Kullanım: python3 tests/ses.py [wav_klasörü]"""
import asyncio, sys, os, base64, threading, http.server, functools
from playwright.async_api import async_playwright
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist'); WAV = sys.argv[1] if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=D)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://localhost:{srv.server_port}/index.html?2b'; RES = []
def rep(ad, ok, why=''): RES.append(ok); print(('PASS ' if ok else 'FAIL ') + ad + (' — ' + why if why else ''), flush=True)

# Çevrimdışı işleme: oyun durumu verilir, her 0,1 sn'de ortamTick çağrılır; dakikalar saniyeler içinde ölçülür.
KUR = """()=>{ window.__isle = async (sn, durum, o={}) => { const q=window.__ses, B=window.__b, eski=q.AC, sr=o.sr||32000;
  for (const k of ['efekt','ortam','muzik']) q.sesKur(k, (o.acik||['ortam']).includes(k));
  const c=new OfflineAudioContext(2, sn*sr, sr); Object.defineProperty(c,'state',{get:()=>'running'}); q.AC=c;
  const ov=document.body.classList.contains('ovon'); let enCok=0, ornek=[];
  const adim=async t=>{ const S=B.S, yed={}; const d={paused:false,nightA:0,dusk:0,wxv:0,weather:'güneşli',temp:24,state:'play',pests:[],...durum,...(o.degis?o.degis(t):{})};
    for(const k in d){yed[k]=S[k];S[k]=d[k];} document.body.classList.toggle('ovon',!!o.ov);
    try{ q.ortamTick(0.1); if(o.sfx) o.sfx(t,q.SFX); } finally { for(const k in yed)S[k]=yed[k]; document.body.classList.toggle('ovon',ov); }
    if(q.SES&&q.SES.ctx===c){ enCok=Math.max(enCok,q.SES.on+q.SES.n); ornek.push(q.SES.on+q.SES.n);} };
  await adim(0); for(let i=1;i<sn*10;i++) c.suspend(i/10).then(async()=>{ await adim(i/10); c.resume(); });
  const b=await c.startRendering(), L=b.getChannelData(0), R=b.getChannelData(1); let tepe=0; const rms=(a,z)=>{let s=0,n=0;for(let i=a*sr|0;i<z*sr&&i<L.length;i++){s+=(L[i]**2+R[i]**2)/2;n++;}return Math.sqrt(s/n);};
  for(let i=0;i<L.length;i++) tepe=Math.max(tepe,Math.abs(L[i]),Math.abs(R[i]));
  let tepe1=0; for(let i=0.9*sr|0;i<L.length;i++) tepe1=Math.max(tepe1,Math.abs(L[i])); const pen=[]; for(let i=1;i<sn*2-1;i++) pen.push(rms(i/2,i/2+0.5)); window.__son=c; let wav=null; if(o.wav){ const p=new Int16Array(L.length); for(let i=0;i<p.length;i++)p[i]=32767*Math.max(-1,Math.min(1,(L[i]+R[i])/2)); const u=new Uint8Array(p.buffer); let s=''; for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768)); wav=btoa(s); }
  q.AC=eski; await new Promise(r=>setTimeout(r,300)); return {rms:rms(2,sn),tepe,tepe1,pen,enCok,kalan:q.SES?q.SES.on+q.SES.n:0,ornek,wav,ilk:rms(sn*0.3,sn*0.45),son:rms(sn*0.85,sn)}; }; }"""
def yaz(ad, r):
    if WAV and r.get('wav'):
        import wave; os.makedirs(WAV, exist_ok=True); w = wave.open(f'{WAV}/{ad}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(32000); w.writeframes(base64.b64decode(r['wav'])); w.close()

async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
        errs = []
        async def yeni(init=''):
            ctx = await br.new_context(viewport={'width': 960, 'height': 540}, service_workers='block'); await ctx.route('**/*fonts.g*/**', lambda r: r.abort())
            if init: await ctx.add_init_script(init)
            pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); await pg.goto(URL); await pg.wait_for_timeout(300); return pg
        SAY = "for(const k of ['AudioContext']){const O=window[k];window.__acilan=0;window[k]=class extends O{constructor(...a){super(...a);window.__acilan++;}};}"
        pg = await yeni(SAY)
        r = await pg.evaluate("()=>{for(let i=0;i<200;i++)window.__ses.ortamTick(0.016);return [window.__acilan,window.__ses.AC===null];}")
        rep('1 Dokunmadan önce bağlam açılmıyor', r == [0, True], str(r))
        await pg.evaluate(KUR)
        # 2 ortam sahneleri
        sah = {'gunduz': '{}', 'sicak': "{weather:'sıcak',temp:35}", 'alacakaranlik': '{dusk:1}', 'gece': "{nightA:1,pests:[{type:'moth',night:true},{type:'moth',night:true}]}", 'yagmur': "{wxv:1,weather:'yağmurlu'}"}
        w = 'true' if WAV else 'false'; olc = {}
        for ad, d in sah.items():
            r = olc[ad] = await pg.evaluate(f"()=>window.__isle(30,{d},{{wav:{w}}})"); yaz(ad, r)
            rep(f'2 Ortam {ad}', 0.001 < r['rms'] < 0.06 and r['tepe'] < 0.5, f"RMS {r['rms']:.4f}, tepe {r['tepe']:.3f}")
        for ad, d in {'gunduz': '{}', 'gece': '{nightA:1}'}.items():
            r = await pg.evaluate(f"()=>window.__isle(60,{d},{{acik:['muzik'],wav:{w}}})"); yaz('muzik_' + ad, r)
            rep(f'2 Müzik {ad}', 0.001 < r['rms'] < 0.08 and r['tepe'] < 0.7, f"RMS {r['rms']:.4f}, tepe {r['tepe']:.3f}")
        r = await pg.evaluate("()=>window.__isle(30,{},{degis:t=>t<15?{}:{wxv:1,weather:'yağmurlu'}})"); f = max(abs(a - b) for a, b in zip(r['pen'], r['pen'][1:]))
        rep('2 Gündüz→yağmur ani değişince yumuşak geçiş', f < 0.01 and r['son'] > r['ilk'], f"yarım sn'lik pencereler arası en büyük RMS farkı {f:.4f}, önce {r['ilk']:.4f} sonra {r['son']:.4f}")
        # 3 kısma, kapatma
        r = await pg.evaluate("()=>window.__isle(20,{paused:true,wxv:1},{ov:true})"); k = r['rms'] / olc['yagmur']['rms']
        rep('3 Duraklatınca ~%25', 0.18 < k < 0.32, f"oran {k:.2f}")
        r = await pg.evaluate("()=>window.__isle(10,{nightA:1},{acik:[],sfx:(t,X)=>{for(const k in X)X[k](0)}})"); rep('3 Hepsi kapalı', r['tepe'] == 0, f"tepe {r['tepe']}")
        r = await pg.evaluate("""async()=>{ Object.defineProperty(document,'hidden',{get:()=>true,configurable:true}); const r=await window.__isle(10,{wxv:1},{acik:['ortam','muzik']}); delete document.hidden; return r; }"""); rep('3 Gizli sayfa', r['tepe'] == 0, f"tepe {r['tepe']}")
        # 5 tepe: bütün efektler aynı anda, her 0,1 sn'de
        r = await pg.evaluate("()=>window.__isle(6,{nightA:1,wxv:1},{acik:['efekt','ortam','muzik'],sfx:(t,X)=>{for(const k in X)X[k](2)}})")
        rep('4 Tüm efektler üst üste, tepe < 1', 0.1 < r['tepe'] < 1, f"tepe {r['tepe']:.3f}, en çok {r['enCok']} ses")
        ad = await pg.evaluate("()=>Object.keys(window.__ses.SFX)"); sat = []
        for k in ad:
            r = await pg.evaluate("k=>window.__isle(4,{},{acik:['efekt'],wav:%s,sfx:(t,X)=>{if(t===0)X.count();if(t===1)X[k](1)}})" % w, k); yaz('sfx_' + k, r); sat.append((k, r['tepe1']))
        rep('4 Her efekt tek başına duyuluyor', all(0.01 < t < 0.9 for _, t in sat), ' '.join(f'{k}:{t:.2f}' for k, t in sat))
        # 5 düğüm sayısı: Chrome'un yığınında yaşayan AudioNode'lar (çöp toplama sonrası)
        cdp = await pg.context.new_cdp_session(pg)
        async def canli():
            await cdp.send('HeapProfiler.collectGarbage'); o = await cdp.send('Runtime.evaluate', {'expression': 'AudioNode.prototype'}); q = await cdp.send('Runtime.queryObjects', {'prototypeObjectId': o['result']['objectId'], 'objectGroup': 'x'})
            v = await cdp.send('Runtime.callFunctionOn', {'objectId': q['objects']['objectId'], 'functionDeclaration': 'function(){return this.filter(n=>{try{return n.context===window.__son}catch(e){return false}}).length}', 'returnByValue': True}); await cdp.send('Runtime.releaseObjectGroup', {'objectGroup': 'x'}); return v['result']['value']
        await pg.evaluate("()=>{window.__yap=0;const P=BaseAudioContext.prototype;for(const k of Object.getOwnPropertyNames(P))if(/^create(Osc|Gain|Biq|BufferS|Ster)/.test(k)){const f=P[k];P[k]=function(...a){window.__yap++;return f.apply(this,a);};}}")
        say = []
        for sn in (60, 300):
            await pg.evaluate("()=>{window.__yap=0}")
            r = await pg.evaluate("sn=>window.__isle(sn,{},{sr:16000,acik:['efekt','ortam','muzik'],degis:t=>({nightA:(t/30|0)%2,wxv:(t/45|0)%2,pests:[{type:'moth',night:true}]}),sfx:(t,X)=>{const i=Math.round(t*10);if(i%3==0)X.munch();if(i%5==0)X.hit();if(i%20==0)X.pick();}})", sn)
            say.append((sn, await pg.evaluate('()=>window.__yap'), await canli(), r['enCok'], r['kalan']))
        rep('5 Düğüm birikmiyor', say[1][2] <= say[0][2] + 40 and say[1][2] < 160 and say[1][3] <= 70, '; '.join(f'{a} sn: üretilen {b}, yaşayan {c}, en çok eşzamanlı ses {d}, bitince {e}' for a, b, c, d, e in say))
        # 6 gerçek bağlam: anlık açma/kapama, ayar kalıcılığı
        await pg.evaluate("()=>{for(const k of ['efekt','ortam','muzik'])window.__ses.sesKur(k,true)}"); await pg.reload(); await pg.wait_for_timeout(300)
        r = await pg.evaluate("""async()=>{ document.querySelector('#go').disabled=false; const q=window.__ses,B=window.__b; q.SFX.count(); await new Promise(r=>setTimeout(r,300)); const st=q.AC.state;
          const an={}; for(const k of ['efekt','ortam','muzik']){an[k]=q.AC.createAnalyser();an[k].fftSize=32768;q.SES[k].connect(an[k]);}
          document.body.classList.remove('ovon'); Object.assign(B.S,{wxv:1,weather:'yağmurlu'}); let f=0; const iv=setInterval(()=>{B.S.paused=false;B.S.state='bekle';B.S.wxv=1;q.ortamTick(0.03);if(++f%10==0)q.SFX.pick();},30);
          const bek=n=>new Promise(r=>setTimeout(r,n)), ol=k=>{const a=new Float32Array(32768);an[k].getFloatTimeDomainData(a);return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);}, hep=()=>['efekt','ortam','muzik'].map(k=>+ol(k).toFixed(5));
          await bek(5500); const o={st,acik:hep()}; for(const k of ['efekt','ortam','muzik']){q.sesKur(k,false);await bek(2200);o[k]=hep();q.sesKur(k,true);await bek(2500);}
          Object.defineProperty(document,'hidden',{get:()=>true,configurable:true}); clearInterval(iv); document.dispatchEvent(new Event('visibilitychange')); await bek(600); o.gizli=q.AC.state; delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); await bek(400); o.donus=q.AC.state;
          q.sesKur('ortam',false);q.sesKur('efekt',false); o.kay=[localStorage['bag.muted'],localStorage['bag.ortamOff'],localStorage['bag.muzikOff']]; return o; }""")
        a = r['acik']; rep('6 Gerçek bağlamda katmanlar ayrı susuyor', a[0] > 1e-3 and a[1] > 1e-3 and r['efekt'][0] < 1e-4 < r['efekt'][1] and r['ortam'][1] < 1e-4 < r['ortam'][0] and r['muzik'][2] < 1e-4 < r['muzik'][1], str({k: r[k] for k in ('st', 'acik', 'efekt', 'ortam', 'muzik')}) + ' (sıra: efekt, ortam, müzik RMS)')
        rep('6 Gizlenince uyuyor, dönünce uyanıyor', r['gizli'] == 'suspended' and r['donus'] == 'running', f"{r['gizli']} → {r['donus']}")
        await pg.reload(); await pg.wait_for_timeout(300); s = await pg.evaluate("()=>['efekt','ortam','muzik','yok'].map(window.__ses.sesAyar)"); rep('6 Ayarlar kalıcı', s == [False, False, True, False] and r['kay'][:2] == ['true', 'true'], f"{s} {r['kay']}")
        # 7 WebAudio yok
        p2 = await yeni("delete window.AudioContext;delete window.webkitAudioContext;window.AudioContext=undefined;")
        r = await p2.evaluate("()=>{const q=window.__ses;for(const k in q.SFX)q.SFX[k](1);for(let i=0;i<50;i++)q.ortamTick(0.1);q.sesKur('muzik',false);q.sesKur('muzik',true);document.dispatchEvent(new Event('visibilitychange'));return q.AC;}")
        rep('7 WebAudio yokken hata yok', r is None and not errs, '; '.join(errs)); rep('8 Sayfa hatası yok', not errs, '; '.join(errs[:3]))
        await br.close()
    print(f'\nÖZET: {sum(RES)}/{len(RES)} PASS'); sys.exit(0 if all(RES) else 1)
asyncio.run(main())
