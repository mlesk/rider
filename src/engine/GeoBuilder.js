import * as THREE from 'three';

/** Minimal indexed-geometry accumulator with tube + card helpers (used by all procedural plants). */
export class GeoBuilder {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; this.v = 0; }

  vert(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.uv.push(u, v); this.c.push(r, g, b);
    return this.v++;
  }
  tri(a, b, c) { this.i.push(a, b, c); }

  /**
   * Tapered tube along `pts` (array of Vector3) with per-point radii.
   * colorFn(t01) -> [r,g,b] gives bark gradient (moss at base etc).
   */
  tube(pts, radii, sides, uvPerMetre = 0.5, colorFn = null) {
    const n = pts.length;
    const t = new THREE.Vector3(), nrm = new THREE.Vector3(), bin = new THREE.Vector3();
    t.subVectors(pts[1], pts[0]).normalize();
    nrm.set(1, 0, 0); if (Math.abs(t.x) > 0.9) nrm.set(0, 0, 1);
    nrm.addScaledVector(t, -nrm.dot(t)).normalize();
    let len = 0;
    const start = this.v;
    for (let k = 0; k < n; k++) {
      if (k > 0) len += pts[k].distanceTo(pts[k - 1]);
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n - 1, k + 1)];
      t.subVectors(b, a).normalize();
      nrm.addScaledVector(t, -nrm.dot(t)).normalize();
      bin.crossVectors(t, nrm);
      const col = colorFn ? colorFn(k / (n - 1)) : [1, 1, 1];
      for (let s = 0; s <= sides; s++) {
        const th = (s / sides) * Math.PI * 2;
        const cx = Math.cos(th), sx = Math.sin(th);
        const nx = nrm.x * cx + bin.x * sx, ny = nrm.y * cx + bin.y * sx, nz = nrm.z * cx + bin.z * sx;
        this.vert(pts[k].x + nx * radii[k], pts[k].y + ny * radii[k], pts[k].z + nz * radii[k],
          nx, ny, nz, s / sides, len * uvPerMetre, col[0], col[1], col[2]);
      }
    }
    const ring = sides + 1;
    for (let k = 0; k < n - 1; k++) for (let s = 0; s < sides; s++) {
      const a = start + k * ring + s, b = a + 1, c = a + ring, d = c + 1;
      this.tri(a, b, c); this.tri(b, d, c);
    }
  }

  /** A quad from centre with half-extent vectors r,u; one shared (soft) normal. */
  quad(cx, cy, cz, rx, ry, rz, ux, uy, uz, nx, ny, nz, col, flipU = false) {
    const c0 = flipU ? 1 : 0, c1 = flipU ? 0 : 1;
    const a = this.vert(cx - rx - ux, cy - ry - uy, cz - rz - uz, nx, ny, nz, c0, 0, col[0], col[1], col[2]);
    const b = this.vert(cx + rx - ux, cy + ry - uy, cz + rz - uz, nx, ny, nz, c1, 0, col[0], col[1], col[2]);
    const c = this.vert(cx + rx + ux, cy + ry + uy, cz + rz + uz, nx, ny, nz, c1, 1, col[0], col[1], col[2]);
    const d = this.vert(cx - rx + ux, cy - ry + uy, cz - rz + uz, nx, ny, nz, c0, 1, col[0], col[1], col[2]);
    this.tri(a, b, c); this.tri(a, c, d);
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.v > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    return g;
  }
}
