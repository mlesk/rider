import * as THREE from 'three';
import { mulberry32 } from './Random.js';

// All textures are generated procedurally on canvas at startup so the project has zero binary
// dependencies. Blender-authored textures can override any of these through AssetKit.

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d', { willReadFrequently: true })];
}

// ---- Organic leaf silhouettes (length s along +x, petiole at -x) -------------------------------
// Each builds a smooth closed outline from botanical proportions rather than polygon spikes.
function outline(ctx, pts) {
  // smooth closed curve through points (midpoint quadratic spline)
  const n = pts.length;
  ctx.beginPath();
  ctx.moveTo((pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
}

function veins(ctx, s, pairs, spread, len, w = 0.8) {
  ctx.strokeStyle = 'rgba(40,40,40,0.38)'; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(-s * 0.5, 0); ctx.lineTo(s * 0.47, 0);
  for (let i = 1; i <= pairs; i++) {
    const t = 0.08 + (i / (pairs + 1)) * 0.8, x = -s * 0.5 + t * s;
    for (const sg of [-1, 1]) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x + s * len * Math.cos(spread), sg * s * len * Math.sin(spread) * (1 - t * 0.35));
    }
  }
  ctx.stroke();
}

/** Ovate / elliptic leaf with a drawn-out tip and fine serration (beech, birch, cherry). */
function leafPath(ctx, s, serrate = 0.012) {
  const pts = [], N = 44;
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i <= N; i++) {
      const t = side ? 1 - i / N : i / N;            // 0 base .. 1 tip
      const env = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.78)), 0.85) * (1 - 0.25 * t * t);
      const tooth = serrate * Math.abs(Math.sin(t * 34)) * Math.min(1, t * 6) * (1 - t);
      const y = (env * 0.36 + tooth) * s * (side ? 1 : -1);
      if ((side === 0 && i === N) || (side === 1 && i === 0)) continue;
      pts.push([(t - 0.5) * s, y]);
    }
  }
  outline(ctx, pts);
}

/** Pinnately lobed leaf with rounded lobes and deep sinuses (white / red oak). */
function oakLeafPath(ctx, s) {
  const pts = [], N = 70, lobes = 4.5;
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i <= N; i++) {
      const t = side ? 1 - i / N : i / N;
      const env = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.7)), 0.8);        // obovate: widest past the middle
      const lobe = 0.5 + 0.5 * Math.pow(Math.abs(Math.sin(Math.PI * (t * lobes + (side ? 0.35 : 0)))), 0.55);
      const y = env * lobe * 0.4 * s * (side ? 1 : -1);
      if ((side === 0 && i === N) || (side === 1 && i === 0)) continue;
      pts.push([(t - 0.5) * s, y]);
    }
  }
  outline(ctx, pts);
}

/** Palmately five-lobed maple: toothed pointed lobes, rounded sinuses, heart-shaped base. */
function mapleLeafPath(ctx, s) {
  // lobes: [angle, reach, width]  (angles from +x; basal lobes small)
  const L = [[0, 0.5, 0.62], [1.0, 0.45, 0.6], [-1.0, 0.45, 0.6], [2.0, 0.31, 0.55], [-2.0, 0.31, 0.55]];
  const pts = [], N = 150;
  for (let i = 0; i < N; i++) {
    const th = -Math.PI + (i / N) * Math.PI * 2;
    let r = 0.25;
    for (const [a, reach, w] of L) {
      let d = th - a; d = Math.atan2(Math.sin(d), Math.cos(d));
      const g = Math.max(0, 1 - (d / w) * (d / w));                              // smooth lobe, tapering to a point
      r = Math.max(r, 0.25 + (reach - 0.25) * Math.pow(g, 0.9));
    }
    // fine teeth along the margin, strongest toward lobe tips
    r += 0.014 * Math.abs(Math.sin(th * 13)) * Math.max(0, (r - 0.27) * 5);
    // heart-shaped base notch at the petiole
    const bd = Math.abs(Math.atan2(Math.sin(th - Math.PI), Math.cos(th - Math.PI)));
    if (bd < 0.3) r *= 0.7 + 0.3 * (bd / 0.3);
    pts.push([Math.cos(th) * r * s * 0.95 + s * 0.03, Math.sin(th) * r * s * 0.95]);
  }
  outline(ctx, pts);
}

function drawLeaf(ctx, shape, s, vein = true) {
  if (shape === 'maple') mapleLeafPath(ctx, s);
  else if (shape === 'oak') oakLeafPath(ctx, s);
  else leafPath(ctx, s);
  ctx.fill();
  if (!vein) return;
  if (shape === 'maple') {
    ctx.strokeStyle = 'rgba(40,40,40,0.4)'; ctx.lineWidth = 0.9; ctx.beginPath();
    for (const a of [0, 0.95, -0.95, 1.95, -1.95]) { ctx.moveTo(-s * 0.02, 0); ctx.lineTo(Math.cos(a) * s * (Math.abs(a) > 1.5 ? 0.2 : 0.38), Math.sin(a) * s * (Math.abs(a) > 1.5 ? 0.2 : 0.38)); }
    ctx.moveTo(-s * 0.02, 0); ctx.lineTo(-s * 0.2, 0); ctx.stroke();
  } else veins(ctx, s, shape === 'oak' ? 5 : 7, shape === 'oak' ? 0.9 : 0.75, shape === 'oak' ? 0.17 : 0.2);
}

