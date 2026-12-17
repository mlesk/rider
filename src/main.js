import * as THREE from 'three';
import { Engine } from './engine/Engine.js';
import { QUALITY, detectQuality } from './engine/Config.js';
import { Field } from './engine/Field.js';
import { Materials } from './engine/Materials.js';
import { World } from './engine/World.js';
import { Atmosphere, PRESETS } from './engine/Atmosphere.js';
import { BIOMES, BIOME_ORDER } from './engine/Biomes.js';
import { Input } from './engine/Input.js';
import { BikeRig } from './engine/Bike.js';
import { Wildlife } from './engine/Wildlife.js';
import { Rider } from './engine/Rider.js';
import { Player } from './engine/Player.js';
import { U } from './engine/Shared.js';
import { Grass } from './engine/Grass.js';
import { Race, PAINTS, TOUR_LEGS, RACE_MILES, bank } from './engine/Race.js';
import { BAY_SEGS, segIndex } from './engine/Bay.js';
import { Particles, DEBRIS } from './engine/Particles.js';
import { Run } from './engine/Run.js';
import { AudioEngine } from './engine/Audio.js';
import { loadAssetKit } from './engine/AssetKit.js';
import { loadScan } from './engine/Scan.js';

const params = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);
const debug = params.has('debug');
window.__paused = params.has('paused');

const qualityName = detectQuality();
const quality = { ...QUALITY[qualityName] };
let seed = parseInt(params.get('seed') ?? '', 10);
if (!Number.isFinite(seed)) seed = 1 + Math.floor(Math.random() * 99999);

const engine = new Engine($('view'), quality);
const { scene, camera, renderer } = engine;
const input = new Input($('view'));
const audio = new AudioEngine();
const player = new Player(camera, input, audio);
const bikeRig = new BikeRig();
const wildlife = new Wildlife(scene, audio);
const rider = new Rider(scene);
const run = new Run((m) => toast(m));
const fx = new Particles(scene, 2800);
run.fx = (kind, p) => {   // pickups burst into sparkles
  if (kind === 'coin') fx.emit(p.x, p.y, p.z, 14, { spread: 2.6, up: 1.5, col: [3.2, 2.3, 0.6], colJ: 0.2, size: 0.05, life: 0.5, g: 2, drag: 3, glow: 1 });
  else if (kind === 'battery') fx.emit(p.x, p.y, p.z, 30, { spread: 3.5, up: 2.5, col: [0.6, 3.0, 0.9], size: 0.07, life: 0.7, g: 1, drag: 2.5, glow: 1 });
  else if (kind === 'splash') fx.emit(p.x, p.y, p.z, 70, { spread: 4.5, up: 5.5, col: [0.75, 0.85, 0.95], colJ: 0.15, size: 0.07, life: 0.9, g: 9.8, drag: 1.2, pos: 1.2 });
};
player.onBump = () => run.breakCombo();
const FR = [{ color: 0xd8352b, off: 1.0, amp: 11, w: 0.13, ph: 0.5, rel: -7 }, { color: 0xe8b520, off: -1.0, amp: 13, w: 0.1, ph: 2.4, rel: 5, helmet: 0x2a2a2d }, { color: 0x6a3bb5, off: 0.2, amp: 9, w: 0.17, ph: 4.4, rel: -13, helmet: 0xd04030 }];
const friends = FR.map((o) => new Rider(scene, { ...o, mode: 'friend' }));
let nFriends = 2;
// chase camera: your own bike and rider, seen from behind
const me = new Rider(scene, { color: 0xf08a24, helmet: 0x18181a, frame: 0xd8561c, mode: 'me' });
let chase = false; try { chase = localStorage.getItem('cam') === 'chase'; } catch (e) { /* sandbox */ }
const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), _v = new THREE.Vector3();
let camInit = false;
const setCam = (c) => { chase = c; camInit = false; try { localStorage.setItem('cam', c ? 'chase' : 'fp'); } catch (e) { /* sandbox */ } const b = document.querySelector('.btn-cam'); if (b) b.textContent = c ? 'CAM: CHASE' : 'CAM: RIDER'; };
input.onCam = () => { setCam(!chase); toast(chase ? 'Chase camera' : 'Rider camera'); };
let mode = params.get('mode') === 'roam' ? 'roam' : 'track';   // track is the default
let race = null;
// East Bay world: other cyclists riding the other way, keeping to their right (your left)
const ONC = [0x2a6fdb, 0xe2e2e2, 0x3c9a4c].map((c, i) => Object.assign(new Rider(scene, { color: c, helmet: i === 1 ? 0x222222 : 0xf0f0ee, mode: 'oncoming' }), { base: 6 + i * 1.2 }));
const oncoming = () => (field && field.biome.rail ? ONC.filter((r) => r.alive) : []);
const allRiders = () => (mode === 'track' ? race.racers.filter((r) => r.alive) : [rider, ...friends.slice(0, nFriends)]).concat(oncoming());
let placeIdx = -1;
const _oc = {};
function bayTraffic(dt) {
  if (!field.biome.rail) { for (const r of ONC) { r.alive = false; r.g.visible = false; } return; }
  const p = player.pos, c = field.corridorAt(0, p.z, _oc), pLat = (p.x - c.x) * -c.tz + (p.z - c.z) * c.tx;
  ONC.forEach((r, i) => {
    if (!r.alive || r.u < p.z - 40 || r.u > p.z + 320) { r.off = -0.5; r.placeAt(field, 0, p.z + 160 + i * 70 + Math.random() * 60, -1); r.go = true; r.hitT = -9; }
    const half = field.corridorAt(0, r.u, _oc).half, lim = half * 0.85, du = r.u - p.z;
    let latT = -half * 0.5;
    if (du > 0 && du < 28 && Math.abs(pLat - (r.latS || 0)) < 1.4) latT = pLat > (r.latS || 0) ? -lim : Math.min(lim, pLat + 1.5);   // swerve away from you
    r.latT = Math.max(-lim, Math.min(lim, latT));
    if (Math.abs(du) < 1.0 && Math.abs(pLat - (r.latS || 0)) < 0.75 && player.grounded && timeAcc - r.hitT > 2) { r.hitT = timeAcc; player.bump(0.5); run.breakCombo('Watch the oncoming riders!'); }
  });
  const pi = segIndex(Math.max(0, p.z));
  if (pi !== placeIdx) { if (placeIdx >= 0 || mode !== 'track') toast(BAY_SEGS[pi].name); placeIdx = pi; }
}
camera.add(bikeRig.group); scene.add(camera);
player.onHit = (k) => {   // eyes squeeze shut a moment, red edge, phone buzzes where the browser allows it
  const w = $('wince'); w.style.transition = 'opacity .06s'; w.classList.add('on'); w.style.filter = `opacity(${0.55 + 0.45 * k})`;
  clearTimeout(player._wt); player._wt = setTimeout(() => { w.style.transition = 'opacity .5s'; w.classList.remove('on'); }, 160 + 220 * k);
  try { navigator.vibrate?.(k > 0.6 ? [70, 35, 110] : [55]); } catch (e) { /* unsupported */ }
};
const materials = new Materials(renderer, quality);
const atmosphere = new Atmosphere(scene, renderer, camera, quality);
let kit = new Map();

