import * as THREE from 'three';
import { WORLD } from './Config.js';
import { SPECIES } from './Species.js';
import { buildTree } from './TreeFactory.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildFern, buildShrub, buildRock, buildLog } from './Understory.js';
import { rng3, hash3, smoothstep, lerp, clamp } from './Random.js';
import { autumnColor } from './Palette.js';
import { Terrain } from './Terrain.js';
import { U } from './Shared.js';
import { Obstacles } from './Obstacles.js';
import { Town } from './Town.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();

/**
 * Streams an unbounded forest around the player.
 *  - chunk = terrain mesh + instanced vegetation, rebuilt deterministically from the Field
 *  - ring (Chebyshev chunk distance to the player) picks LOD / understory / shadow casting
 *  - tree species variants are generated once per seed and shared (instanced) by every chunk
 */
export class World {
  constructor({ scene, renderer, field, materials, kit, quality, scan }) {
    this.B = field.biome; this.speciesList = this.B.species.map((k) => SPECIES[k]);
    this.renderer = renderer;
    this.scene = scene; this.field = field; this.mats = materials; this.q = quality; this.kit = kit; this.scan = scan;
    this.terrain = new Terrain(field, renderer, quality, scan);
    this.chunks = new Map();
    this.root = new THREE.Group(); this.root.name = 'world';
    scene.add(this.root);
    this.taken = new Set();
    this._buildAssets();
    this._buildPickupAssets();
    this.obstacles = new Obstacles(this);
    if (this.B.rail) this.town = new Town(this);
  }

  _buildAssets() {
    const seed = this.field.seed, kit = this.kit;
    this.variants = this.speciesList.map((sp, si) => {
      const list = [];
      for (let v = 0; v < sp.variants; v++) {
        const lods = [0, 1].map((lod) => {
          const t = buildTree(sp, hash3(si, v, 99, seed), lod);
          const wood = kit.get(`${sp.key}_${v}_lod${lod}_wood`) || t.wood;
          const leaf = kit.get(`${sp.key}_${v}_lod${lod}_leaf`) || t.leaf;
          if (wood !== t.wood) t.wood.dispose();
          if (leaf !== t.leaf) t.leaf.dispose();
          return { wood, leaf, meta: t };
        });
        list.push(lods);
      }
      return list;
    });
    const k = (n, fb) => kit.get(n) || fb();
    this.heroFern = kit.get('fern_s') || null; this.stumpGeo = kit.get('stump_0') || null; this.cragGeo = [kit.get('crag_0'), kit.get('crag_1')];
    this.scanLog = kit.has('log_0') && !!this.mats.scanLog;
    this.logGeo = k('log_0', () => buildLog(hash3(4, 4, 4, seed)));
    this.under = {
      fern: k('fern_0', () => buildFern(1)),
      shrub: [0, 1].map((l) => k(`shrub_0_lod${l}`, () => buildShrub(hash3(1, 2, 3, seed), l))),
      rocks: [k('rock_0', () => buildRock(hash3(5, 6, 7, seed), 0)), k('rock_1', () => buildRock(hash3(8, 9, 1, seed), 0.8))],
      log: this.logGeo,
    };
  }

