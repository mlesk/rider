import { U } from './Shared.js';

/** Fully procedural soundscape (no audio files): wind bed, leaf rustle, crunchy footsteps, distant birds. */
export class AudioEngine {
  constructor() { this.ctx = null; this.muted = false; this.nextBird = 3; }

  start() {
    if (this.ctx) { this.ctx.resume(); this._unlock(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this._unlock();
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 1.4;
    this.analyser = ctx.createAnalyser(); this.analyser.fftSize = 256;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(ctx.destination); comp.connect(this.analyser);

    // shared noise buffer (2 s)
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let b0 = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b0 = 0.97 * b0 + 0.03 * w; d[i] = w * 0.6 + b0 * 6; }
    this.noise = buf;
    const loop = (filterType, freq, q, gain) => {
      const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = gain;
      s.connect(f); f.connect(g); g.connect(this.master); s.start(ctx.currentTime, Math.random());
      return { f, g };
    };
    this.wind = loop('bandpass', 420, 0.6, 0.0);
    this.rustle = loop('highpass', 3200, 0.5, 0.0);
    this.low = loop('lowpass', 160, 0.7, 0.0);
    this.rushL = loop('bandpass', 700, 0.4, 0.0);
    this.rushH = loop('highpass', 4200, 0.6, 0.0);   // the thin whistle of real speed, above ~30 mph
  }

  /** iOS mutes Web Audio when the ringer switch is silent unless a media element is playing; also resume after any gesture. */
  _unlock() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* ignore */ }
    if (!this._silent) {
      const n = 800, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
      const a = document.createElement('audio');
      a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); a.loop = true; a.setAttribute('playsinline', ''); a.volume = 0.01;
      this._silent = a;
      const kick = () => { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); a.play().catch(() => {}); };
      for (const ev of ['touchend', 'pointerdown', 'click', 'keydown']) addEventListener(ev, kick, { passive: true });
    }
    this._silent.play().catch(() => {});
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 1.4, this.ctx.currentTime, 0.1);
    return this.muted;
  }

  update(dt, t) {
    if (!this.ctx) return;
    const w = U.uWind.value, now = this.ctx.currentTime;
    const gust = 0.55 + 0.45 * Math.sin(t * 0.23) * Math.sin(t * 0.071 + 1.3);
    this.wind.g.gain.setTargetAtTime(0.085 * w * gust + 0.03, now, 0.3);
    this.wind.f.frequency.setTargetAtTime(300 + 350 * gust * w, now, 0.4);
    this.rustle.g.gain.setTargetAtTime(0.025 * w * (0.3 + gust * gust * 1.4), now, 0.2);
    this.low.g.gain.setTargetAtTime(0.1 * w * gust, now, 0.5);
    // birds only on dry-ish days
    if (t > this.nextBird && U.uWet.value < 0.6) {
      this.nextBird = t + 2 + Math.random() * 6;
      this._bird();
    }
  }

  _burst(time, dur, freq, q, vol, type = 'bandpass', pan = 0) {
    const ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(vol, time + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    s.connect(f); f.connect(g);
    let out = g;
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    out.connect(this.master);
    s.start(time, Math.random() * 1.5, dur + 0.05);
  }

  step(running, onTrail, wet) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, v = running ? 1.0 : 0.6;
    const pan = (Math.random() - 0.5) * 0.15;
    if (wet) { this._burst(t, 0.16, 700, 1.2, 0.35 * v, 'bandpass', pan); return; }
    // thump
    this._burst(t, 0.09, 140 + Math.random() * 40, 0.8, 0.5 * v, 'lowpass', pan);
    // crunch: several micro bursts
    const n = onTrail ? 2 : 5 + (Math.random() * 3) | 0;
    for (let i = 0; i < n; i++) {
      this._burst(t + Math.random() * 0.07, 0.03 + Math.random() * 0.04, 1800 + Math.random() * 3500, 1.5 + Math.random() * 2, (onTrail ? 0.14 : 0.3) * v * (0.5 + Math.random() * 0.6), 'bandpass', pan);
    }
  }
  /** ratcheting freehub buzz while coasting: tick rate follows wheel speed */
  freehub(on, ratio) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (!this.fh) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 2100;
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 1.4;
      const g = this.ctx.createGain(); g.gain.value = 0;
      const lfo = this.ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 30;
      const depth = this.ctx.createGain(); depth.gain.value = 0.5;
      const bias = this.ctx.createConstantSource(); bias.offset.value = 0.5;
      lfo.connect(depth); depth.connect(g.gain); bias.connect(g.gain);
      o.connect(f); f.connect(g);
      const out = this.ctx.createGain(); out.gain.value = 0; g.connect(out); out.connect(this.master);
      o.start(); lfo.start(); bias.start();
      this.fh = { lfo, out, o };
    }
    this.fh.out.gain.setTargetAtTime(on ? 0.028 * Math.min(1, 0.3 + ratio) : 0, now, 0.12);
    this.fh.lfo.frequency.setTargetAtTime(20 + 95 * Math.min(1.4, ratio), now, 0.2);
  }
  /** wind in your ears, scales with speed (0..1.3) */
  setRush(r) {
    if (!this.ctx || !this.rushL) return;
    const now = this.ctx.currentTime, k = Math.min(1.4, Math.max(0, r));
    this.rushL.g.gain.setTargetAtTime(0.06 * k * k, now, 0.15);
    this.rushL.f.frequency.setTargetAtTime(450 + 1500 * k, now, 0.2);
    const hi = Math.max(0, Math.min(1, (r - 0.8) / 0.5));
    this.rushL.g.gain.setTargetAtTime(0.06 * k * k + 0.05 * hi, now, 0.15);
    if (this.rushH) this.rushH.g.gain.setTargetAtTime(0.035 * hi * hi, now, 0.2);
  }
  /** a tree flashing past close by: a short doppler-ish swish, panned to its side */
  whoosh(k, pan = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime, ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9; f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.24);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32 * k, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    s.connect(f); f.connect(g); let out = g;
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    out.connect(this.master); s.start(t, Math.random() * 1.5, 0.32);
  }
  /** trick landed: a bright chime, higher for bigger combos */
  trick(n = 1) { if (!this.ctx || this.muted) return; const b = 660 * Math.pow(1.12, Math.min(6, n - 1)); [1, 1.26, 1.5].forEach((m, i) => this._tone(b * m, i * 0.05, 0.22, 0.07, 'triangle')); }
  /** bailed a trick: a scrape and a low thud */
  bail() { if (!this.ctx || this.muted) return; const t = this.ctx.currentTime; this._burst(t, 0.4, 1800, 0.8, 0.25, 'bandpass'); this._burst(t, 0.3, 90, 0.8, 0.7, 'lowpass'); }
  /** wheel or boot through dry leaves: a spray of crackles */
  crunch(k, onTrail) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, n = (onTrail ? 4 : 9) + ((Math.random() * 4) | 0), pan = (Math.random() - 0.5) * 0.3;
    for (let i = 0; i < n; i++) this._burst(t + Math.random() * 0.11, 0.025 + Math.random() * 0.05, 1600 + Math.random() * 4200, 1.2 + Math.random() * 2.5, (onTrail ? 0.28 : 0.5) * k * (0.5 + Math.random() * 0.7), 'bandpass', pan);
    this._burst(t, 0.1, 180, 0.8, 0.22 * k, 'lowpass', pan);
  }
  /** swishing past a trunk / twigs */
  brush(k) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, pan = Math.random() < 0.5 ? -0.5 : 0.5;
    this._burst(t, 0.28, 1400 + Math.random() * 500, 0.6, 0.3 * k, 'bandpass', pan);
    this._burst(t + 0.03, 0.18, 4200, 0.7, 0.14 * k, 'highpass', pan);
    this._burst(t, 0.12, 110, 0.9, 0.25 * k, 'lowpass', pan);
  }
  /** hard braking scrub */
  skid(k) { if (!this.ctx) return; const t = this.ctx.currentTime; this._burst(t, 0.16, 2800 + Math.random() * 1200, 3, 0.07 * k, 'bandpass'); this._burst(t, 0.12, 900, 1.2, 0.08 * k, 'bandpass'); }
  /** splashing into water */
  splash(k) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._burst(t, 0.4, 900, 0.6, 0.5 * k, 'bandpass'); this._burst(t, 0.3, 3200, 0.7, 0.22 * k, 'highpass'); this._burst(t, 0.25, 140, 0.8, 0.5 * k, 'lowpass');
  }
  /** body slams a trunk: deep thud, bark crack, breathy grunt */
  crash(k) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this._burst(t, 0.22, 70, 0.8, 1.0 * k, 'lowpass');
    this._burst(t, 0.1, 1500, 1.2, 0.5 * k, 'bandpass');
    this._burst(t + 0.05, 0.3, 380, 1.5, 0.45 * k, 'bandpass');
  }
  whoop() { if (!this.ctx) return; const t = this.ctx.currentTime; this._burst(t, 0.35, 600, 0.5, 0.18, 'bandpass'); }
  /** distant animal: kind 'deer' | 'bear'; pan -1..1; vol 0..1 by distance */
  startle(kind, pan, vol) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (kind === 'bear') {
      this._burst(t, 0.55, 220, 1.2, 0.7 * vol, 'lowpass', pan);            // woof / huff
      this._burst(t + 0.05, 0.3, 700, 1.5, 0.18 * vol, 'bandpass', pan);
      this._burst(t + 0.4, 0.2, 2000, 1.2, 0.22 * vol, 'highpass', pan);     // branch crack
    } else {
      this._burst(t, 0.28, 1100, 2.2, 0.5 * vol, 'bandpass', pan);          // alarm snort
      this._burst(t + 0.02, 0.2, 2600, 1.0, 0.2 * vol, 'highpass', pan);
    }
  }
  hoof(vol, pan, heavy) {
    if (!this.ctx || vol < 0.01) return;
    const t = this.ctx.currentTime;
    this._burst(t, 0.07, heavy ? 90 : 160, 0.8, 0.55 * vol, 'lowpass', pan);
    this._burst(t + 0.01, 0.05, 2200, 1, 0.22 * vol, 'bandpass', pan);
  }
  climb() { if (!this.ctx) return; const t = this.ctx.currentTime; this._burst(t, 0.1, 500 + Math.random() * 300, 1.2, 0.28, 'bandpass'); this._burst(t + 0.02, 0.15, 3200, 0.8, 0.07, 'highpass'); }
  /** Electric-assist whirr + tyre hiss on dirt; ratio 0..1.3 of top speed. */
  /** e-bike: silent when idling or coasting; a rising electric whine under power; tyre hiss and rattle always follow the ground */
  motor(on, ratio, rough = 0, load = 0) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (!this.mot) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 400;
      const o2 = this.ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 800;
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.6;
      const g = this.ctx.createGain(); g.gain.value = 0; const g2 = this.ctx.createGain(); g2.gain.value = 0;
      o.connect(f); f.connect(g); o2.connect(g2); g.connect(this.master); g2.connect(this.master); o.start(); o2.start();
      const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = true;
      const nf = this.ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1800; nf.Q.value = 0.7;
      const ng = this.ctx.createGain(); ng.gain.value = 0;
      s.connect(nf); nf.connect(ng); ng.connect(this.master); s.start(now, Math.random());
      this.mot = { o, o2, f, g, g2, nf, ng };
    }
    const r = on ? ratio : 0, L = on ? load : 0;
    const fr = 330 + 1500 * Math.min(1.2, r) + 260 * L;                   // pitch climbs with speed, a touch more under load
    this.mot.o.frequency.setTargetAtTime(fr, now, 0.09); this.mot.o2.frequency.setTargetAtTime(fr * 2.01, now, 0.09);
    this.mot.f.frequency.setTargetAtTime(fr * 1.5, now, 0.1);
    this.mot.g.gain.setTargetAtTime(0.045 * L * (0.35 + 0.65 * Math.min(1, r * 1.5)), now, 0.08);
    this.mot.g2.gain.setTargetAtTime(0.012 * L * Math.min(1, r * 1.5), now, 0.08);
    this.mot.ng.gain.setTargetAtTime(on ? (0.15 + 0.1 * rough) * Math.min(1.3, r) : 0, now, 0.1);
    this.mot.nf.frequency.setTargetAtTime(2200 + 1800 * r - 1100 * rough, now, 0.15);
    // loose rock and roots rattle under the tyres
    if (on && rough > 0.25 && r > 0.2 && now > (this._rat || 0)) {
      this._rat = now + 0.07 + Math.random() * 0.16 / (0.4 + rough);
      this._burst(now, 0.03 + Math.random() * 0.03, 900 + Math.random() * 2600, 2 + Math.random() * 3, 0.16 * rough * Math.min(1, r), 'bandpass', (Math.random() - 0.5) * 0.4);
    }
  }
  _tone(freq, t0, dur, vol, type = 'sine') {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), t = this.ctx.currentTime + t0;
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master || this.ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  coin() { if (!this.ctx || this.muted) return; this._tone(1318, 0, 0.09, 0.09, 'square'); this._tone(1760, 0.07, 0.25, 0.08, 'square'); }
  pickup() { if (!this.ctx || this.muted) return; [523, 659, 784, 1047].forEach((f, i) => this._tone(f, i * 0.07, 0.3, 0.1, 'triangle')); }
  /** a crowd by the arch: overlapping bands of filtered noise */
  cheer(k = 1) { if (!this.ctx || this.muted) return; const t = this.ctx.currentTime; for (let i = 0; i < 9; i++) this._burst(t + i * 0.13, 0.9, 700 + Math.random() * 1300, 1.4, 0.05 * k, 'bandpass', (Math.random() - 0.5) * 0.8); }
  fanfare() { if (!this.ctx || this.muted) return; [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => this._tone(f, i * 0.11, 0.4, 0.09, 'triangle')); }
  jump() { if (this.ctx) this._burst(this.ctx.currentTime, 0.12, 900, 0.8, 0.25, 'bandpass'); }
  land(k) { if (this.ctx) { const t = this.ctx.currentTime; this._burst(t, 0.12, 120, 0.8, 0.7 * k, 'lowpass'); this._burst(t, 0.12, 2500, 1, 0.3 * k); } }

  _bird() {
    const ctx = this.ctx, t0 = ctx.currentTime + 0.05;
    const base = 2200 + Math.random() * 2600, notes = 2 + (Math.random() * 4) | 0;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const g = ctx.createGain(); g.gain.value = 0.0;
    if (pan) { pan.pan.value = Math.random() * 2 - 1; g.connect(pan); pan.connect(this.master); } else g.connect(this.master);
    const o = ctx.createOscillator(); o.type = 'sine'; o.connect(g);
    let t = t0;
    const vol = 0.02 + Math.random() * 0.025;
    for (let i = 0; i < notes; i++) {
      const dur = 0.07 + Math.random() * 0.09, f0 = base * (0.85 + Math.random() * 0.5), f1 = f0 * (0.7 + Math.random() * 0.7);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.linearRampToValueAtTime(0, t + dur);
      t += dur + 0.05 + Math.random() * 0.08;
    }
    o.start(t0); o.stop(t + 0.1);
  }
}
