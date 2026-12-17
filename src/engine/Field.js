import { Noise2D } from './Noise.js';
import { WORLD } from './Config.js';
import { smoothstep, lerp, clamp, rng3 } from './Random.js';
import { BIOMES } from './Biomes.js';
import { bayAt, bridgeAt, POND, LIGHTHOUSE } from './Bay.js';

const STEP = 3;            // trail table spacing (m)
const SW_LAMBDA = 135;     // switchback wavelength along the trail's axis (m)
const MASSIF_W = 380;
const OBS_L = 55;
const SHORTCUTS = false;    // shortcut splits off the main trail: removed from play, code kept
const SHORT_HALF = 1.5;
const GAP_H = 1.1;
export const GAP_W = 5;     // half the gap: 10 m lip to landing, about 24 mph to clear without a jump         // kicker / deck height above the levelled ground at a shortcut gap     // shortcut half-width: narrow, so the line has to be right            // obstacle slot spacing along a trail (m)      // lateral half-width of a massif / gorge

/**
 * The analytic world. Pure functions of (seed, x, z): terrain height, trails, forest density,
 * colour mood, species mix. Chunks, trees, collision and the player all query this one object,
 * so everything agrees without storing any world state.
 */
export class Field {
  constructor(seed, biomeId = 'forest') {
    this.seed = seed;
    this.biome = BIOMES[biomeId] || BIOMES.forest; this.bid = this.biome.id;
    this.nHill = new Noise2D(seed * 3 + 1);
    this.nDet = new Noise2D(seed * 3 + 2);
    this.nTrail = new Noise2D(seed * 3 + 3);
    this.nBasin = new Noise2D(seed * 5 + 4);
    this.nForest = new Noise2D(seed * 5 + 5);
    this.nColor = new Noise2D(seed * 5 + 6);
    this.nSpecies = new Noise2D(seed * 5 + 7);
    this.nMead = new Noise2D(seed * 5 + 9);
    this.tab = [new Map(), new Map()];
    this._sc = [{ c: 0, w: 0, P: 0, half: 1.5, dc: 0 }, { c: 0, w: 0, P: 0, half: 1.5, dc: 0 }];
    this._a0 = this._rawA(0);
    this._b0 = this._rawB(0);
    this._tmp = { h: 0, trailW: 0, d: 99 };
  }

  // ---- trails -----------------------------------------------------------------------------
  _rawA(z) { return 26 * this.nTrail.fbm(z / 380, 0.5, 3) + 7 * this.nTrail.noise(z / 70, 3.3); }
  _rawB(x) { return 26 * this.nTrail.fbm(x / 380, 9.5, 3) + 7 * this.nTrail.noise(x / 70, 7.1); }
  trailAx(z) { return this._cs(0, z).c; }      // trail A runs along +z at x = trailAx(z) (switchbacking on steep ground)
  trailBz(x) { return this._cs(1, x).c; }      // trail B runs along +x at z = trailBz(x)

  // ---- corridors: each trail owns a profile of massifs (+) and gorges (-) along its axis, a width
  // that breathes, and switchbacks wherever that profile is steep. Tables cached every STEP metres.
  _prof(which, u) {
    const L = 950, c = Math.floor(u / L);
    let p = 0;
    for (let j = c - 1; j <= c + 1; j++) {
      const r = rng3(j, 101 + which, 7, this.seed);
      const t = r(), r1 = r(), r2 = r(), r3 = r();
      const uc = (j + 0.15 + 0.7 * r1) * L;
      if (t < 0.4) { const w = 230 + 150 * r3; p += (80 + 100 * r2) * Math.exp(-(((u - uc) / w) ** 2)); }              // steep massif: climbs hard, drops fast
      else if (t < 0.58) { const w = 300 + 220 * r3; p += (70 + 90 * r2) * Math.exp(-(((u - uc) / w) ** 2)); }          // long, broad climb
      else if (t < 0.8) { const w = 120 + 80 * r3, A = 42 + 30 * r2, d = u - uc; p += A * (1.2 * Math.exp(-((d / (2.4 * w)) ** 2)) - 2.2 * Math.exp(-((d / w) ** 2))); }   // gorge: rim ridges either side of a deep cut
    }
    return p * this.biome.profScale * smoothstep(350, 800, Math.abs(u));
  }