let field, world, grass;
let biomeId = BIOMES[params.get('world')] ? params.get('world') : mode === 'track' ? BIOME_ORDER[Math.floor(Math.random() * BIOME_ORDER.length)] : 'forest';   // track mode starts in a random world
const biome = () => BIOMES[biomeId];
let ready = false;
let timeAcc = 0;

// track mode rides a small pool of fixed courses per world (so course records and ghosts mean something), under a look that changes every leg
const fixedSeed = params.has('seed');
let daily = false, keepSeed = false;
const today = () => { const d = new Date(); return { key: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, n: d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() }; };
const courseSeed = (bid) => 4100 + BIOME_ORDER.indexOf(bid) * 10 + Math.floor(Math.random() * 3);
const LOOKS = ['day', 'sunset', 'rain', 'dawn', 'night'];
const legLook = () => {
  const l = PRESETS[params.get('look')] ? params.get('look') : LOOKS[(daily ? today().n : race.seg) % LOOKS.length];
  return l === 'day' ? biome().presets[0] : l;
};
const fmtT = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}.${Math.floor((t * 10) % 10)}`;
async function buildWorld(newSeed, firstTime = false, newBiome = biomeId) {
  ready = false;
  if (mode === 'track' && daily) { newSeed = today().n; newBiome = BIOME_ORDER[today().n % BIOME_ORDER.length]; }
  else if (mode === 'track' && !fixedSeed) newSeed = keepSeed ? seed : courseSeed(newBiome);
  keepSeed = false;
  race.daily = mode === 'track' && daily ? today().key : null;
  seed = newSeed; biomeId = newBiome;
  document.querySelectorAll('#worlds button').forEach((b) => b.classList.toggle('on', b.dataset.id === biomeId));
  $('loading').classList.remove('hidden');
  $('go').style.display = 'none'; $('keys').style.display = 'none';
  $('load-bar').style.width = '0%'; $('load-msg').textContent = `Growing ${biome().label.toLowerCase()} #${seed}…`;
  await new Promise((r) => setTimeout(r, 30));
  if (world) world.dispose();
  if (grass) grass.dispose();
  wildlife.clear(); rider.clear(); friends.forEach((f) => f.clear()); nFriends = 1 + Math.floor(Math.random() * 3);
  field = new Field(seed, biomeId);
  field.race = mode === 'track'; field.raceLen = RACE_MILES * 1609.34;
  const scan = params.get('scan') === '0' ? null : await loadScan(newBiome);   // photo-scanned ground, bark and rocks (falls back to the painted ones)
  if (scan) { materials.applyScan(scan); kit = new Map([...kit].filter(([k]) => !/^(fern_s|stump_0|log_0|crag_\d)$/.test(k))); for (const [k, g] of scan.kit) if (!kit.has(k)) kit.set(k, g); }
  world = new World({ scene, renderer, field, materials, kit, quality, scan });
  for (const r of [rider, ...friends, ...race.racers]) r.world = world; race.world = world;
  placeIdx = -1; for (const r of ONC) { r.alive = false; r.g.visible = false; r.world = world; }
  player.spawn(field); if (mode === 'track') race.setup(field); else race.clear(); odo = 0; lastX = null; run.drain = mode === 'track' ? 0 : 1; run.reset(); player.cap = 1;
  atmosphere.setPreset(mode === 'track' ? legLook() : biome().presets[0], true); atmosphere.leaves.setCount(Math.round(quality.leaves * biome().leaves));
  const nb = document.querySelector('.btn-night'); if (nb) { nb.classList.remove('on'); nb.textContent = 'NIGHT'; }
  await world.prime(player.pos.x, player.pos.z, (p) => { $('load-bar').style.width = `${Math.round(p * 100)}%`; });
  grass = new Grass(scene, field, quality); grass.update(player.pos.x, player.pos.z, 999);
  if (mode !== 'track') { try { history.replaceState(null, '', `?${new URLSearchParams({ ...Object.fromEntries(params), seed, mode }).toString()}`); } catch (e) { /* sandboxed frame */ } }
  ready = true;
  if (debug) { $('loading').classList.add('hidden'); return; }
  $('load-msg').innerHTML = mode === 'track' ? `${daily ? 'Daily course' : `Leg ${race.seg % TOUR_LEGS + 1}/${TOUR_LEGS}`} · ${biome().label} · ${PRESETS[atmosphere.name].label}<br><small style="opacity:.85">${race.medals().map((m) => `<b style="color:${m[2]}">${m[0]}</b> ${fmtT(m[1])}`).join(' · ')}</small>` : `${biome().label} #${seed} · ${qualityName} quality`;
  refreshMenu();
  $('go').style.display = ''; $('keys').style.display = '';
  if (input.touch) $('keys').style.display = 'none';
}

