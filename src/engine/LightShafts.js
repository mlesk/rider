import * as THREE from 'three';
import { U } from './Shared.js';

/**
 * Cheap volumetric light: camera-facing additive ribbons aligned with the sun's direction.
 * They sit in the world (trees occlude them via the depth buffer) and recycle around the player.
 */
export class LightShafts {
  constructor(scene, count) {
    this.group = new THREE.Group();
    this.beams = [];
    this.uAxis = { value: new THREE.Vector3(0, -1, 0) };
    this.uIntensity = { value: 1 };
    const geo = new THREE.PlaneGeometry(1, 1, 1, 1);
    geo.translate(0, 0.5, 0); // y in [0,1]
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uAxis: this.uAxis, uSunColor: U.uSunColor, uTime: U.uTime, uIntensity: this.uIntensity, uFogColor: U.uFogColor },
      vertexShader: /* glsl */`
        uniform vec3 uAxis; attribute vec3 aParams; // x = width, y = length, z = seed
        varying vec2 vUv; varying float vSeed; varying float vDist;
        void main(){
          vUv = uv; vSeed = aParams.z;
          vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          vec3 toCam = normalize(cameraPosition - origin);
          vec3 side = normalize(cross(uAxis, toCam));
          vec3 wp = origin + uAxis * (uv.y * aParams.y) + side * ((uv.x - 0.5) * aParams.x);
          vDist = length(cameraPosition - wp);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uSunColor; uniform float uTime; uniform float uIntensity;
        varying vec2 vUv; varying float vSeed; varying float vDist;
        void main(){
          float across = clamp(1.0 - abs(vUv.x * 2.0 - 1.0), 0.0, 1.0);
          across = across * across * (3.0 - 2.0 * across);
          float along = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
          float flick = 0.75 + 0.25 * sin(uTime * (0.25 + vSeed * 0.3) + vSeed * 40.0);
          float near = smoothstep(5.0, 22.0, vDist);
          float far = 1.0 - smoothstep(60.0, 130.0, vDist);
          float a = across * along * flick * near * far * uIntensity * 1.25;
          gl_FragColor = vec4(uSunColor, a);
        }`,
    });
    for (let i = 0; i < count; i++) {
      const g = geo.clone();
      const params = new Float32Array(4 * 3);
      g.setAttribute('aParams', new THREE.BufferAttribute(params, 3));
      const m = new THREE.Mesh(g, this.mat);
      m.frustumCulled = false; m.renderOrder = 5;
      this.group.add(m);
      this.beams.push({ mesh: m, params, seed: Math.random() });
    }
    scene.add(this.group);
    this._need = true;
  }

  _respawn(b, cam, fwd, groundY) {
    const a = Math.atan2(fwd.z, fwd.x) + (Math.random() - 0.5) * 2.6;
    const r = 16 + Math.random() * 70;
    const x = cam.x + Math.cos(a) * r, z = cam.z + Math.sin(a) * r;
    const top = 20 + Math.random() * 12;
    b.mesh.position.set(x, groundY(x, z) + top, z);
    const w = 4 + Math.random() * 9, len = Math.min(90, (top + 4) / Math.max(0.15, this.sinElev));
    for (let k = 0; k < 4; k++) { b.params[k * 3] = w; b.params[k * 3 + 1] = len; b.params[k * 3 + 2] = b.seed * 10; }
    b.mesh.geometry.attributes.aParams.needsUpdate = true;
    b.seed = Math.random();
  }

  update(cam, camForward, sunDir, intensity, groundY) {
    this.sinElev = Math.max(0.12, sunDir.y);
    this.uAxis.value.set(-sunDir.x, -sunDir.y, -sunDir.z).normalize();
    this.uIntensity.value = intensity;
    this.group.visible = intensity > 0.01;
    if (!this.group.visible) return;
    for (const b of this.beams) {
      const dx = b.mesh.position.x - cam.x, dz = b.mesh.position.z - cam.z;
      if (!b.init || dx * dx + dz * dz > 100 * 100) { this._respawn(b, cam, camForward, groundY); b.init = true; }
    }
  }

  setCount(n) { this.beams.forEach((b, i) => (b.mesh.visible = i < n)); }
}
