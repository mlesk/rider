import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD } from './Config.js';
import { rng3 } from './Random.js';
import { bayAt, bridges, LIGHTHOUSE, BAY_SEGS } from './Bay.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(), Y = new THREE.Vector3(0, 1, 0);
const srgb = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);

// colour each geometry piece, then merge (vertex colours)
function paint(g, c) { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
function merge(parts) { return mergeGeometries(parts.map(([g, c, x = 0, y = 0, z = 0, ry = 0]) => { let gg = g.index ? g.toNonIndexed() : g; gg.deleteAttribute('uv'); if (ry) gg.rotateY(ry); gg.translate(x, y, z); return c ? paint(gg, c) : gg; })); }
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);

/** gable roof prism: ridge along x at height H over a span of D (z), ridge offset dz (saltbox) */
function gable(W, H, D, dz = 0, over = 0.35) {
  const w = W / 2 + over, d = D / 2 + over;
  const v = [
    [-w, 0, d], [w, 0, d], [w, H, dz], [-w, H, dz],     // front slope
    [w, 0, -d], [-w, 0, -d], [-w, H, dz], [w, H, dz],   // back slope
  ];
  const P = [], idx = [];
  const quad = (a, b, c, d2) => { const o = P.length / 3; for (const k of [a, b, c, d2]) P.push(...v[k]); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  quad(0, 1, 2, 3); quad(4, 5, 6, 7);
  const tri = (a, b, c) => { const o = P.length / 3; P.push(...a, ...b, ...c); idx.push(o, o + 1, o + 2); };
  tri([-w + over, 0, d - over], [-w + over, H - 0.02, dz], [-w + over, 0, -d + over]);   // gable ends (inset)
  tri([w - over, 0, -d + over], [w - over, H - 0.02, dz], [w - over, 0, d - over]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** New England house variants: siding (instance-coloured), roof (instance-coloured), details (vertex colours) */
function buildHouses() {
  const glass = srgb(0.08, 0.1, 0.13), trim = srgb(0.93, 0.92, 0.88), shutter = srgb(0.08, 0.12, 0.1), brick = srgb(0.45, 0.2, 0.14), door = srgb(0.45, 0.08, 0.07);
  const out = [];
  const windows = (W, H, D, rows, cols, y0, faces, parts) => {
    for (const f of faces) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = -W / 2 + (W / cols) * (c + 0.5), y = y0 + r * 2.7, z = f * (D / 2 + 0.03);
      parts.push([B(1.0, 1.45, 0.06), trim, x, y, z], [B(0.82, 1.25, 0.08), glass, x, y, z], [B(0.34, 1.45, 0.07), shutter, x - 0.72, y, z], [B(0.34, 1.45, 0.07), shutter, x + 0.72, y, z]);
    }
  };
  const corners = (W, H, D, parts) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push([B(0.2, H, 0.2), trim, sx * W / 2, H / 2, sz * D / 2]); };
  // 1. two-storey centre-chimney colonial
  {
    const W = 11, H = 6.2, D = 7.8, det = [];
    windows(W, H, D, 2, 5, 1.8, [1, -1], det); corners(W, H, D, det);
    det.push([B(1.2, 2.3, 0.1), door, 0, 1.15, D / 2 + 0.05], [B(1.6, 0.3, 0.3), trim, 0, 2.45, D / 2 + 0.1], [B(1.3, 2.8, 1.3), brick, 0, H + 2.6, 0]);
    out.push({ walls: B(W, H, D).translate(0, H / 2, 0), roof: gable(W, 3.3, D).translate(0, H, 0), det: merge(det), W, D });
  }
  // 2. Cape Cod with dormers
  {
    const W = 10, H = 3.3, D = 8, det = [];
    windows(W, H, D, 1, 4, 1.6, [1, -1], det); corners(W, H, D, det);
    det.push([B(1.2, 2.2, 0.1), door, 0, 1.1, D / 2 + 0.05], [B(1.2, 2.2, 1.2), brick, W / 2 - 1.4, H + 3.6, 0]);
    for (const x of [-2.4, 2.4]) det.push([B(1.6, 1.6, 1.6), trim, x, H + 1.8, D / 2 - 1.6], [B(0.9, 1.1, 0.08), glass, x, H + 1.8, D / 2 - 0.78]);
    out.push({ walls: B(W, H, D).translate(0, H / 2, 0), roof: gable(W, 4.4, D).translate(0, H, 0), det: merge(det), W, D });
  }
  // 3. saltbox
  {
    const W = 10, H = 6, D = 9, det = [];
    windows(W, H, D, 2, 4, 1.8, [1], det); windows(W, H, D, 1, 4, 1.8, [-1], det); corners(W, H, D, det);
    det.push([B(1.2, 2.3, 0.1), door, 0.4, 1.15, D / 2 + 0.05], [B(1.3, 2.4, 1.3), brick, -1, H + 3.4, 0.8]);
    out.push({ walls: B(W, H, D).translate(0, H / 2, 0), roof: gable(W, 3.6, D, 1.6).translate(0, H, 0), det: merge(det), W, D });
  }
  return out;
}

const SIDING = [[0.93, 0.92, 0.88], [0.93, 0.92, 0.88], [0.62, 0.6, 0.56], [0.55, 0.52, 0.47], [0.9, 0.84, 0.62], [0.58, 0.64, 0.56], [0.55, 0.16, 0.12], [0.25, 0.3, 0.4]];
const ROOF = [[0.18, 0.18, 0.19], [0.26, 0.25, 0.24], [0.33, 0.27, 0.22], [0.2, 0.22, 0.25]];

/** Builds the man-made parts of the East Bay world per chunk: houses, stone walls, bridges, crossings, lighthouse, boats. */
export class Town {
  constructor(world) {
    this.w = world;
    this.houses = buildHouses();
    this.mat = {
      siding: new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 }),
      roof: new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 }),
      det: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 }),
      deck: new THREE.MeshStandardMaterial({ color: srgb(0.46, 0.45, 0.43), roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
      steel: new THREE.MeshStandardMaterial({ color: srgb(0.16, 0.2, 0.18), roughness: 0.5, metalness: 0.6 }),
      conc: new THREE.MeshStandardMaterial({ color: srgb(0.6, 0.58, 0.55), roughness: 0.9 }),
      white: new THREE.MeshStandardMaterial({ color: srgb(0.95, 0.95, 0.93), roughness: 0.6 }),
      hull: new THREE.MeshStandardMaterial({ color: srgb(0.96, 0.96, 0.95), roughness: 0.35, metalness: 0.1 }),
      sail: new THREE.MeshStandardMaterial({ color: srgb(0.97, 0.95, 0.9), roughness: 0.8, side: THREE.DoubleSide }),
      asph: new THREE.MeshStandardMaterial({ map: crossingTex(), roughness: 0.9 }),
    };
    // scanned surfaces, laid on in world space so boards and shingles keep their real size whatever the box they cover
    const sc = world.scan && world.scan.built;
    const lay = (m, tex, scale, mean) => { m.onBeforeCompile = (sh) => {
      sh.uniforms.uScanTex = { value: tex };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSW; varying vec3 vSN;')
        .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
          #ifdef USE_INSTANCING
            vSW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vSN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
          #else
            vSW = (modelMatrix * vec4(transformed, 1.0)).xyz; vSN = normalize(mat3(modelMatrix) * objectNormal);
          #endif`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSW; varying vec3 vSN; uniform sampler2D uScanTex;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          { vec3 an = abs(vSN); vec2 suv = an.y > 0.55 ? vSW.xz : (an.x > an.z ? vSW.zy : vSW.xy);
            diffuseColor.rgb *= clamp(texture2D(uScanTex, suv * ${scale.toFixed(3)}).rgb / vec3(${mean.join(',')}), 0.35, 1.8); }`);
    }; };
    if (sc) { lay(this.mat.siding, sc.siding, 0.5, [0.469, 0.392, 0.347]); lay(this.mat.roof, sc.roof, 0.45, [0.3, 0.256, 0.195]); lay(this.mat.deck, sc.concrete, 0.35, [0.092, 0.093, 0.087]); lay(this.mat.conc, sc.concrete, 0.35, [0.092, 0.093, 0.087]); }
    this.unit = B(1, 1, 1);
    this.post = new THREE.CylinderGeometry(0.06, 0.06, 1.1, 6).translate(0, 0.55, 0);
    this.pier = new THREE.CylinderGeometry(0.45, 0.55, 1, 10).translate(0, -0.5, 0);
    const hull = new THREE.SphereGeometry(1, 16, 8); hull.scale(1, 0.38, 3.2); hull.translate(0, 0.1, 0);
    const keel = B(0.25, 0.9, 2.6).translate(0, -0.35, 0);
    this.boatHull = mergeGeometries([hull, keel].map((g) => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }));
    this.mast = new THREE.CylinderGeometry(0.06, 0.07, 9, 6).translate(0, 4.8, 0.4);
    const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 8.4), new THREE.Vector2(-3.4, 0)]);
    this.sail = new THREE.ShapeGeometry(sh).rotateY(Math.PI / 2).translate(0, 0.6, 0.45);
  }

  _inst(geo, mat, list, g, colorOf, shadow = true) {
    if (!list.length) return null;
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((o, i) => { m.setMatrixAt(i, o.m); if (colorOf) m.setColorAt(i, colorOf(o)); });
    m.castShadow = shadow; m.receiveShadow = true; m.computeBoundingSphere(); g.add(m);
    return m;
  }

  build(ch) {
    const W = this.w, f = W.field, S = WORLD.chunkSize, x0 = ch.cx * S, z0 = ch.cz * S, g = new THREE.Group();
    const r = rng3(ch.cx, ch.cz, 9191, f.seed), b = { w: {} }, cp = {};
    const lots = [[], [], []], walls = [], extra = [];
    const crossings = new Set();
    // ---- houses on lots beside the path in the towns, gable end or front to the path ----
    for (let u = Math.floor(z0 / 26) * 26; u < z0 + S; u += 26) {
      bayAt(u, b); if (b.w.town < 0.6) continue;
      f.corridorAt(0, u, cp);
      for (const side of [-1, 1]) {
        if (r() < 0.25) continue;
        const lat = 34 + 14 * r(), x = cp.x - side * lat, z = u + (r() - 0.5) * 6;
        if (x < x0 || x >= x0 + S || z < z0 || z >= z0 + S) continue;
        const h = f.height(x, z); if (h < WORLD.waterLevel + 0.8) continue;
        const v = Math.floor(r() * 3), H = this.houses[v], face = side > 0 ? Math.PI / 2 : -Math.PI / 2;   // front faces the path
        const rot = face + (r() - 0.5) * 0.15;
        _q.setFromAxisAngle(Y, rot); _m.compose(_p.set(x, h - 0.25, z), _q, _s.set(1, 1, 1));
        lots[v].push({ m: _m.clone(), si: SIDING[Math.floor(r() * SIDING.length)], ro: ROOF[Math.floor(r() * ROOF.length)] });
        // collision: three circles along the house
        const ax = Math.cos(rot), az = -Math.sin(rot);
        for (const t of [-0.33, 0, 0.33]) extra.push(x + ax * H.W * t, z + az * H.W * t, H.D * 0.5, h + 7);
      }
    }
    this.houses.forEach((H, v) => {
      this._inst(H.walls, this.mat.siding, lots[v], g, (o) => _c.setRGB(...o.si, THREE.SRGBColorSpace));
      this._inst(H.roof, this.mat.roof, lots[v], g, (o) => _c.setRGB(...o.ro, THREE.SRGBColorSpace));
      this._inst(H.det, this.mat.det, lots[v], g, null);
    });
    // ---- dry-stone walls along the path through the woods, parks and town ----
    for (let u = Math.floor(z0 / 0.9) * 0.9; u < z0 + S; u += 0.9) {
      bayAt(u, b); const wall = b.w.woods * 0.9 + b.w.park * 0.6 + b.w.town * 0.7;
      if (wall < 0.5 || Math.sin(u / 37) + Math.sin(u / 11) < -0.6) continue;     // walls with breaks
      f.corridorAt(0, u, cp);
      for (const side of [-1, 1]) {
        const lat = 8.5 + 0.4 * Math.sin(u / 23), x = cp.x - side * lat, z = u;
        if (x < x0 || x >= x0 + S) continue;
        const h = f.height(x, z); if (h < WORLD.waterLevel + 0.7) continue;
        const rr = rng3(Math.round(u * 10), side, 3, f.seed), sc = 0.42 + 0.22 * rr();
        _q.setFromAxisAngle(Y, rr() * 6.28); _m.compose(_p.set(x, h + 0.05, z), _q, _s.set(sc * 1.2, sc * 0.8, sc));
        walls.push({ m: _m.clone(), c: 0.55 + 0.35 * rr() });
        if (rr() < 0.6) { _m.compose(_p.set(x + (rr() - 0.5) * 0.3, h + 0.42, z + 0.3), _q, _s.set(sc, sc * 0.7, sc)); walls.push({ m: _m.clone(), c: 0.55 + 0.35 * rr() }); }
      }
    }
    this._inst(W.under.rocks[0], W.mats.rock, walls, g, (o) => _c.setRGB(o.c * 1.05, o.c, o.c * 0.95));
    // ---- bridges: deck, railings, piers ----
    const deck = [], posts = [], rails = [], piers = [];
    for (const [u0, u1] of bridges()) {
      if (u1 < z0 - 2 || u0 > z0 + S + 2) continue;
      for (let u = Math.max(u0 - 22, z0); u < Math.min(u1 + 22, z0 + S); u += 2) {
        f.corridorAt(0, u + 1, cp);
        const yd = f.height(cp.x, cp.z), ang = Math.atan2(cp.tx, cp.tz), wdt = 2 * cp.half + 1.2;
        _q.setFromAxisAngle(Y, ang);
        _m.compose(_p.set(cp.x, yd - 0.12, cp.z), _q, _s.set(wdt, 0.34, 2.02)); deck.push({ m: _m.clone() });
        _m.compose(_p.set(cp.x, yd - 0.75, cp.z), _q, _s.set(wdt - 0.2, 0.9, 2.02)); deck.push({ m: _m.clone(), girder: true });
        const nx = -cp.tz, nz = cp.tx;
        for (const sd of [-1, 1]) {
          const px = cp.x + nx * sd * (wdt / 2 - 0.08), pz = cp.z + nz * sd * (wdt / 2 - 0.08);
          _m.compose(_p.set(px, yd, pz), _q, _s.set(1, 1, 1)); posts.push({ m: _m.clone() });
          for (const hh of [0.55, 1.08]) { _m.compose(_p.set(px, yd + hh, pz), _q, _s.set(0.07, 0.07, 2.02)); rails.push({ m: _m.clone() }); }
        }
        if (u > u0 && u < u1 && Math.round(u) % 14 === 0) for (const sd of [-1, 1]) {
          const px = cp.x + nx * sd * (wdt / 2 - 0.5), pz = cp.z + nz * sd * (wdt / 2 - 0.5);
          _m.compose(_p.set(px, yd - 1.0, pz), _q, _s.set(1, 6, 1)); piers.push({ m: _m.clone() });
        }
      }
    }
    this._inst(this.unit, this.mat.deck, deck.filter((o) => !o.girder), g);
    this._inst(this.unit, this.mat.conc, deck.filter((o) => o.girder), g);
    this._inst(this.post, this.mat.steel, posts, g, null, false);
    this._inst(this.unit, this.mat.steel, rails, g, null, false);
    this._inst(this.pier, this.mat.conc, piers, g);
    // ---- road crossings in the towns: a strip of asphalt with a zebra crosswalk across the path ----
    for (const s of BAY_SEGS) if (s.kind === 'town') for (let k = 1; k < 4; k++) crossings.add(Math.round(s.u + 380 * k + 40 * Math.sin(s.u)));
    for (const u of crossings) {
      if (u < z0 || u >= z0 + S || bayAt(u, b).w.town < 0.8) continue;
      f.corridorAt(0, u, cp);
      const geo = new THREE.PlaneGeometry(64, 7, 32, 2); geo.rotateX(-Math.PI / 2);
      const nx = -cp.tz, nz = cp.tx, P = geo.attributes.position;
      for (let i = 0; i < P.count; i++) { const a = P.getX(i), c = P.getZ(i); const x = cp.x + nx * a + cp.tx * c, z = cp.z + nz * a + cp.tz * c; P.setXYZ(i, x, Math.max(f.height(x, z), WORLD.waterLevel + 0.4) + 0.035, z); }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, this.mat.asph); m.receiveShadow = true; g.add(m);
    }
    // ---- Pomham Rocks Lighthouse, just offshore ----
    if (LIGHTHOUSE.u >= z0 && LIGHTHOUSE.u < z0 + S) {
      f.corridorAt(0, LIGHTHOUSE.u, cp);
      const x = cp.x - LIGHTHOUSE.lat, z = LIGHTHOUSE.u, y = f.height(x, z);
      const lh = new THREE.Group(); lh.position.set(x, y - 0.2, z);
      const add = (geo, mat, px, py, pz) => { const o = new THREE.Mesh(geo, mat); o.position.set(px, py, pz); o.castShadow = true; lh.add(o); return o; };
      add(B(7, 5, 6).translate(0, 2.5, 0), this.mat.white, 0, 0, 0);
      add(gable(7, 2.4, 6).translate(0, 5, 0), new THREE.MeshStandardMaterial({ color: srgb(0.22, 0.22, 0.24), roughness: 0.8 }), 0, 0, 0);
      add(B(2.6, 3.2, 2.6).translate(0, 1.6, 0), this.mat.white, 0, 6.4, 0);
      add(new THREE.CylinderGeometry(1.0, 1.0, 1.6, 10), new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xffe08a, emissiveIntensity: 0.6, roughness: 0.3 }), 0, 10.4, 0);
      add(new THREE.ConeGeometry(1.25, 1.1, 10), new THREE.MeshStandardMaterial({ color: srgb(0.55, 0.1, 0.08), roughness: 0.5 }), 0, 11.75, 0);
      g.add(lh);
    }
    // ---- sailboats moored and sailing on the bay ----
    const boats = [];
    for (let i = 0; i < 6; i++) {
      const x = x0 + r() * S, z = z0 + r() * S, h = f.height(x, z);
      if (h > WORLD.waterLevel - 1.6 || f.height(x + 8, z) > WORLD.waterLevel - 1 || f.height(x - 8, z) > WORLD.waterLevel - 1 || f.height(x, z + 9) > WORLD.waterLevel - 1) continue;
      _q.setFromEuler(new THREE.Euler((r() - 0.5) * 0.08, r() * 6.28, (r() - 0.5) * 0.12)); _m.compose(_p.set(x, WORLD.waterLevel, z), _q, _s.set(1, 1, 1));
      boats.push({ m: _m.clone() });
    }
    this._inst(this.boatHull, this.mat.hull, boats, g);
    this._inst(this.mast, this.mat.white, boats, g, null, false);
    this._inst(this.sail, this.mat.sail, boats, g);
    if (extra.length) { const t = new Float32Array(ch.trunks.length + extra.length); t.set(ch.trunks); t.set(extra, ch.trunks.length); ch.trunks = t; }
    ch.root.add(g);
  }
}

function crossingTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#2b2b2e'; x.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 2600; i++) { const v = 30 + Math.random() * 40; x.fillStyle = `rgb(${v},${v},${v + 2})`; x.fillRect(Math.random() * 512, Math.random() * 64, 2, 2); }
  x.fillStyle = '#e8e6df'; for (let i = 0; i < 6; i++) x.fillRect(256 - 30 + i * 11, 4, 6, 56);       // zebra stripes over the path
  x.fillStyle = '#d8b030'; x.fillRect(0, 31, 200, 2); x.fillRect(312, 31, 200, 2);                     // road centre line
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
