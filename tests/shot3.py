import asyncio
from playwright.async_api import async_playwright
BOT = """(until)=>{ const B=window.__b,S=B.S; const cost={kompost:50,ladybug:100,kukurt:75};
  for (let i=0;i<60*400 && S.state==='play' && S.gt<until;i++){ B.update(1/60); for (const tk of S.tokens) if(!tk.fly && tk.y>=tk.ty){tk.fly=true;S.emek+=tk.v;}
    for (const p of S.pests) { if (p.x>900) continue; const k = p.type==='aphid'?'ladybug':'kukurt'; const c = k==='ladybug'?1:2;
      if (!S.units.some(u=>u.r===p.r&&u.k===k) && !S.units.some(u=>u.c===c&&u.r===p.r) && S.emek>=cost[k] && S.cd[k]<=0) B.place(c,p.r,k); }
    if (!S.units.some(u=>u.c===0&&u.r===2) && S.emek>=90) B.place(0,2,'kompost'); } }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width':1280,'height':720}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await pg.wait_for_timeout(300)
        await pg.click('#l3'); await pg.wait_for_timeout(200)
        await pg.evaluate(BOT, 60); await pg.wait_for_timeout(400); await pg.screenshot(path='y_ilik.png')
        await pg.evaluate(BOT, 88); await pg.wait_for_timeout(400); await pg.screenshot(path='y_sicak.png')
        await pg.evaluate("()=>{ const S=window.__b.S; S.units.filter(u=>u.k==='kukurt').slice(0,2).forEach(u=>u.off=true); }"); await pg.wait_for_timeout(400); await pg.screenshot(path='y_kapali.png')
        await pg.evaluate(BOT, 400); await pg.wait_for_timeout(1500); await pg.screenshot(path='y_son.png')
        ctx = await b.new_context(viewport={'width':667,'height':375}, device_scale_factor=2, is_mobile=True, has_touch=True)
        m = await ctx.new_page(); await m.goto('file:///home/claude/bag-savunmasi/dist/index.html'); await m.wait_for_timeout(400); await m.screenshot(path='y_mobil_acilis.png')
        await m.tap('#l3'); await m.wait_for_timeout(1500); await m.screenshot(path='y_mobil_l3.png')
        print(errs); await b.close()
asyncio.run(main())
