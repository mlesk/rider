import * as THREE from 'three';
import { WORLD } from './Config.js';
import { rng3 } from './Random.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
const _d = new THREE.Vector3(), _X = new THREE.Vector3(1, 0, 0), _c = new THREE.Color();

/**
 * Trail features built from the Field's obstacle slots:
 *  kicker  - dirt ramp with a log on the lip (the ramp itself is terrain); launches you, coin arc overhead
 *  gap     - a row of boulders across the line with one rideable gap: pick your line
 *  creek   - a trench with water (terrain + a water sheet): bunny-hop it or splash
 *  mud     - painted by the terrain shader; bogs you down
 *  tree    - a dead snag beside the trail that crashes across it as you approach
 *  boulder - a rockfall that rolls across the trail, timed to your arrival
 * Every obstacle keeps a small list of collision circles {x, z, r, top}. Hitting one is a wobble, never a stop.
 */
export class Obstacles {
  constructor(world) { this.w = world; }

  _inst(geo, mat, n, group, shadow = true) {
    const m = new THREE.InstancedMesh(geo, mat, n);
    m.castShadow = shadow; m.receiveShadow = true; m.frustumCulled = false;
    group.add(m); return m;
  }

  build(ch) {
    const W = this.w, f = W.field, M = W.mats, S = WORLD.chunkSize, B = W.B;
    const g = new THREE.Group(); ch.obs = [];
    const bark = W.scanLog ? M.scanLog : B.id === 'redwood' ? M.bark.red : M.bark.dark, tint = B.rockTint;
    const rockM = M.scanRock && W.kit.has('rock_0') ? M.scanRock[0] : M.rock;
    W.logGeo.computeBoundingBox();
    const L0 = W.logGeo.boundingBox.max.x - W.logGeo.boundingBox.min.x;
    for (const s of f.obstaclesIn(ch.cx * S, ch.cz * S, S)) {
      const o = { ...s, circles: [], hit: false, hitT: -9, done: false, air: false, dirty: false, lastAl: null, state: 'wait', t: 0 };
      const nx = -s.tz, nz = s.tx, h0 = f.height(s.x, s.z), r = rng3(s.j, s.which, 77, f.seed);
      if (s.kind === 'kicker') {
        const mesh = this._inst(W.logGeo, bark, 1, g);
        _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-nz, nx));
        _m.compose(_p.set(s.x, h0 - 0.22, s.z), _q, _s.set((2 * s.half + 2.6) / L0, 1.15, 1.15)); mesh.setMatrixAt(0, _m);
      } else if (s.kind === 'gap') {
        const gc = (s.a < 0.5 ? -1 : 1) * (1.6 + 0.8 * s.b), pts = [], ts = [];   // the gap is never on the centreline: you have to choose it
        for (let k = 0; k < 9; k++) for (const sg of [-1, 1]) { const t = gc + sg * (1.6 + k * 1.25); if (Math.abs(t) < s.half + 4.5) ts.push(t); }
        for (const t of ts) {
          const sc = 0.95 + 0.3 * r(), x = s.x + nx * t + s.tx * (r() - 0.5) * 0.5, z = s.z + nz * t + s.tz * (r() - 0.5) * 0.5, y = f.height(x, z) - 0.1;
          pts.push([x, y, z, sc, r() * 6.28]);
          o.circles.push({ x, z, r: 0.78 * sc, top: y + 0.58 * sc });
        }
        const mesh = this._inst(W.under.rocks[0], rockM, pts.length, g);
        pts.forEach(([x, y, z, sc, rot], i) => {
          _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
          _m.compose(_p.set(x, y, z), _q, _s.set(sc, sc, sc)); mesh.setMatrixAt(i, _m);
          if (tint) mesh.setColorAt(i, _c.setRGB(tint[0], tint[1], tint[2]));
        });
      } else if (s.kind === 'creek') {
        const wl = h0 + 0.8, wide = 6 * s.half / 1.5 + 4;
        const geo = new THREE.PlaneGeometry(wide * 2, 5.6, 1, 1); geo.rotateX(-Math.PI / 2);
        geo.setAttribute('depth', new THREE.Float32BufferAttribute([0.7, 0.7, 0.7, 0.7], 1));
        const wm = new THREE.Mesh(geo, W.terrain.waterMat);
        wm.position.set(s.x, wl, s.z); wm.rotation.y = Math.atan2(-nz, nx); wm.renderOrder = 2; wm.frustumCulled = false;
        g.add(wm);
      } else if (s.kind === 'tree') {
        o.side = s.a < 0.5 ? -1 : 1;
        o.bx = s.x + nx * o.side * (s.half + 1.7); o.bz = s.z + nz * o.side * (s.half + 1.7); o.by = f.height(o.bx, o.bz) - 0.3;
        o.len = 2 * s.half + 6; o.mesh = this._inst(W.logGeo, bark, 1, g); o.L0 = L0; o.th = 0.07;
        this._poseTree(o);
      } else if (s.kind === 'boulder') {
        o.side = s.a < 0.5 ? -1 : 1; o.sc = 1.45 + 0.4 * s.b; o.lat = -o.side * (s.half + 13); o.spin = 0;
        o.mesh = this._inst(W.under.rocks[0], rockM, 1, g);
        if (tint) o.mesh.setColorAt(0, _c.setRGB(tint[0], tint[1], tint[2]));
        this._poseBoulder(o, f);
      }
      ch.obs.push(o);
    }
    g.traverse((m) => { if (m.isInstancedMesh) { m.computeBoundingSphere(); m.frustumCulled = true; } });   // off-screen obstacles cost nothing
    ch.root.add(g); ch.obsGroup = g;
  }

  _poseTree(o) {
    const nx = -o.tz, nz = o.tx, dx = -nx * o.side, dz = -nz * o.side;
    _d.set(dx * Math.sin(o.th), Math.cos(o.th), dz * Math.sin(o.th)).normalize();
    _q.setFromUnitVectors(_X, _d);
    _p.set(o.bx + _d.x * o.len / 2, o.by + _d.y * o.len / 2, o.bz + _d.z * o.len / 2);
    _m.compose(_p, _q, _s.set(o.len / o.L0, 1.5, 1.5)); o.mesh.setMatrixAt(0, _m); o.mesh.instanceMatrix.needsUpdate = true; o.mesh.boundingSphere = null; o.mesh.computeBoundingSphere();
    if (o.th > 1.25 && !o.circles.length) {
      const f = this.w.field;
      for (let t = 0.6; t < o.len; t += 0.9) { const x = o.bx + dx * t, z = o.bz + dz * t; o.circles.push({ x, z, r: 0.5, top: f.height(x, z) + 0.75 }); }
    }
  }

  _poseBoulder(o, f) {
    const nx = -o.tz, nz = o.tx, x = o.x + nx * o.lat, z = o.z + nz * o.lat, gy = f.height(x, z);
    _q.setFromAxisAngle(_d.set(o.tx, 0, o.tz), o.spin);
    _m.compose(_p.set(x, gy + 0.35 * o.sc, z), _q, _s.set(o.sc, o.sc, o.sc)); o.mesh.setMatrixAt(0, _m); o.mesh.instanceMatrix.needsUpdate = true; o.mesh.boundingSphere = null; o.mesh.computeBoundingSphere();
    o.circles.length = 0;
    o.circles.push({ x, z, r: 0.85 * o.sc, top: gy + 1.0 * o.sc });
  }

  /** obstacles in the 3x3 chunks around (x, z) */
  near(x, z) {
    const S = WORLD.chunkSize, cx = Math.floor(x / S), cz = Math.floor(z / S), out = [];
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const ch = this.w.chunks.get(`${cx + dx},${cz + dz}`);
      if (ch && ch.obs) for (const o of ch.obs) out.push(o);
    }
    return out;
  }

  /** first obstacle the rider is running into (feet below its top), ignoring one just hit while you scramble through */
  hitTest(pos, rad, t, px0 = pos.x, pz0 = pos.z) {
    // swept: closest approach of this step's path (prev -> now) to each circle, so nothing thin is skipped at speed
    const sx = pos.x - px0, sz = pos.z - pz0, sl = sx * sx + sz * sz;
    for (const o of this.near(pos.x, pos.z)) {
      if (t - o.hitT < 1.6) continue;
      for (const c of o.circles) {
        if (pos.y > c.top - 0.2) continue;
        let k = sl > 1e-9 ? ((c.x - px0) * sx + (c.z - pz0) * sz) / sl : 1; k = k < 0 ? 0 : k > 1 ? 1 : k;
        const dx = px0 + sx * k - c.x, dz = pz0 + sz * k - c.z, rr = c.r + rad;
        if (dx * dx + dz * dz < rr * rr) return o;
      }
    }
    return null;
  }

  /** highest obstacle top covering (x, z), or -Infinity */
  topAt(x, z) {
    let top = -Infinity;
    for (const o of this.near(x, z)) for (const c of o.circles) {
      const dx = x - c.x, dz = z - c.z;
      if (dx * dx + dz * dz < (c.r + 0.3) ** 2) top = Math.max(top, c.top);
    }
    return top;
  }

  /** living hazards: snags fall and rocks roll when the rider approaches */
  update(dt, player, audio) {
    if (!player.pos) return;
    const f = this.w.field, p = player.pos, sp = Math.max(player.speed, 4);
    const vx = player.vel.x, vz = player.vel.z;
    for (const o of this.near(p.x, p.z)) {
      if (o.kind !== 'tree' && o.kind !== 'boulder') continue;
      const al = (p.x - o.x) * o.tx + (p.z - o.z) * o.tz, lat = Math.abs(-(p.x - o.x) * o.tz + (p.z - o.z) * o.tx);
      const coming = al * (vx * o.tx + vz * o.tz) < 0 && lat < o.half + 10;
      if (o.kind === 'tree') {
        if (o.state === 'wait' && coming && Math.abs(al) < sp * 2.4 + 8 && Math.abs(al) > 3) { o.state = 'fall'; o.t = 0; audio?.crash?.(0.25); }
        if (o.state === 'fall') {
          o.t += dt; o.th = Math.min(Math.PI / 2, 0.07 + (o.t / 1.2) ** 2 * (Math.PI / 2));
          if (o.th >= Math.PI / 2) { o.state = 'down'; audio?.land?.(1.0); audio?.crash?.(0.5); }
          this._poseTree(o);
        }
      } else {
        if (o.state === 'wait' && coming && Math.abs(al) < sp * ((o.half + 13) / 7.5 + 0.15) && Math.abs(al) > 3) { o.state = 'roll'; audio?.land?.(0.6); }
        if (o.state === 'roll') {
          const v = 7.5 * o.side; o.lat += v * dt; o.spin += (v * dt) / (0.6 * o.sc);
          if (Math.abs(o.lat) > o.half + 16) o.state = 'rest';
          if (Math.random() < dt * 6) audio?.land?.(0.25);
          this._poseBoulder(o, f);
        }
      }
    }
  }
}
