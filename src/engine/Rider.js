import * as THREE from 'three';
import { ENV } from './Shared.js';
import { clamp, lerp } from './Random.js';

// A lead rider on the trail ahead of you. They follow the trail centreline, brake for climbs, rail the
// switchbacks and launch off the jumps, so you can chase them and read the line.

const mk = (hex, rough = 0.8, metal = 0) => { const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal }); m.emissive = new THREE.Color(hex).multiplyScalar(0.1); return ENV.add(m, 0.8); };
const MAT0 = { tire: mk(0x1c1c1e, 0.95), frame: mk(0xe0561b, 0.32, 0.45), alloy: mk(0x8d9096, 0.28, 0.85), jersey: mk(0x1f9bb0, 0.85), pants: mk(0x23262c, 0.9), helmet: mk(0xf2f2ee, 0.25), skin: mk(0xc58c6b, 0.8), pack: mk(0x2a2a2d, 0.9), shoe: mk(0x1a1a1c, 0.8), glove: mk(0x2d2d31, 0.85), glass: mk(0x0c0c10, 0.2, 0.3), black: mk(0x18181a, 0.6, 0.1) };
const GEO = { sphere: new THREE.SphereGeometry(1, 20, 14), cyl: new THREE.CylinderGeometry(1, 0.82, 1, 14), tube: new THREE.CylinderGeometry(1, 1, 1, 12), box: new THREE.BoxGeometry(1, 1, 1), tire: new THREE.TorusGeometry(0.335, 0.052, 12, 56), rim: new THREE.TorusGeometry(0.30, 0.013, 6, 48), disc: new THREE.CylinderGeometry(1, 1, 1, 24) };

function part(geo, mat, sx, sy, sz, x, y, z, parent) {
  const m = new THREE.Mesh(geo, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
}
/** cylinder from a to b (Vector3) */
function limb(mat, r, parent) {
  const m = new THREE.Mesh(GEO.cyl, mat); m.castShadow = true; parent.add(m);
  const up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  m.setSpan = (a, b) => { d.subVectors(b, a); const l = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(r, l, r); m.quaternion.setFromUnitVectors(up, d.divideScalar(l || 1)); };
  return m;
}

let _glow;
function GLOW() {
  if (_glow) return _glow;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,60,50,1)'); g.addColorStop(0.25, 'rgba(255,30,30,0.55)'); g.addColorStop(1, 'rgba(255,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  _glow = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true });
  return _glow;
}

