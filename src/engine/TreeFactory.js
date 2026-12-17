import * as THREE from 'three';
import { GeoBuilder } from './GeoBuilder.js';
import { mulberry32 } from './Random.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rr = (rnd, [a, b]) => a + (b - a) * rnd();

const BARK_TINT = {
  dark:   (t) => { const m = 0.78 + 0.3 * Math.min(1, t * 4); return [m, m * (0.96 + 0.04 * t), 0.9 * m]; },
  smooth: (t) => { const m = 0.85 + 0.25 * Math.min(1, t * 3); return [m, m * 0.99, 0.94 * m]; },
  birch:  (t) => { const m = 0.78 + 0.3 * Math.min(1, t * 3); return [m, m, m * 0.97]; },
  red:    (t) => { const m = 0.85 + 0.25 * Math.min(1, t * 3); return [m, 0.85 * m, 0.8 * m]; },
  pine:   (t) => { const m = 0.8 + 0.3 * Math.min(1, t * 3); return [m, 0.9 * m, 0.85 * m]; },
};

/**
 * Generates one tree as two geometries: wood (trunk+branches) and foliage (leaf-cluster cards).
 * lod 0 = full (hero, within ~2 chunks). lod 1 = fewer, larger cards + simpler wood (far chunks).
 * Foliage vertex normals point away from the crown centre ("ball normals") so a pile of flat cards
 * shades like one soft volume; vertex colour holds baked inner-crown darkening + per-card hue jitter.
 */