function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.style.opacity = 1;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.style.opacity = 0), 1800);
}

function enter() {
  if (mode === 'track') race.countdown();
  audio.start();
  if (input.touch) toast(mode === 'track' ? 'Drag to ride · flick up to jump · flick mid-air for tricks' : 'Drag anywhere: up faster · down slower · sideways steers · flick up to jump');
  input.requestLock();
}
$('go').addEventListener('click', enter);
$('view').addEventListener('click', () => { if (ready && !input.locked) enter(); });
input.onLockChange = (locked) => {
  input.enabled = locked;
  if (locked) $('loading').classList.add('hidden');
  else if (!debug) { $('loading').classList.remove('hidden'); $('go').textContent = 'Resume'; $('go').style.display = ''; $('keys').style.display = input.touch ? 'none' : ''; $('load-msg').textContent = 'Paused'; }
};

const toggleNight = () => {
  const n = atmosphere.name === 'night' ? biome().presets[0] : 'night'; atmosphere.setPreset(n); toast(PRESETS[n].label);
  document.querySelector('.btn-night')?.classList.toggle('on', n === 'night'); document.querySelector('.btn-night') && (document.querySelector('.btn-night').textContent = n === 'night' ? 'DAY' : 'NIGHT');
};
input.onNight = toggleNight;
const switchWorld = (id) => { if (!BIOMES[id] || id === biomeId) return; document.exitPointerLock?.(); buildWorld(seed, false, id); };
input.onWorld = () => mode === 'roam' && switchWorld(BIOME_ORDER[(BIOME_ORDER.indexOf(biomeId) + 1) % BIOME_ORDER.length]);
race = new Race({ scene, Rider, player, input, audio, toast, run, fx, onDone: () => { document.exitPointerLock?.(); } });
const NOTE = { roam: 'Explore freely - you choose the world', track: `A tour of five ${RACE_MILES} mile legs against 7 riders - the game picks the worlds and the weather` };
// bike paint, unlocked with lifetime points
let paint = 0; try { paint = +localStorage.getItem('paint') || 0; } catch (e) { /* sandbox */ }
const setPaint = (i) => { if (PAINTS[i][1] > bank()) return; paint = i; bikeRig.setPaint(PAINTS[i][2], PAINTS[i][3]); try { localStorage.setItem('paint', i); } catch (e) { /* sandbox */ } refreshMenu(); };
function refreshMenu() {
  const b = bank(), el = $('paints'); if (!el) return;
  el.innerHTML = `<span>Paint · ${b} pts</span>` + PAINTS.map((p, i) => `<button data-i="${i}" class="${i === paint ? 'on' : ''} ${p[1] > b ? 'lock' : ''}" style="--c:#${p[2].toString(16).padStart(6, '0')}">${p[1] > b ? p[1] : p[0]}</button>`).join('');
  el.querySelectorAll('button').forEach((x) => x.addEventListener('click', () => setPaint(+x.dataset.i)));
  $('daily').classList.toggle('on', daily); $('daily').style.display = mode === 'track' ? '' : 'none';
  let best = 0; try { best = +JSON.parse(localStorage.getItem(`daily:${today().key}:${race.tier ?? 1}`) || '0'); } catch (e) { /* sandbox */ }
  if (mode === 'track') $('modes-note').textContent = daily ? `Today's course: ${BIOMES[BIOME_ORDER[today().n % BIOME_ORDER.length]].label}${best ? ` · your best ${fmtT(best)}` : ' · no time set yet'}` : NOTE.track;
}
if (PAINTS[paint] && PAINTS[paint][1] <= bank()) bikeRig.setPaint(PAINTS[paint][2], PAINTS[paint][3]); else paint = 0;
$('daily').addEventListener('click', () => { daily = !daily; race.restartCourse(); buildWorld(seed); });
// track mode tours the worlds in a shuffled order: every world once, then a new shuffle that never repeats the last one
let bag = [];
const nextWorld = () => {
  if (!bag.length) { bag = BIOME_ORDER.slice().sort(() => Math.random() - 0.5); if (bag[0] === biomeId) bag.push(bag.shift()); }
  const i = bag.findIndex((b) => b !== biomeId); return bag.splice(i < 0 ? 0 : i, 1)[0];
};
const setMode = (m, rebuild = true) => {
  if (m === 'track' && mode !== 'track') race.restartCourse();
  mode = m; $('diff').style.display = m === 'track' ? '' : 'none'; $('worlds').style.display = m === 'track' ? 'none' : ''; { const wb = document.querySelector('.btn-world'); if (wb) wb.style.display = m === 'track' ? 'none' : ''; } if (m === 'track') bag = BIOME_ORDER.filter((b) => b !== biomeId).sort(() => Math.random() - 0.5); document.querySelectorAll('#modes button').forEach((b) => b.classList.toggle('on', b.dataset.m === m)); $('modes-note').textContent = NOTE[m];
  for (const r of [rider, ...friends]) r.clear();
  if (rebuild && field) buildWorld(seed);
};
document.querySelectorAll('#modes button').forEach((b) => b.addEventListener('click', () => { daily = false; setMode(b.dataset.m); }));
{
  let d0 = 1; try { d0 = +localStorage.getItem('diff') || 1; } catch (e) { /* sandbox */ }
  const setD = (k) => { if (race.diff !== k) race.restartCourse(); race.setDifficulty(k); document.querySelectorAll('#diff button').forEach((b) => b.classList.toggle('on', +b.dataset.d === k)); try { localStorage.setItem('diff', k); } catch (e) { /* sandbox */ } };
  document.querySelectorAll('#diff button').forEach((b) => b.addEventListener('click', () => setD(+b.dataset.d)));
  setD(d0);
}
setMode(mode, false);
setCam(chase);
$('cont').addEventListener('click', () => { $('results').style.display = 'none'; daily = false; race.nextSegment(race.won); buildWorld(seed, false, nextWorld()).then(() => enter()); });
const retryLeg = () => { if (mode !== 'track') return; $('results').style.display = 'none'; race.retryLeg(); keepSeed = true; document.exitPointerLock?.(); buildWorld(seed).then(() => enter()); };
$('retry').addEventListener('click', retryLeg);
input.onRetry = retryLeg;
$('again').addEventListener('click', () => { $('results').style.display = 'none'; race.restartCourse(); buildWorld(seed).then(() => enter()); });
$('toroam').addEventListener('click', () => { $('results').style.display = 'none'; setMode('roam'); });
for (const id of BIOME_ORDER) { const b = document.createElement('button'); b.dataset.id = id; b.textContent = BIOMES[id].label; b.addEventListener('click', () => switchWorld(id)); $('worlds').appendChild(b); }
let showStats = false;
input.onGear = (g) => toast(g === 0 ? 'Standing (0x) - look around' : `Speed ${g}x`);
input.onKey = (e) => {
  if (e.code === 'Digit1' || e.code === 'Digit2' || e.code === 'Digit3' || e.code === 'Digit4') {
    const n = biome().presets[+e.code.slice(-1) - 1]; if (!n) return;
    atmosphere.setPreset(n); toast(PRESETS[n].label);
  } else if (e.code === 'KeyM') toast(audio.toggleMute() ? 'Sound off' : 'Sound on');
  else if (e.code === 'KeyB') input.onWorld();
  else if (e.code === 'KeyR') { if (mode === 'track') retryLeg(); else { document.exitPointerLock?.(); buildWorld(1 + Math.floor(Math.random() * 99999)); } }
  else if (e.code === 'KeyC') input.onCam();
  else if (e.code === 'KeyE') { if (!input.air) input.cycleGear(); }
  else if (e.code === 'F3') { e.preventDefault(); showStats = !showStats; }
};