  // ---- race sections: each leg is a string of set pieces (tight singletrack, an open sprint, a descent with a jump line,
  // creek crossings, a roller train) with breathers between, so the ride has a rhythm of tension and release
  _sections() {
    if (this._secs) return this._secs;
    const B = this.biome, r = rng3(17, 409, 3, this.seed), END = (this.raceLen || 4023.35);
    const splits = SHORTCUTS && !(B.rail || B.coast);         // risky shortcuts (switched off: they played badly)
    const kinds = (B.rail || B.coast ? ['single', 'sprint'] : B.roadHalf ? ['single', 'sprint', 'descent', 'split'] : ['single', 'sprint', 'descent', 'creek', 'rollers', 'split']).filter((k) => splits || k !== 'split');
    const out = []; let u = 170, bag = [], last = '';
    const SPL = (u0) => ({ kind: 'split', u0, u1: u0 + 128, side: r() < 0.5 ? -1 : 1, A: B.roadHalf ? 30 : 34, gap: 0.5 + 0.08 * (r() - 0.5) });
    while (u < END - 760) {
      if (!bag.length) { bag = kinds.slice().sort(() => r() - 0.5); if (bag[0] === last && bag.length > 1) bag.push(bag.shift()); }
      const kind = bag.shift(), len = kind === 'split' ? 128 : kind === 'descent' ? 300 + 60 * r() : kind === 'sprint' ? 300 + 120 * r() : 360 + 160 * r();
      if (kind === 'descent') u += 150;                       // room for the climb up to the drop
      out.push(kind === 'split' ? SPL(u) : { kind, u0: u, u1: u + len }); last = kind; u += len + 120 + 90 * r();
    }
    if (out.length && out[out.length - 1].kind === 'sprint') { const prev = out.length > 1 ? out[out.length - 2].kind : ''; out[out.length - 1].kind = kinds.find((q) => q !== 'sprint' && q !== 'descent' && q !== 'split' && q !== prev) || 'single'; }   // no sprint straight into the sprint finish
    // every leg gets at least one shortcut: on short legs, a split goes in the gap before the finish sprint (or replaces a set piece)
    if (splits && !out.some((s) => s.kind === 'split')) {
      const lastU = out.length ? out[out.length - 1].u1 : 0;
      if (END - 340 - lastU > 128 + 160) out.push(SPL(lastU + 80 + 0.5 * (END - 340 - lastU - 128 - 160)));
      else if (out.length) { const i = out.length - 1, s0 = out[i]; out[i] = SPL(s0.u0); }
    }
    out.push({ kind: 'sprint', u0: END - 340, u1: END + 60, final: true });   // every leg ends in a sprint to the line
    return (this._secs = out);
  }
  /** the set piece at u on the race course: { kind, k: 0..1 blend (soft edges), s: section or null } */
  section(u, out = {}) {
    out.kind = 'flow'; out.k = 0; out.s = null;
    if (!this.race) return out;
    for (const s of this._sections()) if (u > s.u0 - 40 && u < s.u1 + 40) {
      out.kind = s.kind; out.s = s; out.k = smoothstep(s.u0 - 40, s.u0 + 20, u) * (1 - smoothstep(s.u1 - 20, s.u1 + 40, u)); break;
    }
    return out;
  }
  /** shortcut splits: the main line swings wide round a detour; the shortcut holds the straight line and crosses a gap */
  _detour(u) {
    if (!this.race) return 0;
    for (const s of this._sections()) if (s.kind === 'split' && u > s.u0 && u < s.u1) { const q = Math.sin(Math.PI * (u - s.u0) / (s.u1 - s.u0)); return s.side * s.A * q * q; }
    return 0;
  }
  /** the split section covering u, or null */
  splitAt(u) {
    if (!this.race) return null;
    for (const s of this._sections()) if (s.kind === 'split' && u > s.u0 && u < s.u1) return s;
    return null;
  }
  /** shortcut centreline x at u (only meaningful inside a split): leaves the trail, then runs dead straight across the inside of the detour */
  shortX(u) {
    const base = this._cs(0, u).c - this._detour(u), s = this.splitAt(u); if (!s) return base;
    if (s._x0 == null) { s._x0 = this._cs(0, s.u0 + 26).c - this._detour(s.u0 + 26); s._x1 = this._cs(0, s.u1 - 26).c - this._detour(s.u1 - 26); }
    const t = (u - (s.u0 + 26)) / (s.u1 - s.u0 - 52), chord = s._x0 + (s._x1 - s._x0) * t;
    return lerp(base, chord, smoothstep(s.u0, s.u0 + 26, u) * (1 - smoothstep(s.u1 - 26, s.u1, u)));
  }
  /** where the gap is on a split's shortcut: centre u */
  gapU(s) { return s.u0 + (s.u1 - s.u0) * s.gap; }
  /** the gap's profile along the shortcut, s = u - gap centre: kicker, a 9 m trench, a long landing ramp */
  _gapH(s) {
    const H = GAP_H;
    const G = GAP_W;
    if (s < -G - 5 || s > G + 11.5) return 0;
    if (s < -G) return H * Math.pow((s + G + 5) / 5, 1.5);           // kicker: concave, steepest at the lip
    if (s < G) { const w = Math.min(s + G, G - s); return lerp(H, -2.4, smoothstep(0, 0.7, w)); }   // the trench
    return H * Math.pow(1 - (s - G) / 11.5, 1.3);                    // landing ramp
  }
  /** over a shortcut gap: the height of its deck (take-off and landing level), else -Infinity */
  gapDeck(u) {
    const s = this.splitAt(u); if (!s) return -Infinity;
    const q = u - this.gapU(s); if (q < -GAP_W - 0.5 || q > GAP_W + 0.5) return -Infinity;
    return this._gapT0(s) + GAP_H;
  }
  /** the gap sits on levelled ground (a kicker on a downslope would not throw you anywhere) */
  _gapT0(sp) { if (sp._T0 == null) { const g = this.gapU(sp), x = this.shortX(g); sp._T0 = Math.max(this.low(x, g), WORLD.waterLevel + 0.85); } return sp._T0; }
  /** a rider on the shortcut at (x,z)? returns the split, else null. Within the shortcut's width plus a small margin */
  onShort(x, z, margin = 1.2) {
    const s = this.splitAt(z); if (!s) return null;
    const dS = Math.abs(x - this.shortX(z)), dM = Math.abs(x - this._cs(0, z).c);
    return dS < dM && dS < SHORT_HALF + margin ? s : null;
  }
  /** the race line under the rider: the main trail, or the shortcut when they are on it. Same shape as corridorAt */
  lineAt(branch, u, out = {}) {
    this.corridorAt(0, u, out);
    if (!branch || !this.splitAt(u)) return out;
    const e = 1.5, x0 = this.shortX(u - e), x1 = this.shortX(u + e), dc = (x1 - x0) / (2 * e), n = Math.sqrt(1 + dc * dc);
    out.x = this.shortX(u); out.tx = dc / n; out.tz = 1 / n; out.ds = n; out.half = SHORT_HALF;
    return out;
  }

