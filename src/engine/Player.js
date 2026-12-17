import * as THREE from 'three';
import { WORLD } from './Config.js';
import { bridges } from './Bay.js';
const BRIDGES = bridges();
import { clamp, lerp, smoothstep } from './Random.js';

/** air tricks: a flick in the air starts one; it has to be finished (bike back under you) before the wheels touch down */
export const TRICKS = {
  L: { name: 'WHIP', dur: 0.5, val: 0.1, pts: 8 }, R: { name: 'WHIP', dur: 0.5, val: 0.1, pts: 8 },
  D: { name: 'TABLETOP', dur: 0.56, val: 0.12, pts: 10 }, U: { name: 'NO-HANDER', dur: 0.66, val: 0.15, pts: 12 },
};

/** First-person hiker/runner: terrain following, slope-aware speed, stamina, trunk collision, head bob. */
export class Player {
  constructor(camera, input, audio) {
    this.camera = camera; this.input = input; this.audio = audio;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.vy = 0; this.grounded = true;
    this.yaw = Math.PI; this.pitch = 0;
    this.stamina = 1; this.exhausted = false; this.gear = 1;
    this.bobPhase = 0; this.fov = 72; this.speed = 0; this.running = false;
    this.radius = 0.32; this.inWater = false; this.gvS = 0; this.steerS = 0; this.steerV = 0; this.yawRate = 0; this.barS = 0; this.leanS = 0; this.accPitch = 0; this.prevSp = 0; this.rough = 0; this.dip = 0; this.dipV = 0; this._lastHit = -9; this.airPitch = 0; this.prevGy = 0; this._lastBrush = -9; this.crAcc = 0; this.bike = true; this.eye = WORLD.eyeHeight; this.air = false;
    this._fwd = new THREE.Vector3(); this._tmp = new THREE.Vector3();
  }

  spawn(field) {
    // start on the main trail, looking along it
    const z = field.biome.rail ? 10700 : 0, x = field.trailAx(z);   // East Bay world: start in Barrington
    const tx = field.trailAx(z + 6) - field.trailAx(z - 6);
    this.pos.set(x, field.height(x, z), z);
    this.yaw = Math.atan2(-tx, -12);   // camera forward = (-sin yaw, -cos yaw): look down the trail (+z)
    this.pitch = -0.03; this.vy = 0; this.vel.set(0, 0, 0);
  }

  tryClimb(world, field) {
    return false;
    if (this.bike) this.setBike(false);
    const t = world.nearestTree(this.pos.x, this.pos.z, 1.5);
    if (!t) return false;
    const y0 = field.height(t.x, t.z);
    this.climbing = {
      x: t.x, z: t.z, r: t.r, top: t.top, y0, sgn: 1, acc: 0,
      ang: Math.atan2(this.pos.z - t.z, this.pos.x - t.x),
      h: Math.max(WORLD.eyeHeight, this.pos.y - y0 + WORLD.eyeHeight),
    };
    this.vel.set(0, 0, 0); this.vy = 0; this.grounded = false;
    this.yaw = Math.atan2(t.x - this.pos.x, t.z - this.pos.z) + Math.PI;   // face the trunk
    this.pitch = 0.3;
    this.audio?.land(0.3);
    return true;
  }

  setBike(on) {
    return;   // always riding
    if (on === this.bike) return;
    this.bike = on; this.onBike?.(on);
    this.audio?.land(0.25);
  }

  dismount(field, leap) {
    const c = this.climbing; if (!c) return;
    const R = c.r + 0.75, ux = Math.cos(c.ang), uz = Math.sin(c.ang);
    this.pos.set(c.x + ux * R, c.y0 + c.h - WORLD.eyeHeight, c.z + uz * R);
    const gy = field.height(this.pos.x, this.pos.z);
    if (this.pos.y - gy < 0.3) { this.pos.y = gy; this.grounded = true; this.vy = 0; this.vel.set(0, 0, 0); }
    else { this.grounded = false; this.vy = leap ? 3.2 : 0; this.vel.set(ux * (leap ? 3 : 0.6), 0, uz * (leap ? 3 : 0.6)); }
    this.climbing = null;
  }

  _climb(dt, field) {
    const c = this.climbing, inp = this.input, eye = WORLD.eyeHeight;
    const mv = inp.enabled ? inp.move : { x: 0, y: 0 };
    if (inp.enabled && inp.consumeJump()) { this.dismount(field, true); return; }
    const gear = inp.run ? 3 : inp.gear, sp = [0, 1.6, 2.6, 3.6, 4.2, 4.8][gear];   // 0x = hang still and look around
    c.h = Math.min(c.top, c.h + mv.y * sp * dt);
    if (c.h <= eye && mv.y < -0.1) { c.h = eye; this.dismount(field, false); return; }
    c.h = Math.max(eye, c.h);
    const R = c.r + 0.32 + 1.2 * Math.max(0, 1 - (c.top - c.h) / 4);   // stand clear of the trunk top
    // sidestep around the trunk in screen-relative direction; turn the view with the body
    const tx = -Math.sin(c.ang), tz = Math.cos(c.ang);
    const dot = tx * Math.cos(this.yaw) + tz * -Math.sin(this.yaw);
    if (Math.abs(dot) > 0.25) c.sgn = Math.sign(dot);
    const dang = (c.sgn * mv.x * Math.min(sp, 1.6) * dt) / R;
    c.ang += dang; this.yaw -= dang;
    c.acc += Math.abs(mv.y) * sp * dt + Math.abs(dang) * R;
    if (c.acc > 0.6) { c.acc = 0; this.audio?.climb(); }
    this.pos.set(c.x + Math.cos(c.ang) * R, c.y0 + c.h - eye, c.z + Math.sin(c.ang) * R);
    this.vel.set(0, 0, 0); this.vy = 0; this.grounded = false; this.speed = 0;
    this.fov += (72 - this.fov) * (1 - Math.exp(-5 * dt));
    if (Math.abs(this.camera.fov - this.fov) > 0.01) { this.camera.fov = this.fov; this.camera.updateProjectionMatrix(); }
    const sway = Math.sin(this._t * 0.7) * 0.025 * Math.min(2.5, c.h / 8);   // trees move in the wind
    this.camera.position.set(this.pos.x + sway, this.pos.y + eye, this.pos.z + sway * 0.6);
    this.camera.rotation.set(this.pitch, this.yaw, sway * 0.4, 'YXZ');
  }