  // ---- collectables ---------------------------------------------------------------------------
  _buildPickupAssets() {
    const col = (g, r, gg, b) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = r * 0.8; a[i * 3 + 1] = gg * 0.8; a[i * 3 + 2] = b * 0.8; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const mk = (parts) => mergeGeometries(parts.map(([g, c, x = 0, y = 0, z = 0]) => { const gg = g.toNonIndexed(); gg.translate(x, y, z); gg.deleteAttribute('uv'); return col(gg, c[0], c[1], c[2]); }));
    const B = (w, h, d) => new THREE.BoxGeometry(w, h, d), C = (r, h, n = 14) => new THREE.CylinderGeometry(r, r, h, n);
    // coin: lathe profile with a raised rim and a stamped centre, standing on edge
    const prof = [[0, 0.03], [0.2, 0.03], [0.24, 0.022], [0.3, 0.05], [0.37, 0.045], [0.39, 0], [0.37, -0.045], [0.3, -0.05], [0.24, -0.022], [0.2, -0.03], [0, -0.03]].map(([r, y]) => new THREE.Vector2(r, y));
    const coin = new THREE.LatheGeometry(prof, 28); coin.rotateZ(Math.PI / 2); coin.computeVertexNormals();
    // energy cell: green glowing body, chrome caps, a yellow bolt on both faces
    const bolt = new THREE.Shape([[0.02, 0.17], [-0.09, -0.01], [-0.01, -0.01], [-0.04, -0.17], [0.09, 0.03], [0.01, 0.03], [0.05, 0.17]].map(([x, y]) => new THREE.Vector2(x, y)));
    const boltG = new THREE.ExtrudeGeometry(bolt, { depth: 0.03, bevelEnabled: false }); boltG.translate(0, 0, -0.015);
    const boltF = boltG.clone(); boltF.translate(0, 0, 0.165); const boltB = boltG.clone(); boltB.translate(0, 0, -0.165);
    this.pkGeo = {
      coin: (() => { const g = coin.toNonIndexed(); g.computeVertexNormals(); g.deleteAttribute('uv'); return g; })(),
      battery: mk([[C(0.15, 0.4, 20), [0.25, 1.0, 0.45]], [C(0.158, 0.05, 20), [0.85, 0.88, 0.9], 0, 0.2, 0], [C(0.158, 0.05, 20), [0.85, 0.88, 0.9], 0, -0.2, 0], [C(0.06, 0.06, 12), [0.9, 0.92, 0.95], 0, 0.25, 0], [boltF, [1.0, 0.85, 0.15]], [boltB, [1.0, 0.85, 0.15]]]),
    };

    const spin = (sh) => {
      sh.uniforms.uTime = U.uTime;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float pa = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3));
          float pc = cos(pa), ps = sin(pa);
          transformed.xz = mat2(pc, -ps, ps, pc) * transformed.xz;
          transformed.y += sin(uTime * 2.0 + pa) * 0.07;`);
    };
    this.pkMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); this.pkMat.onBeforeCompile = spin;
    // polished gold: mirror-metal reflecting a studio environment, plus a sparkle that sweeps round as it spins
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.coinEnv = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose();
    this.coinMat = new THREE.MeshStandardMaterial({ color: 0xffc83a, metalness: 1, roughness: 0.16, envMap: this.coinEnv, envMapIntensity: 2.6, emissive: 0x5a3800, fog: false });
    this.cellMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.3, envMap: this.coinEnv, envMapIntensity: 1.4, fog: false });
    this.cellMat.onBeforeCompile = (sh) => {
      spin(sh);
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { float pa0 = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3)); float c0 = cos(pa0), s0 = sin(pa0); objectNormal.xz = mat2(c0, -s0, s0, c0) * objectNormal.xz; }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(0.05, 0.35, 0.1) * (0.8 + 0.3 * sin(uTime * 5.0));`)
        .replace('#include <common>', '#include <common>\nuniform float uTime;');
    };
    this.coinMat.onBeforeCompile = (sh) => {
      spin(sh);
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { float pa0 = uTime * 2.2 + dot(vec3(instanceMatrix[3]).xz, vec2(0.7, 1.3)); float c0 = cos(pa0), s0 = sin(pa0); objectNormal.xz = mat2(c0, -s0, s0, c0) * objectNormal.xz; }`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 vd = normalize(vViewPosition);
        float glint = pow(max(dot(reflect(vd, normal), vec3(0.0, 0.0, 1.0)), 0.0), 40.0);
        outgoingLight += vec3(1.0, 0.85, 0.5) * glint * 2.5 + vec3(0.35, 0.22, 0.02) * pow(1.0 - abs(dot(vd, normal)), 3.0);
        #include <opaque_fragment>`);
    };
    this.beamGeo = new THREE.CylinderGeometry(0.38, 0.38, 4, 12, 1, true); this.beamGeo.translate(0, 2, 0);
    const bm = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.beamMat = { water: bm(0x3a8cff), battery: bm(0x33ff59), food: bm(0xff9926) };
  }

  _buildPickups(ch, root) {
    ch.pkMeshes = [];
    if (!ch.pk.length) return;
    const g = new THREE.Group(), m = new THREE.Matrix4();
    for (const kind of ['coin', 'battery']) {
      const list = ch.pk.filter((p) => p.kind === kind);
      if (!list.length) continue;
      const mesh = new THREE.InstancedMesh(this.pkGeo[kind], kind === 'coin' ? this.coinMat : this.cellMat, list.length);
      const sc = kind === 'coin' ? 1 : 1.7;
      list.forEach((p, i) => { m.makeScale(sc, sc, sc).setPosition(p.x, p.y, p.z); mesh.setMatrixAt(i, m); p.mesh = mesh; p.idx = i; });
      mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 0.5; g.add(mesh); ch.pkMeshes.push(mesh);
    }
    root.add(g); ch.pkGroup = g;
  }

  /** collect anything within reach of the rider; calls onGet(kind) once per pickup */
  collect(x, y, z, onGet) {
    const S = WORLD.chunkSize, pcx = Math.floor(x / S), pcz = Math.floor(z / S), zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.chunks.get(`${pcx + dx},${pcz + dz}`);
      if (!ch || !ch.pk) continue;
      for (const p of ch.pk) {
        if (p.got) continue;
        const R = p.kind === 'coin' ? 2.8 : 2.6;
        const ox = p.x - x, oz = p.z - z, dy = p.y - y;    // y = rider's feet; the body reaches ~2 m up
        if (ox * ox + oz * oz > R * R) continue;
        if (p.kind === 'coin' ? (dy < -0.4 || dy > 2.05) : Math.abs(dy - 1) > 2.6) continue;
        p.got = true; this.taken.add(p.id);
        p.mesh.setMatrixAt(p.idx, zero); p.mesh.instanceMatrix.needsUpdate = true;
        if (p.beams) { p.beams.setMatrixAt(p.idx, zero); p.beams.instanceMatrix.needsUpdate = true; }
        onGet(p.kind, p);
      }
    }
  }

  /** a rival took this pickup: hide it if its chunk is loaded, and keep it gone if the chunk streams in later */
  takeById(id) {
    this.taken.add(id);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const ch of this.chunks.values()) {
      if (!ch.pk) continue;
      const p = ch.pk.find((q) => q.id === id);
      if (!p) continue;
      p.got = true; p.mesh.setMatrixAt(p.idx, zero); p.mesh.instanceMatrix.needsUpdate = true;
      if (p.beams) { p.beams.setMatrixAt(p.idx, zero); p.beams.instanceMatrix.needsUpdate = true; }
      return;
    }
  }

  /** nearest uncollected pickup ahead (+z) of a rival on corridor A, for rival AI */
  nearestPickup(x, z, minA, maxA, kind) {
    const S = WORLD.chunkSize, pcx = Math.floor(x / S), pcz = Math.floor(z / S);
    let best = null, bs = 1e9;
    for (let dz = 0; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.chunks.get(`${pcx + dx},${pcz + dz}`);
      if (!ch || !ch.pk) continue;
      for (const p of ch.pk) {
        if (p.got || (kind && p.kind !== kind)) continue;
        const a = p.z - z; if (a < minA || a > maxA || Math.abs(p.x - x) > 14) continue;
        const sc = a + 2.5 * Math.abs(p.x - x);
        if (sc < bs) { bs = sc; best = p; }
      }
    }
    return best;
  }

  // ---- ecology ------------------------------------------------------------------------------
  _pickSpecies(x, z, r) {
    const f = this.field.speciesField(x, z);
    if (this.B.id !== 'forest') {
      const L = this.speciesList, w = L.map((sp, i) => Math.max(0.03, sp.weight * (1 + 0.9 * (i % 2 ? f.a : f.b))));
      let tot = 0; for (const v of w) tot += v;
      let pick = r * tot;
      for (let i = 0; i < w.length; i++) { pick -= w[i]; if (pick <= 0) return i; }
      return 0;
    }
    const w = [
      1.0 + 0.3 * f.b,
      0.55 * (1 + 1.5 * Math.max(f.a, 0)),
      0.5 * (1 + 1.4 * Math.max(-f.a, 0) + 0.5 * f.b),
      0.15 + 1.6 * smoothstep(0.05, 0.3, -f.b),
      0.06 + 1.8 * smoothstep(0.1, 0.32, f.a),
    ];
    let tot = 0; for (const v of w) tot += Math.max(0.001, v);
    let pick = r * tot;
    for (let i = 0; i < w.length; i++) { pick -= Math.max(0.001, w[i]); if (pick <= 0) return i; }
    return 0;
  }

  _place(cx, cz) {
    const S = WORLD.chunkSize, f = this.field, seed = f.seed, q = this.q;
    const x0 = cx * S, z0 = cz * S;
    const trees = [], saps = [], ferns = [], shrubs = [], rocks = [], logs = [];

    const B = this.B, cell = q.treeCell * B.cellMul;
    for (let gz = Math.floor(z0 / cell); gz <= Math.floor((z0 + S) / cell); gz++) {
      for (let gx = Math.floor(x0 / cell); gx <= Math.floor((x0 + S) / cell); gx++) {
        const r = rng3(gx, gz, seed + 11);
        const x = (gx + 0.1 + 0.8 * r()) * cell, z = (gz + 0.1 + 0.8 * r()) * cell;
        const accept = r(), pickR = r(), rs = r(), rt = r(), rv = r(), rr = r();
        if (x < x0 || x >= x0 + S || z < z0 || z >= z0 + S) continue;
        const dens = f.forestDensity(x, z);
        if (accept > Math.pow(dens, 1.15)) continue;
        if (f.trailDistance(x, z) < B.treeClear) continue;
        const h = f.height(x, z);
        if (h < WORLD.waterLevel + 0.5 || f.slope(x, z) > 0.85) continue;
        const si = this._pickSpecies(x, z, pickR), sp = this.speciesList[si];
        const mood = f.colorMood(x, z);
        const t = lerp(sp.tRange[0], sp.tRange[1], mood) + (rt - 0.5) * 2 * sp.tJitter;
        const vi = Math.min(sp.variants - 1, Math.floor(rv * sp.variants));
        const sc = 0.82 + 0.4 * rs;
        const meta = this.variants[si][vi][0].meta;
        const top = (meta.height * 1.15 + 3.5) * sc;   // climb ceiling: just above the crown
        trees.push({ x, y: h - 0.15, z, si, vi, s: sc, rot: rr * Math.PI * 2, t, lj: 0.88 + 0.24 * rs, r: meta.trunkRadius * sc * 1.15, top });
      }
    }

    // saplings & young understory trees (cheap lod1 maples) - denser near trails
    const cell2 = cell * 0.5;
    if (B.saplings) for (let gz = Math.floor(z0 / cell2); gz <= Math.floor((z0 + S) / cell2); gz++) {
      for (let gx = Math.floor(x0 / cell2); gx <= Math.floor((x0 + S) / cell2); gx++) {
        const r = rng3(gx, gz, seed + 23);
        const x = (gx + r()) * cell2, z = (gz + r()) * cell2;
        const a = r(), rs = r(), rt = r(), rr = r();
        if (x < x0 || x >= x0 + S || z < z0 || z >= z0 + S) continue;
        const d = f.trailDistance(x, z);
        if (d < 1.5) continue;
        const dens = f.forestDensity(x, z);
        const p = 0.035 * dens + (d < 9 ? 0.04 : 0);
        if (a > p) continue;
        const h = f.height(x, z);
        if (h < WORLD.waterLevel + 0.4) continue;
        const mood = f.colorMood(x, z);
        saps.push({ x, y: h - 0.05, z, s: 0.17 + 0.2 * rs, rot: rr * 6.28, t: clamp(lerp(0.02, 0.72, mood) + (rt - 0.5) * 0.3, 0, 0.9), lj: 0.9 + 0.2 * rs });
      }
    }

    const r2 = rng3(cx, cz, seed + 31);
    for (let i = 0; i < B.ferns; i++) {
      const x = x0 + r2() * S, z = z0 + r2() * S, a = r2(), rv = r2(), rr = r2();
      const d = f.trailDistance(x, z);
      if (d < 1.3) continue;
      if (a > 0.3 + (d < 9 ? 0.65 : 0)) continue;
      if (f.forestDensity(x, z) < 0.25) continue;
      const h = f.height(x, z);
      if (h < WORLD.waterLevel + 0.3 || f.slope(x, z) > 1.0) continue;
      ferns.push({ x, y: h - 0.03, z, s: 0.7 + 0.8 * rv, rot: rr * 6.28, t: 0.5 + 0.4 * rv * rv });
    }
    for (let i = 0; i < B.shrubs; i++) {
      const x = x0 + r2() * S, z = z0 + r2() * S, a = r2(), rv = r2(), rr = r2();
      const d = f.trailDistance(x, z);
      if (d < 1.9) continue;
      if (a > (d < 11 ? 0.85 : 0.25)) continue;
      const h = f.height(x, z);
      if (h < WORLD.waterLevel + 0.4 || f.slope(x, z) > 0.9) continue;
      const mood = f.colorMood(x, z);
      shrubs.push({ x, y: h - 0.05, z, s: 0.8 + 0.8 * rv, rot: rr * 6.28, t: clamp(lerp(0.0, 0.8, mood) + (rv - 0.5) * 0.35, 0, 0.95) });
    }
    for (let i = 0; i < B.rocks; i++) {
      const x = x0 + r2() * S, z = z0 + r2() * S, a = r2(), rv = r2(), rr = r2(), rt = r2();
      const rk = Math.min(1, f.rockBase(x, z));
      if (rk < 0.02 && i >= 40 && B.id === 'forest') continue;
      const d = f.trailDistance(x, z);
      if (d < 1.9 && !(rk > 0.3 && d > 0.9 && rt < 0.5)) continue;   // stony trails get small rocks beside the line
      const near = d < 5.5;
      if (a > (near ? 0.75 : 0.28) + rk * 0.9) continue;
      const h = f.height(x, z);
      if (h < WORLD.waterLevel + 0.1) continue;
      const slab = near && rt < 0.7 - rk * 0.4;
      let s = slab ? 0.5 + 0.7 * rv : 0.4 + (1.3 + rk * 1.1) * rv * rv;
      if (d < 1.9) s = Math.min(s, 0.65);
      rocks.push({ x, y: h - 0.08, z, kind: slab ? 1 : 0, s, rot: rr * 6.28 });
    }
    for (let i = 0; i < B.logs; i++) {
      const x = x0 + r2() * S, z = z0 + r2() * S, a = r2(), rr = r2();
      if (a > B.logP) continue;
      const d = f.trailDistance(x, z);
      if (d < 2.4 || f.forestDensity(x, z) < 0.35) continue;
      const h = f.height(x, z);
      if (h < WORLD.waterLevel + 0.5 || f.slope(x, z) > 0.5) continue;
      logs.push({ x, y: h, z, rot: rr * 6.28, s: (0.8 + rr * 0.6) * B.logScale });
    }

    // scanned dressing: stumps among the trees, and crags of bare rock out on the desert and the sea cliffs
    const stumps = [], crags = [], r3 = rng3(cx, cz, seed + 77);
    if (this.kit.has('stump_0') && B.logs > 0) for (let i = 0; i < 7; i++) {
      const x = x0 + r3() * S, z = z0 + r3() * S, rv = r3(), rr = r3(), d = f.trailDistance(x, z);
      if (d < 2.6 || d > 20 || f.forestDensity(x, z) < 0.3) continue;
      const h = f.height(x, z); if (h < WORLD.waterLevel + 0.5 || f.slope(x, z) > 0.5) continue;
      stumps.push({ x, y: h - 0.05, z, rot: rr * 6.28, s: (0.5 + 0.4 * rv) * Math.sqrt(B.logScale) });
    }
    if (this.kit.has('crag_0') && B.ground.strata) for (let i = 0; i < 4; i++) {
      const x = x0 + r3() * S, z = z0 + r3() * S, rv = r3(), rr = r3(), d = f.trailDistance(x, z);
      if (d < 12 || r3() > 0.6) continue;
      const h = f.height(x, z); if (h < WORLD.waterLevel + 1.2 || f.slope(x, z) > 0.9) continue;
      const s = 2.2 + 3.2 * rv * rv; crags.push({ x, y: h + 0.12 * s, z, rot: rr * 6.28, s, ck: i % 2 });
    }
    const trunks = new Float32Array(trees.length * 4);
    trees.forEach((t, i) => { trunks[i * 4] = t.x; trunks[i * 4 + 1] = t.z; trunks[i * 4 + 2] = t.r; trunks[i * 4 + 3] = t.top; });
    return { trees, saps, ferns, shrubs, rocks, logs, trunks, stumps, crags };
  }

  // ---- instancing ----------------------------------------------------------------------------
  _instanced(geo, mat, list, group, { color, shadow, depth, tiltAmt = 0.05, yScale = 1, flatten = 0 } = {}) {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    for (let i = 0; i < list.length; i++) {
      const o = list[i];
      _e.set((Math.sin(o.rot * 7) * tiltAmt), o.rot, (Math.cos(o.rot * 5) * tiltAmt));
      _q.setFromEuler(_e);
      _p.set(o.x, o.y, o.z);
      const sy = (o.sy ?? o.s) * yScale;
      _s.set(o.s, sy, o.s * (o.kind === 1 ? 0.8 : 1));
      _m.compose(_p, _q, _s);
      mesh.setMatrixAt(i, _m);
      if (color) { color(o, _c); mesh.setColorAt(i, _c); }
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = !!shadow;
    mesh.receiveShadow = true;
    if (depth && shadow) mesh.customDepthMaterial = depth;
    group.add(mesh);
  }

  _buildVeg(ch, ring) {
    const q = this.q, M = this.mats;
    const lod = ring <= 1 ? 0 : 1;
    const under = ring < q.understory;
    const shadow = q.shadows > 0 && ring <= q.shadowChunks;
    const g = new THREE.Group();
    const buckets = new Map();
    for (const t of ch.place.trees) {
      const k = t.si * 8 + t.vi;
      (buckets.get(k) || buckets.set(k, []).get(k)).push(t);
    }
    for (const [k, list] of buckets) {
      const si = (k / 8) | 0, vi = k % 8, sp = this.speciesList[si];
      const v = this.variants[si][vi][lod];
      this._instanced(v.wood, M.bark[sp.bark], list, g, { shadow, tiltAmt: 0.02 });
      this._instanced(v.leaf, M.foliage[sp.tex], list, g, {
        shadow, depth: M.depth[sp.tex], tiltAmt: 0.02,
        color: (o, c) => {
          if (sp.fixedColor) c.setRGB(sp.fixedColor[0] * o.lj, sp.fixedColor[1] * o.lj, sp.fixedColor[2] * o.lj, THREE.SRGBColorSpace);
          else autumnColor(o.t, c).multiplyScalar(o.lj * sp.light);
        },
      });
    }
    if (ring <= 1 && ch.place.saps.length) {
      const v = this.variants[0][0][1];
      this._instanced(v.wood, M.bark.dark, ch.place.saps, g, { tiltAmt: 0.06 });
      this._instanced(v.leaf, M.foliage.maple, ch.place.saps, g, {
        tiltAmt: 0.06, color: (o, c) => autumnColor(o.t, c).multiplyScalar(o.lj),
      });
    }
    if (under) {
      const P = ch.place;
      const B = this.B;
      const hero = lod === 0 && this.heroFern && M.scanFern ? Math.min(20, P.ferns.length) : 0;   // scanned ferns close to you, painted ones beyond
      if (hero) this._instanced(this.heroFern, M.scanFern, P.ferns.slice(0, hero), g, { tiltAmt: 0.05, color: (o, c) => c.setScalar(1.25 + 0.5 * o.t) });
      if (this.stumpGeo && M.scanStump && P.stumps.length) this._instanced(this.stumpGeo, M.scanStump, P.stumps, g, { shadow, tiltAmt: 0.03 });
      if (M.scanCrag) for (let ck = 0; ck < 2; ck++) if (this.cragGeo[ck]) this._instanced(this.cragGeo[ck], M.scanCrag[ck], P.crags.filter((o) => o.ck === ck), g, { shadow, tiltAmt: 0.04, color: B.rockTint ? (o, c) => c.setRGB(B.rockTint[0], B.rockTint[1], B.rockTint[2]) : undefined });
      this._instanced(this.under.fern, M.foliage.fern, P.ferns.slice(hero), g, {
        tiltAmt: 0.08, color: (o, c) => (B.fernCol ? c.setRGB(B.fernCol[0] * (0.8 + 0.4 * o.t), B.fernCol[1] * (0.8 + 0.4 * o.t), B.fernCol[2], THREE.SRGBColorSpace) : autumnColor(o.t, c).multiplyScalar(0.8)),
      });
      this._instanced(this.under.shrub[lod], M.foliage.leafy, P.shrubs, g, {
        tiltAmt: 0.04, color: (o, c) => (B.shrubCol ? c.setRGB(B.shrubCol[0] * (0.8 + 0.4 * o.t), B.shrubCol[1] * (0.8 + 0.4 * o.t), B.shrubCol[2], THREE.SRGBColorSpace) : autumnColor(o.t, c).multiplyScalar(0.95)),
      });
      for (let kind = 0; kind < 2; kind++) {
        this._instanced(this.under.rocks[kind], (M.scanRock && this.kit.has(`rock_${kind}`) ? M.scanRock[kind] : M.rock), P.rocks.filter((r) => r.kind === kind), g, { shadow, tiltAmt: 0.1, color: B.rockTint ? (o, c) => c.setRGB(B.rockTint[0], B.rockTint[1], B.rockTint[2]) : undefined });
      }
      this._instanced(this.under.log, this.scanLog ? M.scanLog : B.id === 'redwood' ? M.bark.red : M.bark.dark, P.logs, g, { shadow, tiltAmt: 0.0 });
    }
    return g;
  }

  _vegState(ring) {
    const q = this.q;
    return (ring <= 1 ? 0 : 1) + (ring < q.understory ? 2 : 0) + (q.shadows > 0 && ring <= q.shadowChunks ? 4 : 0);
  }

  _disposeGroup(g) {
    g.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      else if (o.isMesh && o.geometry?.userData.terrain) this.terrain.recycle(o.geometry);   // pooled: same size every chunk
      else if (o.isMesh && o.geometry) o.geometry.dispose(); // water (per-chunk geometry)
    });
  }

  _createChunk(cx, cz, ring) { const j = this._chunkJob(cx, cz, ring); while (!j.next().done); }

  /** chunk build split into stages so the work can be time-sliced across frames */
  *_chunkJob(cx, cz, ring) {
    const root = new THREE.Group();
    const T = yield* this.terrain.buildChunkGen(cx, cz);
    root.add(T.group);
    yield;
    const ch = { cx, cz, root, place: this._place(cx, cz), veg: null, state: -1, minH: T.minH, maxH: T.maxH };
    yield;
    ch.trunks = ch.place.trunks;
    // rock footprints for platforming: [x, z, horizontal radius, half-height, centre y]
    const extra = [...ch.place.stumps.map((o) => [o.x, o.z, o.s * 0.8, o.s * 0.36, o.y + o.s * 0.36]), ...ch.place.crags.map((o) => [o.x, o.z, o.s * 0.8, o.s * 0.8, o.y])];   // stumps and crags are solid too
    ch.rocks = new Float32Array((ch.place.rocks.length + extra.length) * 5);
    extra.forEach((e, i) => ch.rocks.set(e, (ch.place.rocks.length + i) * 5));
    ch.place.rocks.forEach((r, i) => {
      ch.rocks[i * 5] = r.x; ch.rocks[i * 5 + 1] = r.z;
      ch.rocks[i * 5 + 2] = r.s * (r.kind === 1 ? 0.95 : 0.9);
      ch.rocks[i * 5 + 3] = r.s * (r.kind === 1 ? 0.24 : 0.62) * 0.9;
      ch.rocks[i * 5 + 4] = r.y;
    });
    ch.pk = this.field.pickupsIn(cx * WORLD.chunkSize, cz * WORLD.chunkSize, WORLD.chunkSize).filter((p) => !this.taken.has(p.id));
    this._buildPickups(ch, root);
    this.obstacles.build(ch);
    if (this.town) this.town.build(ch);
    yield;
    this._refreshVeg(ch, ring);
    this.root.add(root);
    this.chunks.set(`${cx},${cz}`, ch);
  }

  _refreshVeg(ch, ring) {
    const st = this._vegState(ring);
    if (ch.state === st) return false;
    if (ch.veg) { ch.root.remove(ch.veg); this._disposeGroup(ch.veg); }
    ch.veg = this._buildVeg(ch, ring);
    ch.root.add(ch.veg);
    ch.state = st;
    return true;
  }

  /** Stream chunks around (px,pz); spends at most ~budgetMs building. Returns number of changes. */
  update(px, pz, budgetMs = 6) {
    const S = WORLD.chunkSize, R = this.q.viewChunks + (this.extraView || 0);
    const pcx = Math.floor(px / S), pcz = Math.floor(pz / S);
    this.playerChunk = [pcx, pcz];
    for (const [k, ch] of this.chunks) {
      if (Math.max(Math.abs(ch.cx - pcx), Math.abs(ch.cz - pcz)) > R + 1) {
        this.root.remove(ch.root); this._disposeGroup(ch.root); this.chunks.delete(k);
      }
    }
    const jobs = this.jobs || (this.jobs = new Map());
    for (const [k, j] of jobs) if (Math.max(Math.abs(j.cx - pcx), Math.abs(j.cz - pcz)) > R + 1) jobs.delete(k);   // left behind before it finished
    const t0 = performance.now();
    let changes = 0;
    const need = [];
    for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) {
      const d2 = dx * dx + dz * dz;
      if (d2 > (R + 0.45) * (R + 0.45)) continue;
      const k = `${pcx + dx},${pcz + dz}`;
      if (!this.chunks.has(k) && !jobs.has(k)) need.push([dx, dz, d2, k]);
    }
    need.sort((a, b) => a[2] - b[2]);
    for (const [dx, dz, , k] of need) {
      if (jobs.size >= 2) break;
      jobs.set(k, { cx: pcx + dx, cz: pcz + dz, it: this._chunkJob(pcx + dx, pcz + dz, Math.max(Math.abs(dx), Math.abs(dz))) });
    }
    // time-sliced: run job stages until this frame's budget is spent (at least one stage per frame)
    let first = true;
    for (const [k, j] of jobs) {
      while (first || performance.now() - t0 < budgetMs) {
        first = false;
        if (j.it.next().done) { jobs.delete(k); changes++; break; }
      }
      if (performance.now() - t0 >= budgetMs) return changes + jobs.size;
    }
    for (const ch of this.chunks.values()) {
      if (changes > 0 && performance.now() - t0 > budgetMs) break;
      const ring = Math.max(Math.abs(ch.cx - pcx), Math.abs(ch.cz - pcz));
      if (this._refreshVeg(ch, ring)) changes++;
    }
    return changes;
  }

  /** Synchronous-ish initial load with progress callback (yields to the browser between chunks). */
  async prime(px, pz, onProgress) {
    const total = (() => { const R = this.q.viewChunks; let n = 0; for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) if (dx * dx + dz * dz <= (R + 0.45) ** 2) n++; return n; })();
    for (let guard = 0; guard < 400; guard++) {
      const before = this.chunks.size;
      const ch = this.update(px, pz, 12);
      onProgress?.(Math.min(1, this.chunks.size / total));
      await new Promise((r) => requestAnimationFrame(r));
      if (this.chunks.size >= total && ch === 0) break;
      if (this.chunks.size === before && ch === 0 && !(this.jobs && this.jobs.size)) break;
    }
  }

  /** Terrain height, raised wherever a rock top is underfoot (rocks are stand-on-able platforms). */
  groundAt(x, z) {
    let h = this.field.height(x, z);
    const S = WORLD.chunkSize, pcx = Math.floor(x / S), pcz = Math.floor(z / S);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.chunks.get(`${pcx + dx},${pcz + dz}`);
      if (!ch || !ch.rocks) continue;
      const a = ch.rocks;
      for (let i = 0; i < a.length; i += 5) {
        const ox = x - a[i], oz = z - a[i + 1], R = a[i + 2];
        const d2 = (ox * ox + oz * oz) / (R * R);
        if (d2 < 1) h = Math.max(h, a[i + 4] + a[i + 3] * Math.sqrt(1 - d2));
      }
    }
    return h;
  }

  /** Push (x,z) out of tree trunks, and out of rocks that are too tall to step onto from pos.y. */
  collide(pos, radius) {
    const S = WORLD.chunkSize;
    const pcx = Math.floor(pos.x / S), pcz = Math.floor(pos.z / S);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.chunks.get(`${pcx + dx},${pcz + dz}`);
      if (!ch) continue;
      const ra = ch.rocks;
      for (let i = 0; ra && i < ra.length; i += 5) {
        const lim = pos.y + 0.5 - ra[i + 4];                       // how far up the rock our step reaches
        if (lim >= ra[i + 3]) continue;                            // we are above it: it is a platform, not a wall
        const k = lim <= 0 ? 1 : Math.sqrt(1 - (lim / ra[i + 3]) ** 2);
        const rr = ra[i + 2] * k + radius * 0.6;
        const ox = pos.x - ra[i], oz = pos.z - ra[i + 1], d2 = ox * ox + oz * oz;
        if (d2 < rr * rr) {
          if (d2 < 1e-8) { pos.x += rr; continue; }
          const d = Math.sqrt(d2), push = rr - d;
          pos.x += (ox / d) * push; pos.z += (oz / d) * push;
        }
      }
      const a = ch.trunks;
      for (let i = 0; i < a.length; i += 4) {
        const ox = pos.x - a[i], oz = pos.z - a[i + 1], rr = a[i + 2] + radius, d2 = ox * ox + oz * oz;
        if (d2 < rr * rr) {
          if (d2 < 1e-8) { pos.x += rr; continue; }
          const d = Math.sqrt(d2), push = rr - d;
          pos.x += (ox / d) * push; pos.z += (oz / d) * push;
        }
      }
    }
  }

  /** Nearest climbable trunk whose surface is within `range` metres of (x,z), or null. */
  nearestTree(x, z, range = 1.5) {
    const S = WORLD.chunkSize, pcx = Math.floor(x / S), pcz = Math.floor(z / S);
    let best = null, bd = range;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.chunks.get(`${pcx + dx},${pcz + dz}`);
      if (!ch) continue;
      const a = ch.trunks;
      for (let i = 0; i < a.length; i += 4) {
        const d = Math.hypot(x - a[i], z - a[i + 1]) - a[i + 2];
        if (d < bd) { bd = d; best = { x: a[i], z: a[i + 1], r: a[i + 2], top: a[i + 3], d }; }
      }
    }
    return best;
  }

  dispose() {
    for (const ch of this.chunks.values()) { this.root.remove(ch.root); this._disposeGroup(ch.root); }
    this.chunks.clear();
    this.scene.remove(this.root);
    for (const sp of this.variants) for (const v of sp) for (const l of v) { l.wood.dispose(); l.leaf.dispose(); }
    this.under.fern.dispose();
    this.under.shrub.forEach((g) => g.dispose()); this.under.rocks.forEach((g) => g.dispose()); this.under.log.dispose();
  }
}
