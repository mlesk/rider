import * as THREE from 'three';
import { WORLD } from './Config.js';
import { TRICKS } from './Player.js';
import { GAP_W } from './Field.js';

const PACE = {
  Yellow: { f: 1.06, a: 0.05, T: 47, ph: 0.3, lo: 14, hi: 17.4, hunter: 1, lead: 15.65 },   // the leader rides a steady 35 mph whatever you do: to pass, match it or beat it
  Blue: { f: 1.01, a: 0.06, T: 63, ph: 2.1, lo: 13, hi: 16.4, hunter: 1 },
  Green: { f: 0.96, a: 0.10, T: 55, ph: 4.0, lo: 12, hi: 16.0 },
  Red: { f: 0.9, a: 0.10, T: 80, ph: 1.2, lo: 11, hi: 15.4 },
};
// ten more riders to fill out the pack: a few more hunters up front, plenty of back-and-forth riders in the middle
const MORE = [
  ['Orange', 0xf08a24, 0x202022, 1.05, 0.07, 52, 0.5, 1], ['Purple', 0x8e4ad8, 0xf0f0f0, 1.03, 0.08, 66, 1.7, 1], ['Teal', 0x14b8a6, 0x1a1a1c, 1.02, 0.09, 58, 3.3, 0],
  ['Pink', 0xff6fa8, 0x2c2c30, 1.0, 0.1, 49, 5.0, 0], ['White', 0xf4f4f0, 0xd04030, 0.99, 0.1, 71, 2.4, 0], ['Black', 0x26262b, 0xffb02e, 1.04, 0.07, 61, 4.4, 1],
  ['Cyan', 0x38c8f0, 0x202022, 0.98, 0.11, 57, 0.9, 0], ['Lime', 0xa6d12f, 0x18181a, 1.01, 0.09, 64, 3.9, 0], ['Brown', 0x8a5a34, 0xe8e0d0, 0.96, 0.1, 75, 1.1, 0], ['Silver', 0xb7bcc4, 0x2a2a2d, 0.99, 0.08, 54, 5.6, 0],
];
for (const [n, , , f, a, T, ph, h] of MORE) PACE[n] = { f, a, T, ph, lo: 11 + 4 * f - 3.4, hi: 11.5 + 5.2 * f, hunter: h };
const ST_N = 150, ST_GAP = 0.9144, BUF0 = 1.524;   // studs every 6 ft, small; a 5 ft free buffer outside the trail edge
const smoothstep = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const smooth01 = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
export const RACE_MILES = 1;   // short legs for now, to make testing quicker (was 2.5)
export const TOUR_LEGS = 5;    // five legs make a tour: points carry across, and the last leg ends on a podium
// set pieces along a leg: what the banner says, and how the pack's pace shifts through each one
const SEC = {
  single: { name: 'SINGLETRACK', tip: 'Tight and twisty - hold your line', mul: 0.93 },
  sprint: { name: 'SPRINT', tip: 'Wide open - full gas', mul: 1.08 },
  descent: { name: 'DESCENT', tip: 'Jump line - flick up off the lips', mul: 1.0 },
  creek: { name: 'CREEK CROSSING', tip: 'Jump the water', mul: 0.96 },
  rollers: { name: 'ROLLERS', tip: 'Pump through the humps', mul: 0.97 },
  split: { name: 'SHORTCUT', tip: 'Straight on over the gap - or round the long way', mul: 1 },
};
// medal times: average speed along the course (m/s) for Ace, Gold, Silver, Bronze, scaled by difficulty
const MEDALS = [['ACE', 17.0, '#7fe3ff'], ['GOLD', 15.9, '#ffcf3a'], ['SILVER', 14.9, '#d9dee6'], ['BRONZE', 13.6, '#d68a4c']];
// bike paint, unlocked with lifetime points: [name, points needed, accent colour, trim colour]
export const PAINTS = [['Ember', 0, 0xd8561c, 0x1f6fd8], ['Glacier', 300, 0x2aa8e8, 0xe8f4ff], ['Lime', 800, 0x9bd620, 0x18181a], ['Violet', 1500, 0x8e4ad8, 0xffb02e], ['Gold', 2500, 0xf2c230, 0x101012]];
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable or full */ } } };
export const bank = () => +store.get('bank', 0) || 0;
const CP_MILES = 1;            // a checkpoint arch every mile: split time + a recharge
const PTS = [100, 75, 60, 48, 38, 30, 24, 20];   // placement tiers: win, podium, then a steady drop
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10 < 4 ? n % 10 : 0]}`;
const DRAIN = 2.4;             // racing burns the battery faster than roaming
const LEN = RACE_MILES * 1609.34;
let Z0 = 0;                    // where this segment's start arch is: each segment continues from the last finish

function banner(text, cp) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d');
  for (let i = 0; i < 64; i++) for (let j = 0; j < 4; j++) { x.fillStyle = cp ? ((i + j) % 2 ? '#0d3b2a' : '#e8fff1') : ((i + j) % 2 ? '#111' : '#f4f4f0'); x.fillRect(i * 16, j * 32, 16, 32); }
  x.fillStyle = 'rgba(10,10,12,0.88)'; x.fillRect(250, 14, 524, 100);
  x.font = 'bold 78px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = cp ? '#5dff9a' : '#ffb02e';
  x.fillText(text, 512, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function sign(text) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#ff8a1e'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#111'; x.fillRect(8, 8, 496, 112); x.fillStyle = '#ff8a1e'; x.fillRect(16, 16, 480, 96);
  x.font = 'bold 60px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#111'; x.fillText(text, 256, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}.${Math.floor((t * 10) % 10)}`;

/**
 * Track race: 13 miles along trail A from the start arch to the finish arch, against four rivals.
 * The rider is held on the trail (a soft wall at the shoulder). Positions are by distance along the course.
 */
