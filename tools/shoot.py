import sys, json, time
from playwright.sync_api import sync_playwright

# usage: shoot.py <url> <out_prefix> <json list of shots: [{x,z,yaw,pitch,preset,name}]> [w] [h]
url, prefix, shots = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
W = int(sys.argv[4]) if len(sys.argv) > 4 else 960
H = int(sys.argv[5]) if len(sys.argv) > 5 else 540
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=[
        '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
        '--enable-webgl', '--no-sandbox'])
    pg = b.new_page(viewport={'width': W, 'height': H})
    logs = []
    pg.on('console', lambda m: logs.append(f'[{m.type}] {m.text}'))
    pg.on('pageerror', lambda e: logs.append(f'[pageerror] {e}'))
    t0 = time.time()
    pg.goto(url)
    try:
        pg.wait_for_function('window.__forest && window.__forest.ready', timeout=300000)
    except Exception as e:
        print('TIMEOUT waiting ready', e)
    print('ready in %.1fs' % (time.time() - t0))
    for s in shots:
        t1 = time.time()
        if s.get('find') == 'water':
            pos = pg.evaluate('''() => { const f = window.__forest.field; let best = null;
              for (let r = 120; r < 900 && !best; r += 20) for (let a = 0; a < 6.28; a += 0.2) { const x = Math.cos(a)*r, z = Math.sin(a)*r;
                if (f.height(x, z) < -3.6 && f.trailDistance(x,z) > 0) { best = [x, z]; break; } }
              if (!best) return null;
              // step back toward origin until dry land, ~12 m from shore
              let [x, z] = best; const dx = -x/Math.hypot(x,z), dz = -z/Math.hypot(x,z);
              for (let i = 0; i < 80; i++) { if (f.height(x, z) > -2.2) break; x += dx*2; z += dz*2; }
              return [x, z, Math.atan2(-dx, -dz)*180/Math.PI + 180]; }''')
            print('water at', pos)
            if pos: s['x'], s['z'], s['yaw'] = pos[0], pos[1], pos[2]
        if s.get('preset'): pg.evaluate(f"window.__forest.setPreset('{s['preset']}')")
        pg.evaluate(f"window.__forest.teleport({s['x']},{s['z']},{s.get('yaw',0)},{s.get('pitch',0)})")
        pg.evaluate("window.__forest.step(0.016, 30)")
        pg.evaluate("window.__forest.renderOnce()")
        pg.evaluate("window.__forest.renderOnce()")
        pg.screenshot(path=f"{prefix}_{s['name']}.png")
        print(s['name'], 'shot in %.1fs' % (time.time() - t1), pg.evaluate("JSON.stringify(window.__forest.info())"))
    for l in logs[:40]: print(l)
    b.close()
