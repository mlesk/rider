// East Bay Bike Path, India Point Park (Providence) -> Independence Park (Bristol), through Barrington RI.
// A schematic of the real route: the order of places, which side the water lies on (heading south the bay is on
// your right), bridges, coves, Brickyard Pond and the towns. u = metres along the path from India Point.
// R / L: distance from the path to open water on the right (bay side) / left; 9999 = none in view.
export const BAY_SEGS = [
  { u: 0,     name: 'India Point Park, Providence',        R: 70,   L: 9999, kind: 'park' },
  { u: 450,   name: 'Washington Bridge over the Seekonk',  R: 0,    L: 0,    kind: 'bridge' },
  { u: 1000,  name: 'Veterans Memorial Parkway woods',     R: 260,  L: 9999, kind: 'woods' },
  { u: 2800,  name: 'Watchemoket Cove embankment',         R: 22,   L: 30,   kind: 'causeway' },
  { u: 3700,  name: 'Squantum Woods',                      R: 90,   L: 9999, kind: 'woods' },
  { u: 4700,  name: 'Pomham Rocks Lighthouse',             R: 55,   L: 9999, kind: 'shore' },
  { u: 6300,  name: 'Riverside',                           R: 240,  L: 9999, kind: 'town' },
  { u: 8000,  name: 'Crescent Park woods',                 R: 160,  L: 9999, kind: 'woods' },
  { u: 9400,  name: 'Haines Memorial State Park, Barrington', R: 60, L: 9999, kind: 'park' },
  { u: 10600, name: 'Barrington',                          R: 9999, L: 9999, kind: 'town' },
  { u: 14600, name: 'Brickyard Pond, Barrington',          R: 9999, L: 9999, kind: 'pond' },
  { u: 15700, name: 'Hundred Acre Cove',                   R: 9999, L: 70,   kind: 'marsh' },
  { u: 16200, name: 'Barrington River bridge',             R: 0,    L: 0,    kind: 'bridge' },
  { u: 16500, name: 'Warren salt marsh',                   R: 45,   L: 45,   kind: 'marsh' },
  { u: 16900, name: 'Palmer River bridge',                 R: 0,    L: 0,    kind: 'bridge' },
  { u: 17200, name: 'Warren',                              R: 9999, L: 9999, kind: 'town' },
  { u: 18900, name: 'Jacobs Point Preserve, Bristol',      R: 80,   L: 9999, kind: 'marsh' },
  { u: 20300, name: 'Bristol shore',                       R: 60,   L: 9999, kind: 'shore' },
  { u: 21500, name: 'Colt State Park, Bristol',            R: 110,  L: 9999, kind: 'park' },
  { u: 22900, name: 'Independence Park, Bristol',          R: 50,   L: 9999, kind: 'park' },
  { u: 23400, name: 'Bristol Harbor',                      R: 50,   L: 9999, kind: 'park' },
];
export const BAY_LEN = 23300;
export const POND = { u: 15150, lat: 230, au: 470, al: 170 };       // Brickyard Pond, south (right) of the path
export const LIGHTHOUSE = { u: 5300, lat: 330 };                     // Pomham Rocks, just offshore
export const BAY_SPAWN = 10700;                                      // roam starts in Barrington

const KINDS = ['park', 'woods', 'town', 'shore', 'marsh', 'bridge', 'causeway', 'pond'];

/** segment index at u */
export function segIndex(u) {
  let i = 0;
  while (i < BAY_SEGS.length - 1 && BAY_SEGS[i + 1].u <= u) i++;
  return i;
}

const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const W = 140;   // blend width between segments (m)

/** blended route parameters at u: water distances and a weight per landscape kind */
export function bayAt(u, out = { R: 0, L: 0, w: {} }) {
  const i = segIndex(u), s = BAY_SEGS[i], n = BAY_SEGS[i + 1], p = BAY_SEGS[i - 1];
  for (const k of KINDS) out.w[k] = 0;
  let R = Math.min(s.R, 2000), L = Math.min(s.L, 2000), ws = 1;
  if (s.kind === 'bridge') { out.R = 0; out.L = 0; out.w.bridge = 1; out.seg = i; return out; }   // bridges keep a hard edge
  if (n && n.kind !== 'bridge' && u > n.u - W) { const t = sm(n.u - W, n.u + W, u); R += (Math.min(n.R, 2000) - R) * t; L += (Math.min(n.L, 2000) - L) * t; out.w[n.kind] += t; ws -= t; }
  if (p && p.kind !== 'bridge' && u < s.u + W) { const t = 1 - sm(s.u - W, s.u + W, u); R += (Math.min(p.R, 2000) - R) * t; L += (Math.min(p.L, 2000) - L) * t; out.w[p.kind] += t; ws -= t; }
  out.w[s.kind] += Math.max(0, ws);
  out.R = R; out.L = L; out.seg = i;
  return out;
}

/** 0..1 inside a bridge span, with 25 m approach ramps */
export function bridgeAt(u) {
  const i = segIndex(u), s = BAY_SEGS[i];
  if (s.kind === 'bridge') return 1;
  const n = BAY_SEGS[i + 1], p = BAY_SEGS[i - 1];
  let k = 0;
  if (n && n.kind === 'bridge') k = Math.max(k, sm(n.u - 25, n.u, u));
  if (p && p.kind === 'bridge') k = Math.max(k, 1 - sm(s.u, s.u + 25, u));
  return k;
}

/** bridge spans [u0, u1] */
export function bridges() {
  const out = [];
  BAY_SEGS.forEach((s, i) => { if (s.kind === 'bridge') out.push([s.u, BAY_SEGS[i + 1].u, s.name]); });
  return out;
}