atmosphere.setPreset(params.get('preset') && PRESETS[params.get('preset')] ? params.get('preset') : biome().presets[0], true);

// ---- main loop ------------------------------------------------------------------------------
const clock = new THREE.Clock();
let frames = 0, fpsT = 0, fps = 0;
const fwd = new THREE.Vector3();
const groundY = (x, z) => field.height(x, z);

// ---- top HUD: speed, distance, and arrows that light up when you're off the trail ----
let odo = 0, lastX = null, lastZ = null, topT = 0, offSmooth = 0, hudSp = 0;
const _cp = {};
function updateTop(dt) {
  if (!player.pos || !field) return;
  if (lastX !== null) { const d = Math.hypot(player.pos.x - lastX, player.pos.z - lastZ); if (d < 4) odo += d; }
  lastX = player.pos.x; lastZ = player.pos.z;
  hudSp += (player.speed - hudSp) * Math.min(1, dt * 6);
  topT -= dt; if (topT > 0) return; topT = 0.12;
  $('spd').textContent = Math.round(hudSp * 2.23694);
  $('dst').textContent = `${(odo / 1609.34).toFixed(2)} MI`;
  const nc = field.nearestCorridor(player.pos.x, player.pos.z), c = field.corridorAt(nc.which, nc.u, _cp);
  const off = mode !== 'track' && nc.dist > c.half * 1.15 + 0.7 && !player.climbing;
  let l = false, r = false, txt = '';
  if (off) {
    const dx = c.x - player.pos.x, dz = c.z - player.pos.z;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw), rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    const fwd = dx * fx + dz * fz, side = dx * rx + dz * rz;
    if (fwd < -Math.abs(side) * 1.4) { l = r = true; } else if (side < 0) l = true; else r = true;
    txt = `${Math.round(Math.hypot(dx, dz))} m`;
  }
  $('off-l').classList.toggle('on', l); $('off-r').classList.toggle('on', r);
  $('off-lt').textContent = l ? txt : ''; $('off-rt').textContent = r ? txt : '';
}

