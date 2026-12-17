import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { U } from './Shared.js';

// Final full-screen pass: depth-aware atmosphere (valley mist + sun glow through haze), filmic tone curve,
// grading, sharpening, vignette and grain. Reads the linear HDR scene and its depth.
const FinalShader = {
  uniforms: {
    tColor: { value: null }, tDepth: { value: null }, uTexel: { value: new THREE.Vector2() },
    uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uCamPos: { value: new THREE.Vector3() },
    uSunDir: U.uSunDirWorld, uSunCol: U.uSunColor, uFogCol: U.uFogColor, uMist: U.uMist, uMistY: U.uMistY,
    uExposure: { value: 1 }, uTime: { value: 0 }, uNight: U.uNight, uSpeed: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: /* glsl */`
    uniform sampler2D tColor, tDepth; uniform vec2 uTexel; uniform mat4 uProjInv, uCamWorld; uniform vec3 uCamPos, uSunDir, uSunCol, uFogCol;
    uniform float uMist, uMistY, uExposure, uTime, uNight, uSpeed; varying vec2 vUv;
    float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    void main(){
      vec3 c = texture2D(tColor, vUv).rgb;
      // micro-contrast sharpen (restores leaf and bark detail lost to the lower render resolution)
      vec3 nb = texture2D(tColor, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tColor, vUv - vec2(uTexel.x, 0.0)).rgb
              + texture2D(tColor, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tColor, vUv - vec2(0.0, uTexel.y)).rgb;
      c = max(c + (c - nb * 0.25) * 0.32, 0.0);
      // speed: radial blur toward the screen edges (the cockpit at the bottom stays crisp)
      vec2 rd = vUv - 0.5; float r2 = dot(rd, rd), bw = clamp(uSpeed * r2 * 1.5, 0.0, 0.28) * smoothstep(0.28, 0.5, vUv.y);
      if (bw > 0.01) {
        vec3 bl = c; float st = uSpeed * 0.04;
        bl += texture2D(tColor, vUv - rd * st).rgb; bl += texture2D(tColor, vUv - rd * st * 2.0).rgb; bl += texture2D(tColor, vUv - rd * st * 3.0).rgb; bl += texture2D(tColor, vUv - rd * st * 4.0).rgb;
        c = mix(c, bl * 0.2, bw);
      }
      // reconstruct the view ray and the distance to what we hit
      float d = texture2D(tDepth, vUv).x;
      vec4 vp = uProjInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vp.xyz /= vp.w;
      vec3 wdir = normalize((uCamWorld * vec4(vp.xyz, 0.0)).xyz);
      float dist = d >= 0.99999 ? 1600.0 : length(vp.xyz);
      // height mist: dense in the hollows, thin on the ridges, integrated along the ray
      float H = 7.0, k = 0.0026 * uMist;
      float y0 = uCamPos.y - uMistY, dy = wdir.y * dist;
      float fy = abs(dy) > 0.01 ? (1.0 - exp(-dy / H)) / (dy / H) : 1.0;
      float dm = max(dist - 14.0, 0.0);
      float od = k * exp(-clamp(y0, -20.0, 60.0) / H) * dm * fy;
      od = min(od, 2.2) + 0.00007 * uMist * min(dm, 900.0);
      float mu = max(dot(wdir, uSunDir), 0.0);
      float phase = 0.35 + 1.6 * pow(mu, 6.0) + 5.0 * pow(mu, 48.0);
      vec3 mistCol = mix(uFogCol, uFogCol * 0.6 + uSunCol * 0.7, 0.35) * mix(1.0, 0.5, uNight);
      vec3 inscat = mistCol * (0.7 + 0.4 * phase * (1.0 - uNight));
      float T = exp(-od);
      if (d < 0.99999) c = c * T + inscat * (1.0 - T);
      else c = mix(c, inscat, (1.0 - T) * smoothstep(0.25, -0.02, wdir.y) * 0.6);
      // god-glow: bright haze bleeding around the sun even where trees block the disc
      c += uSunCol * pow(mu, 14.0) * 0.14 * uMist * (1.0 - uNight);
      // filmic tone curve
      // saturation-preserving filmic curve: tone-map luminance, then restore the hue (ACES alone bleaches bright foliage)
      float lin = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 ca = aces(c * uExposure);
      float lt = dot(ca, vec3(0.2126, 0.7152, 0.0722));
      vec3 cp = lin > 1e-4 ? c * (lt / (lin * 1.0)) : ca;
      c = mix(ca, clamp(cp, 0.0, 1.0), 0.4);
      // grade: gentle S-curve, rich but natural saturation, cool shadows / warm highlights
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat0 = mx - mn;
      c = mix(vec3(l), c, 1.08 + 0.22 * (1.0 - smoothstep(0.0, 0.5, sat0)));          // saturation + vibrance (muted colours get the most)
      c = max(c, 0.0);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.5);
      c = max(c - 0.018, 0.0) / 0.982;                                              // true blacks in the shadows
      c += vec3(-0.012, 0.0, 0.018) * (1.0 - smoothstep(0.0, 0.45, l)) + vec3(0.025, 0.01, -0.02) * smoothstep(0.45, 1.0, l);
      vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * 0.55;
      c = clamp(c, 0.0, 1.0);
      c = pow(c, vec3(1.0 / 2.2));   // to display gamma
      c += (h21(vUv * 1234.0 + uTime) - 0.5) * 0.006;
      gl_FragColor = vec4(c, 1.0);
    }`,
};

/** Renderer + post chain: scene -> HDR target (+depth) -> bloom -> atmosphere/tone/grade. Low quality renders straight to screen. */
export class Engine {
  constructor(canvas, quality) {
    this.q = quality;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: quality.antialias && !quality.post, powerPreference: 'high-performance', preserveDrawingBuffer: new URLSearchParams(location.search).has('debug') });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, quality.pixelRatio));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = quality.shadows > 0;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.15, 1400);
    if (quality.post) this._initPost();
    this.resize();
    addEventListener('resize', () => this.resize());
  }

  _initPost() {
    const r = this.renderer;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.q.msaa || 0 });
    this.rt.depthTexture = new THREE.DepthTexture(4, 4); this.rt.depthTexture.type = THREE.UnsignedIntType;
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), this.q.bloomK ?? 0.28, 0.6, 0.86);
    this.final = new THREE.ShaderMaterial({ ...FinalShader, uniforms: THREE.UniformsUtils.clone(FinalShader.uniforms), depthTest: false, depthWrite: false });
    for (const k of ['uSunDir', 'uSunCol', 'uFogCol', 'uMist', 'uMistY', 'uNight']) this.final.uniforms[k] = FinalShader.uniforms[k];
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.final); this.quad.frustumCulled = false;
    this.postScene = new THREE.Scene(); this.postScene.add(this.quad);
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = w + 'px'; this.renderer.domElement.style.height = h + 'px';
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this.rt) {
      const s = this.renderer.getDrawingBufferSize(new THREE.Vector2());
      this.rt.setSize(s.x, s.y);
      this.bloom.setSize(Math.round(s.x / 2), Math.round(s.y / 2));
      this.final.uniforms.uTexel.value.set(1 / s.x, 1 / s.y);
    }
  }

  render(t) {
    const r = this.renderer;
    if (!this.rt) { r.render(this.scene, this.camera); return; }
    r.setRenderTarget(this.rt); r.render(this.scene, this.camera);
    if (this.q.bloomK !== 0) this.bloom.render(r, null, this.rt, 0, false);
    const u = this.final.uniforms;
    u.tColor.value = this.rt.texture; u.tDepth.value = this.rt.depthTexture;
    u.uProjInv.value.copy(this.camera.projectionMatrixInverse); u.uCamWorld.value.copy(this.camera.matrixWorld);
    u.uCamPos.value.setFromMatrixPosition(this.camera.matrixWorld);
    u.uExposure.value = r.toneMappingExposure; u.uTime.value = t % 10;
    r.setRenderTarget(null); r.render(this.postScene, this.postCam);
  }
}
