import * as THREE from 'three';

// Photo-scanned surfaces, rocks, plants and skies from Poly Haven (polyhaven.com, CC0). Everything here is optional: any file
// that fails to load simply leaves the procedural version in place, so the game still runs with no binary assets at all.
const BASE = './assets/scan/';
// per world: forest-floor scan, trail/road scan (with how much to brighten each so it sits where the painted ground did), and which extras it uses
const SETS = {
  forest:     { floor: ['dry_decay_leaves', 2.1],   trail: ['rocky_trail_02', 0.95], plants: 1, mud: 1 },
  redwood:    { floor: ['forest_leaves_04', 0.8],   trail: ['rocky_trail_02', 0.8],  plants: 1, mud: 1 },
  canyon:     { floor: ['cracked_red_ground', 2.3], trail: ['asphalt_02', 1], crags: 1 },
  coast:      { floor: ['forrest_ground_01', 0.7],  trail: ['asphalt_02', 1], crags: 1, sand: 1 },
  barrington: { floor: ['forrest_ground_01', 0.75], trail: ['asphalt_02', 1], plants: 1, sand: 1, built: 1 },
};
const cache = new Map();
function file(name, srgb = true) {
  if (!cache.has(name)) cache.set(name, new Promise((res) => {
    const t = setTimeout(() => res(null), 12000);
    new THREE.TextureLoader().load(`${BASE}${name}.jpg`, (x) => {
      clearTimeout(t); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; res(x);
    }, undefined, () => { clearTimeout(t); res(null); });
  }));
  return cache.get(name);
}
const pair = async (name) => { const [d, n] = await Promise.all([file(`${name}_d`), file(`${name}_n`, false)]); return d && n ? { d, n } : null; };
const kits = new Map();
/** scanned shapes stored as plain numbers: positions, normals, UVs and triangles */
function kit(name) {
  if (!kits.has(name)) kits.set(name, fetch(`${BASE}${name}.json`).then((r) => r.json()).then((j) => {
    const out = new Map();
    for (const [key, m] of Object.entries(j)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(m.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2));
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(m.p.length).fill(1), 3)); g.setIndex(m.i);
      g.computeBoundingSphere(); g.computeBoundingBox(); out.set(key, g);
    }
    return out;
  }).catch(() => new Map()));
  return kits.get(name);
}
const no = Promise.resolve(null), noKit = Promise.resolve(new Map());

export async function loadScan(biomeId) {
  const S = SETS[biomeId] || SETS.forest;
  const [floor, trail, rock, barkA, barkB, r0, r1, rocks, plants, fern, stump, log, crags, c0, c1, mud, sand, siding, roof, concrete] = await Promise.all([
    pair(S.floor[0]), pair(S.trail[0]), file('rock_face_03_d'), pair('bark_brown_02'), pair('pine_bark'), pair('rock_0'), pair('rock_1'), kit('rocks'),
    S.plants ? kit('plants') : noKit, S.plants ? file('fern_d') : no, S.plants ? pair('stump') : no, S.plants ? pair('log') : no,
    S.crags ? kit('crags') : noKit, S.crags ? pair('crag_0') : no, S.crags ? pair('crag_1') : no,
    S.mud ? file('mud_d') : no, S.sand ? file('sand_d') : no, S.built ? file('siding_d') : no, S.built ? file('roof_d') : no, S.built ? file('concrete_d') : no,
  ]);
  const k = new Map();
  if (r0 && r1) for (const [n, g] of rocks) k.set(n, g);
  if (fern && plants.has('fern_s')) k.set('fern_s', plants.get('fern_s'));
  if (stump && plants.has('stump_0')) k.set('stump_0', plants.get('stump_0'));
  if (log && plants.has('log_0')) k.set('log_0', plants.get('log_0'));
  if (c0 && c1) for (const [n, g] of crags) k.set(n, g);
  return {
    floor, trail, rock, floorGain: S.floor[1], trailGain: S.trail[1], mud, sand,
    bark: barkA && barkB ? { broad: barkA, conifer: barkB } : null, rocks: r0 && r1 ? [r0, r1] : null,
    fern, stump, log, crags: c0 && c1 ? [c0, c1] : null, built: siding && roof && concrete ? { siding, roof, concrete } : null, kit: k,
  };
}