  _gen(which, k) {
    const a = this._gen0(which, k);
    if (!this.race || which !== 0) return a;
    const u = k * STEP, sec = this.section(u, this._so || (this._so = {})), road = !!this.biome.roadHalf;
    { const D = this._detour(u); if (D) { a[1] += D; a[4] = Math.max(a[4], 0.6); } }   // amp > 0.5 keeps random jumps and obstacles off the detour
    if (sec.kind === 'single') { a[3] *= lerp(1, road ? 0.84 : 0.82, sec.k); a[1] += sec.k * (3.6 * Math.sin(u / 15) + 1.4 * Math.sin(u / 10 + 1)); }
    else if (sec.kind === 'sprint') a[3] *= lerp(1, road ? 1.25 : 1.5, sec.k);
    else if (sec.kind === 'descent') a[3] *= lerp(1, 1.35, sec.k);
    else if (sec.kind === 'rollers') a[3] *= lerp(1, 1.15, sec.k);
    for (const s of this._sections()) if (s.kind === 'descent' && u > s.u0 - 320 && u < s.u1) a[2] += 20 * (smoothstep(s.u0 - 300, s.u0, u) - smoothstep(s.u0 + 20, s.u1 - 10, u));   // climb to a crest, then drop
    return a;
  }

  _gen0(which, k) {
    const u = k * STEP;
    const wander = which ? this._rawB(u) - this._b0 : this._rawA(u) - this._a0;
    const P = this._prof(which, u);
    const dP = (this._prof(which, u + 6) - this._prof(which, u - 6)) / 12;
    const amp = 44 * (this.race && which === 0 ? 0.2 : 1) * smoothstep(0.09, 0.2, Math.abs(dP));   // race course: sweeping bends you can hold at speed, not hairpins
    const sw = amp * Math.sin((u * 2 * Math.PI) / SW_LAMBDA + which * 1.7);
    let half = 1.5 * clamp(1.12 + 0.75 * this.nTrail.noise(u / 85, 11.7 + which * 5.3), 0.5, 2.1) * this.biome.halfMul * (this.race && which === 0 ? 1.3 : 1);
    if (this.biome.roadHalf) half = this.biome.roadHalf * (1 + 0.05 * this.nTrail.noise(u / 85, 11.7 + which * 5.3));
    if (this.biome.rail) {    // East Bay Bike Path: an old rail bed, long straights and gentle curves; no cross trail
      if (which === 1) return [9000, 9000, 0, half, 0];
      const w = 230 * Math.sin(u / 5200) + 70 * Math.sin(u / 1700 + 0.7) + 12 * this.nTrail.noise(u / 400, 4.4)
        + 14 * Math.sin(u / 55 + 0.4) + 9 * Math.sin(u / 26 + 1.3) + 5 * Math.sin(u / 17 + 2.2);   // plus winding bends: sweeping S-curves you have to ride, not a ruler-straight rail bed
      return [w, w, 0, half, 0];
    }
    if (this.biome.coast) {   // the coast road hugs the shore; the cross trail is parked far inland
      if (which === 1) return [6000, 6000, 0, half, 0];
      const w = 0.9 * wander + 14 * (this.nTrail.fbm(u / 140, 20.5, 2) - this.nTrail.fbm(0, 20.5, 2));
      return [w, w, 0, half, 0];
    }
    return [wander, wander + sw, P, half, amp];
  }

  _amp(which, u) {
    const tab = this.tab[which], k = Math.round(u / STEP);
    let a = tab.get(k); if (!a) { a = this._gen(which, k); tab.set(k, a); }
    return a[4];
  }