// ---- fixed-timestep simulation: physics always advances in equal 1/120 s steps, so jumps and collisions
// behave the same on every phone; the camera is interpolated between the last two steps for smooth rendering
const H = 1 / 120;
let simAcc = 0, timeScale = 1, slowHold = false, camQInit = false;
const camQPrev = new THREE.Quaternion(), camQLast = new THREE.Quaternion();
const camPrev = new THREE.Vector3(), camLast = new THREE.Vector3();
function simStep(h) {
  timeAcc += h;
  player.update(h, field, world);
  if (mode === 'track') { race.constrain(); race.update(h); }
  for (const r of allRiders()) r.update(h, player, field, audio, atmosphere.night);
  world.obstacles.update(h, player, audio);
  run.update(h, player, world, audio, input.enabled); player.cap = run.cap;
}

// ---- chase camera: behind and above, lagging a touch so speed and turns read; your own rider shown in front of it
function chaseCam(dt) {
  if (!chase || !ready) { me.g.visible = false; return; }
  const p = camera.position, eyeY = p.y - player.eye - player.dip, fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  me.mirror(player, field, dt, p.x, eyeY, p.z);
  // close behind and locked to your heading (no swing lag), so the bars still do exactly what you see; only height is smoothed
  _v.set(p.x - fx * 2.8, eyeY + 1.72, p.z - fz * 2.8);
  if (!camInit) { camPos.copy(_v); camInit = true; }
  camPos.x = _v.x; camPos.z = _v.z; camPos.y += (_v.y - camPos.y) * (1 - Math.exp(-14 * dt));
  const gy = field.height(camPos.x, camPos.z) + 0.6; if (camPos.y < gy) camPos.y = gy;
  camLook.set(p.x + fx * 9, eyeY + 0.9, p.z + fz * 9);
  const sh = (player.trauma || 0) ** 2;
  camera.position.copy(camPos); camera.lookAt(camLook);
  camera.rotation.z += sh * 0.04 * Math.sin(timeAcc * 31);
}