function fixTransparentFringe(ctx, w, h, gray = 190) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 12) { d[i] = d[i + 1] = d[i + 2] = gray; }
  }
  ctx.putImageData(img, 0, 0);
}

function finish(tex, { srgb = true, repeat = false, aniso = 4 } = {}) {
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = aniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/** Tangent-space normal map from a canvas, treating brightness as height. */
export function normalFromCanvas(src, strength = 2, invert = false) {
  const w = src.width, h = src.height;
  const sd = src.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  const H = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { const l = (sd[i * 4] * 0.3 + sd[i * 4 + 1] * 0.5 + sd[i * 4 + 2] * 0.2) / 255; H[i] = invert ? 1 - l : l; }
  const [c, ctx] = canvas(w, h), img = ctx.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const xl = (x - 1 + w) % w, xr = (x + 1) % w, yu = (y - 1 + h) % h, yd = (y + 1) % h;
    const dx = (H[y * w + xr] - H[y * w + xl]) * strength, dy = (H[yd * w + x] - H[yu * w + x]) * strength;
    const l = 1 / Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    d[i] = (-dx * l * 0.5 + 0.5) * 255; d[i + 1] = (dy * l * 0.5 + 0.5) * 255; d[i + 2] = (l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return finish(new THREE.CanvasTexture(c), { srgb: false, repeat: true, aniso: 8 });
}

/** Luminance-only cluster of many small leaves with alpha. Tinted later by vertex/instance colour. */
export function makeLeafCluster({ size = 256, leaves = 170, maple = false, seed = 5, needles = false, shapes = null } = {}) {
  shapes = shapes || (maple ? ['maple'] : ['ovate', 'oak', 'ovate']);
  const full = size; size = 256;
  const [c, ctx] = canvas(full, full);
  const rnd = mulberry32(seed);
  ctx.clearRect(0, 0, full, full);
  ctx.setTransform(full / 256, 0, 0, full / 256, 0, 0);     // drawn in 256-px units, rasterised at full resolution
  const cx = size / 2, cy = size / 2, R = size * 0.46;
  if (needles) {
    // conifer: feathery sprays of needle lines
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * R * 0.9;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.9;
      const ang = (rnd() - 0.5) * 2.4 - Math.PI / 2 + Math.atan2(y - cy, x - cx) * 0.4;
      const len = 36 + rnd() * 40;
      const g = 90 + rnd() * 150;
      ctx.strokeStyle = `rgb(${g},${g},${g})`;
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 14; k++) {
        const t = k / 13;
        const px = x + Math.cos(ang) * len * t, py = y + Math.sin(ang) * len * t;
        const nl = (1 - t) * 12 + 4;
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(ang + 1.1) * nl, py + Math.sin(ang + 1.1) * nl); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(ang - 1.1) * nl, py + Math.sin(ang - 1.1) * nl); ctx.stroke();
      }
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
    }
  } else {
    // draw back-to-front: darker leaves first for depth
    for (let i = 0; i < leaves; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.pow(rnd(), 0.6) * R * (0.78 + 0.22 * Math.sin(a * 3 + seed));
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.92;
      const s = (maple ? 34 : 28) + rnd() * 16;
      const depth = i / leaves;
      const g = Math.floor(110 + depth * 100 + rnd() * 45);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rnd() * Math.PI * 2);
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      drawLeaf(ctx, shapes[(rnd() * shapes.length) | 0], s);
      ctx.restore();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  fixTransparentFringe(ctx, full, full);
  return finish(new THREE.CanvasTexture(c), { aniso: 8 });
}