  /** bike-park features on straight, gentle sections: tabletops (kicker, flat top, landing) and roller trains. Symmetric, so rideable both ways. */
  _jump(which, u) {
    if (this.race && which === 0) {
      const sec = this.section(u, this._sj || (this._sj = {}));
      if (sec.kind === 'descent' && sec.k > 0.5) {            // jump line: a tabletop every 62 m down the hill
        const q = u - sec.s.u0 - 50; if (q < -12 || u > sec.s.u1 - 30) return 0;
        const a = Math.abs(q - Math.round(q / 62) * 62) - 2;
        return a < 0 ? 1.05 : a < 4.8 ? 1.05 * Math.pow(1 - a / 4.8, 1.8) : 0;
      }
      if (sec.kind === 'rollers') return 0.5 * sec.k * (0.5 - 0.5 * Math.cos((2 * Math.PI * (u - sec.s.u0)) / 13));   // a pump-track roller train
      if (sec.kind !== 'flow') return 0;
    }
    const L = 120, j = Math.floor(u / L);
    const r = rng3(j, 211 + which, 3, this.seed);
    if (this.biome.jumps === false || r() > 0.75) return 0;
    const uc = (j + 0.2 + 0.6 * r()) * L, t = r(), r3 = r(), r4 = r();
    if (Math.abs(uc) < 70 || this._amp(which, uc) > 0.5) return 0;
    const d = u - uc;
    if (t < 0.55) {                                            // tabletop
      const H = 0.9 + 0.8 * r3, Lt = 3.5 + 2.5 * r4, Lr = 4.8, a = Math.abs(d) - Lt / 2;
      if (a < 0) return H;
      if (a < Lr) return H * Math.pow(1 - a / Lr, 1.8);
      return 0;
    }
    const Hh = 0.6 + 0.5 * r3;                                 // roller train: three rounded humps, 7 m apart
    let h = 0;
    for (let i = -1; i <= 1; i++) { const q = d - i * 7; if (Math.abs(q) < 3.5) h = Math.max(h, Hh * (0.5 + 0.5 * Math.cos((Math.PI * q) / 3.5))); }
    return h;
  }

  // ---- things on the trail: obstacles that must be jumped, supplies and coins ---------------------
  /** obstacles whose centre lies in the chunk square: { x, z, tx, tz, half, kind: 'log' | 'rock', n, size } */
  /** one obstacle slot per 55 m cell of a corridor: kicker, line-choice boulder gap, creek, mud, falling tree or rolling boulder */
  _slot(which, j) {
    const m = this._slots || (this._slots = new Map()), key = which * 1e7 + j;
    if (m.has(key)) return m.get(key);
    let out = null;
    const r = rng3(j, 311 + which, 5, this.seed);
    const sk = this.race && which === 0 ? this.section((j + 0.5) * OBS_L, {}) : null, skind = sk && sk.k > 0.5 ? sk.kind : 'flow';
    if (skind === 'sprint' || skind === 'rollers' || skind === 'descent' || skind === 'split' || (skind === 'creek' && j % 2)) { m.set(key, null); return null; }
    if (!this.biome.noObstacles && (r() < 0.78 || skind === 'creek')) {
      const uc = (j + 0.25 + 0.5 * r()) * OBS_L, kr = r(), a = r(), b = r();
      const road = !!this.biome.roadHalf;
      const table = road ? (this.race ? [['kicker', 0.5], ['gap', 0.5]] : [['kicker', 0.36], ['gap', 0.36], ['boulder', 0.28]])   // no rolling rocks in track mode, anywhere
        : [['kicker', 0.33], ['gap', 0.2], ['creek', 0.16], ['mud', 0.15], ['tree', 0.16]];   // no rockfall in the forest (rolling rocks only on the canyon and coast roads)
      let kind = table[0][0], acc = 0;
      for (const [k, w] of table) { acc += w; if (kr < acc) { kind = k; break; } }
      if (skind === 'creek') kind = kr < 0.6 ? 'creek' : 'mud';
      const ok = Math.abs(uc) > 90 && this._amp(which, uc) < 0.5 && this._amp(which, uc - 12) < 0.5 && this._amp(which, uc + 12) < 0.5
        && this._jump(which, uc) < 0.01 && this._jump(which, uc - 9) < 0.01 && this._jump(which, uc + 9) < 0.01;
      if (ok) {
        const c = this.corridorAt(which, uc, {});
        const base = this.low(c.x, c.z);
        if (base > WORLD.waterLevel + (kind === 'creek' ? 3.2 : 0.8)) out = { which, j, uc, kind, a, b, id: `o${which}:${j}`, x: c.x, z: c.z, tx: c.tx, tz: c.tz, half: c.half };
      }
    }
    m.set(key, out);
    return out;
  }

  /** extra trail height from a kicker (ramp up, log on the crest, ramp down: rideable both ways) or a creek trench */
  _feat(which, u, d) {
    const s = this._slot(which, Math.floor(u / OBS_L));
    if (!s) return 0;
    const du = Math.abs(u - s.uc);
    if (s.kind === 'kicker') {
      if (du > 4.9 || d > 2.8) return 0;
      const H = 1.0 + 0.45 * s.a, t = clamp(1 - (du - 0.5) / 4.3, 0, 1);
      let h = du < 0.5 ? H : H * Math.pow(t, 1.7);               // concave ramp: steepest right at the lip
      if (du < 0.45) h += 0.22 * Math.cos((du / 0.45) * Math.PI * 0.5);
      return h * (1 - smoothstep(1.6, 2.8, d));
    }
    if (s.kind === 'creek') {
      if (du > 4.2 || d > 9) return 0;
      const w = 1 - smoothstep(5.5, 9, d);
      return -1.5 * smoothstep(2.8, 1.7, du) * w;
    }
    if (s.kind === 'mud') return du < 6 && d < 5 ? -0.07 * (1 - smoothstep(0.6, 1, (du / 6) ** 2)) * (1 - smoothstep(3, 5, d)) : 0;
    return 0;
  }