export class Rider {
  constructor(scene, opts = {}) {
    this.scene = scene; this.alive = false;
    this.mode = opts.mode || 'lead';                      // 'lead' = the rider you chase; 'friend' = rides alongside, drifting back and forward
    this.rel0 = opts.rel ?? 14; this.off = opts.off ?? 0; this.amp = opts.amp ?? 10; this.w = opts.w ?? 0.14; this.ph = opts.ph ?? 0; this.tt = 0;
    const MAT = { ...MAT0, jersey: mk(opts.color ?? 0x1f9bb0, 0.85), helmet: mk(opts.helmet ?? 0xf2f2ee, 0.5) };
    if (opts.frame != null) MAT.frame = this.frameMat = mk(opts.frame, 0.32, 0.45);
    this.tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.02, 0.02) });
    const g = this.g = new THREE.Group(); g.visible = false; scene.add(g);
    this.rig = new THREE.Group(); this.rig.position.y = 0.03; g.add(this.rig);   // pitches/rolls with the bike; lifted so the tyre's belly sits on the ground
    const r = this.rig;
    // wheels (axle along x), bike faces +z
    this.wf = new THREE.Group(); this.wf.position.set(0, 0.36, 0.62); r.add(this.wf);
    this.wr = new THREE.Group(); this.wr.position.set(0, 0.36, -0.58); r.add(this.wr);
    for (const w of [this.wf, this.wr]) {
      const t = new THREE.Mesh(GEO.tire, MAT.tire); t.rotation.y = Math.PI / 2; t.castShadow = true; w.add(t);
      const rim = new THREE.Mesh(GEO.rim, MAT.alloy); rim.rotation.y = Math.PI / 2; w.add(rim);
      for (let i = 0; i < 8; i++) { const sp = part(GEO.tube, MAT.alloy, 0.0035, 0.3, 0.0035, 0, 0, 0, w); sp.rotation.x = (i * Math.PI) / 8; }
      part(GEO.disc, MAT.alloy, 0.07, 0.04, 0.07, 0, 0, 0, w).rotation.z = Math.PI / 2;      // hub
      part(GEO.disc, MAT.alloy, 0.12, 0.006, 0.12, 0.05, 0, 0, w).rotation.z = Math.PI / 2;  // brake rotor
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; const kb = part(GEO.box, MAT.tire, 0.07, 0.022, 0.03, 0, Math.sin(a) * 0.385, Math.cos(a) * 0.385, w); kb.rotation.x = -a; kb.castShadow = false; }   // knobs
    }
    this.limbs = {
      down: limb(MAT.black, 0.05, r), top: limb(MAT.frame, 0.024, r), seatT: limb(MAT.frame, 0.024, r), forkL: limb(MAT.alloy, 0.02, r), forkR: limb(MAT.alloy, 0.02, r), stay: limb(MAT.frame, 0.018, r), stem: limb(MAT.alloy, 0.022, r), post: limb(MAT.alloy, 0.016, r),
      crankL: limb(MAT.alloy, 0.016, r), crankR: limb(MAT.alloy, 0.016, r),
      thighL: limb(MAT.pants, 0.082, r), shinL: limb(MAT.pants, 0.06, r), thighR: limb(MAT.pants, 0.082, r), shinR: limb(MAT.pants, 0.06, r),
      armL: limb(MAT.jersey, 0.052, r), armR: limb(MAT.jersey, 0.052, r), foreL: limb(MAT.jersey, 0.044, r), foreR: limb(MAT.jersey, 0.044, r),
    };
    part(GEO.tube, MAT.alloy, 0.011, 0.33, 0.011, 0, 1.03, 0.47, r).rotation.z = Math.PI / 2;     // bars
    part(GEO.sphere, MAT.black, 0.12, 0.04, 0.2, 0, 0.945, -0.3, r);                              // saddle
    part(GEO.disc, MAT.alloy, 0.075, 0.012, 0.075, 0, 0.34, 0.0, r).rotation.z = Math.PI / 2;      // chainring
    part(GEO.sphere, MAT.black, 0.06, 0.07, 0.1, 0, 0.5, -0.02, r);                               // battery bulge on the down tube
    this.joints = {};
    for (const k of ['kneeL', 'kneeR', 'elbL', 'elbR']) this.joints[k] = part(GEO.sphere, k.startsWith('k') ? MAT.pants : MAT.jersey, k.startsWith('k') ? 0.066 : 0.048, k.startsWith('k') ? 0.066 : 0.048, k.startsWith('k') ? 0.066 : 0.048, 0, 0, 0, r);
    this.feet = [part(GEO.sphere, MAT.shoe, 0.055, 0.045, 0.12, 0, 0, 0, r), part(GEO.sphere, MAT.shoe, 0.055, 0.045, 0.12, 0, 0, 0, r)];
    this.hands = [part(GEO.sphere, MAT.glove, 0.05, 0.05, 0.05, 0, 0, 0, r), part(GEO.sphere, MAT.glove, 0.05, 0.05, 0.05, 0, 0, 0, r)];
    part(GEO.sphere, MAT.pants, 0.17, 0.11, 0.15, 0, 0.97, -0.28, r);                              // hips
    part(GEO.sphere, MAT.tire, 0.012, 0.012, 0.012, 0, 0, 0, r).visible = false;
    this.tailMat && part(GEO.box, this.tailMat, 0.07, 0.05, 0.03, 0, 0.9, -0.44, r);              // seat-post tail light
    this.glow = new THREE.Sprite(GLOW()); this.glow.position.set(0, 0.9, -0.47); this.glow.scale.setScalar(0.7); this.glow.visible = false; r.add(this.glow);
    this.body = new THREE.Group(); r.add(this.body);                                               // torso + head, origin at the hips
    part(GEO.sphere, MAT.jersey, 0.19, 0.29, 0.13, 0, 0.26, 0, this.body);                         // torso
    part(GEO.sphere, MAT.jersey, 0.22, 0.07, 0.12, 0, 0.5, 0, this.body);                          // shoulders
    part(GEO.sphere, MAT.pack, 0.16, 0.23, 0.08, 0, 0.3, -0.14, this.body);                        // hydration pack
    part(GEO.tube, MAT.skin, 0.045, 0.06, 0.045, 0, 0.57, 0.02, this.body);                        // neck
    part(GEO.sphere, MAT.skin, 0.088, 0.105, 0.095, 0, 0.67, 0.05, this.body);                     // head
    part(GEO.sphere, MAT.glass, 0.085, 0.03, 0.03, 0, 0.675, 0.135, this.body);                    // sunglasses
    const hel = part(GEO.sphere, MAT.helmet, 0.115, 0.085, 0.15, 0, 0.73, 0.03, this.body); hel.rotation.x = -0.15;
    part(GEO.sphere, MAT.helmet, 0.09, 0.012, 0.07, 0, 0.7, 0.16, this.body).rotation.x = 0.25;     // visor
    part(GEO.box, this.tailMat, 0.05, 0.03, 0.02, 0, 0.72, -0.14, this.body);                      // helmet blinker
    this.crank = 0; this.speed = 0; this.vy = 0; this.air = false; this.h = 0; this.pitchS = 0;
    this._a = new THREE.Vector3(); this._b = new THREE.Vector3(); this._c = new THREE.Vector3(); this._pt = {};
  }

  /** put the rider on the trail ahead of the player, travelling the way the player faces */
  place(player, field, rel = this.rel0) {
    const nc = field.nearestCorridor(player.pos.x, player.pos.z);
    if (nc.dist > 16) { this.alive = false; this.g.visible = false; return false; }
    const pt = field.corridorAt(nc.which, nc.u, this._pt);
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    this.which = nc.which; this.dir = Math.sign(fx * pt.tx + fz * pt.tz) || 1;
    this.u = nc.u + this.dir * (rel / pt.ds); this.speed = Math.max(5, player.speed); this.vy = 0; this.air = false;
    const q = field.corridorAt(this.which, this.u, this._pt);
    this.x = q.x; this.z = q.z; this.y = field.height(this.x, this.z); this.heading = Math.atan2(this.dir * q.tx, this.dir * q.tz);
    this.g.position.set(this.x, this.y, this.z); this.g.rotation.y = this.heading;
    this.lastGy = this.y; this.gvS = 0; this.alive = true; this.g.visible = true; this.lastX = this.x; this.lastZ = this.z; this.lastY = this.y; this.gap = rel; this.tt = 0;
    return true;
  }

  /** racer: put on the course at axis coordinate u */
  placeAt(field, which, u, dir = 1) {
    this.which = which; this.dir = dir; this.u = u; this.speed = 0; this.vy = 0; this.air = false; this.go = false;
    this.st = 'cruise'; this.stT = 0; this.cool = 0; this.mul = 1; this.cap = Infinity; this.wob = 0; this._miss = 0; this.latT = undefined;
    const q = field.corridorAt(which, u, this._pt), lo = this.off * Math.min(1, q.half * 0.7);
    this.latS = lo;
    this.x = q.x - q.tz * lo; this.z = q.z + q.tx * lo; this.y = field.height(this.x, this.z); this.heading = Math.atan2(dir * q.tx, dir * q.tz);
    this.g.position.set(this.x, this.y, this.z); this.g.rotation.y = this.heading;
    this.lastGy = this.y; this.gvS = 0; this.alive = true; this.g.visible = true; this.lastX = this.x; this.lastZ = this.z; this.lastY = this.y; this.tt = 0;
  }

  update(dt, player, field, audio, night = 0) {
    this.tailMat.color.setRGB(night ? 5 : 0.35, night ? 0.15 : 0.02, night ? 0.1 : 0.02); this.glow.visible = night > 0.5; this.tt += dt;
    if (!this.alive) { this.retry = (this.retry || 0) - dt; if (this.retry <= 0) { this.retry = 2; if (player.pos) this.place(player, field); } return; }
    const px = this.x - player.pos.x, pz = this.z - player.pos.z, d = Math.hypot(px, pz);
    if (this.mode === 'racer' || this.mode === 'oncoming') this.g.visible = d < 260;
    else if (d > (this.mode === 'lead' ? 95 : 70)) { this.place(player, field, this.mode === 'lead' ? this.rel0 : -6 - Math.random() * 10); return; }
    const q = field.corridorAt(this.which, this.u, this._pt);
    // pace: relax when you fall behind, push on when you close up, slow for climbs
    const h0 = field.height(this.x, this.z), ax = this.x + q.tx * this.dir * 3, az = this.z + q.tz * this.dir * 3;
    const g = (field.height(ax, az) - h0) / 3;
    // the same pace as a 3x rider on the same ground, so you only pass at 4x or 5x; he eases off if you hang back
    let v = 14.2 * (g < 0 ? 1 - g * 0.8 : clamp(1 - g * 0.35, 0.8, 1.25));
    const ahead = px * -Math.sin(player.yaw) + pz * -Math.cos(player.yaw);    // player->rider offset, along player's view: positive = rider ahead
    if (this.mode === 'oncoming') v = this.base;
    else if (this.mode === 'racer') v = !this.go || this.stop ? 0 : Math.min(this.cap ?? Infinity, this.base / 14.2 * v * (this.band || 1) * (this.mul || 1) * (1 + 0.03 * Math.sin(this.tt * 0.23 + this.base)));
    else if (this.mode === 'lead') { if (ahead > 0 && d > 16) v = Math.min(v, Math.max(player.speed * 1.03, 3.5)); }
    else {   // friend: drift back and forward around you, passing and being passed
      const tgt = this.amp * Math.sin(this.tt * this.w + this.ph);
      v = clamp(player.speed + 1.4 * (tgt - ahead), 0, 15.5) * (g < 0 ? 1 - g * 0.5 : clamp(1 - g * 0.3, 0.75, 1.2));
      if (player.speed < 0.4 && Math.abs(tgt - ahead) < 2) v = 0;
    }
    if (!this.air) this.speed += (v - this.speed) * Math.min(1, dt * (this.stop ? 3.2 : 1.5));
    const du = (this.speed * dt) / q.ds;
    this.u += this.dir * du;
    const n = field.corridorAt(this.which, this.u, this._pt);
    if (this.mode === 'racer' || this.mode === 'oncoming') this.latS = (this.latS ?? this.off * n.half * 0.6) + ((this.latT ?? this.latS ?? 0) - (this.latS ?? 0)) * Math.min(1, dt * 2.6);   // steer smoothly toward the chosen line
    const lo = this.mode === 'racer' || this.mode === 'oncoming' ? this.latS : this.off * Math.min(1, n.half * 0.7);
    const nx = n.x - n.tz * lo, nz = n.z + n.tx * lo;          // line choice: centreline, friends hold their own side
    const gy = field.height(nx, nz);
    const dxz = Math.hypot(nx - this.x, nz - this.z);
    if (!this.air) {
      const gv = dt > 0 ? (gy - this.lastGy) / dt : 0;           // vertical speed of the ground; a kicker's lip throws you up
      const gs = this.gvS || 0;
      // logs and boulders across the line: hop them, timed so the wheels clear the top
      if (this.world && this.speed > 1) {
        const la = Math.max(2.2, this.speed * 0.28), lx = nx + n.tx * this.dir * la, lz = nz + n.tz * this.dir * la;
        const hl = field.height(lx, lz), bump = Math.max(this.world.obstacles ? this.world.obstacles.topAt(lx, lz) - hl : 0, (this.y - hl > 0.7 && field.height(lx + n.tx * this.dir * la, lz + n.tz * this.dir * la) - hl > 0.7) ? 0.9 : 0);   // boulders, fallen trees, a creek dropping away
        if (bump > 0.35 && this.mode === 'racer' && Math.random() < (this.errRate || 0) && !this._miss) { this._miss = 1.2; this.speed *= 0.45; this.wob = 1; this.onMistake?.(); }
        else if (bump > 0.35 && !(this._miss > 0)) { this.onHop?.(); this.air = true; this.vy = 5.0 + bump * 1.4; this.speed = Math.max(this.speed, 4.5); audio?.whoop?.(); }
      }
      if (!this.air && this.speed > 4.5 && gs > 1.0 && gv < gs * 0.45) { this.air = true; this.y = Math.max(this.y, gy); this.vy = clamp(gs * 1.15 + 0.4, 0, 10); }
      this.gvS = gs + (gv - gs) * Math.min(1, dt * 14);
      if (!this.air) this.y = lerp(this.y, gy, 1 - Math.exp(-45 * dt));
    } else {
      this.vy -= 10 * dt; this.y += this.vy * dt; this.gvS = 0;
      if (this.y <= gy) { this.y = gy; this.air = false; this.landed = 0.18; audio?.hoof?.(0, 0, true); }
    }
    this.lastGy = gy; this.x = nx; this.z = nz;
    const hd = Math.atan2(this.dir * n.tx, this.dir * n.tz);
    let dh = hd - this.heading; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    const turn = dt > 0 ? dh / dt : 0;
    this.heading += dh * Math.min(1, dt * 9);
    // both tyres on the ground: sample under each wheel and pitch the bike through the two contact points
    let ypos = this.y, pitchT = null;
    if (!this.air) {
      const sh = Math.sin(this.heading), ch = Math.cos(this.heading);
      const gf = field.height(this.x + sh * 0.62, this.z + ch * 0.62), gr = field.height(this.x - sh * 0.58, this.z - ch * 0.58), gm = field.height(this.x, this.z);
      const base = gr + (gf - gr) * (0.58 / 1.2);
      const sl = (gf - gr) / 1.2;
      ypos = Math.max(base, gm, this.y - 0.02) + 0.39 * (Math.sqrt(1 + sl * sl) - 1) + 0.02 + Math.abs(gf - 2 * gm + gr) * 0.5;   // round tyre on a slope + a bump in between
      pitchT = -Math.atan2(gf - gr, 1.2);
    }
    this.g.position.set(this.x, ypos, this.z); this.g.rotation.y = this.heading;

    // pose
    this._miss = Math.max(0, (this._miss || 0) - dt); this.wob = Math.max(0, (this.wob || 0) - dt * 0.8);
    const lean = clamp(-turn * this.speed * 0.018, -0.5, 0.5) + Math.sin(this.tt * 15) * 0.22 * (this.wob || 0);   // a wobbling recovery after a mistake
    this.lean = lerp(this.lean || 0, lean, Math.min(1, dt * 8));
    if (pitchT !== null && this._wasAir) this.pitchS = pitchT;     // touch down flat on both wheels, no carried-over air pitch
    this._wasAir = this.air;
    const pitchWant = pitchT !== null ? pitchT : clamp(-this.vy * 0.04, -0.3, 0.3);
    this.pitchS = lerp(this.pitchS, pitchWant, 1 - Math.exp(-(pitchT !== null ? 25 : 6) * dt));
    const pitch = this.pitchS;
    this.rig.rotation.set(pitch, 0, this.lean);
    this.crank += dt * (this.air ? 0.5 : this.speed * 1.4);
    const spin = (this.speed / 0.385) * dt; this.wf.rotation.x -= spin; this.wr.rotation.x -= spin;
    const crouch = this.air || this.landed > 0 ? 0.1 : 0; if (this.landed > 0) this.landed -= dt;
    this._pose(crouch);
    if (this.air) { /* compression on take-off is implicit in the pitch */ }
    this.lastY = this.y;
  }

  _pose(crouch) {
    const L = this.limbs, a = this._a, b = this._b, c = this._c, J = this.joints;
    L.down.setSpan(a.set(0, 0.34, 0), b.set(0, 0.9, 0.38)); L.top.setSpan(c.set(0, 0.94, -0.12), a.set(0, 0.96, 0.42));
    L.seatT.setSpan(a.set(0, 0.34, 0), b.set(0, 0.93, -0.3)); L.post.setSpan(a.set(0, 0.93, -0.3), b.set(0, 0.99, -0.31));
    L.forkL.setSpan(a.set(-0.05, 0.95, 0.46), b.set(-0.05, 0.36, 0.62)); L.forkR.setSpan(a.set(0.05, 0.95, 0.46), b.set(0.05, 0.36, 0.62));
    L.stem.setSpan(a.set(0, 0.95, 0.46), b.set(0, 1.03, 0.47));
    L.stay.setSpan(a.set(0, 0.36, -0.58), b.set(0, 0.34, 0));
    const hip = new THREE.Vector3(0, 0.98 - crouch, -0.28), torsoPitch = 0.75 + crouch * 2;
    this.body.position.set(0, hip.y - 0.02, hip.z + 0.02); this.body.rotation.x = torsoPitch;
    const shoulder = new THREE.Vector3(0, hip.y + Math.cos(torsoPitch) * 0.5 - 0.02, hip.z + Math.sin(torsoPitch) * 0.5);
    const grip = [new THREE.Vector3(-0.3, 1.03, 0.47), new THREE.Vector3(0.3, 1.03, 0.47)];
    if (this.handsUp > 0.001) { const u = this.handsUp; grip[0].lerp(c.set(-0.62, 1.5, 0.05), u); grip[1].lerp(a.set(0.62, 1.5, 0.05), u); }   // no-hander: arms out wide
    for (let i = 0; i < 2; i++) {
      const sx = i ? 0.15 : -0.15, ph = this.crank + (i ? Math.PI : 0);
      const px = sx, py = 0.34 + Math.sin(ph) * 0.17 * (this.air ? 0 : 1), pz = Math.cos(ph) * 0.17 * (this.air ? 0 : 1);
      const foot = new THREE.Vector3(px, py - 0.02, pz);
      (i ? L.crankR : L.crankL).setSpan(a.set(sx * 0.8, 0.34, 0), b.set(px, py, pz));
      const hp = new THREE.Vector3(sx * 0.7, hip.y, hip.z);
      const dv = new THREE.Vector3().subVectors(foot, hp), dist = Math.min(dv.length(), 0.83), l1 = 0.42, l2 = 0.42;
      const k = Math.sqrt(Math.max(0, l1 * l1 - (dist / 2) ** 2));
      const knee = hp.clone().addScaledVector(dv.normalize(), dist / 2).add(new THREE.Vector3(sx * 0.4, 0.2, 0.55).normalize().multiplyScalar(k));
      (i ? L.thighR : L.thighL).setSpan(hp, knee); (i ? L.shinR : L.shinL).setSpan(knee, foot);
      J[i ? 'kneeR' : 'kneeL'].position.copy(knee); this.feet[i].position.set(foot.x, foot.y + 0.01, foot.z + 0.03); this.feet[i].rotation.x = -0.08;
      const sh = new THREE.Vector3(sx * 1.45, shoulder.y, shoulder.z);
      const elbow = sh.clone().lerp(grip[i], 0.5).add(new THREE.Vector3(i ? 0.1 : -0.1, -0.1, -0.05));
      (i ? L.armR : L.armL).setSpan(sh, elbow); (i ? L.foreR : L.foreL).setSpan(elbow, grip[i]);
      J[i ? 'elbR' : 'elbL'].position.copy(elbow); this.hands[i].position.copy(grip[i]);
    }
  }

  clear() { this.alive = false; this.g.visible = false; }

  /** the player's own bike and rider, seen from the chase camera: posed from the player's state each frame */
  mirror(pl, field, dt, x, y, z) {
    this.g.visible = true;
    const h = pl.yaw + Math.PI, sh = Math.sin(h), ch = Math.cos(h);
    let pitchT = null;
    if (pl.grounded) { const gf = field.height(x + sh * 0.62, z + ch * 0.62), gr = field.height(x - sh * 0.58, z - ch * 0.58); pitchT = -Math.atan2(gf - gr, 1.2); }
    const want = pitchT !== null ? pitchT : clamp(-pl.vy * 0.04, -0.3, 0.3);
    this.pitchS = lerp(this.pitchS || 0, want, 1 - Math.exp(-(pitchT !== null ? 20 : 6) * dt));
    this.g.position.set(x, y + 0.03, z); this.g.rotation.y = h;
    const k = pl.trickK || 0, kd = pl.trickKind, wh = kd === 'L' ? 1 : kd === 'R' ? -1 : 0;
    this.rig.rotation.set(this.pitchS, wh * 0.9 * k + (kd === 'D' ? 0.3 * k : 0), (pl.leanS || 0) + Math.sin((pl._t || 0) * 9.5) * 0.15 * Math.min(1, pl.wobble || 0) - wh * 0.5 * k - (kd === 'D' ? 1.1 * k : 0));
    this.speed = pl.speed; this.air = !pl.grounded;
    const spin = (pl.speed / 0.385) * dt; this.wf.rotation.x -= spin; this.wr.rotation.x -= spin;
    this.crank += dt * (this.air ? 0.5 : pl.speed * 1.4);
    this.handsUp = kd === 'U' ? k : 0;
    this._pose(this.air ? 0.1 : 0);
  }
}
