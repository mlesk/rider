import * as THREE from 'three';
import { GeoBuilder } from './GeoBuilder.js';
import { mulberry32 } from './Random.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

/** Fern: 7 arching fronds, 3 rows each so they bow outward then droop. UV v=0 is the frond base. */
export function buildFern(seed = 1) {
  const rnd = mulberry32(seed), b = new GeoBuilder();
  const fronds = 8;
  for (let k = 0; k < fronds; k++) {
    const az = (k / fronds) * Math.PI * 2 + rnd() * 0.5;
    const out = V3(Math.cos(az), 0, Math.sin(az));
    const side = V3(-out.z, 0, out.x);
    const reach = 0.7 + rnd() * 0.35, rise = 0.5 + rnd() * 0.3, w = 0.34 + rnd() * 0.12;
    const rows = [
      [0.0, 0.0, 0.5], [reach * 0.45, rise, 1.0], [reach, rise * 0.8 - 0.1, 0.75],
    ];
    const ids = [];
    rows.forEach((r, ri) => {
      const base = out.clone().multiplyScalar(r[0]).add(V3(0, r[1], 0));
      const hw = w * r[2] * 0.5 + 0.02;
      const nrm = V3(0, 1, 0).addScaledVector(out, 0.3).normalize();
      const v = ri / (rows.length - 1);
      const sh = 0.7 + 0.5 * v;
      ids.push(b.vert(base.x - side.x * hw, base.y, base.z - side.z * hw, nrm.x, nrm.y, nrm.z, 0, v, sh, sh, sh));
      ids.push(b.vert(base.x + side.x * hw, base.y, base.z + side.z * hw, nrm.x, nrm.y, nrm.z, 1, v, sh, sh, sh));
    });
    for (let r = 0; r < rows.length - 1; r++) {
      const a = ids[r * 2], c = ids[r * 2 + 1], d = ids[r * 2 + 2], e = ids[r * 2 + 3];
      b.tri(a, c, e); b.tri(a, e, d);
    }
  }
  return b.build();
}

/** Low leafy shrub (witch-hazel / viburnum / burning-bush stand-in): cards in a squashed ball + stems. */
export function buildShrub(seed = 1, lod = 0) {
  const rnd = mulberry32(seed), b = new GeoBuilder();
  const n = lod === 0 ? 20 : 11;
  const stems = [];
  for (let s = 0; s < 4; s++) {
    const top = V3((rnd() - 0.5) * 0.7, 0.9 + rnd() * 0.5, (rnd() - 0.5) * 0.7);
    stems.push(top);
    b.tube([V3(0, 0, 0), top.clone().multiplyScalar(0.5), top], [0.03, 0.022, 0.012], 3, 1, () => [0.5, 0.42, 0.35]);
  }
  const c = V3(), nrm = V3();
  for (let i = 0; i < n; i++) {
    const st = stems[i % stems.length];
    c.set(st.x + (rnd() - 0.5) * 0.9, st.y * (0.45 + rnd() * 0.65), st.z + (rnd() - 0.5) * 0.9);
    nrm.set(c.x, c.y - 0.3, c.z).normalize().multiplyScalar(0.7).add(V3(0, 0.6, 0)).normalize();
    const t1 = V3(rnd() - 0.5, rnd() - 0.2, rnd() - 0.5).normalize();
    const r = V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(t1).normalize();
    const u = V3().crossVectors(t1, r).normalize();
    const s = (0.5 + rnd() * 0.35) * (lod === 0 ? 1 : 1.35) * 0.5;
    const ao = 0.6 + 0.5 * Math.min(1, c.length() / 1.1);
    const hj = rnd() - 0.5;
    const col = [ao * (1 + hj * 0.2), ao * (1 - hj * 0.25), ao];
    b.quad(c.x, c.y, c.z, r.x * s, r.y * s, r.z * s, u.x * s, u.y * s, u.z * s, nrm.x, nrm.y, nrm.z, col, rnd() < 0.5);
    b.quad(c.x, c.y, c.z, t1.x * s, t1.y * s, t1.z * s, u.x * s, u.y * s, u.z * s, nrm.x, nrm.y, nrm.z, col, rnd() < 0.5);
  }
  return b.build();
}

/** Displaced icosphere boulder with mossy upper faces. flat>0 squashes to a stepping-stone slab. */
export function buildRock(seed = 1, flat = 0) {
  const rnd = mulberry32(seed);
  const g = new THREE.IcosahedronGeometry(1, 2);
  const pos = g.attributes.position;
  const ph = [rnd() * 6, rnd() * 6, rnd() * 6, rnd() * 6];
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const d = 1 + 0.22 * Math.sin(v.x * 2.3 + ph[0]) * Math.cos(v.z * 2.1 + ph[1]) + 0.12 * Math.sin(v.y * 4 + v.x * 3 + ph[2]) + 0.05 * Math.sin(v.x * 9 + v.z * 8 + ph[3]);
    v.multiplyScalar(d);
    v.y *= 0.62 - flat * 0.38;
    v.x *= 1 + flat * 0.25;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal, colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const up = Math.max(0, n.getY(i));
    const m = 0.3 + 0.1 * Math.sin(pos.getX(i) * 7 + pos.getZ(i) * 5 + ph[1]);
    const moss = Math.pow(up, 2.2) * (0.55 + 0.4 * Math.sin(pos.getX(i) * 3 + ph[0]));
    colors[i * 3] = m * 1.08 * (1 - moss) + 0.2 * moss;
    colors[i * 3 + 1] = m * 1.0 * (1 - moss) + 0.28 * moss;
    colors[i * 3 + 2] = m * 0.82 * (1 - moss) + 0.08 * moss;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeBoundingSphere();
  return g;
}

/** Fallen log lying along +x, origin at its centre bottom-ish. */
export function buildLog(seed = 1) {
  const rnd = mulberry32(seed), b = new GeoBuilder();
  const L = 3 + rnd() * 2.5, r = 0.18 + rnd() * 0.12;
  const pts = [], radii = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    pts.push(V3(-L / 2 + t * L, r * 0.8 + Math.sin(t * 3 + seed) * 0.05, Math.sin(t * 2.2 + seed) * 0.12));
    radii.push(r * (1 - t * 0.25) * (i === 0 || i === 6 ? 0.92 : 1));
  }
  b.tube(pts, radii, 7, 0.6, (t) => [0.55 + 0.1 * t, 0.58 + 0.15 * t, 0.5 + 0.12 * t]);
  return b.build();
}
