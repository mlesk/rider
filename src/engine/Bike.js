import * as THREE from 'three';
import { ENV } from './Shared.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GeoBuilder } from './GeoBuilder.js';

const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * First-person electric mountain bike cockpit, parented to the camera (camera space: -z is forward).
 * Shows the handlebar, grips, a small display, the fork and the top edge of the knobby front tyre,
 * which spins with ground speed and steers with the bars.
 */
export class BikeRig {
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.show = 1; this.angle = 0; this.steer = 0; this.t = 0; this.comp = 0; this.compV = 0;   // on screen from the first frame

    const dark = new THREE.MeshStandardMaterial({ color: 0x1b1b1e, roughness: 0.75, metalness: 0.1, emissive: 0x0b0b0c });
    const rubber = new THREE.MeshStandardMaterial({ color: 0x34343a, roughness: 0.95, metalness: 0, emissive: 0x0d0d0e });
    const alloy = new THREE.MeshStandardMaterial({ color: 0x9a9da3, roughness: 0.35, metalness: 0.5, emissive: 0x1a1b1d });
    const accent = new THREE.MeshStandardMaterial({ color: 0xd8561c, roughness: 0.5, metalness: 0.2, emissive: 0x3a1204 });
    const screen = new THREE.MeshBasicMaterial({ color: 0xffa94a });
    for (const m of [dark, rubber, alloy, accent, screen]) m.fog = false;
    for (const m of [dark, alloy, accent]) ENV.add(m, 1.1);
    alloy.metalness = 0.85; alloy.roughness = 0.28; alloy.emissive.setHex(0x050506); accent.metalness = 0.45; accent.roughness = 0.32;   // real sky reflections now do the work the glow used to fake
    (this._pm || (this._pm = [])).push([accent, 0]);

    // steering assembly pivots about the top of the steerer; low in view like a real over-the-bars POV
    this.steerG = new THREE.Group();
    this.steerG.position.set(0, -0.3, -0.56);
    this.group.add(this.steerG);
    this._cockpit(dark, alloy);