  /** a knock: lose some speed and wobble, but keep rolling */
  bump(k = 0.6) {
    this.vel.x *= 0.15; this.vel.z *= 0.15; this.wobble = Math.max(this.wobble || 0, 0.6 + 0.4 * k);   // an obstacle takes ~85% of your speed
    this.trauma = Math.min(1, (this.trauma || 0) + 0.45 + 0.35 * k); this.hitStop = k >= 0.7 ? 0.035 : 0; this.iframes = 0.6; this.bumpFx = k;   // impact: shake, a beat of hit-stop, brief immunity
    this.dipV -= 1.2 + k; this.audio?.crash(k * 0.6); this.onHit?.(k * 0.6);
  }

  /** rubbing bars with another rider: a short wobble that scrubs some speed */
  nudge(side = 1) {
    this.nudgeT = 0.3; this.wobble = Math.max(this.wobble || 0, 0.7);                              // -25% speed, eased in over 0.3 s
    this.vel.x += Math.cos(this.yaw) * side * 1.0; this.vel.z += -Math.sin(this.yaw) * side * 1.0;   // and a gentle sideways push apart
    this.trauma = Math.min(1, (this.trauma || 0) + 0.3); this.dipV -= 0.5; this.audio?.brush?.(0.9);
  }

  update(dt, field, world) {
    if (this.railK) { const f = Math.exp(-7 * dt); this.vel.x *= f; this.vel.z *= f; }   // still scraping the bridge rail
    if (this.nudgeT > 0) { const f = Math.pow(0.75, Math.min(dt, this.nudgeT) / 0.3); this.vel.x *= f; this.vel.z *= f; this.nudgeT -= dt; }
    const inp = this.input;
    inp.poll(dt);
    if (this.track && field.splitAt) { const sp = field.splitAt(this.pos.z); this.branch = sp && Math.abs(this.pos.x - field.shortX(this.pos.z)) < Math.abs(this.pos.x - field.trailAx(this.pos.z)) ? 1 : 0; } else this.branch = 0;
    inp.air = this.bike && !this.grounded;
    this._t = (this._t || 0) + dt;
    if (inp.enabled) {
      const l = inp.consumeLook();
      this.yaw -= l.x * inp.sensitivity;
      this.pitch = clamp(this.pitch - l.y * inp.sensitivity, -1.45, 1.45);
      if (Math.abs(l.x) + Math.abs(l.y) > 0.5) this.lookIdle = 0; else this.lookIdle = (this.lookIdle || 0) + dt;
      // over the bars: when you stop looking around the view settles back to the trail ahead, never stuck staring at the sky
      if (this.bike && this.lookIdle > 0.7) this.pitch += (-0.07 - this.pitch) * Math.min(1, dt * 2.2);
    } else { inp.consumeLook(); }
    if (inp.enabled && inp.consumeBike() && !this.climbing) this.setBike(!this.bike);
    if (this.climbing) { this._climb(dt, field); return; }
    const mv = inp.enabled ? inp.move : { x: 0, y: 0 };
    const moving = Math.hypot(mv.x, mv.y) > 0.05;

    // stamina
    if (this.exhausted && this.stamina > 0.3) this.exhausted = false;
    let gear = inp.run ? 3 : inp.gear;          // Shift = temporary 3x; touch/E cycle 0x..3x
    if (gear >= 3 && this.exhausted) gear = 2;
    this.gear = gear;
    const bike = this.bike;
    this.running = !bike && inp.enabled && gear >= 3 && moving && this.stamina > 0.02;
    if (this.running) { this.stamina -= dt * 0.12 * (gear - 2); if (this.stamina <= 0.02) this.exhausted = true; }
    else this.stamina = Math.min(1, this.stamina + dt * (moving ? 0.1 : 0.2));

    // desired planar velocity
    if (bike && inp.enabled && this.grounded) {          // bars at low speed, body lean at high speed
      // stick shaping: dead-zone + gentle curve; then a critically damped follower so the bars never jerk
      const dz = Math.max(0, Math.abs(mv.x) - 0.06) / 0.94;
      const cmd = Math.sign(mv.x) * Math.pow(dz, 1.75);
      const w = lerp(9, 8, smoothstep(2, 8, this.speed));   // quick bars at a crawl (little lag, so no over-correcting back and forth), a touch softer when fast   // slower, softer bars at walking pace
      this.steerV += (w * w * (cmd - this.steerS) - 2 * w * this.steerV) * dt;
      this.steerS += this.steerV * dt;
      // how fast the bike can turn: bar-angle limit at low speed (rate ~ 0.55 v), lean/grip limit at high speed (rate ~ 9 / v); blended smoothly
      const v = Math.max(this.speed, 1.8);
      // brake + hard lean = a slide: the rear steps out, the bike pivots much faster and keeps carrying sideways
      const brakeIn = inp.touch ? (inp.ctrl.active ? clamp(-inp.ctrl.rate / 1.2, 0, 1) : 0) : Math.max(0, -mv.y);
      let dTarget = brakeIn * smoothstep(0.3, 0.7, Math.abs(mv.x)) * smoothstep(3, 7, this.speed);
      // once the tail is out, keep the slide going while you hold the lean, even with the brake released, so you can carry it through the whole bend
      // a fully extreme lean at speed breaks the tail loose by itself
      dTarget = Math.max(dTarget, 0.7 * smoothstep(0.82, 1.0, Math.abs(mv.x)) * smoothstep(8, 12, this.speed));
      if ((this.drift || 0) > 0.35 && Math.abs(mv.x) > 0.3 && this.speed > 5) dTarget = Math.max(dTarget, 0.75);
      if (this.slideOut) dTarget = 1;                        // past the finish line: brake and slide out to a stop
      this.drift = lerp(this.drift || 0, dTarget, 1 - Math.exp(-(dTarget > (this.drift || 0) ? 12 : 4) * dt));
      const dr = this.drift;
      const gripRate = (1 + 0.45 * dr) / Math.hypot(1 / (0.45 * v), v / (46 * (this.gripMul ?? 1) * (1 + 0.3 * dr)));
      // at a crawl the bars have real authority (the bike pivots under you, so you can turn out of water or round a post); by ~6 m/s it has blended into lean and grip
      const maxRate = lerp(2.0, gripRate, smoothstep(1.5, 6, this.speed));   // leans and grips much harder at speed; a slide gives even more
      this.yawRate = this.steerS * maxRate * (this.track ? 0.82 : 0.9);   // calmer bars: racing needs a smooth line, not twitchy turns
      this.yaw -= this.yawRate * dt;
      this.steerMove = lerp(this.steerMove || 0, Math.abs(mv.x - (this._mvx0 || 0)) / Math.max(dt, 1e-4), 1 - Math.exp(-2 * dt)); this._mvx0 = mv.x;   // how fast your finger has been moving lately (per second)
      this.steerAct = lerp(this.steerAct || 0, Math.abs(mv.x), 1 - Math.exp(-2.5 * dt));   // how busy your steering hand has been lately: 0 = hands off
      // trail assist. Roaming: with the stick near centre the bars follow the trail. Racing: no hands, no help - the bike goes straight;
      // the assist only tops up a turn you are already making towards the trail's line, so you steer and it helps you hold the bend
      const K = (this.track ? 2.6 * (this.assistMul ?? 1) : 4.5 * (1 - smoothstep(0.18, 0.5, Math.abs(mv.x)))) * (1 - (this.drift || 0)) * smoothstep(1.5, 4, this.speed) * (mv.y > 0.05 ? 1 : 0);
      if (K > 0.01) {                                      // pure pursuit: aim at a point a little way up the trail
        const nc = this.track ? { which: 0, u: this.pos.z, dist: 0 } : field.nearestCorridor(this.pos.x, this.pos.z);   // racing: the course is trail A, even at crossings
        const br = this.track ? this.branch || 0 : 0, line = (u, o) => (br ? field.lineAt(1, u, o) : field.corridorAt(nc.which, u, o));   // on a shortcut, the assist follows the shortcut
        const cp = this._cp || (this._cp = {}), c0 = line(nc.u, cp);
        // in an open field the assist only holds you on the trail itself, so you can ride off across the grass
        if (nc.dist < 10 && (nc.dist < c0.half * 1.6 + 3.5 || field.meadow(this.pos.x, this.pos.z) < 0.4)) {
          const fx0 = -Math.sin(this.yaw), fz0 = -Math.cos(this.yaw), dot = c0.tx * fx0 + c0.tz * fz0;
          if (Math.abs(dot) > 0.2) {
            const sg = Math.sign(dot), ds = c0.ds, L = clamp(4 + 0.8 * this.speed, 6, 18);
            const c1 = line(nc.u + sg * L / ds, cp);
            // a nudge of the finger shifts your line across the road (to snatch coins) instead of fighting the assist
            const rX = Math.cos(this.yaw), rZ = -Math.sin(this.yaw), ns = Math.sign(-c1.tz * rX + c1.tx * rZ) || 1;
            const laneT = this.track ? 0 : Math.sign(mv.x) * smoothstep(0.05, 0.38, Math.abs(mv.x)) * (c1.half + 1.2);
            this.laneS = lerp(this.laneS || 0, laneT, 1 - Math.exp(-2.2 * dt)); const lane = this.laneS;
            const tx1 = c1.x - c1.tz * ns * lane, tz1 = c1.z + c1.tx * ns * lane;
            const yawD = Math.atan2(-(tx1 - this.pos.x), -(tz1 - this.pos.z)); let df = yawD - this.yaw; df = Math.atan2(Math.sin(df), Math.cos(df));
            const aMax = this.track ? Math.min(0.34, 0.03 * this.speed) * (this.assistMax ?? 1) : Math.min(2.2, 0.25 + 0.13 * this.speed);   // racing: a light touch only, you still have to steer the bends   // the assist never whips the bars round at low speed
            const mine = this.track ? Math.max(smoothstep(0.02, 0.18, -mv.x * Math.sign(df)), (this.assistMove ?? 0.6) * smoothstep(0.1, 0.6, this.steerMove || 0)) : 1;   // steering the right way, or (on the easier levels) at least working the bars   // racing: how much you are steering the way the trail goes
            this.yaw += clamp(df * K * dt, -aMax * dt, aMax * dt) * mine;
          }
        }
      }
    } else { this.steerV *= Math.exp(-6 * dt); this.steerS *= Math.exp(-4 * dt); this.yawRate = 0; }
    // visual: bars turn at low speed, the rider leans instead at high speed
    this.barS = this.steerS * (1 - 0.8 * smoothstep(3, 14, this.speed));
    // in a slide the bars counter-steer: the front wheel points out of the bend while the back end swings round
    { const dr0 = this.drift || 0; this.barS = this.barS * (1 - dr0) - Math.sign(this.steerS) * Math.min(0.6, Math.abs(this.steerS) * 0.8) * dr0; }
    this.leanS = lerp(this.leanS || 0, clamp(Math.atan((this.yawRate || 0) * this.speed / 9.8) * (0.5 + 0.5 * (this.drift || 0)), -0.45 - 0.22 * (this.drift || 0), 0.45 + 0.22 * (this.drift || 0)), 1 - Math.exp(-9 * dt));
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const fx = -sy, fz = -cy, rx = cy, rz = -sy;
    let wx = fx * mv.y + rx * mv.x, wz = fz * mv.y + rz * mv.x;
    const wl = Math.hypot(wx, wz); if (wl > 0) { wx /= wl; wz /= wl; }
    const p0 = this.pos;
    this.surgeT = Math.max(0, (this.surgeT || 0) - dt); this.surge = lerp(this.surge || 0, this.surgeT > 0 ? 1 : 0, 1 - Math.exp(-(this.surgeT > 0 ? 9 : 2.2) * dt));   // boost: a hard shove that fades out
    const BASE = bike ? 4.6 : 2.4, tgtMax = (bike ? (gear <= 4 ? gear * 3.912 : 15.65 + (gear - 4) * 6.7) : BASE * gear) * (this.cap ?? 1) * (this.boost || 1) * (this.secMul || 1) * (1 + 0.2 * (this.surge || 0)) * (1 - 0.33 * (this.shoulder || 0)) * (this.slideOut ? 0 : 1);   // 4 = 35 mph cruise, 5 = 50 mph            // gears are linear: 1x, 2x (+100%), 3x (+50%), 4x (+33%), 5x (+25%)
    if (bike) {
      if (this.grounded) {
        // along-the-bars speed: throttle drives, friction + drag + gravity resist, pulling back brakes progressively
        let s = this.vel.x * fx + this.vel.z * fz;
        const thr = Math.max(mv.y, 0), brk = Math.max(-mv.y, 0);
        const gs = clamp((field.height(p0.x + fx * 1.5, p0.z + fz * 1.5) - field.height(p0.x, p0.z)) / 1.5, -0.9, 0.9);   // + uphill ahead
        const target = tgtMax * (gs < 0 ? 1 - gs * 0.8 : clamp(1 - gs * 0.35, 0.8, 1.25)) * Math.min(1, thr * 1.4);
        if (gear < 0.05 || !inp.enabled) s = s > 0 ? Math.max(0, s - 14 * dt) : Math.min(0, s + 14 * dt);
        else if (inp.touch) {   // drag-to-ride: hold the dragged-to speed, brake down to it when you slow
          s = s < target ? Math.min(target, s + ((s < 15 ? 2.3 - 0.9 * s / 15 : 0.85) * (1 + 1.2 * Math.min(1, this.relaunch || 0)) + 9 * (this.surge || 0)) * dt) : Math.max(target, s - (this.slideOut ? 6.5 : 8 - 4.5 * (this.drift || 0)) * dt);
        } else {
          if (thr > 0.05 && s < target) s = Math.min(target, s + ((s < 15 ? 2.3 - 0.9 * s / 15 : 0.85) * (1 + 1.2 * Math.min(1, this.relaunch || 0)) + 9 * (this.surge || 0)) * dt);
          else if (s > 0) {
            const rolling = 0.7 + 1.0 * this.rough;                  // dry leaves and loose ground drag on the tyres
            s = Math.max(0, s - (rolling + 0.006 * s * s) * dt);
          }
          if (s > -0.5) s -= 9.0 * gs * dt;                           // gravity: slows on the way up, pays you back on the way down
          if (brk > 0.05) {
            if (s > 0.25) { s = Math.max(0, s - (14 * brk) * dt); if (brk > 0.55 && s > 5 && this._t - (this._skid || 0) > 0.14) { this._skid = this._t; this.audio?.skid(brk * Math.min(1, s / 14)); } }
            else s = lerp(s, -Math.min(2.2, brk * 2.4), 1 - Math.exp(-6 * dt));      // stopped: ease into a slow roll back
          } else if (s < 0) s = Math.min(0, s + 6 * dt);
        }
        if (this.slideOut) {   // across the line: a hockey stop. The bike kicks sideways and scrubs to a halt in about a second
          s = Math.max(0, s - 16 * dt);
          if (!this._soSide) { this._soSide = (this.steerS || 0) > 0.05 ? 1 : (this.steerS || 0) < -0.05 ? -1 : 1; this._soYaw = 0; }
          if (s > 1.2 && this._soYaw < 0.8) { const d = 1.6 * dt; this.yaw -= this._soSide * d; this._soYaw += d; }
          if (s > 1.5 && this._t - (this._skid || 0) > 0.09) { this._skid = this._t; this.audio?.skid(Math.min(1, 0.4 + s / 14)); }
        } else this._soSide = 0;
        s = clamp(s, -2.4, 25);
        const lat = this.vel.x * rx + this.vel.z * rz, latK = Math.exp(-(this.slideOut ? 5 : 9 - 8.1 * (this.drift || 0)) * dt);   // sideways scrub when you turn hard
        this.vel.x = fx * s + rx * lat * latK; this.vel.z = fz * s + rz * lat * latK;
        // sliding: the old heading's momentum is kept as sideways speed, so the tail swings round
        const dd = this.drift || 0;
        if (dd > 0.05) {
          const yr = this.yawRate || 0, kick = -yr * Math.min(s, 20) * 0.35 * dd * dt;   // yaw swings the bike under its own velocity
          this.vel.x += rx * kick; this.vel.z += rz * kick;
          if (this.speed > 4 && this._t - (this._skid || 0) > 0.12) { this._skid = this._t; this.audio?.skid(dd * Math.min(1, this.speed / 12)); }
        }
      }
    } else {
      let speed = [0, 1, 2, 3, 4, 5][gear] * BASE;
      if (moving) {
        const ahead = field.height(p0.x + wx * 1.2, p0.z + wz * 1.2) - field.height(p0.x, p0.z);
        const g = clamp(ahead / 1.2, -0.8, 0.8);                       // + uphill
        speed *= clamp(1 - g * 0.9, 0.55, 1.25);
      }
      speed *= Math.min(1, Math.hypot(mv.x, mv.y));
      const sp0 = Math.hypot(this.vel.x, this.vel.z), fwdS = this.vel.x * fx + this.vel.z * fz;
      const braking = this.grounded && mv.y < -0.15 && fwdS > 1.2;
      if (this.grounded && (braking || (!moving && sp0 > 0.05) || gear === 0)) {
        let ns = sp0;
        if (braking) ns = Math.max(0, sp0 + (-10 * -mv.y) * dt);       // pulling back = progressive brake
        else {                                                         // let go: friction, drag and slope
          const gv = sp0 > 0.1 ? clamp((field.height(p0.x + (this.vel.x / sp0) * 1.2, p0.z + (this.vel.z / sp0) * 1.2) - field.height(p0.x, p0.z)) / 1.2, -0.9, 0.9) : 0;
          ns = Math.max(0, sp0 - ((gear === 0 ? 14 : 2.6) + 0.03 * sp0 * sp0 + 9 * gv) * dt);
        }
        if (sp0 > 1e-4) { const f = ns / sp0; this.vel.x *= f; this.vel.z *= f; }
      } else {
        const k = 1 - Math.exp(-(this.grounded ? 11 : 2.5) * dt);
        this.vel.x = lerp(this.vel.x, wx * speed, k); this.vel.z = lerp(this.vel.z, wz * speed, k);
      }
    }
    // water: you can wade and swim, it just drags hard (no more getting stuck after a splash)
    const gTerr = field.height(this.pos.x, this.pos.z), depth = WORLD.waterLevel - gTerr;
    const wasIn = this.inWater; this.inWater = depth > 0.25;
    if (this.inWater) {
      const d = Math.min(1.3, depth); const drag = Math.exp(-(0.35 + 0.9 * d) * dt); this.vel.x *= drag; this.vel.z *= drag;
      // wade-out assist: find the nearest dry ground, turn towards it when you're not steering, and keep a walking-pace push going
      this._shoreT = (this._shoreT || 0) - dt;
      if (this.track) { const c = field.corridorAt(0, p0.z, this._wc || (this._wc = {})); this.shoreDir = { x: c.tx, z: c.tz }; }   // racing: out of the water is always onward along the trail
      else if (this._shoreT <= 0 || !this.shoreDir) {
        this._shoreT = 0.5; let best = 1e9, bx = 0, bz = 0, cur = 1e9;
        const hx = -Math.sin(this.yaw), hz = -Math.cos(this.yaw), sd0 = this.shoreDir;
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
          for (let r = 2; r < 70; r += 2.5) {
            if (field.height(p0.x + ca * r, p0.z + sa * r) > WORLD.waterLevel + 0.35) {
              const cost = r * (1 + 0.6 * (1 - (ca * hx + sa * hz)));          // a bank you are already facing is "closer"
              if (cost < best) { best = cost; bx = ca; bz = sa; }
              if (sd0 && ca * sd0.x + sa * sd0.z > 0.9 && cost < cur) cur = cost;
              break;
            }
          }
        }
        // stick with the bank you were heading for unless another is clearly better, so you don't ping-pong between two banks (e.g. beside a bridge)
        if (sd0 && cur < 1e8 && best > 0.7 * cur) { bx = sd0.x; bz = sd0.z; best = cur; }
        this.shoreDir = best < 1e8 ? { x: bx, z: bz } : null;
      }
      if (this.shoreDir && this.grounded) {
        const sd = this.shoreDir, fx1 = -Math.sin(this.yaw), fz1 = -Math.cos(this.yaw);
        if (Math.abs(mv.x) < 0.3) { const yawD = Math.atan2(-sd.x, -sd.z); let df = yawD - this.yaw; df = Math.atan2(Math.sin(df), Math.cos(df)); this.yaw += clamp(df * 3, -1.6, 1.6) * dt; }
        const al = fx1 * sd.x + fz1 * sd.z, spf = this.vel.x * fx1 + this.vel.z * fz1;
        if (al > 0.5 && spf < 4.6) { const k = (4.6 - spf) * Math.min(1, dt * 6); this.vel.x += fx1 * k; this.vel.z += fz1 * k; }
      }
    } else this.shoreDir = null;
    if (this.inWater && !wasIn) this.audio?.splash(clamp(this.speed / 10 + (this.grounded ? 0 : 0.5), 0.3, 1));