// ---- effects: tyre spray, landing dust, mud, rivals' dust trails, suspension hits ----
let fxAcc = 0;
function effects(dt) {
  const B = field.biome, D = DEBRIS[B.id] || DEBRIS.forest, p = player.pos;
  const fwdX = -Math.sin(player.yaw), fwdZ = -Math.cos(player.yaw), rX = Math.cos(player.yaw), rZ = -Math.sin(player.yaw);
  const nc = field.nearestCorridor(p.x, p.z), onRoad = !!B.roadHalf && nc.dist < B.roadHalf;
  const fxp = p.x + fwdX * 1.0, fzp = p.z + fwdZ * 1.0, gy = field.height(fxp, fzp);
  fxAcc += dt;
  if (player.grounded && player.speed > 3 && fxAcc > 0.03) {
    fxAcc = 0;
    const slide = player.drift || 0, mud = field.mudAt(p.x, p.z), sp = player.speed;
    if (mud > 0.35) fx.emit(fxp, gy + 0.1, fzp, 4, { vx: fwdX * sp * 0.3, vz: fwdZ * sp * 0.3, spread: 2.2, up: 3.5, col: [0.12, 0.08, 0.05], size: 0.06, life: 0.7, g: 9.8, drag: 1 });
    else if (slide > 0.2 && sp > 4) {
      // sliding: a rooster tail off the rear tyre, thrown to the outside, and the inside foot kicking up dust and leaves
      const out = -(player.yawRate || 0) > 0 ? 1 : -1, bx = p.x - fwdX * 0.8, bz = p.z - fwdZ * 0.8, by = field.height(bx, bz) + 0.06;
      const bit = D.bits[(Math.random() * D.bits.length) | 0], dustc = onRoad ? [0.55, 0.52, 0.48] : D.dust;
      fx.emit(bx, by, bz, Math.round(3 + 7 * slide), { vx: rX * out * (3 + 6 * slide) - fwdX * 2, vz: rZ * out * (3 + 6 * slide) - fwdZ * 2, spread: 1.1, up: 2 + 2.2 * slide, col: Math.random() < 0.45 ? dustc : bit, size: 0.07 + 0.05 * slide, life: 0.85, g: 7, drag: 1.7 });
      const fxx = p.x - rX * out * 0.5 + fwdX * 0.1, fzz = p.z - rZ * out * 0.5 + fwdZ * 0.1;
      fx.emit(fxx, field.height(fxx, fzz) + 0.12, fzz, Math.round(2 + 3 * slide), { vx: -rX * out * 1.2 - fwdX * 1.5, vz: -rZ * out * 1.2 - fwdZ * 1.5, spread: 0.7, up: 1.4, col: dustc, size: 0.1, life: 0.7, g: 2.5, drag: 2.2 });
    }
    else if (!onRoad) {
      const n = Math.min(4, Math.round(sp / 7 + slide * 4));
      const side = -(player.yawRate || 0) > 0 ? 1 : -1;   // thrown to the outside of the turn
      const lat = slide * 5 * side;
      const bit = D.bits[(Math.random() * D.bits.length) | 0];
      fx.emit(fxp, gy + 0.05, fzp, n, { vx: fwdX * sp * 0.25 + rX * lat, vz: fwdZ * sp * 0.25 + rZ * lat, spread: 1.4 + slide * 2, up: 1.6 + slide * 2, col: Math.random() < 0.5 ? D.dust : bit, size: 0.05 + 0.04 * slide, life: 0.6, g: 6, drag: 2.2 });
    }
  }
  if (player.landImpulse) {
    const k = player.landImpulse; player.landImpulse = 0;
    bikeRig.land(k);
    if (k > 3) fx.emit(fxp, gy + 0.05, fzp, Math.min(40, Math.round(k * 5)), { spread: 3 + k * 0.3, up: 1.2, col: onRoad ? [0.3, 0.3, 0.3] : D.dust, size: 0.08, life: 0.9, g: 2, drag: 2.5, pos: 0.8 });
  }
  if (player.bumpFx) { bikeRig.land(5 + 5 * player.bumpFx); player.bumpFx = 0; }
  // rivals and friends kick up dust you ride through
  for (const r of allRiders()) {
    if (!r.alive || r.air || r.speed < 6 || !r.g.visible) continue;
    if (Math.random() > dt * 22) continue;
    const bx = r.x - Math.sin(r.heading) * 0.7, bz = r.z - Math.cos(r.heading) * 0.7;
    if (B.roadHalf && field.nearestCorridor(bx, bz).dist < B.roadHalf) continue;
    fx.emit(bx, field.height(bx, bz) + 0.08, bz, 2, { vx: -Math.sin(r.heading) * 1.5, vz: -Math.cos(r.heading) * 1.5, spread: 1.2, up: 1.2, col: D.dust, size: 0.12, life: 1.1, g: 0.6, drag: 2.2 });
    if (B.leaves > 0.5 && r.speed > 10 && Math.random() < 0.5) fx.emit(bx, field.height(bx, bz) + 0.15, bz, 2, { vx: Math.sin(r.heading) * 2, vz: Math.cos(r.heading) * 2, spread: 3.2, up: 2.6, col: D.bits[(Math.random() * D.bits.length) | 0], size: 0.085, life: 1.5, g: 2.2, drag: 1.4 });   // leaves swirl up in a rival's wake
  }
  // rain: streaks falling through the air ahead of you
  if (PRESETS[atmosphere.name].rain) fx.emit(p.x + fwdX * 11, camera.position.y + 2.5, p.z + fwdZ * 11, Math.min(40, Math.round(dt * 1100)), { vx: 2.2 - fwdX * player.speed * 0.2, vy: -17, vz: 1 - fwdZ * player.speed * 0.2, spread: 1, col: [0.8, 0.86, 0.95], colJ: 0.05, size: 0.55, sizeJ: 0.4, life: 0.5, g: 0, drag: 0, glow: 2, pos: 26 });
  // boost: bright streaks rushing past
  if ((player.surge || 0) < 0.15 && player.speed > 17 && Math.random() < dt * 30) fx.emit(p.x + fwdX * 14, camera.position.y - 0.3 + Math.random() * 0.8, p.z + fwdZ * 14, 1, { vx: -fwdX * 22, vz: -fwdZ * 22, spread: 0.5, col: [1.4, 1.5, 1.7], colJ: 0.05, size: 0.025, life: 0.3, g: 0, drag: 0, glow: 1, pos: 8 });
  if ((player.surge || 0) > 0.15) fx.emit(p.x + fwdX * 15, camera.position.y - 0.2, p.z + fwdZ * 15, 3, { vx: -fwdX * 26, vz: -fwdZ * 26, spread: 0.6, col: [2.4, 2.6, 3.2], colJ: 0.05, size: 0.035, life: 0.32, g: 0, drag: 0, glow: 1, pos: 9 });
  fx.setViewport(renderer.getDrawingBufferSize(new THREE.Vector2()).y, camera.fov);
  fx.update(dt);
}

