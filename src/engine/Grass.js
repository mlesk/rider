import * as THREE from 'three';
import { WORLD } from './Config.js';
import { U } from './Shared.js';
import { rng3, smoothstep, clamp, mulberry32 } from './Random.js';

const TILE = 16;

/** One clump of real 3D blades: tapered, curved strips, darker at the root. */
function buildClump(seed, blades = 16) {
  const rnd = mulberry32(seed), P = [], N = [], C = [], I = [];
  let v = 0;
  for (let b = 0; b < blades; b++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.32;
    const bx = Math.cos(a) * r, bz = Math.sin(a) * r;
    const face = rnd() * Math.PI, fx = Math.cos(face), fz = Math.sin(face);        // blade width direction
    const lean = rnd() * Math.PI * 2, lx = Math.cos(lean), lz = Math.sin(lean);
    const H = 0.3 + rnd() * 0.5, W = 0.011 + rnd() * 0.01, bend = 0.12 + rnd() * 0.28;
    const segs = 3;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs, w = W * (1 - t * 0.92);
      const y = H * t, off = bend * t * t * H;
      const cx = bx + lx * off, cz = bz + lz * off;
      const ao = 0.32 + 0.68 * Math.pow(t, 0.8);
      for (const sd of [-1, 1]) {
        P.push(cx + fx * w * sd, y, cz + fz * w * sd);
        N.push(lx * 0.35, 1, lz * 0.35);
        C.push(ao, ao, ao);
      }
      if (s < segs) { const k = v + s * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    v += (segs + 1) * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.normalizeNormals?.();
  g.computeBoundingSphere();
  return g;
}

const PAL = {
  forest:  { a: [0.24, 0.42, 0.1], b: [0.7, 0.58, 0.24], c: [0.5, 0.52, 0.18], h: 1.1 },
  redwood: { a: [0.12, 0.32, 0.07], b: [0.24, 0.44, 0.1], c: [0.18, 0.38, 0.08], h: 0.55 },
  barrington: { a: [0.22, 0.42, 0.1], b: [0.72, 0.6, 0.26], c: [0.48, 0.5, 0.18], h: 1.0 },
  canyon:  { a: [0.72, 0.6, 0.32], b: [0.58, 0.5, 0.28], c: [0.46, 0.46, 0.24], h: 0.8 },
  coast:   { a: [0.36, 0.44, 0.16], b: [0.7, 0.62, 0.3], c: [0.5, 0.52, 0.22], h: 0.95 },
};

/**
 * Near-field 3D grass and ground cover, streamed in 16 m tiles around the rider.
 * Blades sway in the wind, glow when back-lit and shrink into the ground at the edge of the radius,
 * where the painted grass of the terrain shader takes over.
 */
export class Grass {
  constructor(scene, field, quality) {
    this.scene = scene; this.field = field; this.R = quality.grass || 0; this.D = quality.grassD || 0;
    this.tiles = new Map(); this.group = new THREE.Group(); scene.add(this.group);
    if (!this.R) return;
    this.geo = buildClump(field.seed * 7 + 3);
    this.pal = PAL[field.bid] || PAL.forest;
    const m = this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.82, metalness: 0 });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uTime: U.uTime, uWind: U.uWind, uCam: U.uCam, uR: { value: this.R }, uSunDirView: U.uSunDirView, uSunColor: U.uSunColor });
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime, uWind, uR; uniform vec3 uCam; varying float vTip;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec3 iP = vec3(instanceMatrix[3]);
          float dd = length(iP.xz - uCam.xz);
          float fade = 1.0 - smoothstep(uR * 0.7, uR, dd);
          transformed.y *= fade;
          float hh = position.y;
          vTip = clamp(hh / 0.8, 0.0, 1.0);
          float ph = dot(iP.xz, vec2(0.21, 0.13));
          float gust = 0.6 + 0.4 * sin(uTime * 0.7 + iP.x * 0.05 + iP.z * 0.03);
          float sw = (sin(uTime * 1.9 + ph) * 0.6 + sin(uTime * 3.7 + ph * 1.7) * 0.25) * uWind * gust;
          transformed.x += sw * hh * hh * 0.55; transformed.z += sw * hh * hh * 0.3;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uSunDirView, uSunColor; varying float vTip;')
        .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))
        .replace('#include <opaque_fragment>', `
          float bl = pow(clamp(-dot(normalize(vViewPosition), uSunDirView), 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunColor * bl * vTip * 0.9;
          #include <opaque_fragment>`);
    };
    this._c = new THREE.Color(); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._p = new THREE.Vector3(); this._y = new THREE.Vector3(0, 1, 0);
  }

  _density(x, z) {
    const f = this.field, bid = f.bid;
    if (bid === 'forest') { const md = f.meadow(x, z); return md > 0.02 ? Math.pow(md, 0.6) : 0.025 * (1 - f.forestDensity(x, z)); }
    if (bid === 'barrington') return f.meadow(x, z) * 0.85 + 0.02;
    if (bid === 'redwood') return 0.16;
    if (bid === 'canyon') return 0.12 * (1 - smoothstep(0.35, 0.7, f.rockBase(x, z)));
    if (bid === 'coast') return 0.55 * smoothstep(9, 16, x - f.coastX(z)) * (1 - smoothstep(0.35, 0.7, f.rockBase(x, z)));
    return 0;
  }

  _buildTile(tx, tz) {
    const f = this.field, x0 = tx * TILE, z0 = tz * TILE, D = this.D, P = this.pal;
    const step = 1 / Math.sqrt(D), n = Math.ceil(TILE / step);
    const pts = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const r = rng3(tx * 97 + i, tz * 89 + j, f.seed + 77);
      const x = x0 + (i + r()) * step, z = z0 + (j + r()) * step;
      const acc = r(), rs = r(), rr = r(), rc = r();
      const dens = this._density(x, z);
      if (acc > dens) continue;
      const td = f.trailDistance(x, z);
      if (td < 2.6 || (td < 4.2 && acc > dens * 0.4)) continue;     // keep the trail and road clear
      const h = f.height(x, z);
      if (h < WORLD.waterLevel + 0.35) continue;
      const k = 0.5 + 0.5 * f.nMead.noise(x / 22 + 4, z / 22), kk = 0.5 + 0.5 * f.nMead.noise(x / 7, z / 7 + 9);
      const c = this._c;
      c.setRGB(...(k > 0.55 ? P.b : P.a), THREE.SRGBColorSpace);
      const c2 = new THREE.Color().setRGB(...P.c, THREE.SRGBColorSpace);
      c.lerp(c2, kk * 0.45).multiplyScalar(0.8 + 0.4 * rc);
      pts.push(x, h - 0.04, z, (0.7 + 0.7 * rs) * P.h * (0.7 + 0.5 * Math.min(1, dens * 1.5)), rr * 6.283, c.r, c.g, c.b);
    }
    const cnt = pts.length / 8;
    const tile = { key: `${tx},${tz}`, mesh: null };
    if (!cnt) return tile;
    // pooled: every tile mesh has the same capacity, so a tile that streams out is reused for the next one in
    const cap = this.cap || (this.cap = Math.ceil(TILE * Math.sqrt(this.D)) ** 2 + 8);
    const pool = this.pool || (this.pool = []);
    const mesh = pool.pop() || new THREE.InstancedMesh(this.geo, this.mat, cap);
    mesh.count = Math.min(cnt, cap);
    for (let i = 0; i < mesh.count; i++) {
      const o = i * 8, s = pts[o + 3];
      this._q.setFromAxisAngle(this._y, pts[o + 4]);
      this._s.set(s * 1.1, s, s * 1.1); this._p.set(pts[o], pts[o + 1], pts[o + 2]);
      this._m.compose(this._p, this._q, this._s); mesh.setMatrixAt(i, this._m);
      this._c.setRGB(pts[o + 5], pts[o + 6], pts[o + 7]); mesh.setColorAt(i, this._c);
    }
    mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.boundingSphere = null; mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 1.2;   // culled when off-screen
    mesh.frustumCulled = true; mesh.receiveShadow = true; mesh.castShadow = false;
    this.group.add(mesh); tile.mesh = mesh;
    return tile;
  }

  /** stream tiles around (px, pz); builds at most `budget` tiles per call */
  update(px, pz, budget = 2.5) {   // budget: milliseconds per frame (at least one tile)
    if (!this.R) return;
    const R = this.R + TILE * 0.75, ctx = Math.floor(px / TILE), ctz = Math.floor(pz / TILE), n = Math.ceil(R / TILE);
    const want = [];
    for (let dz = -n; dz <= n; dz++) for (let dx = -n; dx <= n; dx++) {
      const tx = ctx + dx, tz = ctz + dz;
      const cx = (tx + 0.5) * TILE - px, cz = (tz + 0.5) * TILE - pz;
      const d = Math.hypot(cx, cz);
      if (d < R) want.push([d, tx, tz]);
    }
    want.sort((a, b) => a[0] - b[0]);
    const keep = new Set(want.map((w) => `${w[1]},${w[2]}`));
    for (const [k, t] of this.tiles) if (!keep.has(k)) { if (t.mesh) { this.group.remove(t.mesh); (this.pool || (this.pool = [])).push(t.mesh); } this.tiles.delete(k); }
    const t0 = performance.now(); let built = 0;
    for (const [, tx, tz] of want) {
      const k = `${tx},${tz}`;
      if (this.tiles.has(k)) continue;
      if (built++ > 0 && performance.now() - t0 > budget) break;
      this.tiles.set(k, this._buildTile(tx, tz));
    }
  }

  dispose() {
    for (const t of this.tiles.values()) if (t.mesh) t.mesh.dispose();
    for (const m of this.pool || []) m.dispose();
    this.tiles.clear(); this.scene.remove(this.group);
    this.geo?.dispose(); this.mat?.dispose();
  }
}