/** Bark. birch=true -> white paper bark with dark lenticels. */
export function makeBark({ base = [88, 72, 60], dark = [40, 32, 28], birch = false, seed = 3 } = {}) {
  const W = 128, H = 256;
  const [c, ctx] = canvas(W, H);
  const rnd = mulberry32(seed);
  ctx.fillStyle = birch ? 'rgb(226,222,212)' : `rgb(${base})`;
  ctx.fillRect(0, 0, W, H);
  if (birch) {
    for (let i = 0; i < 46; i++) {
      const y = rnd() * H, w = 6 + rnd() * 34, x = rnd() * W;
      ctx.fillStyle = `rgba(${28 + rnd() * 30},${26 + rnd() * 24},${24 + rnd() * 20},${0.55 + rnd() * 0.4})`;
      for (const ox of [-W, 0, W]) ctx.fillRect(x + ox, y, w, 2 + rnd() * 5);
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(150,140,120,${0.1 + rnd() * 0.18})`;
      ctx.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 6 + rnd() * 30);
    }
  } else {
    // vertical furrows, tileable in x
    for (let i = 0; i < 90; i++) {
      const x0 = rnd() * W, w = 1.5 + rnd() * 4;
      const amp = 2 + rnd() * 4, ph = rnd() * 6;
      const a = 0.25 + rnd() * 0.5;
      ctx.strokeStyle = `rgba(${dark[0]},${dark[1]},${dark[2]},${a})`;
      ctx.lineWidth = w;
      for (const ox of [-W, 0, W]) {
        ctx.beginPath();
        for (let y = 0; y <= H; y += 8) {
          const x = x0 + ox + Math.sin(y * 0.05 + ph) * amp;
          y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    for (let i = 0; i < 200; i++) {
      const l = 70 + rnd() * 60;
      ctx.fillStyle = `rgba(${l + 40},${l + 30},${l + 20},${0.05 + rnd() * 0.08})`;
      ctx.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 3 + rnd() * 18);
    }
  }
  return finish(new THREE.CanvasTexture(c), { repeat: true, aniso: 4 });
}

/** Tileable forest-floor leaf litter, full colour. */
export function makeLitter({ size = 512, seed = 11 } = {}) {
  const K = size / 512;
  const [c, ctx] = canvas(size, size);
  const rnd = mulberry32(seed);
  ctx.fillStyle = 'rgb(70,46,27)';
  ctx.fillRect(0, 0, size, size);
  const pal = [
    [196, 60, 30], [220, 96, 30], [236, 132, 38], [240, 170, 52], [228, 190, 70], [236, 150, 44], [226, 184, 66],
    [160, 80, 36], [130, 84, 42], [180, 46, 36], [206, 120, 46], [118, 104, 44]
  ];
  const count = Math.round(2600 * K * K);
  for (let i = 0; i < count; i++) {
    const x = rnd() * size, y = rnd() * size;
    const s = (9 + rnd() * 16) * K;
    const col = pal[(rnd() * pal.length) | 0];
    const sh = 0.72 + rnd() * 0.5;
    const rot = rnd() * Math.PI * 2;
    const maple = rnd() < 0.35;
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
      if (x + ox < -30 || x + ox > size + 30 || y + oy < -30 || y + oy > size + 30) continue;
      ctx.save();
      ctx.translate(x + ox, y + oy); ctx.rotate(rot);
      ctx.fillStyle = 'rgba(20,10,4,0.35)'; ctx.save(); ctx.translate(1.6 * K, 2.2 * K); drawLeaf(ctx, 'ovate', s * 1.02, false); ctx.restore();
      ctx.fillStyle = `rgb(${Math.min(255, col[0] * sh)},${Math.min(255, col[1] * sh)},${Math.min(255, col[2] * sh)})`;
      drawLeaf(ctx, maple ? 'maple' : (rnd() < 0.3 ? 'oak' : 'ovate'), s, false);
      ctx.restore();
    }
  }
  // twigs
  ctx.strokeStyle = 'rgba(50,36,26,0.55)'; ctx.lineWidth = 1.4 * K;
  for (let i = 0; i < 70 * K * K; i++) {
    const x = rnd() * size, y = rnd() * size, a = rnd() * Math.PI, l = (12 + rnd() * 34) * K;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  return finish(new THREE.CanvasTexture(c), { repeat: true, aniso: 8 });
}

/** Fern frond card, luminance + alpha (tinted by instance colour). */
export function makeFern({ size = 256, seed = 9 } = {}) {
  const rnd = mulberry32(seed);
  const [c, ctx] = canvas(size, size);
  ctx.clearRect(0, 0, size, size);
  const x0 = size / 2, y0 = size - 6;
  ctx.strokeStyle = 'rgb(200,200,200)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 8, size * 0.5, x0 - 6, 14); ctx.stroke();
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const sy = y0 - t * (y0 - 16);
    const sx = x0 + Math.sin(t * 2.2) * 6 - t * 4;
    const len = (1 - t * 0.85) * 92 + 6;
    for (const dir of [-1, 1]) {
      const g = 150 + rnd() * 90;
      ctx.fillStyle = `rgb(${g},${g},${g})`;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-Math.PI / 2 + dir * (1.1 - t * 0.45));
      ctx.beginPath(); ctx.ellipse(len / 2, 0, len / 2, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
  fixTransparentFringe(ctx, size, size, 170);
  return finish(new THREE.CanvasTexture(c), { aniso: 4 });
}

/** Soft radial dot used for glints / sun sprite. */
export function makeSoftDot(size = 128) {
  const [c, ctx] = canvas(size, size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return finish(new THREE.CanvasTexture(c), { aniso: 1 });
}