  /** 0..1 wet mud on the trail */
  mudAt(x, z) {
    {
      const nc = this.nearestCorridor(x, z);
      const s = this._slot(nc.which, Math.floor(nc.u / OBS_L));
      if (!s || (s.kind !== 'mud' && s.kind !== 'creek')) return 0;
      const du = Math.abs(nc.u - s.uc) / Math.sqrt(1 + 0), lat = nc.dist;
      if (s.kind === 'creek') return du < 3.4 && lat < 7 ? 0.75 * smoothstep(3.4, 2.4, du) : 0;
      const e = (du / 6) ** 2 + (lat / (s.half + 2)) ** 2 + 0.22 * this.nDet.noise(x / 1.7, z / 1.7);
      return 1 - smoothstep(0.65, 1.0, e);
    }
  }

  /** obstacle slots whose centre lies in the chunk square */
  obstaclesIn(x0, z0, S) {
    const out = [];
    for (let which = 0; which < 2; which++) {
      const a = (which ? x0 : z0) - 10, b = (which ? x0 : z0) + S + 10;
      for (let j = Math.floor(a / OBS_L); j <= Math.floor(b / OBS_L); j++) {
        const s = this._slot(which, j);
        if (!s || s.x < x0 || s.x >= x0 + S || s.z < z0 || s.z >= z0 + S) continue;
        out.push(s);
      }
    }
    return out;
  }

  /** collectables in the chunk square: coin runs beside the road, plus water / battery / food on it */
  pickupsIn(x0, z0, S) {
    if (this.race) return [];   // track mode: no coins, no energy cells - just the race
    const out = [], c = {};
    const inside = (x, z) => x >= x0 && x < x0 + S && z >= z0 && z < z0 + S;
    for (let which = 0; which < 2; which++) {
      const a = (which ? x0 : z0) - 40, b = (which ? x0 : z0) + S + 40;
      // coin runs beside the road: lean over to snatch them
      const L = 70;
      for (let j = Math.floor(a / L); j <= Math.floor(b / L); j++) {
        const r = rng3(j, 411 + which, 9, this.seed);
        if (r() > 0.75) continue;
        const uc = (j + 0.1 + 0.5 * r()) * L, side = r() < 0.5 ? -1 : 1, n = 6 + Math.floor(r() * 5);
        if (Math.abs(uc) < 40) continue;
        for (let i = 0; i < n; i++) {
          this.corridorAt(which, uc + i * 2.6, c);
          const off = side * (c.half * 0.8 + 1.0);
          const x = c.x - c.tz * off, z = c.z + c.tx * off;
          if (!inside(x, z)) continue;
          const h = this.height(x, z);
          if (h < WORLD.waterLevel + 0.2) continue;
          out.push({ id: `c${which}:${j}:${i}`, kind: 'coin', x, z, y: h + 0.85 });
        }
      }
      // supplies: sit on the road itself, so you have to ride through them
      const L2 = this.race ? 34 : 95;
      for (let j = Math.floor(a / L2); j <= Math.floor(b / L2); j++) {
        const r = rng3(j, 511 + which, 13, this.seed);
        if (r() > 0.9) continue;
        const uc = (j + 0.2 + 0.6 * r()) * L2, lat = (r() - 0.5) * (this.race ? 1.3 : 0.7);
        if (Math.abs(uc) < 60) continue;
        this.corridorAt(which, uc, c);
        const off = lat * c.half, x = c.x - c.tz * off, z = c.z + c.tx * off;
        if (!inside(x, z)) continue;
        const h = this.height(x, z);
        if (h < WORLD.waterLevel + 0.4) continue;
        out.push({ id: `s${which}:${j}`, kind: 'battery', x, z, y: h + 1.0 });
      }
    }
    return out;
  }

  /** nearest corridor to (x,z): { which, u axis coord, dist perpendicular metres } */
  nearestCorridor(x, z) {
    const sa = this._cs(0, z), da = Math.abs(x - sa.c) / Math.sqrt(1 + sa.dc * sa.dc);
    const sb = this._cs(1, x), db = Math.abs(z - sb.c) / Math.sqrt(1 + sb.dc * sb.dc);
    return da <= db ? { which: 0, u: z, dist: da } : { which: 1, u: x, dist: db };
  }
  /** centreline point and tangent (unit, towards +u) of a corridor at u */
  corridorAt(which, u, out = {}) {
    const s = this._cs(which, u), n = Math.sqrt(1 + s.dc * s.dc);
    if (which === 0) { out.x = s.c; out.z = u; out.tx = s.dc / n; out.tz = 1 / n; }
    else { out.x = u; out.z = s.c; out.tx = 1 / n; out.tz = s.dc / n; }
    out.ds = n; out.half = s.half;
    return out;
  }

