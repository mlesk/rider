import json, math
from playwright.sync_api import sync_playwright
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg = b.new_page(viewport={'width':480,'height':270})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and '404' not in m.text else None)
    pg.goto("http://localhost:8080/?debug=1&paused=1&seed=11&quality=medium")
    pg.wait_for_function('window.__forest && window.__forest.ready', timeout=300000)
    F = lambda js: pg.evaluate(js)
    start = F("window.__forest.player.pos.toArray()")
    # walk forward 5 s
    F("window.__forest.input.enabled = true; window.__forest.input.keys.add('KeyW')")
    F("window.__forest.step(0.016, 310)")
    walk = F("window.__forest.player.pos.toArray()")
    # run 5 s (stamina should drain)
    F("window.__forest.input.keys.add('ShiftLeft')")
    F("window.__forest.step(0.016, 310)")
    run = F("window.__forest.player.pos.toArray()")
    stam = F("window.__forest.player.stamina")
    d1 = math.dist(start, walk); d2 = math.dist(walk, run)
    print(f"walk 5s: {d1:.1f} m ({d1/5:.1f} m/s)  run 5s: {d2:.1f} m ({d2/5:.1f} m/s)  stamina {stam:.2f}")
    # jump
    F("window.__forest.input.keys.clear(); window.__forest.input.jumpPressed = true; window.__forest.step(0.016, 20)")
    print('after jump y-above-ground:', F("(()=>{const p=window.__forest.player; return p.pos.y - window.__forest.field.height(p.pos.x,p.pos.z)})()"))
    F("window.__forest.step(0.016, 80)")
    print('grounded again:', F("window.__forest.player.grounded"))
    # stream far away
    F("window.__forest.teleport(900, -700, 40, 0)")
    print('far teleport', json.dumps(F("window.__forest.info()")))
    # NaN check
    print('pos finite:', F("window.__forest.player.pos.toArray().every(Number.isFinite)"))
    # trunk collision: place player on a trunk and confirm push-out
    t = F("(()=>{const w=window.__forest.world; for (const ch of w.chunks.values()) if (ch.trunks.length) return [ch.trunks[0], ch.trunks[1], ch.trunks[2]]; })()")
    F(f"(()=>{{const pl=window.__forest.player; pl.pos.set({t[0]}, 0, {t[1]}); window.__forest.world.collide(pl.pos, 0.32);}})()")
    d = F(f"Math.hypot(window.__forest.player.pos.x-({t[0]}), window.__forest.player.pos.z-({t[1]}))")
    print(f'collision push-out distance {d:.2f} (trunk r={t[2]:.2f}+0.32)')
    # regenerate world
    F("window.__forest.newSeed(5)")
    pg.wait_for_function('window.__forest.ready', timeout=300000)
    print('after regenerate', json.dumps(F("window.__forest.info()")))
    F("window.__forest.step(0.016, 60); window.__forest.renderOnce()")
    print('page errors:', errs)
    b.close()