    // move with water + trunk collision (axis-separated so we slide)
    const p = this.pos;
    const tryMove = (nx, nz) => {
      const h = field.height(nx, nz);
      p.x = nx; p.z = nz; return true;
    };
    const px0 = p.x, pz0 = p.z;
    const nx = p.x + this.vel.x * dt, nz = p.z + this.vel.z * dt;
    if (!tryMove(nx, nz)) { if (!tryMove(nx, p.z)) tryMove(p.x, nz); }
    for (let i = 0; i < 3; i++) world.collide(p, bike ? 0.45 : this.radius);   // repeat so tight trunk gaps resolve
    // bridge railings are solid: you cannot ride or jump through them, and scraping along one grinds the bike to a halt
    this.railK = 0;
    if (field.biome.rail) for (const [u0, u1] of BRIDGES) {
      if (p.z < u0 - 22 || p.z > u1 + 22) continue;
      const c = field.corridorAt(0, p.z, this._bc || (this._bc = {})), nx = -c.tz, nz = c.tx;
      const lat = (p.x - c.x) * nx + (p.z - c.z) * nz, lim = c.half + 0.52 - 0.34;    // the rail line, less half a handlebar
      if (Math.abs(lat) > lim && Math.abs(lat) < lim + 1.6) {   // at the rail itself (not someone far out on the bank below)
        const sd = Math.sign(lat), over = Math.abs(lat) - lim; p.x -= nx * sd * over; p.z -= nz * sd * over;
        const vn = this.vel.x * nx * sd + this.vel.z * nz * sd, hard = vn > 3.5;
        if (vn > 0) { this.vel.x -= nx * sd * vn; this.vel.z -= nz * sd * vn; }
        const f = Math.exp(-7 * dt); this.vel.x *= f; this.vel.z *= f; this.railK = 1;
        this.wobble = Math.max(this.wobble || 0, 0.35); this.trauma = Math.min(1, (this.trauma || 0) + (hard ? 0.5 : 1.2 * dt));
        if (hard && this._t - (this._railHit || -9) > 0.8) { this._railHit = this._t; this.audio?.crash(0.5); this.onHit?.(0.5); }
      }
      break;
    }
    const ob = (this.iframes || 0) > 0 ? null : world.obstacles?.hitTest(p, 0.25, this._t, px0, pz0);   // swept: no tunnelling at 50 mph                          // boulders, fallen trees: clip one and you wobble through
    if (ob) { ob.hit = true; ob.hitT = this._t; this.bump(0.7); this.onBump?.(ob); }
    if (dt > 0) {   // keep the real (slid) velocity so we glide around trunks instead of pressing into them
      const ax = (p.x - px0) / dt, az = (p.z - pz0) / dt;
      const l = Math.hypot(ax, az), l0 = Math.hypot(this.vel.x, this.vel.z);
      if (l0 > 0.01 && l < l0) {
        this.vel.x = ax; this.vel.z = az;
        const lost = l0 - l;                                        // head-on into a trunk: hard hit
        if (lost > 2.6 && lost > l0 * 0.45 && this._t - this._lastHit > 0.8 && this.grounded && !((this.iframes || 0) > 0)) {
          this._lastHit = this._t; const k = clamp(lost / 9, 0.25, 1);
          this.bump(k);
        }
      }
    }

