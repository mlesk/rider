const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
import * as THREE from 'three';

/** Unified input: keyboard + mouse (pointer lock) on desktop, virtual joystick + drag-look on touch. */
export class Input {
  constructor(dom) {
    this.dom = dom;
    this.keys = new Set();
    this.look = { x: 0, y: 0 };
    this.move = { x: 0, y: 0 };      // x = strafe right, y = forward
    this.run = false; this.gear = 1; this.jumpPressed = false; this.climbPressed = false; this.bikePressed = false;
    this.locked = false;
    this.enabled = false;
    this.touch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1;
    this.onKey = null;
    this.sensitivity = 0.0022;

    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'Space') this.jumpPressed = true;
      if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.boostPressed = true;
      if (e.code === 'KeyB') this.bikePressed = true;
      if (this.air) { const t = { KeyQ: 'L', KeyE: 'R', KeyX: 'D', KeyZ: 'U' }[e.code]; if (t) this.trickPressed = t; }   // in the air: Q/E whips, X tabletop, Z no-hander
      this.onKey?.(e);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    document.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.look.x += e.movementX; this.look.y += e.movementY;
    });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === dom;
      this.onLockChange?.(this.locked);
    });
    if (this.touch) this._initTouch();
  }

  requestLock() {
    if (this.touch) { this.locked = true; this.onLockChange?.(true); return; }
    this.dom.requestPointerLock?.();
  }

  cycleGear() {
    this.gear = (this.gear + 1) % 6;
    const btn = document.querySelector('#touch-ui .btn-run');
    if (btn) { btn.textContent = `${this.gear}x`; btn.classList.toggle('on', this.gear > 0); }
    this.onGear?.(this.gear);
  }

  _initTouch() {
    const ui = document.getElementById('touch-ui');
    if (!ui) return;
    ui.style.display = 'block';
    const stick = ui.querySelector('.stick'), knob = ui.querySelector('.knob');
    const gearBtn = ui.querySelector('.btn-run'), jumpBtn = ui.querySelector('.btn-jump'), climbBtn = ui.querySelector('.btn-climb'), bikeBtn = ui.querySelector('.btn-bike'), nightBtn = ui.querySelector('.btn-night'), worldBtn = ui.querySelector('.btn-world'), boostBtn = ui.querySelector('.btn-boost'), retryBtn = ui.querySelector('.btn-retry'), camBtn = ui.querySelector('.btn-cam');
    gearBtn.style.display = 'none';                       // speed is set by dragging, no button
    this.ctrl = { x: 0, rate: 0, active: false }; this.started = false; this.gear = 1;
    let stickId = null, lookId = null, lx = 0, ly = 0, ox = 0, oy = 0;
    let tapT = 0, tapX = 0, tapY = 0, tapMoved = false, lastTap = 0, stickT = 0, sx0 = 0, sy0 = 0, stickMoved = false;
    const registerTap = () => { this.boostPressed = true; };   // a quick tap anywhere (or a second finger) fires the boost   // (double-tap jump retired: a quick flick up is the jump now)
    let hist = [], lastFlick = 0;
    stick.style.opacity = 0;
    const Rx = 150, DZ = 12;
    const resetStick = () => { stickId = null; this.ctrl.x = 0; this.ctrl.rate = 0; this.ctrl.active = false; knob.style.transform = 'translate(0,0)'; stick.style.opacity = 0; };
    // jump = a quick flick up with the riding finger: >= 45 px upward inside ~150 ms. A slow drag up is still the throttle.
    const flick = (t) => {
      const now = performance.now();
      hist.push({ t: now, x: t.clientX, y: t.clientY, g: this.gear });
      while (hist.length && now - hist[0].t > 160) hist.shift();
      const a = hist[0], up = a.y - t.clientY, side = t.clientX - a.x, dt = Math.max(1, now - a.t);
      // airborne: a quick flick in any direction is a trick (left/right whip, down tabletop, up no-hander)
      if (this.air && now - lastFlick > 260) {
        const ax = Math.abs(side), ay = Math.abs(up), mx = Math.max(ax, ay), dom = mx > 1.6 * Math.min(ax, ay);
        if (dom && mx > 58 && mx / dt > 0.85 && dt < 140) {   // a deliberate snap of the finger, not a steering correction
          lastFlick = now; this.trickPressed = ax > ay ? (side < 0 ? 'L' : 'R') : (up > 0 ? 'U' : 'D');
          this.gear = a.g; ox = t.clientX; oy = t.clientY; hist = [];   // re-centre: holding the finger there afterwards is neither a steer nor a throttle
          return true;
        }
        return false;
      }
      if (up > 45 && up / dt > 0.42 && now - lastFlick > 320) {
        lastFlick = now; this.jumpPressed = true;
        this.gear = a.g;                     // the flick doesn't count as throttle
        oy = t.clientY; hist = [];           // re-centre so holding the finger there isn't read as "speed up"
        return true;
      }
      return false;
    };
    const stickMove = (t) => {
      // drag anywhere: sideways steers (calm in the middle, full at the far edges), up/down is a throttle that raises or lowers your set speed
      const dx = clamp(t.clientX - ox, -Rx, Rx), dyr = t.clientY - oy, dy = clamp(dyr, -56, 56);
      knob.style.transform = `translate(${dx}px,${dy}px)`;
      this.ctrl.x = dx / Rx;
      const m = clamp((Math.abs(dyr) - DZ) / 78, 0, 1);
      this.ctrl.rate = dyr < 0 ? m * 1.4 : -m * 2.4;      // gears per second: up accelerates, down slows toward a stop
    };
    addEventListener('touchstart', (e) => {
      if (!this.enabled) return;
      for (const t of e.changedTouches) {
        if (t.target === jumpBtn) { this.jumpPressed = true; continue; }
        if (t.target === boostBtn) { this.boostPressed = true; continue; }
        if (t.target === nightBtn) { this.onNight?.(); continue; }
        if (t.target === worldBtn) { this.onWorld?.(); continue; }
        if (t.target === retryBtn) { this.onRetry?.(); continue; }
        if (t.target === camBtn) { this.onCam?.(); continue; }
        if (stickId === null) {
          ox = t.clientX; oy = t.clientY; this.ctrl.active = true; this.started = true;
          stick.style.left = `${ox}px`; stick.style.top = `${oy}px`; stick.style.bottom = 'auto'; stick.style.transform = 'translate(-50%,-50%)'; stick.style.opacity = 0.6;
          stickId = t.identifier; hist = []; stickMove(t); stickT = performance.now(); sx0 = t.clientX; sy0 = t.clientY; stickMoved = false;
        } else if (lookId === null) { lookId = t.identifier; lx = t.clientX; ly = t.clientY; tapT = performance.now(); tapX = lx; tapY = ly; tapMoved = false; }
      }
    }, { passive: false });
    addEventListener('touchmove', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) { flick(t); stickMove(t); if (Math.hypot(t.clientX - sx0, t.clientY - sy0) > 14) stickMoved = true; }
        else if (t.identifier === lookId) {
          this.look.x += (t.clientX - lx) * 1.5; this.look.y += (t.clientY - ly) * 1.5;
          if (Math.hypot(t.clientX - tapX, t.clientY - tapY) > 14) tapMoved = true;
          lx = t.clientX; ly = t.clientY;
        }
      }
    }, { passive: false });
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (t.identifier === stickId) { if (!stickMoved && performance.now() - stickT < 260) registerTap(); resetStick(); }
        if (t.identifier === lookId) {
          lookId = null;
          if (!tapMoved && performance.now() - tapT < 260) registerTap();
        }
      }
      if (e.touches.length === 0) { resetStick(); lookId = null; }
    };
    addEventListener('touchend', end); addEventListener('touchcancel', end);
    addEventListener('blur', () => { resetStick(); lookId = null; });
  }

  /** Call once per frame: merges keyboard into move vector. */
  poll(dt = 0.016) {
    const dtI = Math.min(0.05, dt);
    if (this.touch && this.ctrl && !this.keys.size) {
      const up = this.ctrl.active && this.ctrl.rate > 0;
      if (this.ctrl.active && this.ctrl.rate) this.gear = clamp(this.gear + this.ctrl.rate * (up && this.gear >= 4 ? 0.3 : 1) * dtI, 0, 5);
      if (!up && this.gear > 4) this.gear = Math.max(4, this.gear - 0.12 * dtI);   // 35 mph is home; 50 only while you keep pushing
      this.move.x = this.ctrl.x; this.move.y = this.started && this.gear > 0.03 ? 1 : 0;
    }
    if (!this.touch || this.keys.size) {
      const k = this.keys;
      const f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
      const r = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
      if (!this.touch || f || r) { this.move.x = r; this.move.y = f; }
    }
    this.run = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const l = Math.hypot(this.move.x, this.move.y);
    if (l > 1 && !(this.touch && this.ctrl.active)) { this.move.x /= l; this.move.y /= l; }   // touch: steer and throttle are independent axes, so full lean stays full (it used to be capped at 70%)
  }

  consumeLook() { const o = { x: this.look.x, y: this.look.y }; this.look.x = this.look.y = 0; return o; }
  consumeBike() { const j = this.bikePressed; this.bikePressed = false; return j; }
  consumeClimb() { const j = this.climbPressed; this.climbPressed = false; return j; }
  consumeBoost() { const j = this.boostPressed; this.boostPressed = false; return j; }
  consumeTrick() { const j = this.trickPressed; this.trickPressed = null; return j; }
  consumeJump() { const j = this.jumpPressed; this.jumpPressed = false; return j; }
}
