import * as THREE from 'three';
import { U } from './Shared.js';
import { autumnColor } from './Palette.js';

/** GPU-only falling leaf particles: every leaf wraps inside a box that follows the camera. */
export class FallingLeaves {
  constructor(scene, count) {
    const geo = new THREE.PlaneGeometry(1, 1);
    const seeds = new Float32Array(count * 4), cols = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      seeds.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
      autumnColor(Math.random() * 0.75, c);
      cols.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 4));
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(cols, 3));
    this.mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: false, alphaTest: 0.5,
      uniforms: { uTime: U.uTime, uCam: U.uCam, uWind: U.uWind, uFogColor: U.uFogColor, uFogDensity: U.uFogDensity, uSunColor: U.uSunColor, uAmb: { value: 0.8 } },
      vertexShader: /* glsl */`
        attribute vec4 aSeed; attribute vec3 aColor;
        uniform float uTime; uniform vec3 uCam; uniform float uWind;
        varying vec2 vUv; varying vec3 vCol; varying float vDist;
        void main(){
          const float B = 40.0, HH = 16.0;
          float w = aSeed.w, t = uTime;
          vec3 off = vec3(aSeed.x * B, aSeed.y * HH, aSeed.z * B);
          off.y -= t * (0.45 + 0.55 * w);
          off.x += t * uWind * 0.9 * (0.4 + w) + sin(t * 0.9 + w * 40.0) * 1.1;
          off.z += t * uWind * 0.35 + cos(t * 0.7 + w * 30.0) * 1.1;
          vec3 p;
          p.x = mod(off.x - uCam.x + B * 0.5, B) - B * 0.5 + uCam.x;
          p.z = mod(off.z - uCam.z + B * 0.5, B) - B * 0.5 + uCam.z;
          float y0 = uCam.y - 6.0;
          p.y = mod(off.y - y0, HH) + y0;
          // tumble
          float ang = t * (1.2 + w * 2.5) + w * 30.0;
          vec3 ax = normalize(vec3(cos(w * 20.0), sin(w * 17.0), 0.6));
          vec3 v = vec3(position.xy * (0.1 + 0.07 * w), 0.0);
          v = v * cos(ang) + cross(ax, v) * sin(ang) + ax * dot(ax, v) * (1.0 - cos(ang));
          vec4 wp = vec4(p + v, 1.0);
          vDist = length(uCam - wp.xyz);
          vUv = uv; vCol = aColor;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uFogColor; uniform float uFogDensity; uniform vec3 uSunColor; uniform float uAmb;
        varying vec2 vUv; varying vec3 vCol; varying float vDist;
        void main(){
          vec2 q = (vUv - 0.5) * 2.0;
          float shape = 1.0 - (q.x * q.x * 1.1 + pow(abs(q.y), 2.0) * 0.9 * (1.0 + 0.4 * q.x));
          if (shape < 0.0) discard;
          vec3 col = vCol * (uAmb + 0.35 * uSunColor) * (0.85 + 0.3 * smoothstep(-0.05, 0.05, abs(q.x) - 0.04));
          float f = 1.0 - exp(-uFogDensity * uFogDensity * vDist * vDist);
          col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, count);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  setCount(n) { this.mesh.count = n; }
}