  /** corridor sample at axis coordinate u into scratch {c centre, w wander, P profile, half width, dc slope} */
  _cs(which, u) {
    const tab = this.tab[which], k = Math.floor(u / STEP), f = u / STEP - k;
    let a = tab.get(k), b = tab.get(k + 1);
    if (!a) { a = this._gen(which, k); tab.set(k, a); }
    if (!b) { b = this._gen(which, k + 1); tab.set(k + 1, b); }
    const o = this._sc[which];
    o.w = a[0] + (b[0] - a[0]) * f; o.c = a[1] + (b[1] - a[1]) * f; o.P = a[2] + (b[2] - a[2]) * f;
    o.half = a[3] + (b[3] - a[3]) * f; o.dc = (b[1] - a[1]) / STEP;
    return o;
  }

  /** signed large-scale elevation offset: massifs rise, gorges cut */
  macro(x, z) {
    let m = 0;
    let s = this._cs(0, z), l = (x - s.w) / MASSIF_W;
    if (l < 2.6 && l > -2.6 && s.P !== 0) m += s.P * Math.exp(-l * l);
    s = this._cs(1, x); l = (z - s.w) / MASSIF_W;
    if (l < 2.6 && l > -2.6 && s.P !== 0) m += s.P * Math.exp(-l * l);
    return m;
  }

  /** 0..1 how bare and stony the ground is (altitude + patchy outcrops); callers add slope */
  rockBase(x, z) {
    if (this.biome.rail) return 0.03;
    if (this.bid === 'canyon') return clamp(0.25 + 0.6 * Math.max(0, this.nDet.noise(x / 40 + 20, z / 40)), 0, 1);
    if (this.bid === 'coast') return clamp(0.05 + 0.5 * Math.max(0, this.nDet.noise(x / 40 + 20, z / 40)) + 0.5 * smoothstep(120, 400, x - this.coastX(z)), 0, 1);
    const m = this.macro(x, z);
    return clamp(smoothstep(28, 95, m) * 0.8 + 0.5 * Math.max(0, this.nDet.noise(x / 52 + 20, z / 52)) * smoothstep(5, 40, Math.abs(m)), 0, 1);
  }

  // ---- open meadows: treeless rolling fields, away from the mountains --------------------------
  /** 0..1 how much open undulating field this spot is */
  meadow(x, z, M) {
    if (this.biome.rail) {   // lawns in the parks and house lots, and salt-marsh grass along the shore
      const w = bayAt(z, this._bo3 || (this._bo3 = { w: {} })).w, lat = Math.abs(this._cs(0, z).c - x), h = this._bayH(x, z);
      const marsh = h < WORLD.waterLevel + 0.85 && h > WORLD.waterLevel + 0.05 ? 1 : 0;
      return clamp(Math.max(w.park * (lat > 8 ? 0.95 : 0), w.town * (lat > 19 && lat < 64 ? 1 : 0), marsh), 0, 1);
    }
    if (!this.biome.meadows) return 0;
    const n = this.nMead.fbm(x / 560 + 33, z / 560 - 17, 2);
    let m = smoothstep(0.06, 0.2, n);
    if (m <= 0) return 0;
    if (M === undefined) M = this.macro(x, z);
    m *= (1 - smoothstep(16, 42, Math.abs(M))) * smoothstep(100, 220, Math.hypot(x, z));
    return m;
  }
  /** gentle whoops and swells, rideable in any direction */
  roll(x, z) {
    return 2.3 * this.nHill.noise(x / 46 + 7, z / 46) + 0.9 * this.nHill.noise(x / 21, z / 21 + 9) + 2.6 * this.nHill.noise(x / 140 + 60, z / 140);
  }

  // ---- terrain ------------------------------------------------------------------------------
  hills(x, z) {
    const a = this.nHill.fbm(x / 300, z / 300, 3) * 0.72 + (this.nHill.ridged(x / 150 + 50, z / 150, 3) - 0.45) * 0.34;
    return a * WORLD.hillAmplitude * 1.15;
  }

  basin(x, z) { return this.nBasin.fbm(x / 170 + 100, z / 170 - 40, 2); }

  /** Smooth large-scale height incl. ponds, no micro detail. */
  coastX(z) { return this._cs(0, z).c - 14; }

  /** shoreline terrain: sea floor, 12 m cliffs or gentle beaches, rising to hills and mountains inland */
  _coastH(x, z) {
    const d = x - this.coastX(z);
    const floor = -4.6 + 0.08 * Math.max(d, -170);
    const hl = this.hills(x, z);
    const top = 9 + 0.5 * hl + 90 * smoothstep(110, 650, d) * (0.55 + 0.9 * Math.abs(this.nHill.noise(x / 500 + 3, z / 500)));
    const beach = smoothstep(0.38, 0.56, this.nMead.noise(z / 330 + 9, 4.5));
    const tt = lerp(smoothstep(-3, 8, d), smoothstep(2, 75, d), beach);
    return lerp(floor, top, tt);
  }