function frame() {
  if (window.__paused) { clock.getDelta(); requestAnimationFrame(frame); return; }
  const dt = Math.min(0.05, clock.getDelta());
  timeAcc += dt;
  if (ready) {
    // hit-stop: the simulation holds for a beat on a hard impact (the screen keeps rendering)
    // slow motion over big air (a shortcut gap, or mid-trick high off the ground): the race clock runs on sim time, so it costs nothing
    { const hAb = player.pos.y - field.height(player.pos.x, player.pos.z), big = !player.grounded && hAb > 1.7 && !!player.trick;
      if (big) slowHold = true; else if (player.grounded) slowHold = false;
      timeScale += ((slowHold && (!debug || params.has('slowmo')) ? 0.58 : 1) - timeScale) * Math.min(1, dt * (slowHold ? 10 : 6)); }
    if ((player.hitStop || 0) > 0) player.hitStop -= dt; else simAcc += dt * timeScale;
    let steps = 0;
    if (!camLast.lengthSq()) { camLast.copy(camera.position); camPrev.copy(camera.position); }
    if (!camQInit) { camQLast.copy(camera.quaternion); camQPrev.copy(camera.quaternion); camQInit = true; }
    while (simAcc >= H && steps < 8) { camPrev.copy(camLast); camQPrev.copy(camQLast); simStep(H); camLast.copy(camera.position); camQLast.copy(camera.quaternion); simAcc -= H; steps++; }
    if (steps === 8) simAcc = 0;
    camera.position.lerpVectors(camPrev, camLast, simAcc / H);
    camera.quaternion.slerpQuaternions(camQPrev, camQLast, simAcc / H);   // the view turns smoothly between physics steps too, not in 120 Hz jumps
    chaseCam(dt);
    world.update(player.pos.x, player.pos.z, 5);
    grass.update(player.pos.x, player.pos.z, 2);
    effects(dt * timeScale);
    bayTraffic(dt);
    U.uMistY.value += (field.height(player.pos.x, player.pos.z) - 5 - U.uMistY.value) * Math.min(1, dt * 0.5);
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camera.getWorldDirection(fwd);
    // climbing: thin the haze and stream extra terrain so you can scout from the canopy
    const eyeAbove = camera.position.y - field.height(player.pos.x, player.pos.z);
    const high = THREE.MathUtils.clamp((eyeAbove - 8) / 14, 0, 1);
    atmosphere.fogScale += (atmosphere.fogBase * THREE.MathUtils.lerp(1, 0.45, high) - atmosphere.fogScale) * Math.min(1, dt * 2);
    world.extraView = high > 0.3 ? 1 : 0;
    const prompt = $('prompt'), btn = document.querySelector('.btn-climb');
    const msg = '';
    if (prompt.textContent !== msg) { prompt.textContent = msg; prompt.style.opacity = msg ? 1 : 0; }
    if (btn) { const on = !!player.climbing; if (btn.classList.contains('on') !== on) { btn.classList.toggle('on', on); btn.textContent = on ? 'LET GO' : 'CLIMB'; } }
    bikeRig.trickK = player.trickK || 0; bikeRig.trickKind = player.trickKind;
    bikeRig.update(dt, player.bike && !player.climbing && !chase, player.speed, player.barS, player.air, player.vy, player.rough);
    atmosphere.update(dt, timeAcc, player.pos, fwd, groundY);
    audio.update(dt, timeAcc);
    $('stam').firstChild.style.width = `${Math.round(player.stamina * 100)}%`;
    $('stam').classList.toggle('low', player.exhausted);
  }
  if (engine.final) engine.final.uniforms.uSpeed.value += (Math.max(0, Math.min(1, (player.speed - 13) / 12)) - engine.final.uniforms.uSpeed.value) * 0.08;
  engine.render(timeAcc);
  frames++; fpsT += dt;
  if (fpsT > 0.5) { fps = frames / fpsT; frames = 0; fpsT = 0; }
  $('hud-text').textContent = showStats
    ? `${fps.toFixed(0)} fps · ${renderer.info.render.calls} draws · ${(renderer.info.render.triangles / 1000).toFixed(0)}k tris · chunks ${world?.chunks.size ?? 0} · seed ${seed} · ${qualityName}`
    : `seed ${seed} · ${PRESETS[atmosphere.name].label} · ${player.climbing ? `climbing ${Math.round(player.climbing.h)} m` : player.bike ? 'e-bike' : `speed ${player.gear}x`}`;
  updateTop(dt);
  renderer.info.reset();
  requestAnimationFrame(frame);
}