export class Race {
  constructor({ scene, Rider, player, input, audio, toast, onDone, run, fx }) {
    Object.assign(this, { scene, player, input, audio, toast, onDone, run, fx });
    const R = [
      { color: 0xd8352b, helmet: 0x18181a, base: 14.3, off: -0.55, name: 'Red' },
      { color: 0x2c7be5, helmet: 0xf2f2ee, base: 15.0, off: 0.55, name: 'Blue' },
      { color: 0x2fb36b, helmet: 0x2a2a2d, base: 15.6, off: -0.2, name: 'Green' },
      { color: 0xf0c419, helmet: 0xd04030, base: 16.2, off: 0.3, name: 'Yellow' },
    ];
    MORE.slice(0, 3).forEach(([name, color, helmet, f], i) => R.push({ color, helmet, base: 13.8 + 2.2 * f - 0.8 + (i % 3) * 0.2, off: [-0.8, 0.2, 0.8, -0.3, 0.5][i % 5], name }));
    this.racers = R.map((o, i) => Object.assign(new Rider(scene, { ...o, mode: 'racer' }), { base: o.base, name: o.name, hex: o.color, errRate: i < 4 ? [0.1, 0.08, 0.06, 0.05][i] : 0.03 + 0.04 * ((i * 7) % 5) / 4, greed: i < 4 ? [0.6, 0.75, 0.92, 0.7][i] : 0.55 + 0.4 * ((i * 5) % 7) / 6 }));
    for (const r of this.racers) {
      r.onMistake = () => {   // a rival clipped something: recover state, and you hear about it if close
        r.st = 'recover'; r.stT = 3; r.mult = 1; r.slips++;
        if (this.state === 'run' && Math.abs(r.u - this.player.pos.z) < 45) this.toast(`${r.name} clipped it!`);
      };
      r.onHop = () => { r.mult = Math.min(4, (r.mult || 1) + 1); r.multT = 10; };
    }
    for (const r of this.racers) r.base0 = r.base; this.diff = 1; this.seg = 0; this.total = 0; this.legMul = 1; this.nudges = 0;
    this.cps = [];
    this.group = new THREE.Group(); scene.add(this.group);
    // a small coloured chevron over each rival so you can pick them out through the trees
    this.tags = new THREE.Group(); scene.add(this.tags);
    // highway-style reflective studs, flat on the ground along both trail edges every 3 ft: they trace the line of the trail as it bends ahead
    this.stakeN = 2 * ST_N;
    this.stakes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.02, 0.05).translate(0, 0.012, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false }), this.stakeN);
    this.stakes.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.stakes.frustumCulled = false; this.stakes.visible = false; scene.add(this.stakes);
    this._col = new THREE.Color(); this.colorStakes('forest');
    this._sk0 = -99;
    for (const r of this.racers) {
      const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
      x.fillStyle = '#' + r.hex.toString(16).padStart(6, '0'); x.strokeStyle = 'rgba(0,0,0,.65)'; x.lineWidth = 5;
      x.beginPath(); x.moveTo(10, 14); x.lineTo(54, 14); x.lineTo(32, 54); x.closePath(); x.stroke(); x.fill();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      r.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false, fog: false, depthWrite: false }));
      r.tag.scale.set(0.045, 0.045, 1); r.tag.renderOrder = 20; r.tag.visible = false; this.tags.add(r.tag);
    }
    // the ghost of your best run on this course: a faint blue rider to chase
    const gm = new THREE.MeshBasicMaterial({ color: 0x2fb8ff, transparent: true, opacity: 0.5, depthWrite: false, fog: false });
    this.ghostG = new THREE.Group();
    const gb = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.62, 4, 10), gm); gb.position.set(0, 1.22, -0.05); gb.rotation.x = 0.55; this.ghostG.add(gb);
    const gh = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), gm); gh.position.set(0, 1.68, 0.28); this.ghostG.add(gh);
    for (const z of [-0.56, 0.56]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.04, 8, 22), gm); w.rotation.y = Math.PI / 2; w.position.set(0, 0.36, z); this.ghostG.add(w); }
    const gf = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 1.0), gm); gf.position.set(0, 0.72, 0); gf.rotation.x = -0.25; this.ghostG.add(gf);
    this.ghostG.visible = false; this.ghostG.renderOrder = 5; scene.add(this.ghostG);
    // shortcut studs: orange, so the risky line reads differently from the main trail's white
    this.sstN = 900;
    this.sstuds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.025, 0.06).translate(0, 0.014, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false }), this.sstN);
    this.sstuds.frustumCulled = false; this.sstuds.visible = false; this.sstuds.count = 0; scene.add(this.sstuds);
    // orange marker wands down both sides of a shortcut: you read the line from a long way back
    const wg = new THREE.CylinderGeometry(0.025, 0.03, 1.0, 6).translate(0, 0.5, 0), wt = new THREE.CylinderGeometry(0.045, 0.045, 0.22, 8).translate(0, 0.92, 0);
    const merged = new THREE.BufferGeometry(); { const a = wg.toNonIndexed(), b2 = wt.toNonIndexed(); const n0 = a.attributes.position.count, n1 = b2.attributes.position.count;
      const pos = new Float32Array((n0 + n1) * 3), nor = new Float32Array((n0 + n1) * 3), col = new Float32Array((n0 + n1) * 3);
      pos.set(a.attributes.position.array, 0); pos.set(b2.attributes.position.array, n0 * 3); nor.set(a.attributes.normal.array, 0); nor.set(b2.attributes.normal.array, n0 * 3);
      for (let i = 0; i < n0 + n1; i++) { const top = i >= n0; col[i * 3] = top ? 1 : 0.9; col[i * 3 + 1] = top ? 0.42 : 0.9; col[i * 3 + 2] = top ? 0.05 : 0.88; }
      merged.setAttribute('position', new THREE.BufferAttribute(pos, 3)); merged.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); merged.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
    this.wands = new THREE.InstancedMesh(merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, emissive: 0x401400 }), 160);
    this.wands.count = 0; this.wands.visible = false; this.wands.castShadow = true; this.wands.frustumCulled = false; scene.add(this.wands);
    this.trickEl = document.getElementById('trick'); this.paceEl = null;
    player.onTrick = (e) => this._trick(e);
    player.onNearMiss = () => { if (this.state === 'run') { this.flow = Math.min(1, this.flow + 0.012); this.nearMiss = (this.nearMiss || 0) + 1; } };
    this.flow = 0; this.tourPts = {}; this.sectEl = document.getElementById('sect'); this.flowEl = document.getElementById('flow');
    this.state = 'off'; this.el = document.getElementById('race'); this.big = document.getElementById('racebig'); this.res = document.getElementById('results');
    this.len = LEN; this._c = {}; this.board = document.getElementById('board');
  }

  /** segment n starts where the last one finished; a won segment makes the next one 5% harder, anything else repeats the pace */
  setSegment(n, mul) { this.seg = n; this.legMul = mul; Z0 = 0; if (n % TOUR_LEGS === 0) this.tourPts = {}; }   // every leg is in a fresh world, starting at its origin
  nextSegment(won) { this._lastLeg = null; this.setSegment(this.seg + 1, this.legMul * (won ? 1.05 : 1)); }
  /** ride this leg again: same course, same rivals' pace; a finished leg's points come off the tour so the retry replaces them */
  retryLeg() {
    const L = this._lastLeg; this._lastLeg = null;
    if (L) { for (const k in L.tour) this.tourPts[k] = (this.tourPts[k] || 0) - L.tour[k]; this.total = (this.total || 0) - L.pts; }
    this.setSegment(this.seg, this.legMul);
  }
  restartCourse() { this._lastLeg = null; this.setSegment(0, 1); this.total = 0; }

  /** rival pace: 0.94 easy, 1 normal, 1.06 hard */
  /** difficulty shapes the ride itself: easy forgives (strong trail assist, wide free buffer, grippy), hard asks for a clean line */
  setDifficulty(k) {
    this.diff = k; const t = k < 0.97 ? 0 : k > 1.03 ? 2 : 1; this.tier = t;
    const T = [{ buf: 3.0, assist: 3.2, amax: 3.0, grip: 1.35, off: 1.8 }, { buf: 2.1, assist: 1.9, amax: 1.7, grip: 1.08, off: 1.0 }, { buf: 1.0, assist: 0.5, amax: 0.6, grip: 0.92, off: 0.8 }][t];
    this.buf = T.buf; this.offLimit = T.off; Object.assign(this.player, { assistMul: T.assist, assistMax: T.amax, gripMul: T.grip, assistMove: [1, 0.6, 0][t] });
  }

  clear() {
    document.body.classList.remove('racing');     this.state = 'off'; this.player.track = false;
    for (const r of this.racers) { r.alive = false; r.g.visible = false; }
    for (const r of this.racers) if (r.tag) r.tag.visible = false;
    this.player.shoulder = 0; this.player.slideOut = false; this.player.cap = 1; this._sk0 = -99; if (this.stakes) this.stakes.visible = false;
    this.group.clear(); this.cps = []; this.sstuds.visible = false; this.sstuds.count = 0; this.wands.visible = false; this.wands.count = 0; this.player.boost = 1; this.player.secMul = 1; this.player.surgeT = 0; this.player.surge = 0; this.ghostG.visible = false; document.body.classList.remove('boost-ready');
    if (this.sectEl) this.sectEl.classList.remove('on');
    if (this.board) this.board.style.display = 'none';
    if (this.el) this.el.style.display = 'none';
    if (this.res) this.res.style.display = 'none';
    if (this.big) this.big.style.opacity = 0;
  }

  _arch(field, u, text, cp) {
    const c = field.corridorAt(0, u, {}), nx = -c.tz, nz = c.tx, W = 2 * c.half + 4, h = field.height(c.x, c.z);
    const post = new THREE.MeshStandardMaterial({ color: 0x202024, roughness: 0.5, metalness: 0.5 });
    for (const s of [-1, 1]) {
      const x = c.x + nx * s * W / 2, z = c.z + nz * s * W / 2, y = field.height(x, z);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 5.2, 12), post); m.position.set(x, y + 2.6, z); m.castShadow = true; this.group.add(m);
    }
    const ban = new THREE.Mesh(new THREE.PlaneGeometry(W, W / 8), new THREE.MeshStandardMaterial({ map: banner(text, cp), side: THREE.DoubleSide, roughness: 0.7 }));
    ban.position.set(c.x, h + 4.6, c.z); ban.rotation.y = Math.atan2(-nz, nx); this.group.add(ban);
  }

  /** guide studs are tinted to stand out against each world's ground: white on the forest floor, vivid colours where white would wash out */
  colorStakes(bid) {
    const C = { forest: [4, 4, 3.8], redwood: [4, 3.4, 0.2], canyon: [0.2, 3.2, 4], coast: [4, 0.5, 2.6], barrington: [0.2, 2.6, 4] }[bid] || [4, 4, 3.8];
    for (let i = 0; i < this.stakeN; i++) this.stakes.setColorAt(i, this._col.setRGB(C[0], C[1], C[2]));
    if (this.stakes.instanceColor) this.stakes.instanceColor.needsUpdate = true;
  }

  /** put everyone on the grid; the countdown starts when the rider enters */
  setup(field) {
    this.clear(); this.field = field; this.colorStakes(field.bid); this.state = 'grid'; this.t = 0; this.player.track = true;
    this._arch(field, Z0 + 4, 'START'); this._arch(field, Z0 + LEN, 'FINISH');
    const step = CP_MILES * 1609.34;
    for (let k = 1; Z0 + k * step < LEN - 400; k++) { this._arch(field, Z0 + k * step, `MILE ${k * CP_MILES}`, true); this.cps.push({ u: Z0 + k * step, k, mile: k * CP_MILES, pt: null, rt: [] }); }
    this._shortcuts(field);
    this.style = 0; this.tricks = 0; this.bails = 0; this.nearMiss = 0; this.shortTaken = 0; this.shortClean = 0; this.shortFell = 0; this._spDone = new Set(); this._spAnn = new Set(); this._fallT = 0;
    this.flow = 0.34; this._flowK = -1; this.secKind = 'flow'; this.rec = []; this._recT = 0; this.crashes = 0; this._evT = 14; this._airT = 0; this._airAt = -9; this.src = {}; this._cl = 0; this.boosts = 0; this._nemDone = false;
    this.nem = store.get('nem', null); if (!this.racers.some((r) => r.name === this.nem)) this.nem = null;
    this.ghostKey = `gh:${field.bid}:${field.seed}:${this.tier ?? 1}`; this.ghost = store.get(this.ghostKey, null); if (!this.ghost || !Array.isArray(this.ghost.d)) this.ghost = null;
    this._pkc = new Map(); this._gone = new Set(); this._ms = {}; this.cpNext = 0; this.draft = 0; this._toastT = 0; this._cool = 0;
    this.racers.forEach((r, i) => { r.nudgeCd = 0; r.off = [-1, 0, 1][i % 3] * 0.8; r.placeAt(field, 0, Z0 - 1.5 - Math.floor(i / 3) * 3.4, 1); r.finishT = null; r.coins = 0; r.cells = 0; r.bat = 1; r.mult = 1; r.slips = 0; r.tgt = null; r.tgtT = 0; r.projT = null; });   // rows of three; you start behind the pack
    this._hold();
    this._hud();
  }

  _hold() {
    const f = this.field, c = f.corridorAt(0, Z0 - 1.5 - Math.ceil(this.racers.length / 3) * 3.4 - 2, this._c), p = this.player;
    p.pos.set(c.x, f.height(c.x, c.z), c.z); p.vel.set(0, 0, 0); p.yaw = Math.atan2(-c.tx, -c.tz);
  }

  countdown() {
    if (this.state !== 'grid') return;
    document.body.classList.add('racing'); this.state = 'count'; this.cd = 3.999; this._lastN = 4; if (this.el) this.el.style.display = '';
  }

  progress() { return this.player.pos.z - Z0; }

  /** soft wall at the trail shoulder: you slide along it, you can't ride off the course */
  constrain() {
    if (this.state === 'off') return;
    const p = this.player.pos, f = this.field;
    let c = f.corridorAt(0, p.z, this._c);
    let al = (p.x - c.x) * c.tx + (p.z - c.z) * c.tz;
    let u1 = p.z + al * c.tz; c = f.corridorAt(0, u1, this._c);
    this.pLat = (p.x - c.x) * -c.tz + (p.z - c.z) * c.tx;     // across the main trail (rivals and the ghost work in these terms)
    // inside a split, the rider is held to whichever line they are nearest: the main trail or the shortcut
    const inSplit = !!f.splitAt(p.z), br = this.player.branch || 0;
    if (br) { c = f.lineAt(1, p.z, this._c); al = (p.x - c.x) * c.tx + (p.z - c.z) * c.tz; u1 = p.z + al * c.tz; c = f.lineAt(1, u1, this._c); }
    const BUF = br ? 1.2 : this.buf || BUF0;   // the shortcut is narrow: there is no free run-off beside it
    const nx = -c.tz, nz = c.tx, lat = (p.x - c.x) * nx + (p.z - c.z) * nz, lim = c.half + BUF + 2.4;
    this._gapTick(br, c);
    const pl = this.player, v = pl.vel, over = Math.abs(lat) - c.half - BUF, s = Math.sign(lat);
    // rough shoulder: past the trail's edge the ground gets loose and you bleed speed gradually, then a soft wall holds you in
    pl.shoulder = smooth01(over / 0.8);   // loose ground: a third of your speed gone within a metre of leaving the trail
    if (over > 0.1 && Math.hypot(v.x, v.z) > 4 && pl._t - (this._rumT ?? -9) > 0.18) { this._rumT = pl._t; pl.audio?.brush?.(0.5); pl.trauma = Math.min(0.5, (pl.trauma || 0) + 0.04 * pl.shoulder); }
    // balance recovery: past the trail edge, power itself straightens the bike out along the trail and eats the sideways slip
    {
      const out = Math.abs(lat) - c.half, k = smooth01(out / (BUF + 1.2)), dtc = this._dt || 0.008;
      if (k > 0 && pl.speed > 1) {
        const dir = (-Math.sin(pl.yaw) * c.tx - Math.cos(pl.yaw) * c.tz) >= 0 ? 1 : -1;
        const want = Math.atan2(-c.tx * dir, -c.tz * dir); let df = want - pl.yaw; df = Math.atan2(Math.sin(df), Math.cos(df));
        const mine = smoothstep(0.04, 0.15, pl.steerAct || 0) * (-(this.input.move?.x || 0) * Math.sign(df) < -0.2 ? 0 : 1);   // only while you are steering back yourself: hands off, the bike just runs wide
        pl.yaw += df * Math.min(1, 2.6 * k * dtc) * mine;
        const vn0 = v.x * nx + v.z * nz;
        if (vn0 * s > 0) { const d = vn0 * (1 - Math.exp(-3.5 * k * dtc * mine)); v.x -= nx * d; v.z -= nz * d; }
      }
      // off the trail for a full second: put the rider back on it, standing still, to set off again
      if (this.state === 'run' && over > 0.2) this.offTime = (this.offTime || 0) + dtc;
      if (this.state === 'run' && over > 0.2 && pl.grounded) this._offT = (this._offT || 0) + dtc; else if (over < 0) this._offT = 0;
      if (this._offT > (this.offLimit || 1)) {
        this.respawns = (this.respawns || 0) + 1;
        this._offT = 0;
        const dir = (-Math.sin(pl.yaw) * c.tx - Math.cos(pl.yaw) * c.tz) >= 0 ? 1 : -1;
        p.x = c.x; p.z = c.z; pl.branch = br;
        const gy = this.world?.groundAt ? this.world.groundAt(p.x, p.z) : p.y; p.y = gy;
        pl.yaw = Math.atan2(-c.tx * dir, -c.tz * dir); pl.vel.set(0, 0, 0); pl.speed = 0; pl.vy = 0; pl.grounded = true;
        pl.shoulder = 0; pl.drift = 0; pl.steerS = 0; pl.trauma = 0; pl.inWater = false;
        this.input.gear = Math.max(this.input.gear, 2.5); pl.relaunch = 1;
        if (this.toast) this.toast('Back on the trail');
        return;
      }
    }
    if (Math.abs(lat) > lim && !inSplit) {   // (no wall between the two lines of a split: leaving both just puts you back on one)
      const push = lat - s * lim;
      p.x -= nx * push; p.z -= nz * push;
      const vn = v.x * nx + v.z * nz;
      if (vn * s > 0) {
        const sp = Math.hypot(v.x, v.z);
        if (sp > 6 && Math.abs(vn) > 2.5 && (pl._t - (this._edgeT ?? -9)) > 0.8) {
          this._edgeT = pl._t; pl.trauma = Math.min(1, (pl.trauma || 0) + 0.2); pl.audio?.crash(Math.min(0.5, sp / 30));
          if (this.toast) this.toast('Off the trail - ease back on');
        }
        v.x -= vn * nx; v.z -= vn * nz;                                   // deflect along the edge, never a dead stop
        const keep = Math.hypot(v.x, v.z); pl.speed = keep * 0.985;
        v.x *= 0.985; v.z *= 0.985;
        // the bars get pushed back along the trail
        const tx = c.tx, tz = c.tz, dir = (-Math.sin(pl.yaw) * tx - Math.cos(pl.yaw) * tz) >= 0 ? 1 : -1;
        const want = Math.atan2(-tx * dir, -tz * dir); let df = want - pl.yaw; df = Math.atan2(Math.sin(df), Math.cos(df));
        pl.yaw += Math.max(-1, Math.min(1, df * 2)) * (this._dt || 0.008) * 1.2 * smoothstep(0.04, 0.15, pl.steerAct || 0) * (-(this.input.move?.x || 0) * Math.sign(df) < -0.2 ? 0 : 1);   // the wall only helps a rider who is steering back
      }
    }
  }

  update(dt) {
    this._dt = dt;
    if (this.state === 'off') return;
    const prog = this.progress();
    if (this.state === 'grid' || this.state === 'count') {
      this._hold();
      if (this.state === 'count') {
        this.cd -= dt; const n = Math.ceil(this.cd);
        if (n !== this._lastN) {
          this._lastN = n;
          if (n > 0) { this.big.textContent = n; if (this.audio.ctx && !this.audio.muted) this.audio._tone(660, 0, 0.25, 0.12, 'square'); }
          else { this.big.textContent = 'GO!'; if (this.audio.ctx && !this.audio.muted) this.audio._tone(1320, 0, 0.5, 0.14, 'square'); }
          this.big.style.opacity = 1; this.big.classList.remove('pop'); void this.big.offsetWidth; this.big.classList.add('pop');
        }
        if (this.cd <= 0) {
          this.state = 'run'; this.t = 0; this.input.started = true; this.input.gear = Math.max(this.input.gear, 2.5);
          for (const r of this.racers) r.go = true;
          setTimeout(() => { this.big.style.opacity = 0; }, 700);
          setTimeout(() => { if (this.state === 'run') this.toast(this.nem ? `${this.nem} beat you last leg - get even` : 'Slides, drafts, jumps and air tricks charge BOOST - flick mid-air for a trick, tap to boost'); }, 1800);
        }
      }
    } else if (this.state === 'run') {
      this.t += dt; this._sectionTick(prog); this._boost(dt); this._drama(dt); this._ghost(dt, prog);
      for (const r of this.racers) if (r.finishT == null && r.u - Z0 >= LEN) r.finishT = this.t;
      if (prog >= LEN) {
        this.state = 'done'; this.ghostG.visible = false; this.player.secMul = 1; this.player.slideOut = true; this.player.cap = 0; this._confetti(); this.audio.cheer?.(1); this.audio.fanfare?.();
        const pos = 1 + this.racers.filter((r) => r.finishT != null && r.finishT < this.t).length;
        this.audio.pickup?.();
        this.toast(pos === 1 ? 'WINNER!' : `Finished P${pos}`); setTimeout(() => this._results(pos), 1700);
      }
    }
    // rubber band a little so the pack stays in play; racers past the line roll to a stop
    // pacing: each rival rides a pace that follows how well YOU are riding, with its own personality, so the pack ebbs and flows.
    // Yellow and Blue are the ones to beat (good riding, not perfect); Green and Red surge and fade around you.
    this.pAvg = (this.pAvg || 14) + (Math.max(11, this.player.speed / (1 + 0.2 * (this.player.surge || 0))) - (this.pAvg || 14)) * Math.min(1, dt / 18);
    const dd = (this.diff || 1) * (this.legMul || 1);
    for (const r of this.racers) {
      const P = PACE[r.name] || PACE.Green, gap = r.u - Z0 - prog;
      let v = (P.lead ? P.lead * (this.leadCal || 1.02) * (1 + 0.025 * Math.sin(this.t * 6.283 / P.T + P.ph)) : this.pAvg * (P.f + P.a * Math.sin(this.t * 6.283 / P.T + P.ph))) * dd;
      const late = !P.lead && LEN - (r.u - Z0) < 805 && (P.hunter || r.name === this.nem) ? 1.05 : 1;   // the hunters attack in the final half mile
      if (r.name === this.nem && !P.lead) v *= 1.03;
      if (P.lead) { /* steady pace: no easing off for you, no fighting back */ }
      else if (P.hunter) { if (gap > 160) v *= 0.9; else if (gap < -40) v *= 1.04; }       // hunters ease off if you are far back, and fight back once you pass
      else { if (gap > 150) v *= 0.9; else if (gap < -110) v *= 1.12; }                // pack riders drift back to you
      v = P.lead ? Math.max(14 * dd, Math.min(19 * dd, v)) : Math.max(P.lo * dd, Math.min(P.hi * dd, v));
      { const sc = this.field.section(r.u, this._rs || (this._rs = {})); v *= late * (1 + ((SEC[sc.kind]?.mul || 1) - 1) * sc.k); }   // the pack slows for the singletrack and opens up on the sprints
      r.band = v / r.base;
      r.stop = r.u - Z0 > LEN + 1;   // across the line: brake and slide out to a stop
    }
    if (this.state === 'run') { this._think(dt); this._nudge(dt); this._economy(dt); }
    this._stakes();
    for (const r of this.racers) {
      const d = Math.hypot(r.x - this.player.pos.x, r.z - this.player.pos.z), show = this.state !== 'off' && r.alive && d > 7 && d < 150;
      r.tag.visible = false; if (false) { r.tag.position.set(r.x, r.y + 2.35, r.z); const k = 0.03 + 0.02 * Math.max(0, 1 - d / 150); r.tag.scale.set(k, k, 1); }
    }
    if (this.state !== 'run') this.input.consumeBoost?.();
    this._flowHud();
    if (this.state === 'run' || this.state === 'done') this.run.bat = 1;
    this._hud();
  }

  /** entering a set piece: a banner says what it is, and the sprints and descents let you carry more speed */
  _sectionTick(prog) {
    const p = this.player, sec = this.field.section(prog + 6, this._sec || (this._sec = {}));
    const kind = sec.k > 0.5 ? sec.kind : 'flow';
    if (kind !== this.secKind) {
      this.secKind = kind;
      if (kind !== 'flow' && kind !== 'split') {
        const fin = sec.s && sec.s.final;
        this._announce(fin ? 'SPRINT FINISH' : kind === 'single' && this.field.biome.roadHalf ? 'CHICANE' : SEC[kind].name, fin ? 'Everything you have left' : SEC[kind].tip);
      }
    }
    const m = SEC[sec.kind]?.mul || 1; p.secMul = m > 1 ? 1 + (m - 1) * sec.k : 1;
    // a shortcut coming up: say which way the main line goes, and that the straight line jumps a gap
    const ahead = this.field.splitAt(prog + Z0 + 75);
    if (ahead && !this._spAnn.has(ahead.u0) && ahead.u0 - (prog + Z0) > 20) { this._spAnn.add(ahead.u0); this._announce('SHORTCUT AHEAD', `Trail swings ${ahead.side > 0 ? 'left' : 'right'} · straight on = gap jump`); }
  }

  /** shortcut gap: taking the line, clearing the gap (boost), or coming up short (back on the line past the gap, from a standstill) */
  _gapTick(br, c) {
    if (this.state !== 'run') return;
    const f = this.field, pl = this.player, p = pl.pos, sp = f.splitAt(p.z);
    if (!sp) return;
    const q = p.z - f.gapU(sp), onS = br && Math.abs(p.x - f.shortX(p.z)) < 3.4;
    br = onS;
    if (br && q > -40 && q < -GAP_W && !this._spDone.has('t' + sp.u0)) { this._spDone.add('t' + sp.u0); this.shortTaken++; this.toast('Shortcut! Line up the kicker'); }
    if (br && pl.grounded && q > -GAP_W - 0.1 && q < GAP_W + 0.2 && p.y < f.gapDeck(p.z) - 0.8) {           // down in the trench (or scrabbling up its far wall)
      this._fallT += this._dt || 0.008;
      if (this._fallT > 0.12 && !this._spDone.has('f' + sp.u0)) {
        this._spDone.add('f' + sp.u0); this._spDone.add('c' + sp.u0); this.shortFell++; this._fallT = 0; if (!this._spDone.has('t' + sp.u0)) { this._spDone.add('t' + sp.u0); this.shortTaken++; }
        const u = f.gapU(sp) + 12.5, x = f.shortX(u); p.set(x, f.height(x, u), u);
        const e = 1.5, dc = (f.shortX(u + e) - f.shortX(u - e)) / (2 * e); pl.yaw = Math.atan2(-dc, -1);
        pl.vel.set(0, 0, 0); pl.speed = 0; pl.vy = 0; pl.grounded = true; pl.drift = 0; pl.steerS = 0; pl.trauma = 0.6; pl.relaunch = 1; this.input.gear = Math.max(this.input.gear, 2.5);
        this.audio.crash?.(0.7); pl.onHit?.(0.7); this.toast('Came up short!');
      }
    } else this._fallT = 0;
    if (br && pl.grounded && q > GAP_W + 0.5 && q < 80 && this._spDone.has('t' + sp.u0) && !this._spDone.has('c' + sp.u0)) {
      this._spDone.add('c' + sp.u0); this.shortClean++; this.flow = Math.min(1, this.flow + 0.1); (this.src || (this.src = {})).gap = (this.src.gap || 0) + 0.1;
      this._callout('GAP CLEARED', '+boost', '#7dffb0'); this.audio.trick?.(2);
    }
  }

  /** big centre call-out for tricks and gaps */
  _callout(title, sub = '', col = '#fff') {
    const el = this.trickEl; if (!el) return;
    el.innerHTML = `<b style="color:${col}">${title}</b>${sub ? `<span>${sub}</span>` : ''}`;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    clearTimeout(this._coT); this._coT = setTimeout(() => el.classList.remove('pop'), 1300);
  }

  /** tricks: starting one names it; landing it pays boost and style points, more for combos; landing mid-trick is a bail */
  _trick(e) {
    const racing = this.state === 'run';
    if (e.start) { this._callout(TRICKS[e.start].name, '', '#ffe08a'); return; }
    if (e.bail) { this.bails = (this.bails || 0) + 1; this._callout('BAILED!', 'finish the trick before you land', '#ff6a5a'); this.audio.bail?.(); return; }
    if (!e.land || !e.land.length) return;
    const list = e.land, n = list.length, mult = 1 + 0.5 * (n - 1);
    const hist = this._thist || (this._thist = []);
    let val = 0, pts = 0;
    list.forEach((k, i) => { const T = TRICKS[k], stale = hist.slice(-3).includes(k) ? 0.6 : 1; val += T.val * stale; pts += T.pts * stale; hist.push(k); if (hist.length > 8) hist.shift(); });
    if (e.sketchy) { val *= 0.5; pts *= 0.5; }
    val *= mult; pts = Math.round(pts * mult);
    const names = list.map((k) => TRICKS[k].name), title = n > 1 ? names.join(' + ') : names[0];
    if (racing) { this.flow = Math.min(1, this.flow + val); (this.src || (this.src = {})).trick = (this.src.trick || 0) + val; this.style += pts; this.tricks += n; }
    this._callout(e.sketchy ? `SKETCHY ${title}` : title, `${n > 1 ? `x${mult.toFixed(1)} COMBO · ` : ''}+${pts} style${racing ? ' · +boost' : ''}`, e.sketchy ? '#ffb02e' : '#7dffb0');
    this.audio.trick?.(n);
    try { navigator.vibrate?.(20); } catch (err) { /* unsupported */ }
  }

  /** shortcut furniture: orange studs along both edges of each shortcut, a sign at each fork, a red line at the gap's lip */
  _shortcuts(field) {
    const m = new THREE.Matrix4(); let n = 0, nw = 0; const col = this._col;
    for (const sp of field._sections ? field._sections() : []) {
      if (sp.kind !== 'split') continue;
      const gu = field.gapU(sp);
      for (let u = sp.u0 + 8; u < sp.u1 - 6 && n < this.sstN - 8; u += 1.25) {
        if (Math.abs(u - gu) < GAP_W + 0.1) continue;                    // nothing in the trench
        const x = field.shortX(u);
        for (const sd of [-1, 1]) { const xx = x + sd * 1.5; m.makeTranslation(xx, field.height(xx, u), u); this.sstuds.setMatrixAt(n, m); this.sstuds.setColorAt(n, col.setRGB(4, 1.1, 0.1)); n++; }
      }
      const lu = gu - GAP_W - 0.2;                                          // the lip: a red line across the take-off
      for (let k = -3; k <= 3 && n < this.sstN; k++) { const xx = field.shortX(lu) + k * 0.45; m.makeTranslation(xx, field.height(xx, lu), lu); this.sstuds.setMatrixAt(n, m); this.sstuds.setColorAt(n, col.setRGB(4, 0.15, 0.1)); n++; }
      for (let u = sp.u0 + 12; u < sp.u1 - 10 && nw < 160; u += 7) {   // wands, both sides
        if (Math.abs(u - gu) < GAP_W + 6) continue;
        const x = field.shortX(u);
        for (const sd of [-1, 1]) { if (nw >= 160) break; const xx = x + sd * 2.1; m.makeTranslation(xx, field.height(xx, u) - 0.05, u); this.wands.setMatrixAt(nw++, m); }
      }
      const postM = new THREE.MeshStandardMaterial({ color: 0x202024, roughness: 0.6 });
      const board = (text, w, h, x, u, y, ry = 0) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: sign(text), side: THREE.DoubleSide, roughness: 0.7, emissive: 0x221000 })); b.position.set(x, y, u); b.rotation.y = ry; this.group.add(b); };
      const post = (x, u, h) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, h, 8), postM); o.position.set(x, field.height(x, u) + h / 2, u); this.group.add(o); };
      // sign at the fork, between the two lines
      const su = sp.u0 + 20, xs = field.shortX(su), xm = field.trailAx(su), sx = (xs + xm) / 2, sy = field.height(sx, su);
      board('SHORTCUT ▲ GAP', 3.6, 0.9, sx, su, sy + 2.3); post(sx - 1.2, su, 2.3); post(sx + 1.2, su, 2.3);
      // gap boards either side of the take-off
      for (const sd of [-1, 1]) { const u = gu - GAP_W - 1.5, x = field.shortX(u) + sd * 2.4, y = field.height(x, u); board('GAP', 1.1, 0.5, x, u, y + 1.45); post(x, u, 1.3); }
    }
    this.wands.count = nw; this.wands.instanceMatrix.needsUpdate = true; this.wands.visible = nw > 0;
    this.sstuds.count = n; this.sstuds.instanceMatrix.needsUpdate = true; if (this.sstuds.instanceColor) this.sstuds.instanceColor.needsUpdate = true; this.sstuds.visible = n > 0;
  }

  /** medal times for this course and difficulty: [name, seconds, colour] for Ace, Gold, Silver, Bronze */
  medals() { const tm = [0.94, 1, 1.06][this.tier ?? 1] * ({ barrington: 0.93 }[this.field?.bid] || 1); return MEDALS.map(([nm, v, c]) => [nm, LEN / (v * tm), c]); }   // the bike path's long flat run is a touch slower

  _announce(title, tip) {
    const el = this.sectEl; if (!el) return;
    el.innerHTML = `<b>${title}</b><span>${tip}</span>`; el.classList.add('on');
    clearTimeout(this._sectT); this._sectT = setTimeout(() => el.classList.remove('on'), 2600);
    if (this.audio.ctx && !this.audio.muted) { this.audio._tone(784, 0, 0.18, 0.07, 'triangle'); this.audio._tone(1175, 0.09, 0.3, 0.07, 'triangle'); }
  }

  /** boost: skilful riding fills the meter (holding a slide, drafting, air off a jump, clearing an obstacle, a pass); a tap spends a third of it on a surge */
  _boost(dt) {
    const p = this.player; let f = this.flow; const S = this.src || (this.src = {}), f0 = f;
    if ((p.shoulder || 0) < 0.2 && p.speed > 9 && (p.drift || 0) > 0.45) { f += 0.045 * p.drift * dt; S.drift = (S.drift || 0) + 0.045 * p.drift * dt; }
    if (this.draft > 0.3) { f += 0.035 * this.draft * dt; S.draft = (S.draft || 0) + 0.035 * this.draft * dt; }
    if (!p.grounded) this._airT += dt;
    else { if (this._airT > 0.8 && p.speed > 6 && this.t - (this._airAt ?? -9) > 5) { this._airAt = this.t; f += 0.11; S.air = (S.air || 0) + 0.11; } this._airT = 0; }
    const cl = this.run.cleans || 0; if (cl > this._cl) { f += 0.05 * (cl - this._cl); S.clean = (S.clean || 0) + 0.05 * (cl - this._cl); } this._cl = cl;
    f = Math.min(1, f);
    if (this.input.consumeBoost?.() && f >= 0.333 && (p.surgeT || 0) < 0.5) {
      f -= 0.333; p.surgeT = 2.2; this.boosts++; p.trauma = Math.min(1, (p.trauma || 0) + 0.12); p.fovKick = 11;
      if (this.audio.ctx && !this.audio.muted) { [330, 494, 740, 988].forEach((q, i) => this.audio._tone(q, i * 0.045, 0.22, 0.05, 'sawtooth')); this.audio.whoop?.(); }
      try { navigator.vibrate?.(30); } catch (e) { /* unsupported */ }
    }
    this.flow = f;
  }

  _flowHud() {
    const el = this.flowEl; if (!el) return;
    const k = Math.round(this.flow * 60) + (this.player.surgeT > 0 ? 1000 : 0); if (k === this._flowK) return; this._flowK = k;
    const pips = el.children;
    for (let i = 0; i < 3; i++) { const w = Math.max(0, Math.min(1, this.flow * 3 - i)); pips[i].firstChild.style.width = `${Math.round(w * 100)}%`; pips[i].classList.toggle('full', w >= 0.999); }
    document.body.classList.toggle('boost-ready', this.state === 'run' && this.flow >= 0.333);
    el.classList.toggle('fire', this.player.surgeT > 0);
  }

  /** the rivals are fallible: now and then one in front of you runs wide, and once or twice a leg one goes down */
  _drama(dt) {
    this._evT -= dt; if (this._evT > 0) return;
    this._evT = 9 + 11 * Math.random();
    const p = this.player, c = this.racers.filter((r) => r.alive && r.st !== 'recover' && !(PACE[r.name] || {}).lead && r.u - p.pos.z > 6 && r.u - p.pos.z < 90 && r.u - Z0 < LEN - 80);
    if (!c.length || Math.random() > 0.6) return;
    const r = c[(Math.random() * c.length) | 0], crash = this.crashes < 2 && Math.random() < 0.3;
    r.st = 'recover'; r.stT = crash ? 5 : 2.6; r.speed *= crash ? 0.25 : 0.65; r.wob = 1; r.latS = (r.latS || 0) + (Math.random() < 0.5 ? -0.7 : 0.7); if (crash) this.crashes++;
    this.fx?.emit(r.x, r.y + 0.3, r.z, crash ? 60 : 22, { spread: crash ? 6 : 3.5, up: crash ? 4 : 2, col: [0.5, 0.38, 0.25], size: 0.14, life: 1.2, g: 3, drag: 2 });
    this.toast(crash ? `${r.name} is down!` : `${r.name} ran wide!`);
  }

  /** record this run twice a second, and ride the saved best run alongside as a ghost */
  _ghost(dt, prog) {
    this._recT -= dt; if (this._recT <= 0) { this._recT += 0.5; this.rec.push(Math.round(prog * 10), Math.round((this.pLat || 0) * 10)); }
    const g = this.ghost, G = this.ghostG; if (!g) { G.visible = false; return; }
    const q = this.t / 0.5, i = Math.floor(q), f = q - i, d = g.d;
    if (i * 2 + 3 >= d.length) { G.visible = false; return; }
    const u = (d[i * 2] + (d[i * 2 + 2] - d[i * 2]) * f) / 10, lat = (d[i * 2 + 1] + (d[i * 2 + 3] - d[i * 2 + 1]) * f) / 10;
    const c = this.field.corridorAt(0, Z0 + u, this._gc || (this._gc = {})), x = c.x - c.tz * lat, z = c.z + c.tx * lat;
    G.position.set(x, this.field.height(x, z), z); G.rotation.y = Math.atan2(c.tx, c.tz);
    const dd = Math.hypot(x - this.player.pos.x, z - this.player.pos.z); G.visible = dd > 3.5 && dd < 160;
    this.ghostGap = u - prog;
  }

  /** riders rubbing handlebars: both get thrown into a short wobble that scrubs speed */
  _nudge(dt) {
    const p = this.player, rs = this.racers, pl = this.pLat || 0;
    for (const r of rs) { r.nudgeCd = Math.max(0, (r.nudgeCd || 0) - dt); if (r.nudgeS > 0) { r.speed *= Math.pow(0.75, Math.min(dt, r.nudgeS) / 0.3); r.nudgeS -= dt; } }   // a bump costs 25% of speed, eased in over 0.3 s
    this.pCd = Math.max(0, (this.pCd || 0) - dt);
    for (let i = 0; i < rs.length; i++) {
      const a = rs[i]; if (!a.alive || a.u - Z0 > LEN + 10) continue;
      for (let j = i + 1; j < rs.length; j++) {
        const b = rs[j]; if (a.nudgeCd > 0 || b.nudgeCd > 0 || Math.abs(a.u - b.u) > 1.5) continue;
        const dl = (b.latS || 0) - (a.latS || 0); if (Math.abs(dl) > 0.62) continue;
        const sg = dl >= 0 ? 1 : -1;
        for (const [r, d] of [[a, -sg], [b, sg]]) { r.nudgeCd = 1.6; r.wob = Math.max(r.wob || 0, 0.8); r.latS = (r.latS || 0) + d * 0.12; r.nudgeT = 0.9; r.nudgeS = 0.3; }
        this.nudges++;
      }
      if (this.pCd <= 0 && Math.abs(a.u - p.pos.z) < 1.5 && Math.abs((a.latS || 0) - pl) < 0.62 && p.speed > 3) {
        const sg = (a.latS || 0) >= pl ? 1 : -1;
        this.pCd = 2.2; a.nudgeCd = 1.6; a.wob = Math.max(a.wob || 0, 0.8); a.latS = (a.latS || 0) + sg * 0.12; a.nudgeT = 0.9; a.nudgeS = 0.3;
        p.nudge?.(-sg); this.nudges++;
        if (this._toastT <= 0) { this._toastT = 2.5; this.toast(`Bumped ${a.name}!`); }
      }
    }
  }

  _stakes() {
    const on = this.state !== 'off'; this.stakes.visible = on; if (!on) return;
    const k0 = Math.floor((this.progress() - 12) / ST_GAP);
    if (k0 === this._sk0) return;
    const f = this.field, m = this._m || (this._m = new THREE.Matrix4()), c = this._cs || (this._cs = {}), z0 = new THREE.Matrix4().makeScale(0, 0, 0);
    const from = this._sk0 < -90 || k0 - this._sk0 >= ST_N ? k0 : this._sk0 + ST_N;   // ring buffer: only the studs that just came into range get computed
    this._sk0 = k0;
    for (let k = from; k < k0 + ST_N; k++) {
      const u = Z0 + k * ST_GAP, inRange = u > Z0 - 12 && u < Z0 + LEN + 30, slot = ((k % ST_N) + ST_N) % ST_N;
      const cc = f.corridorAt(0, u, c), nx = -cc.tz, nz = cc.tx;
      for (let sd = 0; sd < 2; sd++) {
        const lo = (sd ? 1 : -1) * cc.half, x = cc.x + nx * lo, z = cc.z + nz * lo;
        if (inRange) { m.makeTranslation(x, f.height(x, z), z); this.stakes.setMatrixAt(slot * 2 + sd, m); } else this.stakes.setMatrixAt(slot * 2 + sd, z0);
      }
    }
    this.stakes.instanceMatrix.needsUpdate = true;
  }

  /** pickups around a point, straight from the deterministic field (works for chunks that aren't streamed in) */
  _pk(x, z) {
    const S = WORLD.chunkSize, cx = Math.floor(x / S), cz = Math.floor(z / S), out = [];
    for (let dz = 0; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const k = `${cx + dx},${cz + dz}`;
      let l = this._pkc.get(k);
      if (!l) { l = this.field.pickupsIn((cx + dx) * S, (cz + dz) * S, S); this._pkc.set(k, l); if (this._pkc.size > 400) this._pkc.delete(this._pkc.keys().next().value); }
      for (const q of l) out.push(q);
    }
    return out;
  }

  /** the shared economy: rivals ride through the same coins and energy cells you do, burn their battery, and hit the same checkpoints */
  _economy(dt) {
    this._ea = (this._ea || 0) + dt; if (this._ea < 0.033) return; dt = this._ea; this._ea = 0;   // 30 Hz is plenty
    const w = this.world, p = this.player, prog = this.progress();
    this._toastT = Math.max(0, this._toastT - dt);
    for (const r of this.racers) {
      if (r.u - Z0 >= LEN) continue;
      r.bat = 1;   // no battery in track mode
      if (r.mult > 1 && (r.multT -= dt) <= 0) { r.mult--; r.multT = 10; }   // a rival's combo fades unless it keeps clearing things
      r.ef = r.bat > 0.12 ? 1 : 0.72;                                   // flat battery: limping
      if (w) for (const pk of this._pk(r.x, r.z)) {
        if (this._gone.has(pk.id) || w.taken.has(pk.id) || !this._wants(r, pk)) continue;   // a rider with a full pack leaves the cell for whoever is behind
        const ox = pk.x - r.x, oz = pk.z - r.z, dy = pk.y - r.y;
        if (ox * ox + oz * oz > 7.84 || (pk.kind === 'coin' ? (dy < -0.4 || dy > 2.05) : Math.abs(dy - 1) > 2.6)) continue;
        this._gone.add(pk.id); w.takeById(pk.id);
        if (pk.kind === 'coin') r.coins += r.mult || 1;
        else {
          r.cells++; r.bat = Math.min(1, r.bat + 0.4);
          if (this._toastT <= 0 && Math.abs(r.u - p.pos.z) < 30 && r.u > p.pos.z - 4) { this._toastT = 4; this.toast(`${r.name} grabbed the energy cell`); }
        }
      }
    }
    // checkpoints: split time against the rivals, and everyone gets a small recharge
    for (const cp of this.cps) {
      for (const r of this.racers) if (cp.rt[r.name] == null && r.u >= cp.u) { cp.rt[r.name] = this.t; r.bat = Math.min(1, r.bat + 0.2); }
      if (cp.pt == null && p.pos.z >= cp.u) {
        cp.pt = this.t;
        const times = Object.values(cp.rt); this.run.bat = Math.min(1, this.run.bat + 0.2);
        let msg;
        if (!times.length) msg = `Mile ${cp.mile} - you lead the race`;
        else { const best = Math.min(...times), d = this.t - best; msg = `Mile ${cp.mile} - ${d <= 0 ? '' : '+'}${d.toFixed(1)}s ${d <= 0 ? 'ahead' : 'behind'}`; }
        this.toast(msg); this.audio.pickup?.(); this.audio.cheer?.(0.5);
      }
    }
    // overtakes and milestones
    this._passT = Math.max(0, (this._passT || 0) - dt);
    for (const r of this.racers) {
      const gap = r.u - p.pos.z;
      if (r.was == null) r.was = gap > 0;
      if (r.was && gap < -4) { r.was = false; this.flow = Math.min(1, this.flow + 0.08); if (this._passT <= 0) { this._passT = 2; this.toast(r.name === this.nem && !this._nemDone ? `Got ${r.name} back!` : `Passed ${r.name}!`); if (r.name === this.nem) this._nemDone = true; this.audio.whoop?.(); } }
      else if (!r.was && gap > 4) { r.was = true; if (this._passT <= 0) { this._passT = 2; this.toast(`${r.name} passed you`); } }
    }
    const left = (LEN - prog) / 1609.34;
    if (!this._ms) this._ms = {};
    if (!this._ms.half && left < RACE_MILES / 2) { this._ms.half = 1; this.toast('Halfway there'); }
    if (!this._ms.att && left < 0.5) { this._ms.att = 1; this.toast('Half a mile left - the hunters are attacking!'); }
    if (!this._ms.last && left < 1 && RACE_MILES > 1.5) { this._ms.last = 1; this.toast('Final mile - empty the tank!'); }
    if (!this._ms.k5 && left < 0.31) { this._ms.k5 = 1; this.toast('500 m to the line'); }
    // slipstream: tuck in behind a rider (close, centred on their wheel) for a small speed bonus
    let dr = 0;
    for (const r of this.racers) {
      const gap = r.u - p.pos.z, lat = Math.abs((r.latS || 0) - (this.pLat || 0));
      if (gap > 1.5 && gap < 13 && lat < 1.5 && p.speed > 6) { dr = 1 - gap / 16; break; }
    }
    this.draft += (dr - this.draft) * Math.min(1, dt * 3);
    p.boost = 1 + 0.07 * this.draft;
  }

  /** each rival only wants some of the coins (their own taste, fixed per coin), so the leader can't hoover up a whole run */
  _wants(r, pk) {
    if (pk.kind === 'battery') return r.bat <= 0.62;
    let h = 7; const k = pk.id + r.name; for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0;
    return (h % 1000) / 1000 < r.greed * 0.5;
  }

  _near(r, minA, maxA, kind) {
    let best = null, bs = 1e9;
    for (const p of this._pk(r.x, r.z)) {
      if ((kind && p.kind !== kind) || this._gone.has(p.id) || this.world.taken.has(p.id) || !this._wants(r, p)) continue;
      const a = p.z - r.z; if (a < minA || a > maxA || Math.abs(p.x - r.x) > 14) continue;
      const sc = a + 2.5 * Math.abs(p.x - r.x); if (sc < bs) { bs = sc; best = p; }
    }
    return best;
  }

  _stats() {
    const rows = this.racers.map((r) => {
      const fin = r.finishT != null ? r.finishT : this.t + Math.max(0, LEN - (r.u - Z0)) / Math.max(8, r.speed || 12);
      return { name: r.name, hex: r.hex, t: fin, est: r.finishT == null || r.finishT > this.t, coins: r.coins, cells: r.cells, extra: -5 * r.slips };
    });
    rows.push({ name: 'You', me: true, t: this.t, est: false, coins: this.run.coins, cells: this.run.cells, extra: Math.min(20, 2 * this.run.cleans) });
    rows.sort((a, b) => a.t - b.t);
    rows.forEach((r, i) => { r.place = i + 1; r.pts = PTS[i] + r.extra; });
    return rows;
  }

  /**
   * Rival brains. Steering behaviours on the lateral line (lane preference, separation, overtaking on the roomier side)
   * and on speed (arrive behind a rider they can't get past), plus a small state machine per rider:
   * cruise -> draft (tucked in behind someone) -> attack (a burst to pass you) / defend (block your line) -> recover (after a mistake).
   */
  _think(dt) {
    const p = this.player, f = this.field;
    const all = this.racers.map((r) => ({ u: r.u, lat: r.latS || 0, v: r.speed, r })).concat([{ u: p.pos.z, lat: this.pLat || 0, v: p.speed, me: true }]);
    for (const r of this.racers) {
      const half = f.corridorAt(0, r.u, this._c2 || (this._c2 = {})).half, lim = half * 0.85, me = r.latS || 0;
      let latT = r.off * half * 0.6, cap = Infinity, ahead = null, aheadD = 1e9;
      for (const o of all) {
        if (o.r === r) continue;
        const du = o.u - r.u, dl = o.lat - me;
        if (du > 0 && du < 14 && Math.abs(dl) < 1.4 && du < aheadD) { ahead = o; aheadD = du; }
        if (Math.abs(du) < 2.6 && Math.abs(dl) < 1.7) {                       // separation (ties broken by who is ahead)
          const sg = Math.abs(dl) > 0.05 ? Math.sign(dl) : (du > 0 ? 1 : -1) * (r.off >= 0 ? -1 : 1);
          latT -= sg * (1.7 - Math.abs(dl)) * 2.2;
          if (Math.abs(dl) < 0.9 && du > 0 && du < 1.6) cap = Math.min(cap, o.v * 0.96);   // can't get beside: ease off behind
        }
      }
      r.stT = (r.stT || 0) - dt; r.cool = Math.max(0, (r.cool || 0) - dt);
      let st = r.st || 'cruise';
      const pdu = p.pos.z - r.u;                      // + : you are ahead of this rider
      if (st === 'recover') { if (r.stT <= 0) st = 'cruise'; }
      else if (st === 'attack' && r.stT > 0) { /* keep pushing */ }
      else if (pdu > 0 && pdu < 25 && r.cool <= 0) { st = 'attack'; r.stT = 6; r.cool = 16 + 10 * Math.random(); }
      else if (pdu < 0 && pdu > -9) st = 'defend';
      else if (ahead && aheadD > 2.5 && aheadD < 12) st = 'draft';
      else st = 'cruise';
      if (st === 'defend') latT = this.pLat || 0;                     // sit on your line
      if (ahead && aheadD < 7 && ahead.v < r.speed + 0.5) {          // overtake on the side with more room
        const side = ahead.lat > 0 ? -1 : 1, want = ahead.lat + side * 1.7;
        if (Math.abs(want) <= lim) latT = want; else cap = ahead.v;   // no room: arrive and sit behind
      }
      // go for coins and cells: cells first when the battery is low, coins with a rider-specific appetite
      r.tgtT -= dt;
      if (r.tgtT <= 0 && this.world && st !== 'recover') {
        r.tgtT = 0.25;
        const hungry = r.bat < 0.55, pk = this._near(r, 3, hungry ? 60 : 38, hungry ? 'battery' : null) || (hungry ? this._near(r, 3, 30, null) : null);
        if (pk && (!r.tgt || r.tgt.id !== pk.id)) r.tgtOk = true;
        r.tgt = pk;
      }
      if (r.tgt && r.tgtOk && !this._gone.has(r.tgt.id) && !this.world.taken.has(r.tgt.id) && r.tgt.z > r.z && st !== 'defend' && !(ahead && aheadD < 6)) {
        const c2 = this._c2, dl = (r.tgt.x - r.x) * -c2.tz + (r.tgt.z - r.z) * c2.tx;
        latT = me + dl; r.wantLim = half * 0.97;
      } else r.wantLim = lim;
      r.nudgeT = Math.max(0, (r.nudgeT || 0) - dt);
      r.mul = (1 - 0.06 * Math.min(1, r.nudgeT / 0.9)) * (st === 'recover' ? 0.45 + 0.55 * Math.max(0, 1 - r.stT / 3) : st === 'attack' ? 1.09 : st === 'draft' ? 1.04 : st === 'defend' ? 1.02 : 1) * (r.ef || 1);
      r.cap = Math.max(cap, 0.82 * r.base * (r.band || 1)); r.latT = Math.max(-r.wantLim, Math.min(r.wantLim, latT)); r.st = st;
    }
  }

  _confetti() {
    const f = this.field, c = f.corridorAt(0, Z0 + LEN, {}), y = f.height(c.x, c.z) + 5;
    const cols = [[1, 0.2, 0.2], [1, 0.85, 0.2], [0.3, 0.8, 1], [0.4, 1, 0.5], [1, 1, 1], [1, 0.5, 0.9]];
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) this.fx?.emit(c.x - c.tz * s * 3, y, c.z + c.tx * s * 3, 40, { vx: -s * 1.5 * -c.tz, vz: s * 1.5 * c.tx, vy: 7, spread: 5, up: 4, col: cols[k], colJ: 0.05, size: 0.16, life: 3.2, g: 5, drag: 0.7, glow: 0.2 });
    this.audio.pickup?.();
  }

  _hud() {
    if (!this.el) return;
    const prog = this.progress(), left = Math.min(RACE_MILES, Math.max(0, (LEN - prog) / 1609.34));
    const pos = 1 + this.racers.filter((r) => (r.finishT != null && this.state !== 'done') || r.u - Z0 > prog).length;
    let ah = null, bh = null;
    if (this.state === 'run') for (const r of this.racers) {
      if (!r.alive || r.finishT != null) continue; const g = r.u - Z0 - prog;
      if (g > 0 && (!ah || g < ah.g)) ah = { g, r }; else if (g <= 0 && (!bh || g > bh.g)) bh = { g, r };
    }
    const chip = (o, up) => o ? `<br><span class="gap" style="color:#${o.r.hex.toString(16).padStart(6, '0')}">${up ? '▲' : '▼'} ${o.r.name}${o.r.name === this.nem ? ' ★' : ''} ${Math.round(Math.abs(o.g) / 2) * 2} m</span>` : '';
    const chips = chip(ah, 1) + chip(bh, 0);
    // medal pace: against the medal splits at this distance (from 150 m in)
    let pace = '';
    if (this.state === 'run' && prog > 150) {
      const M = this.medals(), fr = prog / LEN; let i = M.findIndex((x) => this.t <= x[1] * fr);
      if (i < 0) { const d = this.t - M[3][1] * fr; pace = `<br><span class="pace" style="color:#ff7a6a">BRONZE +${d.toFixed(1)}</span>`; }
      else { const d = this.t - M[i][1] * fr; pace = `<br><span class="pace" style="color:${M[i][2]}">${M[i][0]} PACE ${d <= 0 ? '−' : '+'}${Math.abs(d).toFixed(1)}</span>`; }
    }
    const key = `${pos}|${left.toFixed(1)}|${Math.floor(this.t * 5)}|${this.state}|${chips.length}|${pace}|${ah ? Math.round(ah.g / 2) : ''}|${bh ? Math.round(bh.g / 2) : ''}`;
    if (key === this._k) return; this._k = key;
    this.el.innerHTML = `<b>P${pos}</b><small>/${this.racers.length + 1}</small><br>${left.toFixed(1)} mi to go<br><span>${fmt(this.t)}</span>${pace}${`<br><em style="color:#ffcf7a">Leg ${this.seg % TOUR_LEGS + 1}/${TOUR_LEGS}${this.legMul > 1 ? ' · +' + Math.round((this.legMul - 1) * 100) + '%' : ''}</em>`}${chips}${this.draft > 0.25 ? '<br><em>DRAFT</em>' : ''}`;
    this._board(prog);
  }

  /** live leaderboard: order on the road, coins banked, and the time gap to you */
  _board(prog) {
    return;   // no live leaderboard: the race is too fast to read it; results are shown at the finish
    if (!this.board || this.state === 'grid') return;
    const now = performance.now(); if (now - (this._bt || 0) < 250) return; this._bt = now;
    const sp = Math.max(6, this.player.speed);
    const rows = this.racers.map((r) => ({ n: r.name, hex: r.hex, u: r.u - Z0, c: r.coins, b: r.bat }))
      .concat([{ n: 'YOU', me: true, u: prog, c: this.run.coins, b: this.run.bat }]).sort((a, b) => b.u - a.u);
    const hx = (n) => '#' + n.toString(16).padStart(6, '0');
    this.board.innerHTML = rows.map((r, i) => {
      const g = (r.u - prog) / sp, gs = r.me ? '' : `${g > 0 ? '+' : '-'}${Math.abs(g).toFixed(1)}s`;
      return `<div class="${r.me ? 'me' : ''}"><i style="background:${r.me ? '#ffb02e' : hx(r.hex)}"></i><b>${i + 1}</b>${r.n}<span class="c">●${r.c}</span><span class="e ${r.b < 0.2 ? 'lo' : ''}">⚡${Math.round(r.b * 100)}</span><span class="g">${gs}</span></div>`;
    }).join('');
    const pc = (u) => Math.max(0, Math.min(100, u / LEN * 100)).toFixed(1);
    this.board.innerHTML += `<div class="pb">${this.cps.map((c) => `<s style="left:${pc(c.u - Z0)}%"></s>`).join('')}${rows.slice().reverse().map((r) => `<u class="${r.me ? 'me' : ''}" style="left:${pc(r.u)}%;background:${r.me ? '#ffb02e' : hx(r.hex)}"></u>`).join('')}</div>`;
    this.board.style.display = 'block';
  }

  /** course record: best average speed on this world at this difficulty, kept on this device. Beat it for +50, ride close to it for up to +30. */
  _record(mph) {
    const key = `rec:${this.field?.bid}:${this.tier ?? 1}`;
    let old = 0; try { old = +localStorage.getItem(key) || 0; } catch (e) { /* storage unavailable */ }
    let bonus, note;
    if (!old) { bonus = 20; note = 'course record set'; }
    else if (mph > old) { bonus = 50; note = 'NEW COURSE RECORD'; }
    else { bonus = Math.round(30 * Math.max(0, Math.min(1, (mph / old - 0.85) / 0.15))); note = `record ${old.toFixed(1)}`; }
    if (mph > old) { try { localStorage.setItem(key, mph.toFixed(2)); } catch (e) { /* storage unavailable */ } }
    return { bonus, note };
  }

  /** best times per difficulty, kept on this device */
  _leaderboard(me) {
    const tier = ['Easy', 'Normal', 'Hard'][this.tier ?? 1], key = `lb:${this.tier ?? 1}`;
    let list = []; try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { /* storage unavailable */ }
    const entry = { t: +me.t.toFixed(2), leg: this.seg + 1, up: Math.round((this.legMul - 1) * 100), d: Date.now() };
    list.push(entry); list.sort((x, y) => x.t - y.t); list = list.slice(0, 5);
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
    const rank = list.findIndex((x) => x.d === entry.d && x.t === entry.t) + 1;
    return { tier, rank, html: `<tr><th colspan="3">Best times · ${tier}</th></tr>` + list.map((x, i) => `<tr class="${i + 1 === rank ? 'me' : ''}"><td>${i + 1}</td><td>${fmt(x.t)}</td><td>Leg ${x.leg}${x.up ? ' · +' + x.up + '%' : ''}</td></tr>`).join('') };
  }

  _results(pos) {
    const n = this.racers.length + 1, o = ord(pos);
    this.res.querySelector('.place').textContent = o;
    const rows = this._stats(), me = rows.find((r) => r.me);
    // score = placement tier + speed bonus against the course record (per world and difficulty) + clean-riding extras
    const place = me.pts - me.extra, mph = LEN / me.t * 2.23694, rec = this._record(mph);
    me.pts += rec.bonus;
    const style = Math.min(40, this.style || 0); me.pts += style;
    // nemesis: whoever finished right in front of you last leg. Beat them for a bonus; whoever is right in front now is next
    let extraNote = '';
    if (this.nem) { const nr = rows.find((r) => r.name === this.nem); if (nr && me.place < nr.place) { me.pts += 15; extraNote += ` · Nemesis ${this.nem} beaten <b>+15</b>`; } }
    store.set('nem', pos > 1 ? rows[me.place - 2].name : null);
    // ghost: keep this run if it is the best on this course
    let ghostNote = '';
    if (this.ghost) { const d = this.ghost.t - this.t; ghostNote = `  ·  ghost ${d >= 0 ? d.toFixed(1) + 's behind you' : (-d).toFixed(1) + 's ahead'}`; }
    if (!this.ghost || this.t < this.ghost.t) store.set(this.ghostKey, { t: +this.t.toFixed(2), d: this.rec });
    // daily course: one shared course a day, best time kept
    if (this.daily) { const k = `daily:${this.daily}:${this.tier ?? 1}`, old = store.get(k, 0); if (!old || this.t < old) store.set(k, +this.t.toFixed(2)); ghostNote += `  ·  daily best ${fmt(old && old < this.t ? old : this.t)}`; }
    // tour: points carry across five legs; the last leg ends on the podium
    const legTour = {}; for (const r of rows) { const k = r.me ? 'You' : r.name; this.tourPts[k] = (this.tourPts[k] || 0) + r.pts; legTour[k] = r.pts; }
    const legNo = this.seg % TOUR_LEGS + 1, st = Object.entries(this.tourPts).sort((a, b) => b[1] - a[1]), myRank = st.findIndex((x) => x[0] === 'You') + 1;
    const tourDone = legNo === TOUR_LEGS, tourBonus = tourDone ? [100, 60, 40][myRank - 1] || 0 : 0;
    const tEl = this.res.querySelector('.tour');
    if (tEl) tEl.innerHTML = tourDone
      ? `<div class="pod"><b>TOUR COMPLETE</b> · you finished ${ord(myRank)} overall${tourBonus ? ` <b>+${tourBonus}</b>` : ''}</div><div class="steps">${[1, 0, 2].map((i) => st[i] ? `<span class="s${i}"><i>${i + 1}</i>${st[i][0]}<small>${st[i][1]}</small></span>` : '').join('')}</div>`
      : `Tour after leg ${legNo}/${TOUR_LEGS}: ${st.slice(0, 3).map((x, i) => `${i + 1} ${x[0]} ${x[1]}`).join(' · ')}${myRank > 3 ? ` · ${myRank} You ${this.tourPts.You}` : ''}`;
    this.tourDone = tourDone;
    this.total = (this.total || 0) + me.pts + tourBonus;
    this._lastLeg = tourDone ? null : { tour: legTour, pts: me.pts };
    // medals: Ace / Gold / Silver / Bronze times for this course; the best one you have won is kept
    const M = this.medals(), mi = M.findIndex((x) => this.t <= x[1]), mk = `md:${this.field.bid}:${this.field.seed}:${this.tier ?? 1}`, old = store.get(mk, 9);
    if (mi >= 0 && mi < old) store.set(mk, mi);
    const best = Math.min(old, mi < 0 ? 9 : mi), tgt = mi < 0 ? 3 : mi - 1;
    const mEl = this.res.querySelector('.medals');
    if (mEl) mEl.innerHTML = M.slice().reverse().map((x, j) => { const i = 3 - j; return `<span class="m ${i === mi ? 'won' : ''} ${i >= mi && mi >= 0 ? 'got' : ''}" style="--c:${x[2]}"><b>${x[0]}</b>${fmt(x[1])}</span>`; }).join('')
      + `<div class="mnext">${mi === 0 ? 'ACE TIME - unbeatable riding' : `${(this.t - M[tgt][1]).toFixed(1)} s from <b style="color:${M[tgt][2]}">${M[tgt][0]}</b> - retry?`}${best < 9 && best < (mi < 0 ? 9 : mi) ? ` · course best ${M[best][0].toLowerCase()}` : ''}</div>`;
    this.medalIdx = mi;
    const sx = this.res.querySelector('.extras');
    if (sx) sx.innerHTML = `${this.shortTaken ? `Shortcuts <b>${this.shortClean}/${this.shortTaken}</b>${this.shortFell ? ` (${this.shortFell} short)` : ''} · ` : ''}Tricks <b>${this.tricks}</b>${this.bails ? ` · ${this.bails} bailed` : ''} · Near misses <b>${this.nearMiss}</b>`;
    // lifetime points unlock bike paint
    { const b0 = bank(), b1 = b0 + me.pts + tourBonus; store.set('bank', b1); const un = PAINTS.filter((x) => x[1] > b0 && x[1] <= b1).map((x) => x[0]); const nx = PAINTS.find((x) => x[1] > b1);
      extraNote += `<br>Lifetime <b>${b1}</b>${un.length ? ` · <b>Unlocked ${un.join(', ')} paint!</b>` : nx ? ` · ${nx[1] - b1} to ${nx[0]} paint` : ''}`; }
    const top = rows.slice().sort((a, b) => b.pts - a.pts), champ = top[0], mine = top.indexOf(me) + 1;
    const sc = this.res.querySelector('.score');
    if (sc) sc.innerHTML = `Placement <b>${place}</b> · Speed <b>+${rec.bonus}</b> (${mph.toFixed(1)} mph${rec.note ? ' · ' + rec.note : ''}) · Clean <b>${me.extra >= 0 ? '+' : ''}${me.extra}</b> · Style <b>+${style}</b><br>Leg score <b>${me.pts}</b> · Run total <b>${this.total}</b>${extraNote}`;
    this.res.querySelector('.msg').textContent = (pos === 1 ? 'You won the segment!' : pos <= 3 ? `Podium finish - ${o}` : `Finished ${o} of ${n}`) + (champ === me ? '  ·  Top score ★' : `  ·  ${ord(mine)} on points`);
    const tbl = this.res.querySelector('.tbl');
    const shown = rows.filter((r) => r.place <= 5 || r.me);
    if (tbl) tbl.innerHTML = '<tr><th></th><th></th><th>Time</th><th>Pts</th></tr>' + shown.map((r, i) =>
      `${i > 0 && r.place - shown[i - 1].place > 1 ? '<tr><td colspan="4" style="opacity:.4;padding:0">⋮</td></tr>' : ''}<tr class="${r.me ? 'me' : ''}"><td>${r.place}</td><td>${r.me ? 'You' : r.name}${champ === r ? ' ★' : ''}</td><td>${r.est ? '~' : ''}${fmt(r.t)}</td><td><b>${r.pts}</b></td></tr>`).join('');
    const lb = this._leaderboard(me), lbEl = this.res.querySelector('.lb');
    if (lbEl) lbEl.innerHTML = lb.html;
    this.res.querySelector('.time').textContent = `${fmt(this.t)}  ·  ${RACE_MILES} mile${RACE_MILES === 1 ? "" : "s"}  ·  leg ${legNo}/${TOUR_LEGS}${ghostNote}${lb.rank === 1 ? '  ·  New best time!' : lb.rank ? `  ·  #${lb.rank} on the ${lb.tier} board` : ''}`;
    const q = this.res.querySelector('.ask');
    if (q) q.textContent = tourDone ? 'Start the next tour?' : pos === 1 ? `Continue to next segment? Rivals will ride ${Math.round(((this.legMul * 1.05) - 1) * 100)}% harder.` : 'Continue to next segment?';
    this.won = pos === 1;
    this.res.style.display = 'flex';
    this.onDone?.(pos);
  }
}