  /** Barrington / East Bay: low coastal land, the bay on the right heading south, coves, marsh, Brickyard Pond */
  _bayH(x, z) {
    const WL = WORLD.waterLevel, pX = this._cs(0, z).c, lat = pX - x;   // lat > 0: right of the path riding south (bay side)
    const b = bayAt(z, this._bo || (this._bo = { w: {} }));
    let h = 0.7 + 1.9 * this.nHill.fbm(x / 420, z / 420, 2) + 0.5 * this.nHill.noise(x / 90 + 3, z / 90);
    h = Math.max(h, -0.5) + 0.45 * (1 - smoothstep(3, 12, Math.abs(lat)));        // the rail bed sits a little proud
    const D = lat > 0 ? b.R : b.L;
    if (D < 1999) {
      const wig = D > 0 ? 18 * this.nMead.noise(z / 240 + (lat > 0 ? 0 : 50), 2.2) * Math.min(1, D / 40) : 0;
      const e = Math.abs(lat) - (D + wig);
      if (e > -32) {
        const marsh = WL + 0.32 + 0.15 * this.nDet.noise(x / 9, z / 9);
        h = e < 0 ? lerp(h, marsh, smoothstep(-32, 0, e)) : lerp(marsh, WL - 2.2 - Math.min(e, 400) * 0.012, smoothstep(0, 20, e));
      }
    }
    const pe = ((z - POND.u) / POND.au) ** 2 + ((lat - POND.lat) / POND.al) ** 2;
    if (pe < 1.6) h = lerp(h, WL - 2.4, smoothstep(1.3, 0.8, pe + 0.1 * this.nDet.noise(x / 30, z / 30)));
    const ld = Math.hypot(z - LIGHTHOUSE.u, lat - LIGHTHOUSE.lat);
    if (ld < 42) h = Math.max(h, WL + 1.9 * smoothstep(40, 16, ld) + 0.3 * this.nDet.noise(x / 4, z / 4));
    return h;
  }

  low(x, z) {
    if (this.biome.rail) return this._bayH(x, z);
    if (this.biome.coast) return this._coastH(x, z);
    const M = this.macro(x, z);
    let h = this.hills(x, z);
    const fade = smoothstep(60, 150, Math.hypot(x, z)) * (1 - smoothstep(6, 22, Math.abs(M)));   // no ponds on slopes
    const b = this.basin(x, z);
    const tw = smoothstep(-0.10, -0.38, b) * fade;
    h = lerp(h, WORLD.waterLevel + 1.1, tw);
    h -= smoothstep(-0.28, -0.44, b) * fade * 4.2;
    h += M;
    if (this.biome.terrace) h += 38 * smoothstep(0.06, 0.3, this.nMead.fbm(x / 420 + 5, z / 420 - 9, 2)) * smoothstep(90, 260, Math.hypot(x, z));
    const md = this.meadow(x, z, M) * (1 - tw);
    if (md > 0) h = lerp(h, h * 0.5 + 1.4 + this.roll(x, z), md);   // flatten the hills into long rolling swells
    if (M < 0) {   // gorge floors settle just above the water table: creek bed with puddles, not a lake
      const fl = WORLD.waterLevel + 0.6, k = 3, sm = 0.5 * (h + fl + Math.sqrt((h - fl) * (h - fl) + k * k));
      h = lerp(h, sm, smoothstep(0, -5, M));
    }
    return h;
  }

  detail(x, z) {
    if (this.biome.rail) return 0.45 * this.nDet.fbm(x / 30, z / 30, 2);
    const m = Math.abs(this.macro(x, z)), rough = Math.min(2.2, m / 45);
    return (2.0 + 1.2 * rough) * this.nDet.fbm(x / 34, z / 34, 3) + 0.32 * this.nDet.noise(x / 6.5, z / 6.5) + rough * 2.6 * (this.nDet.ridged(x / 21, z / 21 + 40, 2) - 0.45);
  }

  /** distance to nearest trail and the trail's target height there (only if close) */
  _trail(x, z, out) {
    const sa = this._cs(0, z);
    const cxA = sa.c, dA = (Math.abs(x - cxA) / Math.sqrt(1 + sa.dc * sa.dc)) * (WORLD.trailWidth / sa.half);   // perpendicular, width-normalised
    const hA = sa.half;
    const sb = this._cs(1, x);
    const czB = sb.c, dB = (Math.abs(z - czB) / Math.sqrt(1 + sb.dc * sb.dc)) * (WORLD.trailWidth / sb.half);
    let d, cx, cz, jw, ju;
    if (dA <= dB) { d = dA; cx = cxA; cz = z; jw = 0; ju = z; out.sd = x < cxA ? -d : d; out.half = hA; } else { d = dB; cx = x; cz = czB; jw = 1; ju = x; out.sd = z < czB ? -d : d; out.half = sb.half; }
    // race shortcut: a narrow third line through the inside of a detour, with a gap to clear
    const sp = this.race ? this.splitAt(z) : null;
    if (sp) {
      const xs = this.shortX(z), dS = Math.abs(x - xs) * (WORLD.trailWidth / SHORT_HALF);
      if (dS < d) {
        out.d = dS; out.sd = x < xs ? -dS : dS; out.half = SHORT_HALF;
        const g = this._gapH(z - this.gapU(sp)), w = g < 0 ? 1 - smoothstep(2.6, 3.6, dS) : 1 - smoothstep(1.0, 1.9, dS);   // the trench runs wider than the kicker: no riding round it
        out.jump = g * w;
        const q = z - this.gapU(sp), lv = smoothstep(-44, -13, q) * (1 - smoothstep(17, 40, q));
        out.target = dS < WORLD.trailWidth * 3.4 ? lerp(Math.max(this.low(xs, z), WORLD.waterLevel + 0.85), this._gapT0(sp), lv) : NaN;
        return;
      }
    }
    out.d = d;
    out.jump = d < 2.4 ? this._jump(jw, ju) * (1 - smoothstep(1.2, 2.2, d)) : 0;
    if (d < 9) out.jump += this._feat(jw, ju, d);
    if (d < WORLD.trailWidth * 3.4) {
      out.target = Math.max(this.low(cx, cz), WORLD.waterLevel + 0.85);
      if (this.biome.rail) { const k = bridgeAt(cz); if (k > 0) out.target = lerp(out.target, WORLD.waterLevel + 2.7, k); }   // bridge deck height
    } else out.target = NaN;
  }

