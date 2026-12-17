import * as THREE from 'three';
import { WORLD } from './Config.js';
import { clamp, lerp, smoothstep } from './Random.js';

// Procedural deer and black bears. They stand, graze and watch until a rider comes at them, hold for a beat,
// then bolt away. Smooth turning, two-segment legs and a real gallop; removed once well out of sight.

const mat = (hex, rough = 0.9) => { const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0 }); m.emissive = new THREE.Color(hex).multiplyScalar(0.1); return m; };
const M = {
  deer: mat(0x9a6a3c), deerBelly: mat(0xd9c3a2), deerDark: mat(0x3a2a1c), tail: mat(0xf2ede4), antler: mat(0xc9b48e), inner: mat(0xd8b6a0),
  bear: mat(0x2f2119), bearSnout: mat(0x7a5b43), eye: mat(0x050505, 0.3),
};
const G = {
  sphere: new THREE.SphereGeometry(1, 16, 12),
  cyl: new THREE.CylinderGeometry(1, 0.78, 1, 10),
  cone: new THREE.ConeGeometry(1, 1, 8),
};

function part(geo, material, sx, sy, sz, x, y, z, parent) {
  const m = new THREE.Mesh(geo, material);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true;
  parent.add(m); return m;
}

/** two-segment leg: pivot at the hip, `lower` pivot at the knee/hock. Segments hang along -y. */
function leg(parent, x, y, z, l1, l2, th, material, hoof) {
  const up = new THREE.Group(); up.position.set(x, y, z); parent.add(up);
  part(G.cyl, material, th * 1.25, l1 / 2, th * 1.25, 0, -l1 / 2, 0, up);
  const lo = new THREE.Group(); lo.position.set(0, -l1, 0); up.add(lo);
  part(G.cyl, material, th, l2 / 2, th, 0, -l2 / 2, 0, lo);
  part(G.cyl, hoof, th * 1.15, l2 * 0.06, th * 1.35, 0, -l2 * 0.97, th * 0.2, lo);
  return { up, lo, l1, l2 };
}

function buildDeer(buck) {
  const g = new THREE.Group(), body = new THREE.Group(); body.position.y = 0.98; g.add(body);
  part(G.sphere, M.deer, 0.22, 0.25, 0.5, 0, 0, 0, body);                  // barrel
  part(G.sphere, M.deerBelly, 0.19, 0.16, 0.44, 0, -0.1, 0.02, body);
  part(G.sphere, M.deer, 0.21, 0.24, 0.26, 0, 0.02, 0.3, body);            // chest
  part(G.sphere, M.deer, 0.22, 0.25, 0.28, 0, 0.03, -0.3, body);           // haunch
  const neck = new THREE.Group(); neck.position.set(0, 0.1, 0.46); body.add(neck);
  part(G.cyl, M.deer, 0.085, 0.27, 0.085, 0, 0.27, 0, neck);               // along the neck's own +y
  const head = new THREE.Group(); head.position.set(0, 0.55, 0); head.rotation.x = 1.0; neck.add(head);
  part(G.sphere, M.deer, 0.085, 0.1, 0.13, 0, 0.0, 0.02, head);            // skull
  part(G.cyl, M.deer, 0.05, 0.1, 0.05, 0, 0.0, 0.17, head).rotation.x = Math.PI / 2;   // muzzle
  part(G.sphere, M.deerDark, 0.042, 0.04, 0.04, 0, 0.0, 0.27, head);      // nose
  const ears = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 0.08, 0.07, -0.03); head.add(e); e.rotation.z = -s * 0.7; e.rotation.x = -0.3;
    part(G.sphere, M.deer, 0.035, 0.1, 0.018, 0, 0.09, 0, e); part(G.sphere, M.inner, 0.022, 0.07, 0.01, 0, 0.09, 0.01, e);
    part(G.sphere, M.eye, 0.016, 0.016, 0.016, s * 0.075, 0.03, 0.07, head);
    ears.push(e);
    if (buck) {
      const a = part(G.cyl, M.antler, 0.012, 0.2, 0.012, s * 0.05, 0.2, -0.02, head); a.rotation.z = -s * 0.3; a.rotation.x = -0.2;
      const b = part(G.cyl, M.antler, 0.009, 0.1, 0.009, s * 0.11, 0.3, -0.05, head); b.rotation.z = s * 0.5;
      const c = part(G.cyl, M.antler, 0.009, 0.08, 0.009, s * 0.09, 0.25, 0.03, head); c.rotation.x = 0.9;
    }
  }
  const tail = new THREE.Group(); tail.position.set(0, 0.14, -0.52); body.add(tail);
  part(G.sphere, M.tail, 0.05, 0.12, 0.04, 0, -0.04, -0.02, tail);
  const legs = [leg(body, -0.12, -0.12, 0.32, 0.5, 0.5, 0.032, M.deer, M.deerDark), leg(body, 0.12, -0.12, 0.32, 0.5, 0.5, 0.032, M.deer, M.deerDark),
                leg(body, -0.12, -0.1, -0.32, 0.5, 0.5, 0.036, M.deer, M.deerDark), leg(body, 0.12, -0.1, -0.32, 0.5, 0.5, 0.036, M.deer, M.deerDark)];
  return { g, body, neck, head, tail, ears, legs, base: 0.98, scale: 1, speed: 11.5, bound: 0.22, kind: 'deer', neckRest: 0.5, neckGraze: 1.75 };
}

