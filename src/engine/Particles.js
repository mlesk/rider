import * as THREE from 'three';

/**
 * One pooled particle system for every effect: tyre dust and leaves, mud spray, creek splash, coin and energy sparkles.
 * A fixed pool (no allocation while riding); each particle is a soft round point with its own colour, size, life,
 * gravity and drag. Emitters just write a few numbers into the next free slots.
 */
export class Particles {
  constructor(scene, max = 1600) {
    this.max = max; this.n = 0; this.head = 0;
    this.p = new Float32Array(max * 3); this.v = new Float32Array(max * 3); this.c = new Float32Array(max * 3);
    this.life = new Float32Array(max); this.age = new Float32Array(max); this.sz = new Float32Array(max);
    this.g = new Float32Array(max); this.drag = new Float32Array(max); this.glow = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    this.aP = new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage);
    this.aC = new THREE.BufferAttribute(this.c, 3).setUsage(THREE.DynamicDrawUsage);
    this.aS = new THREE.BufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
    this.aA = new THREE.BufferAttribute(new Float32Array(max), 1).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.aP); geo.setAttribute('color', this.aC); geo.setAttribute('size', this.aS); geo.setAttribute('alpha', this.aA);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, vertexColors: true,
      uniforms: { uScale: { value: 400 } },
      vertexShader: /* glsl */`
        attribute float size, alpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uScale / max(0.2, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: /* glsl */`
        varying vec3 vC; varying float vA;
        void main(){ float st = step(1.5, vA), a = vA - 2.0 * st; vec2 q = gl_PointCoord - 0.5; q.x *= mix(1.0, 9.0, st);   // alpha >= 2 marks a streak (rain): a thin vertical sliver of the point
          float d = dot(q, q); if (d > 0.25) discard;
          gl_FragColor = vec4(vC, a * smoothstep(0.25, 0.05, d)); }`,
    });
    this.points = new THREE.Points(geo, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 4;
    scene.add(this.points);
  }

  setViewport(h, fovDeg) { this.mat.uniforms.uScale.value = h / (2 * Math.tan((fovDeg * Math.PI) / 360)); }

  /** emit `count` particles around (x,y,z) with base velocity v and random spread */
  emit(x, y, z, count, { vx = 0, vy = 0, vz = 0, spread = 1, up = 0, col = [1, 1, 1], colJ = 0.1, size = 0.06, sizeJ = 0.5, life = 0.8, g = 9.8, drag = 1.5, glow = 0, pos = 0.1 } = {}) {
    for (let k = 0; k < count; k++) {
      const i = this.head; this.head = (this.head + 1) % this.max; this.n = Math.min(this.max, this.n + 1);
      const i3 = i * 3;
      this.p[i3] = x + (Math.random() - 0.5) * pos; this.p[i3 + 1] = y + Math.random() * pos * 0.5; this.p[i3 + 2] = z + (Math.random() - 0.5) * pos;
      this.v[i3] = vx + (Math.random() - 0.5) * spread; this.v[i3 + 1] = vy + up * Math.random() + (Math.random() - 0.5) * spread * 0.4; this.v[i3 + 2] = vz + (Math.random() - 0.5) * spread;
      const j = 1 + (Math.random() - 0.5) * colJ * 2;
      this.c[i3] = col[0] * j; this.c[i3 + 1] = col[1] * j; this.c[i3 + 2] = col[2] * j;
      this.life[i] = life * (0.7 + 0.6 * Math.random()); this.age[i] = 0; this.sz[i] = size * (1 + (Math.random() - 0.5) * sizeJ);
      this.g[i] = g; this.drag[i] = drag; this.glow[i] = glow;
    }
  }

  update(dt) {
    const S = this.aS.array, A = this.aA.array;
    for (let i = 0; i < this.max; i++) {
      if (this.age[i] >= this.life[i]) { if (A[i] !== 0) { A[i] = 0; S[i] = 0; } continue; }
      const i3 = i * 3, k = Math.exp(-this.drag[i] * dt);
      this.age[i] += dt;
      this.v[i3] *= k; this.v[i3 + 1] = this.v[i3 + 1] * k - this.g[i] * dt; this.v[i3 + 2] *= k;
      this.p[i3] += this.v[i3] * dt; this.p[i3 + 1] += this.v[i3 + 1] * dt; this.p[i3 + 2] += this.v[i3 + 2] * dt;
      const t = this.age[i] / this.life[i];
      A[i] = this.glow[i] === 2 ? 2.45 : (1 - t) * (t < 0.1 ? t * 10 : 1) * (this.glow[i] ? 1 : 0.85);
      S[i] = this.sz[i] * (this.glow[i] === 2 ? 1 : 1 + t * (this.glow[i] ? -0.6 : 0.8));
    }
    this.aP.needsUpdate = this.aC.needsUpdate = this.aS.needsUpdate = this.aA.needsUpdate = true;
  }
}

/** per-biome ground debris colours (linear-ish rgb) */
export const DEBRIS = {
  forest: { dust: [0.42, 0.3, 0.18], bits: [[0.8, 0.25, 0.06], [0.9, 0.5, 0.08], [0.85, 0.7, 0.15]] },
  redwood: { dust: [0.45, 0.22, 0.12], bits: [[0.4, 0.2, 0.1], [0.25, 0.35, 0.1]] },
  canyon: { dust: [0.75, 0.42, 0.24], bits: [[0.6, 0.3, 0.16]] },
  coast: { dust: [0.6, 0.48, 0.32], bits: [[0.5, 0.4, 0.25]] },
};