// debug / automation hook (also handy for tests and for the iOS shell)
window.__forest = {
  get ready() { return ready; },
  teleport(x, z, yawDeg = 0, pitchDeg = 0) {
    player.pos.set(x, field.height(x, z), z); player.yaw = THREE.MathUtils.degToRad(yawDeg); player.pitch = THREE.MathUtils.degToRad(pitchDeg);
    player.update(0.016, field, world); for (let i = 0; i < 80; i++) { const n = world.update(x, z, 1e6); if (!n && !(world.jobs && world.jobs.size)) break; } grass?.update(x, z, 999);
  },
  setPreset(n) { atmosphere.setPreset(n, true); },
  step(dt = 0.016, n = 1) { for (let i = 0; i < n; i++) { const was = input.enabled; simStep(dt); bikeRig.update(dt, player.bike && !player.climbing, player.speed, player.barS, player.air, player.vy, player.rough); effects(dt); bayTraffic(dt); } },
  get race() { return race; }, fx, bikeRig, setMode, me, setCam, retryLeg, get timeScale() { return timeScale; }, run, wildlife, audio, rider, friends, allRiders,
  info: () => ({ draws: renderer.info.render.calls, tris: renderer.info.render.triangles, chunks: world.chunks.size, pos: player.pos.toArray() }),
  newSeed: (s, b) => buildWorld(s, false, b || biomeId),
  get field() { return field; },
  get atmo() { return atmosphere; },
  get engine() { return engine; },
  get input() { return input; },
  get player() { return player; },
  get world() { return world; },
  pause: () => { window.__paused = true; },
  renderOnce: () => { U.uMistY.value = field.height(player.pos.x, player.pos.z) - 5; if (chase) { camInit = false; chaseCam(0.016); bikeRig.group.visible = false; }
    camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); camera.getWorldDirection(fwd);
    atmosphere.update(0.016, timeAcc, player.pos, fwd, groundY); if (engine.final) engine.final.uniforms.uSpeed.value = Math.max(0, Math.min(1, (player.speed - 13) / 12)); engine.render(timeAcc);
  },
};

(async () => {
  if (params.get('kit') === '1') kit = await loadAssetKit();   // opt-in: use the Blender-authored GLB kit
  await buildWorld(seed, true);
  frame();
})();