function buildBear() {
  const g = new THREE.Group(), body = new THREE.Group(); body.position.y = 0.66; g.add(body);
  part(G.sphere, M.bear, 0.36, 0.36, 0.62, 0, 0, 0, body);
  part(G.sphere, M.bear, 0.37, 0.37, 0.4, 0, 0.0, -0.42, body);            // rump
  part(G.sphere, M.bear, 0.34, 0.38, 0.36, 0, 0.06, 0.38, body);           // shoulder hump
  const neck = new THREE.Group(); neck.position.set(0, 0.06, 0.62); body.add(neck);
  part(G.sphere, M.bear, 0.2, 0.2, 0.22, 0, 0.0, 0.05, neck);
  const head = new THREE.Group(); head.position.set(0, 0.0, 0.2); neck.add(head);
  part(G.sphere, M.bear, 0.17, 0.16, 0.19, 0, 0, 0.04, head);
  part(G.sphere, M.bearSnout, 0.09, 0.08, 0.12, 0, -0.04, 0.2, head);
  part(G.sphere, M.eye, 0.04, 0.03, 0.03, 0, 0.0, 0.31, head);
  const ears = [];
  for (const s of [-1, 1]) { const e = part(G.sphere, M.bear, 0.055, 0.055, 0.035, s * 0.12, 0.14, -0.02, head); ears.push(e); part(G.sphere, M.eye, 0.016, 0.016, 0.016, s * 0.08, 0.05, 0.16, head); }
  const tail = new THREE.Group(); tail.position.set(0, 0.05, -0.78); body.add(tail); part(G.sphere, M.bear, 0.05, 0.05, 0.05, 0, 0, 0, tail);
  const legs = [leg(body, -0.2, -0.2, 0.4, 0.3, 0.26, 0.085, M.bear, M.bear), leg(body, 0.2, -0.2, 0.4, 0.3, 0.26, 0.085, M.bear, M.bear),
                leg(body, -0.2, -0.2, -0.4, 0.3, 0.26, 0.095, M.bear, M.bear), leg(body, 0.2, -0.2, -0.4, 0.3, 0.26, 0.095, M.bear, M.bear)];
  return { g, body, neck, head, tail, ears, legs, base: 0.66, scale: 1, speed: 9, bound: 0.08, kind: 'bear', neckRest: 0.0, neckGraze: 0.55 };
}

export class Wildlife {
  constructor(scene, audio) {
    this.scene = scene; this.audio = audio; this.animals = []; this.timer = 3; this.t = 0;
  }