    // near misses: threading past a trunk at speed (close, but not touching) whooshes by and feeds the boost meter
    const ntA = this.speed > 2.2 ? world.nearestTree(p.x, p.z, 2.5) : null; this._ntA = ntA;   // one lookup serves near misses and brushing past
    if (bike && this.speed > 11) {
      const nt = ntA;
      if (nt && nt.d > 0.3) {
        const key = (nt.x * 7.1 + nt.z) | 0;
        if (key !== this._nmKey && this._t - (this._nmT || -9) > 0.18) {
          this._nmKey = key; this._nmT = this._t;
          const side = Math.sign((nt.x - p.x) * Math.cos(this.yaw) + (nt.z - p.z) * -Math.sin(this.yaw)) || 1;
          this.audio?.whoosh?.(Math.min(1.2, this.speed / 16) * (1.3 - nt.d / 2.5), side * 0.8);
          this.fovKick = Math.max(this.fovKick || 0, 2.5); this.nearMisses = (this.nearMisses || 0) + 1; this.onNearMiss?.(nt.d);
        }
      }
    }
    // air tricks
    { const tk = inp.consumeTrick ? inp.consumeTrick() : null;
      if (tk && bike && !this.grounded && !this.trick && TRICKS[tk]) { this.trick = { kind: tk, t: 0, dur: TRICKS[tk].dur }; this.onTrick?.({ start: tk }); this.audio?.whoop?.(); }
      if (this.trick) { const tr = this.trick; tr.t += dt; if (tr.t >= tr.dur) { (this.airTricks || (this.airTricks = [])).push(tr.kind); this.trick = null; this.onTrick?.({ done: tr.kind }); } }
      const tr = this.trick, ph = tr ? tr.t / tr.dur : 1;
      this.trickK = tr ? Math.sin(Math.PI * Math.min(1, ph)) : 0; this.trickKind = tr ? tr.kind : this.trickKind;
    }
    this.relaunch = Math.max(0, (this.relaunch || 0) - dt / 3.5);   // after a respawn the e-bike punches back up to speed quickly
    // vertical
    const gy = Math.max(world.groundAt(p.x, p.z), WORLD.waterLevel - 1.0);   // terrain or rock top; in a lake you swim at chest depth
    // jump buffer + coyote time: a tap a moment early is remembered, and you can still pop just after leaving a lip
    if (inp.enabled && inp.consumeJump()) this.jumpBuf = 0.16;
    this.jumpBuf = Math.max(0, (this.jumpBuf || 0) - dt);
    this.coyote = this.grounded ? 0.13 : Math.max(0, (this.coyote || 0) - dt);
    if (this.jumpBuf > 0 && (this.grounded || this.coyote > 0)) { const vy0 = this.grounded ? 0 : Math.max(0, this.vy); this.jumpBuf = 0; this.coyote = 0; if (this.inWater && this.shoreDir) { this.vel.x += this.shoreDir.x * 3.2; this.vel.z += this.shoreDir.z * 3.2; }   // a hop in the water kicks you shoreward
      this.vy = (bike ? 6.4 + Math.min(2.6, Math.hypot(this.vel.x, this.vel.z) * 0.2) : 4.6) + vy0 * 0.5; this.grounded = false;   // popping off a lip adds to the launch
      if (bike && inp.touch && gear > 0.3) { const fs = this.vel.x * -Math.sin(this.yaw) + this.vel.z * -Math.cos(this.yaw); if (fs < 5) { const add = 5 - Math.max(fs, 0); this.vel.x += -Math.sin(this.yaw) * add; this.vel.z += -Math.cos(this.yaw) * add; } } this.audio?.jump(); if (bike) this.audio?.whoop?.(); }
    if (this.grounded) {
      if (this.airTricks && this.airTricks.length) this.airTricks = [];
      const follow = 1 - Math.exp(-18 * dt);
      p.y = lerp(p.y, gy, follow);
      if (p.y < gy - 0.4) p.y = gy;
      const gv = dt > 0 ? (gy - this.prevGy) / dt : 0;                 // vertical speed of the ground under the wheels
      const lip = bike && this.speed > 4.5 && this.gvS > 1.0 && gv < this.gvS * 0.45;   // ground stops rising: a kicker's lip
      this.gvS += (gv - this.gvS) * Math.min(1, dt * 14);
      if (lip) { p.y = Math.max(p.y, gy); this.grounded = false; this.vy = clamp(this.gvS * 1.15 + 0.4, 0, 10); this.audio?.whoop?.(); }
      else if (p.y - gy > 0.6 || (bike && p.y - gy > 0.5 && this.speed > 4)) {
        this.grounded = false;     // crest or rock lip: keep the slope's upward speed so you actually fly off it
        if (bike && dt > 0) this.vy = clamp(((gy - this.prevGy) / dt) * 0.95, -4, 9);
      }
    } else {
      this.vy -= (bike ? 10 : 12.5) * dt;
      { const ref = this.track && this.branch && field.gapDeck ? Math.max(gy, field.gapDeck(p.z)) : gy, room = Math.max(0, 3.4 - (p.y - ref)); const vmax = Math.sqrt(2 * 10 * room) + 0.2; if (this.vy > vmax) this.vy = vmax; }   // jumps top out ~3.4 m so you never punch into the canopy
      p.y += this.vy * dt; this.gvS = 0;
      if (p.y <= gy) {
        const hit = -this.vy; p.y = gy;
        if (hit > 4) this.trauma = Math.min(1, (this.trauma || 0) + Math.min(0.5, (hit - 4) * 0.09));
        this.landImpulse = hit;
        if (this.trick || (this.airTricks && this.airTricks.length)) {
          const tr = this.trick, ph = tr ? tr.t / tr.dur : 1;
          if (tr && ph < 0.82) { this.trick = null; this.airTricks = []; this.trickK = 0; this.bump(1); this.onTrick?.({ bail: tr.kind }); }
          else { const list = (this.airTricks || []).slice(); if (tr) list.push(tr.kind); this.trick = null; this.airTricks = []; this.trickK = 0; this.onTrick?.({ land: list, sketchy: !!tr }); }
        }
        if (hit > 2.5) { this.audio?.land(Math.min(1, hit / 8)); if (bike) { this.dipV = -Math.min(5, hit * 0.7); } else this.dipV = -Math.min(3, hit * 0.4); }
        this.vy = 0; this.grounded = true;
      }
    }
    this.prevGy = gy;
    // landing compression: damped spring on camera height
    this.dipV += (-90 * this.dip - 11 * this.dipV) * dt; this.dip += this.dipV * dt; this.dip = clamp(this.dip, -0.45, 0.2);