export function buildTree(sp, seed, lod = 0) {
  const rnd = mulberry32(seed);
  const wood = new GeoBuilder(), leaf = new GeoBuilder();
  const H = rr(rnd, sp.height);
  const R0 = rr(rnd, sp.trunkR);
  const Ht = H * sp.trunkFrac;
  const sidesMain = lod === 0 ? 8 : 5, sidesBr = 3;
  const tint = BARK_TINT[sp.bark];
  const anchors = []; // foliage anchor points {p:Vector3, w}
  const crownC = V3(0, Ht + (H - Ht) * (sp.type === 'conifer' ? 0.5 : 0.52), 0);
  let crownR = H * (sp.type === 'narrow' ? 0.2 : sp.type === 'conifer' ? 0.2 : 0.3);

  const jitterDir = (d, amt) => {
    d.x += (rnd() - 0.5) * amt; d.y += (rnd() - 0.5) * amt * 0.5; d.z += (rnd() - 0.5) * amt;
    return d.normalize();
  };

  // ---- generic branch: returns points so children can attach --------------------------------
  function branch(start, dir, len, r0, r1, segs, sides, level, maxLevel, tropism) {
    const pts = [start.clone()], radii = [r0];
    const cur = start.clone(), d = dir.clone();
    for (let s = 1; s <= segs; s++) {
      jitterDir(d, 0.22 + 0.1 * level);
      d.y += tropism / segs; d.normalize();
      cur.addScaledVector(d, len / segs);
      pts.push(cur.clone()); radii.push(r0 + (r1 - r0) * (s / segs));
    }
    wood.tube(pts, radii, sides, 0.6, tint);
    // foliage anchors along the outer half and at the tip
    for (let s = Math.ceil(segs * 0.5); s <= segs; s++) anchors.push({ p: pts[s].clone(), w: level });
    if (level < maxLevel) {
      const nKids = level === 1 ? (lod === 0 ? 3 : 2) : 2;
      for (let k = 0; k < nKids; k++) {
        const t = 0.3 + 0.65 * rnd();
        const idx = Math.min(segs - 1, Math.floor(t * segs));
        const pa = pts[idx], pb = pts[idx + 1];
        const base = pa.clone().lerp(pb, (t * segs) - idx);
        const dirP = pb.clone().sub(pa).normalize();
        // child direction: rotate away from parent about a random axis
        const ax = V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(dirP).normalize();
        const ang = 0.5 + rnd() * 0.7;
        const cd = dirP.clone().applyAxisAngle(ax, ang);
        const rBase = radii[idx] * 0.6;
        branch(base, cd, len * (0.45 + 0.3 * rnd()), Math.max(0.012, rBase), 0.008, 2, sidesBr, level + 1, maxLevel, tropism * 0.8);
      }
    }
  }

  const trunkColor = tint;
  if (sp.type === 'conifer') {
    // single straight leader with whorled horizontal branches (white-pine silhouette)
    const pts = [], radii = [];
    const seg = lod === 0 ? 12 : 6;
    for (let s = 0; s <= seg; s++) {
      const t = s / seg;
      pts.push(V3((rnd() - 0.5) * 0.08 * t * H * 0.1, t * H, (rnd() - 0.5) * 0.08 * t * H * 0.1));
      radii.push(R0 * (s === 0 ? 1.5 : s === 1 ? 1.15 : 1) * Math.pow(1 - t, 0.9) + 0.02);
    }
    wood.tube(pts, radii, sidesMain, sp.bark === 'red' ? 1 / (2 * Math.PI * R0) : 0.5, trunkColor);
    const y0 = Ht * 1.1;
    const lMax = H * sp.limbLen[1];
    const step = lod === 0 ? 1.0 : 2.0;
    let k = 0;
    for (let y = y0; y < H * 0.97; y += step * (0.8 + 0.4 * rnd()), k++) {
      const t = (y - y0) / (H - y0);
      const n = lod === 0 ? 3 : 2;
      for (let b = 0; b < n; b++) {
        const az = k * 2.4 + (b / n) * Math.PI * 2 + rnd() * 0.5;
        const L = lMax * Math.pow(1 - t, 0.85) * (0.65 + 0.5 * rnd()) + 0.5;
        const dir = V3(Math.cos(az), 0.18 + 0.1 * rnd() - 0.1 * t, Math.sin(az)).normalize();
        const base = V3(0, y, 0);
        branch(base, dir, L, Math.max(0.025, R0 * 0.16 * (1 - t)), 0.01, 3, sidesBr, 2, 2, sp.tropism);
      }
    }
    crownR = lMax * 0.9;
  } else {
    // deciduous: forked trunk with a spreading crown
    const pts = [], radii = [];
    const seg = lod === 0 ? 10 : 6;
    const topY = H * (sp.type === 'narrow' ? 0.95 : 0.88);
    let x = 0, z = 0;
    const lean = V3(rnd() - 0.5, 0, rnd() - 0.5).multiplyScalar(0.5);
    for (let s = 0; s <= seg; s++) {
      const t = s / seg;
      x += lean.x * 0.12 + (rnd() - 0.5) * 0.12; z += lean.z * 0.12 + (rnd() - 0.5) * 0.12;
      pts.push(V3(x, t * topY, z));
      radii.push(R0 * (s === 0 ? 1.55 : s === 1 ? 1.18 : 1) * (1 - t * 0.78) + 0.03);
    }
    wood.tube(pts, radii, sidesMain, 0.5, trunkColor);
    const nL = Math.round(rr(rnd, sp.limbs) * (lod === 0 ? 1 : 0.75));
    for (let l = 0; l < nL; l++) {
      const tAtt = 0.55 + 0.4 * (l / nL) + (rnd() - 0.5) * 0.06;
      const ia = Math.min(seg - 1, Math.floor(tAtt * seg));
      const base = pts[ia].clone().lerp(pts[ia + 1], tAtt * seg - ia);
      const az = l * 2.399 + rnd() * 0.6;
      const phi = rr(rnd, sp.limbAngle) * (0.85 + 0.3 * (1 - tAtt));
      const dir = V3(Math.sin(phi) * Math.cos(az), Math.cos(phi), Math.sin(phi) * Math.sin(az));
      // lower limbs are longer (round crown), upper shorter
      const shape = sp.type === 'narrow' ? 1 - 0.55 * (tAtt - 0.5) : Math.sin(Math.min(1, (tAtt + 0.12)) * Math.PI * 0.85) + 0.25;
      const L = H * rr(rnd, sp.limbLen) * (0.55 + 0.6 * shape);
      branch(base, dir, L, radii[ia] * 0.52, 0.02, lod === 0 ? 4 : 3, sidesBr + 1, 1, lod === 0 ? 2 : 1, sp.tropism);
    }
    // central leader foliage
    for (let s = Math.floor(seg * 0.6); s <= seg; s++) anchors.push({ p: pts[s].clone(), w: 1 });
    crownR = Math.max(crownR, H * sp.limbLen[1] * 0.9);
  }

  // ---- foliage cards ------------------------------------------------------------------------
  const lodMul = lod === 0 ? 1 : 0.34;     // far trees: fewer, larger cards = far less overdraw
  const sizeMul = lod === 0 ? 1 : 1.72;
  const nCards = Math.round(sp.cluster.count * lodMul);
  const size = sp.cluster.size * sizeMul * (0.9 + 0.2 * rnd());
  const out = V3(), n = V3(), right = V3(), up = V3(), tmp = V3();
  // shuffle anchors for even coverage
  for (let i = anchors.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [anchors[i], anchors[j]] = [anchors[j], anchors[i]]; }
  if (anchors.length === 0) anchors.push({ p: crownC.clone(), w: 1 });
  for (let i = 0; i < nCards; i++) {
    const a = anchors[i % anchors.length];
    const spread = size * (sp.type === 'conifer' ? 0.35 : 0.55);
    const c = a.p.clone().add(V3((rnd() - 0.5) * spread, (rnd() - 0.4) * spread * 0.8, (rnd() - 0.5) * spread));
    out.copy(c).sub(crownC);
    const dist = out.length();
    const dn = Math.min(1, dist / (crownR * 1.05));
    out.normalize();
    // soft ball normal (blend with up so tops catch light)
    n.copy(out).multiplyScalar(0.8).add(V3(0, 0.55, 0)).normalize();
    // card plane normal: random, flattened for conifers
    tmp.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize();
    tmp.lerp(V3(0, 1, 0), sp.cluster.flat).normalize();
    right.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(tmp).normalize();
    up.crossVectors(tmp, right).normalize();
    const s = size * (0.75 + 0.5 * rnd()) * 0.5;
    const ao = 0.38 + 0.8 * Math.pow(dn, 0.8);
    const hj = (rnd() - 0.5);
    const col = [ao * (1 + hj * 0.22), ao * (1 + hj * -0.28 + (rnd() - 0.5) * 0.12), ao * (1 + (rnd() - 0.5) * 0.1)];
    leaf.quad(c.x, c.y, c.z, right.x * s, right.y * s, right.z * s, up.x * s, up.y * s, up.z * s, n.x, n.y, n.z, col, rnd() < 0.5);
    leaf.quad(c.x, c.y, c.z, tmp.x * s, tmp.y * s, tmp.z * s, up.x * s, up.y * s, up.z * s, n.x, n.y, n.z, col, rnd() < 0.5);
  }

  return {
    wood: wood.build(), leaf: leaf.build(),
    height: H, trunkRadius: R0, crownRadius: crownR,
  };
}