  _spawn(player, field, world, forced) {
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    for (let tries = 0; tries < 16; tries++) {
      const ang = (Math.random() - 0.5) * 1.3, dist = 38 + Math.random() * 40;
      const c = Math.cos(ang), s = Math.sin(ang);
      const x = player.pos.x + (fx * c - fz * s) * dist, z = player.pos.z + (fx * s + fz * c) * dist;
      const h = field.height(x, z);
      if (h < WORLD.waterLevel + 0.8 || field.slope(x, z) > 0.5) continue;
      if (field.macro(x, z) > 95) continue;
      const td = field.trailDistance(x, z);
      if (td < 3.5 && !forced) continue;
      const bear = Math.random() < 0.3;
      const n = bear ? 1 : 1 + (Math.random() < 0.5 ? 1 + ((Math.random() * 2) | 0) : 0);
      for (let i = 0; i < n; i++) {
        const a = bear ? buildBear() : buildDeer(Math.random() < 0.35 && i === 0);
        const sc = (bear ? 1.0 + Math.random() * 0.2 : 0.92 + Math.random() * 0.16) * (i ? 0.8 : 1);
        a.g.scale.setScalar(sc); a.scale = sc;
        a.x = x + (Math.random() - 0.5) * 4 * i; a.z = z + (Math.random() - 0.5) * 4 * i;
        a.y = field.height(a.x, a.z);
        // mostly facing across your path, grazing head-down or standing alert; they only move when startled
        a.heading = Math.atan2(-fx, -fz) + (Math.random() - 0.5) * 3.0;
        a.state = 'idle'; a.phase = Math.random() * 6; a.gait = 0; a.spd = 0; a.hoofT = 0;
        a.headUp = Math.random() < 0.35 ? 1 : 0; a.nextLook = 1 + Math.random() * 4; a.earT = Math.random() * 3; a.look = 0; a.avoid = Math.random() < 0.5 ? 1 : -1;
        a.fleeDir = 0; a.st = 0; a.hop = 0; a.pitch = 0;
        a.g.position.set(a.x, a.y, a.z); a.g.rotation.y = a.heading;
        this.scene.add(a.g); this.animals.push(a);
      }
      return true;
    }
    return false;
  }