  /** Fills out = {h, trailW, d}. trailW in [0,1]: 1 = packed dirt. */
  sampleFull(x, z, out) {
    const t = this._tmpT || (this._tmpT = { d: 99, target: NaN, jump: 0 });
    this._trail(x, z, t);
    const tw = t.d < WORLD.trailWidth * 3.4 ? smoothstep(WORLD.trailWidth * 3.2, WORLD.trailWidth * 0.9, t.d) : 0;
    let lo = this.low(x, z);
    if (this.biome.terrace) { const S = 10 + 4 * this.nHill.noise(x / 500, z / 500), tq = lo / S, tk = Math.floor(tq); lo = lerp(lo, (tk + smoothstep(0.45, 0.95, tq - tk)) * S, 0.92 * (1 - tw)); }
    let h = lo + this.detail(x, z) * (1 - tw * 0.85) * (1 - 0.75 * this.meadow(x, z)) * (this.biome.roadHalf ? 0.5 : 1);
    if (tw > 0) h = lerp(h, t.target - 0.06 * smoothstep(WORLD.trailWidth * 1.4, 0, t.d), tw);
    out.h = h + t.jump; out.jump = t.jump;
    out.trailW = t.d < WORLD.trailWidth * 2.2 ? smoothstep(WORLD.trailWidth * 2.2, WORLD.trailWidth * 0.8, t.d) : 0;
    out.d = t.d; out.sd = t.sd; out.half = t.half;
    return out;
  }

  height(x, z) { return this.sampleFull(x, z, this._tmp).h; }

  slope(x, z) {
    const e = 1.2;
    const dx = (this.height(x + e, z) - this.height(x - e, z)) / (2 * e);
    const dz = (this.height(x, z + e) - this.height(x, z - e)) / (2 * e);
    return Math.hypot(dx, dz);
  }

  trailDistance(x, z) {
    const t = this._tmpT || (this._tmpT = { d: 99, target: NaN });
    this._trail(x, z, t);
    return t.d;
  }

  // ---- ecology ------------------------------------------------------------------------------
  /** 0..1 forest density (clearings where low) */
  forestDensity(x, z) {
    const bid = this.bid;
    if (this.biome.rail) {
      const w = bayAt(z, this._bo2 || (this._bo2 = { w: {} })).w, lat = Math.abs(this._cs(0, z).c - x);
      const d = w.woods * 0.92 + w.town * (lat < 17 || lat > 66 ? 0.6 : 0.04) + w.park * 0.24 + w.shore * 0.12 * (lat < 14 ? 2.5 : 1) + w.marsh * 0.04 + w.causeway * 0.08 + w.pond * 0.55;
      return clamp(d * (0.75 + 0.6 * this.nForest.fbm(x / 110, z / 110, 2)), 0, 1);
    }
    if (bid === 'redwood') return clamp(0.98 + 0.7 * this.nForest.fbm(x / 140, z / 140, 3), 0.25, 1);
    if (bid === 'canyon') return clamp(0.22 + 0.55 * this.nForest.fbm(x / 90, z / 90, 3), 0, 0.5) * (1 - 0.8 * smoothstep(0.2, 0.7, this.rockBase(x, z)));
    if (bid === 'coast') { const d = x - this.coastX(z); return clamp(0.24 + 0.6 * this.nForest.fbm(x / 110, z / 110, 3), 0, 0.55) * smoothstep(8, 20, d); }
    const d = clamp(0.78 + 1.1 * this.nForest.fbm(x / 120, z / 120, 3), 0, 1);
    const m = this.macro(x, z);
    const dd = m > 70 ? d * (1 - smoothstep(70, 125, m) * 0.92) : d;   // treeline
    return dd * (1 - 0.97 * this.meadow(x, z, m));
  }

  /** autumn ramp coordinate, ~0 red ... ~0.8 yellow. Patches of ~100 m. */
  colorMood(x, z) {
    return clamp(0.56 + 1.0 * this.nColor.fbm(x / 95 + 7, z / 95, 3), 0, 1);
  }

  /** Species weights are chosen by two low-frequency fields (moisture, elevation-ish). */
  speciesField(x, z) {
    return {
      a: this.nSpecies.fbm(x / 130, z / 130, 2),
      b: this.nSpecies.fbm(x / 70 + 300, z / 70 - 120, 2),
    };
  }
}