    // suspension fork: crown + steerer up to the stem, two stanchions straddling the tyre down to the axle
    const wheelY = -0.6, wheelZ = -0.2, R = 0.345;       // axle relative to the head tube (fork leans back ~20 deg)
    const fl = Math.hypot(wheelY, wheelZ), fAng = Math.atan2(wheelZ, wheelY);
    const along = (t) => [t * wheelY, t * wheelZ];
    const limb = (x, t0, t1, r0, r1, mat) => {
      const [y0, z0] = along(t0), [y1, z1] = along(t1), len = Math.abs(t1 - t0) * fl;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, len, 10), mat);
      m.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2); m.rotation.x = fAng; this.steerG.add(m); return m;
    };
    const legX = 0.068;
    const crownT = 0.26;
    const [cy, cz] = along(crownT);
    const crown = new THREE.Mesh(new RoundedBoxGeometry(legX * 2 + 0.03, 0.024, 0.042, 3, 0.008), dark);
    crown.position.set(0, cy, cz); crown.rotation.x = fAng; this.steerG.add(crown);
    limb(0, -0.05, crownT, 0.016, 0.016, dark);                              // steerer tube
    const blue = new THREE.MeshStandardMaterial({ color: 0x1f6fd8, roughness: 0.3, metalness: 0.7, fog: false });
    (this._pm || (this._pm = [])).push([blue, 1]);
    ENV.add(blue, 1.1);
    const kash = new THREE.MeshStandardMaterial({ color: 0xc89a4a, roughness: 0.25, metalness: 0.85, fog: false });
    for (const sx of [-1, 1]) {
      const [ty, tz] = along(crownT - 0.05);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 16), blue);
      cap.position.set(sx * legX, ty, tz); cap.rotation.x = fAng; this.steerG.add(cap);
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.012, 12), dark);
      knob.position.set(sx * legX, ty + 0.016, tz + 0.006); knob.rotation.x = fAng; this.steerG.add(knob);
      limb(sx * legX, crownT, 0.48, 0.0125, 0.0125, kash);                  // upper stanchions
      limb(sx * legX, 0.4, 0.99, 0.0165, 0.014, dark);                        // lowers
      const [ay, az] = along(1);
      const drop = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.034, 0.034), accent);
      drop.position.set(sx * legX, ay, az); this.steerG.add(drop);
    }
    const [by, bz] = along(0.36);
    const arch = new THREE.Mesh(new THREE.BoxGeometry(legX * 2, 0.016, 0.026), dark);
    arch.position.set(0, by, bz - 0.045); arch.rotation.x = fAng; this.steerG.add(arch);   // brace behind the tyre
    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.034), accent);
    caliper.position.set(0.05, wheelY + 0.1, wheelZ + 0.02); this.steerG.add(caliper);

    // wheel: pivot at the axle, spins about x
    this.wheel = new THREE.Group();
    this.wheel.position.set(0, wheelY, wheelZ);
    this.steerG.add(this.wheel);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(R, 0.04, 10, 56), rubber);
    tire.rotation.y = Math.PI / 2; tire.scale.z = 1.2; this.wheel.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R - 0.05, 0.012, 6, 56), alloy);
    rim.rotation.y = Math.PI / 2; this.wheel.add(rim);
    // knobs: 40 tread blocks, alternating sides so the spin reads clearly
    const knobGeo = new THREE.BoxGeometry(0.03, 0.026, 0.045);
    const knobMat = new THREE.MeshStandardMaterial({ color: 0x5a5a62, roughness: 0.9, emissive: 0x141416 }); knobMat.fog = false;
    const knobs = new THREE.InstancedMesh(knobGeo, knobMat, 80);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    let k = 0;
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      for (const side of [-1, 1]) {
        const aa = a + (side > 0 ? Math.PI / 40 : 0);
        p.set(side * 0.022, Math.cos(aa) * (R + 0.038), Math.sin(aa) * (R + 0.038));
        e.set(-aa + Math.PI / 2, 0, side * 0.35); q.setFromEuler(e);
        m.compose(p, q, one); knobs.setMatrixAt(k++, m);
      }
    }
    this.wheel.add(knobs);
    // spokes + disc rotor
    const spokeGeo = new THREE.CylinderGeometry(0.003, 0.003, R - 0.06, 4);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, L = R - 0.06;
      const sp = new THREE.Mesh(spokeGeo, alloy);
      sp.position.set(i % 2 ? 0.012 : -0.012, Math.cos(a) * L / 2, Math.sin(a) * L / 2);
      sp.rotation.x = a; this.wheel.add(sp);
    }
    const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.004, 24), alloy);
    rotor.rotation.z = Math.PI / 2; rotor.position.x = 0.035; this.wheel.add(rotor);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.136, 10), accent);
    hub.rotation.z = Math.PI / 2; this.wheel.add(hub);
    this.R = R;
    for (const o of this.group.children) o.traverse((c) => { c.castShadow = false; c.receiveShadow = false; c.frustumCulled = false; });
  }

  /** bike paint: the accent parts (calipers, hub, dropouts) and the trim (grip collars, caps) */
  setPaint(accent, trim) { for (const [m, k] of this._pm || []) { m.color.setHex(k ? trim : accent); if (!k) m.emissive.setHex(accent).multiplyScalar(0.22); } }

  /** handlebar, stem, levers, hoses and gloved hands (all on steerG, which turns with the bars) */
  _cockpit(dark, alloy) {
    const G = this.steerG, mat = (o) => { const m = new THREE.MeshStandardMaterial(o); m.fog = false; return ENV.add(m, 1.1); };
    const barM = mat({ color: 0x141416, roughness: 0.38, metalness: 0.55 });
    const gripM = mat({ color: 0x1c1c1f, roughness: 0.92, metalness: 0 });
    const blueM = mat({ color: 0x1f6fd8, roughness: 0.3, metalness: 0.75 });
    (this._pm || (this._pm = [])).push([blueM, 1]);
    const steel = mat({ color: 0xb8bcc2, roughness: 0.25, metalness: 0.9 });
    const glove = mat({ color: 0x232327, roughness: 0.78, metalness: 0 });
    const panel = mat({ color: 0x4a4b52, roughness: 0.55, metalness: 0.1 });
    const hoseM = mat({ color: 0x0e0e10, roughness: 0.5, metalness: 0.1 });
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const add = (geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); (this._tgt || G).add(o); return o; };
    // capsule between two points
    const seg = (a, b, r, m) => {
      const d = b.clone().sub(a), L = d.length();
      const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, L), 4, 10), m);
      o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); (this._tgt || G).add(o); return o;
    };
    const tube = (pts, rad, m, sides = 14) => {
      const gb = new GeoBuilder(); gb.tube(pts, rad, sides, 1); return add(gb.build(), m);
    };
    // bar centreline: 780 mm wide, 20 mm rise, slight back-sweep; clamped 45 mm ahead of the steerer
    const BZ = -0.045, BY = 0.035;
    const barAt = (x) => { const ax = Math.abs(x); return V(x, BY + 0.018 * smoothstep(0.06, 0.22, ax), BZ + 0.03 * Math.pow(smoothstep(0.05, 0.39, ax), 1.4)); };
    this.barAt = barAt;
    const bp = [], br = [];
    for (let i = 0; i <= 48; i++) { const x = -0.39 + (0.78 * i) / 48, ax = Math.abs(x); bp.push(barAt(x)); br.push(ax < 0.045 ? 0.0175 : 0.0111 + 0.0064 * (1 - smoothstep(0.045, 0.14, ax))); }
    tube(bp, br, barM, 16);
    // stem with faceplate bolts, top cap and spacers
    add(new RoundedBoxGeometry(0.044, 0.04, 0.06, 3, 0.008), barM, 0, BY - 0.004, BZ / 2 + 0.004);
    add(new RoundedBoxGeometry(0.05, 0.046, 0.016, 3, 0.006), barM, 0, BY, BZ - 0.014);
    for (const [dx, dy] of [[-0.016, 0.014], [0.016, 0.014], [-0.016, -0.014], [0.016, -0.014]]) add(new THREE.CylinderGeometry(0.0038, 0.0038, 0.006, 10), steel, dx, BY + dy, BZ - 0.024, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.019, 0.019, 0.008, 20), barM, 0, BY + 0.024, 0.006);
    add(new THREE.CylinderGeometry(0.0055, 0.0055, 0.004, 12), steel, 0, BY + 0.029, 0.006);
    for (let k = 0; k < 2; k++) add(new THREE.CylinderGeometry(0.0185, 0.0185, 0.009, 20), k ? blueM : barM, 0, BY - 0.032 - k * 0.01, 0.006);
    for (const sx of [-1, 1]) {
      // lock-on grips: ribbed rubber between two clamps, blue collar on the inside, end plug
      const gp = [], gr = [];
      for (let i = 0; i <= 40; i++) { const x = sx * (0.258 + (0.13 * i) / 40); gp.push(barAt(x)); gr.push(0.0158 + (i % 2 ? 0.0012 : 0) + 0.002 * smoothstep(0.85, 1, i / 40)); }
      if (sx < 0) { gp.reverse(); gr.reverse(); }
      tube(gp, gr, gripM, 14);
      const c0 = barAt(sx * 0.252), c1 = barAt(sx * 0.389);
      for (const [c, m] of [[c0, blueM], [c1, barM]]) add(new THREE.CylinderGeometry(0.0182, 0.0182, 0.009, 18), m, c.x, c.y, c.z, 0, 0, Math.PI / 2);
      // brake: clamp + master cylinder with reservoir, long blade reaching out over the grip
      const bk = barAt(sx * 0.215);
      add(new THREE.CylinderGeometry(0.02, 0.02, 0.016, 16), barM, bk.x, bk.y, bk.z, 0, 0, Math.PI / 2);
      add(new RoundedBoxGeometry(0.03, 0.022, 0.05, 3, 0.006), barM, bk.x, bk.y + 0.004, bk.z - 0.03);
      add(new RoundedBoxGeometry(0.022, 0.01, 0.028, 2, 0.004), blueM, bk.x, bk.y + 0.019, bk.z - 0.032);
      const piv = V(bk.x + sx * 0.008, bk.y - 0.004, bk.z - 0.056);
      const blade = [piv, V(bk.x + sx * 0.04, bk.y - 0.01, bk.z - 0.06), V(bk.x + sx * 0.085, bk.y - 0.016, bk.z - 0.05), V(bk.x + sx * 0.11, bk.y - 0.024, bk.z - 0.04)];
      tube(blade, [0.0055, 0.0048, 0.0042, 0.0045], barM, 8);
      add(new THREE.SphereGeometry(0.0055, 10, 8), steel, blade[3].x, blade[3].y, blade[3].z);
      // shifter (right) / dropper remote (left) paddle under the bar, inboard of the grip
      const sp = barAt(sx * 0.235);
      add(new RoundedBoxGeometry(0.026, 0.018, 0.03, 2, 0.005), barM, sp.x, sp.y - 0.022, sp.z + 0.008);
      add(new RoundedBoxGeometry(0.024, 0.006, 0.026, 2, 0.003), sx > 0 ? steel : barM, sp.x + sx * 0.016, sp.y - 0.03, sp.z + 0.028, -0.4, 0, 0);
      // hoses: loop forward off the levers and down to the frame, like the real thing
      const hp = new THREE.CatmullRomCurve3([V(bk.x, bk.y + 0.006, bk.z - 0.05), V(bk.x * 0.7, bk.y + 0.05, bk.z - 0.12), V(sx * 0.07, BY + 0.03, -0.16), V(sx * 0.03, BY - 0.06, -0.12), V(sx * 0.02, BY - 0.2, -0.02)]);
      add(new THREE.TubeGeometry(hp, 40, 0.0028, 6), hoseM);
      const hp2 = new THREE.CatmullRomCurve3([V(sp.x, sp.y - 0.024, sp.z - 0.01), V(sx * 0.16, BY - 0.01, -0.12), V(sx * 0.05, BY - 0.03, -0.13), V(sx * 0.015, BY - 0.2, -0.01)]);
      add(new THREE.TubeGeometry(hp2, 32, 0.0024, 6), hoseM);
      const hg = new THREE.Group(); G.add(hg); (this.handG || (this.handG = {}))[sx] = hg; this._tgt = hg;   // each hand in its own group, so it can let go for a no-hander
      this._hand(sx, barAt, seg, add, V, glove, panel, blueM); this._tgt = null;
    }
  }

  /** gloved hand wrapped round the grip; index finger covering the brake lever */
  _hand(sx, barAt, seg, add, V, glove, panel, accent) {
    const R = 0.0158 + 0.0105;                                           // finger centre radius around the grip
    const ring = (x, th) => { const c = barAt(x); return V(x, c.y + R * Math.cos(th), c.z - R * Math.sin(th)); };   // th 0 = top, +90 = front
    const fingers = [[0.300, 0.0095], [0.322, 0.0092], [0.343, 0.0085]];  // middle, ring, little (inboard -> outboard)
    for (const [ax, r] of fingers) {
      const x = sx * ax, k = [-0.35, 0.55, 1.45, 2.3, 2.9].map((t) => ring(x, t));
      seg(k[0], k[1], r, glove); seg(k[1], k[2], r * 0.96, glove); seg(k[2], k[3], r * 0.9, glove); seg(k[3], k[4], r * 0.85, glove);
      const kn = ring(x, -0.2); add(new THREE.SphereGeometry(r * 1.15, 10, 8), panel, kn.x, kn.y + 0.002, kn.z + 0.002);
    }
    // index finger: straight out over the brake blade (one-finger braking)
    const bk = barAt(sx * 0.215), i0 = ring(sx * 0.279, -0.3);
    const i1 = V(bk.x + sx * 0.07, bk.y + 0.004, bk.z - 0.045), i2 = V(bk.x + sx * 0.1, bk.y - 0.004, bk.z - 0.052), i3 = V(bk.x + sx * 0.112, bk.y - 0.018, bk.z - 0.046);
    seg(i0, i1, 0.0098, glove); seg(i1, i2, 0.0092, glove); seg(i2, i3, 0.0087, glove);
    // back of the hand: a padded shell over the knuckles, sloping back to the wrist
    const c = barAt(sx * 0.318);
    const back = add(new RoundedBoxGeometry(0.094, 0.034, 0.088, 4, 0.016), glove, c.x + sx * 0.002, c.y + 0.026, c.z + 0.05, 0.42, sx * -0.08, 0);
    add(new RoundedBoxGeometry(0.066, 0.012, 0.03, 3, 0.005), panel, c.x + sx * 0.004, c.y + 0.043, c.z + 0.032, 0.42, sx * -0.08, 0);
    add(new RoundedBoxGeometry(0.06, 0.006, 0.012, 2, 0.003), accent, c.x + sx * 0.004, c.y + 0.041, c.z + 0.062, 0.42, sx * -0.08, 0);
    // thumb: wraps under the inboard side of the grip
    const t0 = V(sx * 0.285, c.y + 0.004, c.z + 0.05), t1 = V(sx * 0.272, c.y - 0.018, c.z + 0.02), t2 = V(sx * 0.27, c.y - 0.026, c.z - 0.008);
    seg(t0, t1, 0.0115, glove); seg(t1, t2, 0.0102, glove);
    // cuff and forearm running out of frame toward the rider
    const w = V(c.x + sx * 0.012, c.y + 0.012, c.z + 0.1);
    seg(w, V(c.x + sx * 0.06, c.y - 0.05, c.z + 0.3), 0.034, glove);
    add(new THREE.CylinderGeometry(0.037, 0.037, 0.03, 16), panel, w.x, w.y, w.z + 0.01, 1.2, 0, sx * 0.25);
    void back;
  }

  /** suspension hit: k ~ landing speed (m/s). The fork compresses and rebounds (squash and stretch, first-person) */
  land(k) { if (Number.isFinite(k)) this.compV = (Number.isFinite(this.compV) ? this.compV : 0) - Math.min(1.4, k * 0.16); }

  /** speed in m/s, steer -1..1, airborne flag, on = bike mode active */
  update(dt, on, speed, steer, air, vy = 0, rough = 0) {
    this.t += dt;
    this.show += ((on ? 1 : 0) - this.show) * Math.min(1, dt * 7);
    this.group.visible = this.show > 0.02;
    if (!this.group.visible) return;
    this.angle -= (air ? speed * 0.5 : speed) / (this.R + 0.05) * dt;     // wheel keeps turning, slower freewheel in the air
    this.wheel.rotation.x = this.angle;
    this.steer += (steer - this.steer) * Math.min(1, dt * 14);
    this.steerG.rotation.y = -this.steer * 0.42;
    // fork spring: damped, travel up to ~110 mm; the bars sink and the wheel rises toward them
    const kS = 260, cS = 2 * Math.sqrt(kS) * 0.42;
    if (!Number.isFinite(this.comp)) this.comp = 0;
    if (!Number.isFinite(this.compV)) this.compV = 0;
    this.compV += (-kS * this.comp - cS * this.compV) * dt;
    this.comp = Math.max(-0.11, Math.min(0.05, this.comp + this.compV * dt));
    if (this.baseY == null) { this.baseY = this.steerG.position.y; this.wheelY0 = this.wheel.position.y; }
    this.steerG.position.y = this.baseY + this.comp * 0.55;
    this.wheel.position.y = this.wheelY0 - this.comp * 0.45;
    this.steerG.rotation.x = this.comp * 0.5;
    const buzz = air ? 0 : Math.min(1, speed / 10) * (0.003 + 0.012 * rough);
    this.group.position.set(Math.sin(this.t * 31) * buzz * 0.5, -(1 - this.show) * 0.9 + Math.sin(this.t * 43) * buzz, 0);
    const tilt = air ? Math.max(-0.22, Math.min(0.2, vy * 0.025)) : 0;       // front wheel lifts on take-off, drops on the way down
    this.tilt = (this.tilt || 0) + (tilt - (this.tilt || 0)) * Math.min(1, dt * 6);
    this.group.rotation.x = this.tilt;
    this.group.position.y += this.tilt * 0.25;
    // air tricks: the bike swings out (whip), lies over flat (tabletop), or the hands come off the bars (no-hander)
    const tk = this.trickK || 0, kd = this.trickKind;
    const whip = kd === 'L' ? 1 : kd === 'R' ? -1 : 0;
    this.group.rotation.y = whip * 0.75 * tk + (kd === 'D' ? 0.35 * tk : 0);
    this.group.rotation.z = whip * 0.55 * tk + (kd === 'D' ? 1.05 * tk : 0);
    this.group.position.x += whip * -0.12 * tk + (kd === 'D' ? -0.1 * tk : 0);
    const hu = kd === 'U' ? tk : 0;
    if (this.handG) for (const sx of [-1, 1]) { const h = this.handG[sx]; h.position.set(-sx * 0.2 * hu, 0.25 * hu, 0.08 * hu); h.rotation.set(-0.6 * hu, sx * 0.4 * hu, -sx * 0.5 * hu); }
  }
}