  update(dt, player, field, world) {
    this.t += dt;
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = 8 + Math.random() * 14;
      if (this.animals.length < 4) this._spawn(player, field, world);
    }
    const px = player.pos.x, pz = player.pos.z, sp = player.speed;
    const pvx = player.vel?.x || 0, pvz = player.vel?.z || 0, pvl = Math.hypot(pvx, pvz);
    for (let i = this.animals.length - 1; i >= 0; i--) {
      const a = this.animals[i];
      const dx = a.x - px, dz = a.z - pz, d = Math.hypot(dx, dz) || 0.001;
      // startled if you come AT them (velocity pointing towards the animal), or crash in very close; a pass-by leaves them be
      const closing = pvl > 1.5 ? (pvx * dx + pvz * dz) / (pvl * d) : 0;
      const trigR = (a.kind === 'bear' ? 18 : 24) + sp * 1.5;
      const spooked = (closing > 0.6 && d < trigR) || d < 7 || this.animals.some((o) => o.state === 'flee' && o !== a && Math.hypot(o.x - a.x, o.z - a.z) < 12);
      if (a.state === 'idle' && spooked) {
        a.state = 'alert'; a.st = 0.55 + Math.random() * 0.4; a.headUp = 1;
        a.heading = Math.atan2(-dx, -dz);                                            // look straight at the rider
        a.fleeDir = Math.atan2(dx, dz) + (Math.random() - 0.5) * 0.7;                // bolt away
        this.audio?.startle(a.kind, clamp(-Math.sin(player.yaw - Math.atan2(-dx, -dz)) * 0.8, -1, 1), clamp(1 - d / 80, 0.2, 1));
      }
      if (a.state === 'alert') { a.st -= dt; if (a.st <= 0) { a.state = 'flee'; a.heading = a.fleeDir; } }
      if (a.state === 'idle') {                                                      // standing still: graze, lift the head, flick ears
        a.nextLook -= dt;
        if (a.nextLook <= 0) { a.headUp = a.headUp ? 0 : 1; a.nextLook = a.headUp ? 1.5 + Math.random() * 2.5 : 4 + Math.random() * 6; }
      }

      // ground speed: ease up to a gallop, hold the heading with a limited turn rate
      const target = a.state === 'flee' ? a.speed * (a.state === 'flee' && d > 45 ? 0.75 : 1) : 0;
      a.spd += clamp(target - a.spd, -14 * dt, 7 * dt);
      if (a.spd > 0.05) {
        const nx = a.x - Math.sin(a.heading) * a.spd * dt, nz = a.z - Math.cos(a.heading) * a.spd * dt;
        const p = this._p || (this._p = new THREE.Vector3()); p.set(nx, a.y, nz);
        world.collide(p, 0.55);
        if (Math.hypot(p.x - nx, p.z - nz) > 0.01) { a.fleeDir += a.avoid * 2.2 * dt; }   // steer round a trunk, always the same way
        const gy = field.height(p.x, p.z);
        if (gy < WORLD.waterLevel + 0.3 || field.slope(p.x, p.z) > 1.1) { a.fleeDir += a.avoid * 2.6 * dt; }
        else { a.x = p.x; a.z = p.z; }
        let dh = a.fleeDir - a.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
        a.heading += clamp(dh, -3.2 * dt, 3.2 * dt);
      }
      const gy = field.height(a.x, a.z);
      a.y = lerp(a.y, gy, 1 - Math.exp(-12 * dt));

      // gait: phase advances with ground speed, so legs never skate
      const run = clamp(a.spd / a.speed, 0, 1);
      a.gait = lerp(a.gait, run, 1 - Math.exp(-8 * dt));
      a.phase += dt * (a.kind === 'deer' ? 3.4 : 2.9) * a.spd * 0.9 * (a.spd > 0.05 ? 1 : 0) / 3;
      const ph = a.phase * Math.PI * 2 / 1.0;
      const sw = 0.85 * a.gait;                                                       // leg swing amplitude (rad)
      const front = Math.sin(ph), rear = Math.sin(ph - 0.9);
      const setLeg = (L, v, lift) => { L.up.rotation.x = v * sw; L.lo.rotation.x = -Math.max(0, -Math.cos(ph + (lift || 0)) * 0.5 + 0.35) * 1.5 * a.gait - 0.05 * (1 - a.gait); };
      setLeg(a.legs[0], front, 0); setLeg(a.legs[1], Math.sin(ph + 0.35), 0.35);
      setLeg(a.legs[2], rear, -0.9); setLeg(a.legs[3], Math.sin(ph - 0.9 + 0.35), -0.55);
      a.hop = Math.abs(Math.sin(ph * 0.5)) * a.bound * a.gait * a.scale;
      a.pitch = -Math.sin(ph) * 0.1 * a.gait;
      a.body.rotation.x = a.pitch;
      a.body.position.y = a.base;

      // head and neck: graze (down), watch (up), flee (stretched forward)
      const rest = a.neckRest, down = a.neckGraze;
      let neckTarget = a.state === 'flee' ? (a.kind === 'deer' ? 0.95 : 0.3) : (a.headUp ? rest : down);
      a.neck.rotation.x = lerp(a.neck.rotation.x, neckTarget + (a.state === 'flee' ? Math.sin(ph) * 0.06 : 0), 1 - Math.exp(-5 * dt));
      if (a.state === 'idle' && !a.headUp && a.kind === 'deer') a.neck.rotation.x += Math.sin(this.t * 6 + a.phase) * 0.004;
      a.earT -= dt;
      if (a.earT <= 0) { a.earT = 1.5 + Math.random() * 4; a.flick = 0.25; }
      if (a.flick > 0) a.flick -= dt;
      const ef = a.flick > 0 ? Math.sin((0.25 - a.flick) * 40) * 0.35 : 0;
      if (a.kind === 'deer') { a.ears[0].rotation.x = -0.3 + ef; a.ears[1].rotation.x = -0.3 - ef; a.ears.forEach((e, k) => { e.rotation.z = (k ? 1 : -1) * (a.state === 'idle' ? 0.7 : 0.35); }); }
      a.tail.rotation.x = a.state === 'flee' ? -1.1 : (a.state === 'alert' ? -0.7 : 0);   // white flag goes up
      a.g.position.set(a.x, a.y + a.hop, a.z);
      let dh = a.heading - a.g.rotation.y; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      a.g.rotation.y += dh * (1 - Math.exp(-(a.state === 'alert' ? 10 : 8) * dt));

      if (a.state === 'flee' && a.spd > 3) {
        const cyc = Math.floor(ph / Math.PI);
        if (cyc !== a.lastCyc) { a.lastCyc = cyc; const pan = clamp(Math.sin(Math.atan2(-dx, -dz) - player.yaw + Math.PI) * 0.8, -1, 1); this.audio?.hoof(clamp(1 - d / 70, 0, 1), pan, a.kind === 'bear'); }
      }
      if (d > (a.state === 'flee' ? 90 : 130)) { this.scene.remove(a.g); this.animals.splice(i, 1); }
    }
  }

  clear() { for (const a of this.animals) this.scene.remove(a.g); this.animals.length = 0; }
}