    // head bob + footsteps
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    let bob = 0, roll = 0;
    this.air = !this.grounded;
    if (bike) {
      const sp = this.speed;
      // trail chatter: loose rock and off-line ground shake the bars and the camera
      const offLine = smoothstep(1.2, 3.6, field.trailDistance(p.x, p.z));
      const rk = clamp(field.rockBase(p.x, p.z) * 0.9 + offLine * 0.45 + field.slope(p.x, p.z) * 0.4, 0, 1);
      this.rough += (rk - this.rough) * Math.min(1, dt * 2);
      { const thr = inp.enabled && gear > 0 ? Math.max(mv.y, 0) : 0; this.audio?.motor(inp.enabled, sp / 16, this.rough, clamp(thr * (0.25 + 0.75 * clamp((this.accS || 0) / 3, 0, 1)), 0, 1)); }
      this.audio?.freehub(this.grounded && Math.abs(mv.y) < 0.05 && sp > 1.5, sp / 16);   // coasting: freehub buzz
      if (this.grounded && sp > 0.5) {
        const r = Math.min(1, sp / 10), rr = 0.35 + 1.9 * this.rough;
        bob = (Math.sin(this._t * 38) * 0.004 * r + Math.sin(this._t * 11) * 0.006 * r) * rr;
        roll = -this.leanS + Math.sin(this._t * 23) * 0.004 * r * rr;   // lean into the turn
        if (this.rough > 0.12 && Math.random() < dt * 9 * this.rough * r) this.dipV += (Math.random() - 0.65) * 2.6 * this.rough * r;   // square-edge hits
      }
      const acc = dt > 0 ? (sp - this.prevSp) / dt : 0; this.prevSp = sp; this.accS = lerp(this.accS || 0, acc, Math.min(1, dt * 5));
      { const f2 = 3, gS = (field.height(p.x - Math.sin(this.yaw) * f2, p.z - Math.cos(this.yaw) * f2) - field.height(p.x, p.z)) / f2; this.slopeP = lerp(this.slopeP || 0, clamp(Math.atan(gS), -0.8, 0.8), 1 - Math.exp(-5 * dt)); }
      this.accPitch += (clamp(acc * 0.006, -0.06, 0.04) - this.accPitch) * Math.min(1, dt * 4);   // nose dips on the brakes, lifts under power
      this.crAcc += this.grounded ? sp * dt : 0;
      if (this.crAcc > 0.9) { this.crAcc = 0; this.audio?.crunch(Math.min(1.2, sp / 9), field.trailDistance(p.x, p.z) < WORLD.trailWidth * 1.3); }
    } else this.audio?.motor(false, 0);
    this.audio?.setRush(bike ? this.speed / 16 + (this.air ? 0.3 : 0) : this.speed / 8 * 0.4);
    if (this.speed > 2.2) {                                      // brushing past a trunk or branch tips
      const nt = this._ntA && this._ntA.d < 0.75 ? this._ntA : null;
      if (nt && this._t - this._lastBrush > 0.55) { this._lastBrush = this._t; this.audio?.brush(Math.min(1.3, this.speed / 8)); this.dipV += (Math.random() - 0.5) * 1.2; }
    }
    if (!bike && this.grounded && this.speed > 0.3) {
      const prev = this.bobPhase, ratio = this.speed / 2.9, fast = clamp((ratio - 1) / 1.3, 0, 1);
      this.bobPhase += dt * 2.0 * Math.PI * Math.pow(ratio, 0.8);
      bob = Math.sin(this.bobPhase * 2) * (0.035 + 0.04 * fast);
      roll = Math.sin(this.bobPhase) * (0.005 + 0.007 * fast);
      if (Math.floor(prev / Math.PI) !== Math.floor(this.bobPhase / Math.PI)) {
        const onTrail = field.trailDistance(p.x, p.z) < WORLD.trailWidth * 1.3;
        this.audio?.step(this.speed > 4, onTrail, gy < WORLD.waterLevel + 0.4);
      }
    }
    const airK = bike && this.air ? 1 : 0;
    const portrait = this.camera.aspect < 1, tgtFov = bike ? (portrait ? 84 : 66) + clamp(this.speed / 23, 0, 1) * (portrait ? 10 : 12) + airK * 5 + 9 * (this.surge || 0) + (this.fovKick || 0) : 72 + clamp((this.speed - 2.9) / 3.9, 0, 1) * 8;
    this.eye = lerp(this.eye, bike ? 1.55 : WORLD.eyeHeight, 1 - Math.exp(-6 * dt));
    this.fovKick = (this.fovKick || 0) * Math.exp(-3.5 * dt);
    this.fov = lerp(this.fov, tgtFov, 1 - Math.exp(-5 * dt));
    if (Math.abs(this.camera.fov - this.fov) > 0.01) { this.camera.fov = this.fov; this.camera.updateProjectionMatrix(); }

    // in the air the horizon tips with your vertical speed: nose-up rising, nose-down falling
    this.airPitch = lerp(this.airPitch, this.air ? clamp(this.vy * 0.022, -0.22, 0.16) : 0, 1 - Math.exp(-5 * dt));
    this.camera.position.set(p.x, p.y + this.eye + bob + this.dip, p.z);
    this.wobble = (this.wobble || 0) * Math.exp(-1.7 * dt);
    this.iframes = Math.max(0, (this.iframes || 0) - dt);
    if (this.wobble > 0.01) this.yaw += Math.sin(this._t * 9.5) * 0.55 * this.wobble * dt;      // the bars squirm while you recover
    // trauma-based shake: amount = trauma^2, driven by smooth layered noise (not a sine), decaying away
    this.trauma = Math.max(0, (this.trauma || 0) - dt * 1.3);
    const sh = this.trauma * this.trauma, T = this._t;
    const n1 = (Math.sin(T * 23.1) + 0.6 * Math.sin(T * 37.7 + 1.3) + 0.3 * Math.sin(T * 61.3 + 4.1)) / 1.9;
    const n2 = (Math.sin(T * 19.7 + 2.2) + 0.6 * Math.sin(T * 41.9 + 0.4) + 0.3 * Math.sin(T * 67.1 + 2.9)) / 1.9;
    const n3 = (Math.sin(T * 17.3 + 5.1) + 0.6 * Math.sin(T * 33.3 + 3.7) + 0.3 * Math.sin(T * 71.9 + 1.1)) / 1.9;
    roll += sh * 0.13 * n3;
    if (this.trickK > 0.001) { const k = this.trickK, kd = this.trickKind; roll += kd === 'L' ? 0.22 * k : kd === 'R' ? -0.22 * k : kd === 'D' ? 0.3 * k : 0; this._trickPitch = kd === 'U' ? -0.06 * k : 0.04 * k; } else this._trickPitch = 0;
    this.camera.rotation.set(this.pitch + (this._trickPitch || 0) + sh * 0.06 * n1 + this.airPitch + (bike ? this.accPitch + (this.grounded ? this.slopeP * 0.85 : 0) : 0), this.yaw + sh * 0.05 * n2, roll, 'YXZ');
  }
}
