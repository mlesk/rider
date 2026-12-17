import * as THREE from 'three';
import { ENV, U } from './Shared.js';
import { LightShafts } from './LightShafts.js';
import { FallingLeaves } from './FallingLeaves.js';

const D2R = Math.PI / 180;

/** Look presets. Colours are sRGB triplets; they are tuned against the reference photographs. */
export const PRESETS = {
  golden: {   // low sun through mist, warm shafts
    label: 'Golden mist', sky: 'sunset', skyGain: 1.0,
    skyTop: [0.50, 0.66, 0.84], skyHor: [0.99, 0.87, 0.62], sunElev: 21, sunAz: 35,
    sunColor: [1.0, 0.8, 0.52], sunInt: 6.0, hemiSky: [0.9, 0.86, 0.8], hemiGround: [0.78, 0.5, 0.26], hemiInt: 2.4,
    fog: [0.96, 0.84, 0.64], fogDensity: 0.0105, exposure: 0.95, wet: 0, wind: 0.8, beams: 1.0, leafSat: 1.0, leafLight: 1.45, cloud: 0.15, stars: 0, night: 0, mist: 1.0,
  },
  clear: {    // crisp blue-sky noon, saturated leaves
    label: 'Clear blue', sky: 'day', skyGain: 1.0,
    skyTop: [0.1, 0.38, 0.9], skyHor: [0.66, 0.8, 0.96], sunElev: 50, sunAz: 120,
    sunColor: [1.0, 0.94, 0.82], sunInt: 6.5, hemiSky: [0.72, 0.76, 0.86], hemiGround: [0.7, 0.48, 0.28], hemiInt: 2.3,
    fog: [0.74, 0.83, 0.95], fogDensity: 0.0036, exposure: 0.92, wet: 0, wind: 1.0, beams: 0.35, leafSat: 1.08, leafLight: 1.5, cloud: 0.25, stars: 0, night: 0, mist: 0.25,
  },
  overcast: { // wet slate-grey day: deep saturated leaves, no hard shadows
    label: 'Overcast / wet', sky: 'overcast', skyGain: 0.9,
    skyTop: [0.6, 0.64, 0.68], skyHor: [0.8, 0.81, 0.8], sunElev: 55, sunAz: 80,
    sunColor: [0.9, 0.9, 0.88], sunInt: 0.5, hemiSky: [0.88, 0.9, 0.94], hemiGround: [0.58, 0.45, 0.34], hemiInt: 3.4,
    fog: [0.77, 0.78, 0.77], fogDensity: 0.0068, exposure: 1.0, wet: 1.0, wind: 0.6, beams: 0.0, leafSat: 1.1, leafLight: 1.4, cloud: 1.0, stars: 0, night: 0, mist: 0.7,
  },
  night: {    // moonlit night: ride by your front light, other riders show red tail lights
    label: 'Night ride',
    skyTop: [0.015, 0.03, 0.09], skyHor: [0.07, 0.1, 0.18], sunElev: 38, sunAz: 150,
    sunColor: [0.55, 0.66, 0.95], sunInt: 0.55, hemiSky: [0.22, 0.3, 0.55], hemiGround: [0.1, 0.1, 0.14], hemiInt: 0.75,
    fog: [0.035, 0.05, 0.095], fogDensity: 0.016, exposure: 1.25, wet: 0.3, wind: 0.6, beams: 0.0, leafSat: 0.9, leafLight: 1.0, cloud: 0.1, stars: 1, night: 1, mist: 0.5,
  },
};
PRESETS.redwood = {
  label: 'Filtered redwood light', sky: 'day', skyGain: 1.0,
  skyTop: [0.38, 0.58, 0.8], skyHor: [0.86, 0.92, 0.84], sunElev: 38, sunAz: 60,
  sunColor: [1.0, 0.92, 0.7], sunInt: 7.5, hemiSky: [0.7, 0.82, 0.66], hemiGround: [0.6, 0.38, 0.22], hemiInt: 3.3,
  fog: [0.72, 0.82, 0.7], fogDensity: 0.011, exposure: 1.1, wet: 0.25, wind: 0.5, beams: 1.8, leafSat: 1.0, leafLight: 1.3, cloud: 0.3, stars: 0, night: 0, mist: 1.3,
};
PRESETS.canyon = {
  label: 'Desert noon', sky: 'day', skyGain: 1.0,
  skyTop: [0.1, 0.4, 0.92], skyHor: [0.7, 0.84, 0.97], sunElev: 55, sunAz: 150,
  sunColor: [1.0, 0.96, 0.86], sunInt: 7.5, hemiSky: [0.55, 0.72, 1.0], hemiGround: [0.75, 0.42, 0.25], hemiInt: 2.4,
  fog: [0.78, 0.85, 0.94], fogDensity: 0.0026, exposure: 0.9, wet: 0, wind: 1.0, beams: 0, leafSat: 1.05, leafLight: 1.4, cloud: 0.12, stars: 0, night: 0, mist: 0.12,
};
PRESETS.sunset = {
  label: 'Sunset glow', sky: 'sunset', skyGain: 0.9,
  skyTop: [0.25, 0.35, 0.7], skyHor: [1.0, 0.6, 0.3], sunElev: 7, sunAz: 250,
  sunColor: [1.0, 0.55, 0.22], sunInt: 7.0, hemiSky: [0.75, 0.65, 0.8], hemiGround: [0.8, 0.4, 0.2], hemiInt: 2.0,
  fog: [0.95, 0.62, 0.4], fogDensity: 0.0045, exposure: 0.95, wet: 0, wind: 0.9, beams: 0.6, leafSat: 1.05, leafLight: 1.4, cloud: 0.3, stars: 0, night: 0, mist: 0.45,
};
PRESETS.coast = {
  label: 'Coastal blue', sky: 'day', skyGain: 1.0,
  skyTop: [0.14, 0.42, 0.9], skyHor: [0.8, 0.89, 0.96], sunElev: 40, sunAz: 200,
  sunColor: [1.0, 0.95, 0.84], sunInt: 6.8, hemiSky: [0.6, 0.75, 1.0], hemiGround: [0.6, 0.5, 0.35], hemiInt: 2.3,
  fog: [0.82, 0.88, 0.94], fogDensity: 0.0042, exposure: 0.92, wet: 0, wind: 1.3, beams: 0, leafSat: 1.0, leafLight: 1.4, cloud: 0.3, stars: 0, night: 0, mist: 0.55,
};
PRESETS.bay = {
  label: 'Bay afternoon', sky: 'day', skyGain: 0.95,
  skyTop: [0.17, 0.4, 0.84], skyHor: [0.78, 0.85, 0.93], sunElev: 30, sunAz: 225,
  sunColor: [1.0, 0.88, 0.7], sunInt: 6.6, hemiSky: [0.66, 0.74, 0.9], hemiGround: [0.66, 0.46, 0.28], hemiInt: 2.3,
  fog: [0.8, 0.86, 0.92], fogDensity: 0.0036, exposure: 0.93, wet: 0, wind: 1.1, beams: 0.4, leafSat: 1.05, leafLight: 1.45, cloud: 0.35, stars: 0, night: 0, mist: 0.35,
};
PRESETS.dawn = {   // first light through heavy ground fog
  label: 'Dawn fog', sky: 'sunset', skyGain: 0.85,
  skyTop: [0.42, 0.5, 0.72], skyHor: [1.0, 0.74, 0.66], sunElev: 6, sunAz: 95,
  sunColor: [1.0, 0.62, 0.45], sunInt: 4.5, hemiSky: [0.8, 0.76, 0.86], hemiGround: [0.6, 0.42, 0.3], hemiInt: 2.2,
  fog: [0.9, 0.76, 0.74], fogDensity: 0.016, exposure: 0.98, wet: 0.4, wind: 0.4, beams: 1.4, leafSat: 0.95, leafLight: 1.3, cloud: 0.3, stars: 0, night: 0, mist: 1.6,
};
PRESETS.rain = {   // steady rain: dark sky, soaked trail
  label: 'Rain', sky: 'overcast', skyGain: 0.6,
  skyTop: [0.42, 0.46, 0.5], skyHor: [0.62, 0.65, 0.66], sunElev: 55, sunAz: 80,
  sunColor: [0.9, 0.9, 0.88], sunInt: 0.3, hemiSky: [0.8, 0.83, 0.88], hemiGround: [0.5, 0.4, 0.32], hemiInt: 2.9,
  fog: [0.56, 0.6, 0.62], fogDensity: 0.015, exposure: 0.86, wet: 1.0, wind: 1.4, beams: 0, leafSat: 0.82, leafLight: 1.05, cloud: 1.0, stars: 0, night: 0, mist: 0.9, rain: 1,
};
export const PRESET_ORDER = ['golden', 'clear', 'overcast', 'night'];

function lerpParams(cur, tgt, k) {
  for (const key in tgt) {
    if (key === 'label') continue;
    const t = tgt[key];
    if (typeof t === 'string') { cur[key] = t; continue; }
    if (Array.isArray(t)) for (let i = 0; i < t.length; i++) cur[key][i] += (t[i] - cur[key][i]) * k;
    else cur[key] += (t - cur[key]) * k;
  }
}
const clone = (p) => JSON.parse(JSON.stringify(p));

export class Atmosphere {
  constructor(scene, renderer, camera, quality) {
    this.scene = scene; this.renderer = renderer; this.camera = camera; this.q = quality;
    this.name = 'golden';
    this.fogBase = quality.post ? 0.7 : 1;   // the post pass adds its own depth haze
    this.fogScale = this.fogBase;
    this.cur = clone(PRESETS.golden);
    this.sunDir = new THREE.Vector3(0, 1, 0);

    scene.fog = new THREE.FogExp2(0xffffff, 0.006);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1);
    scene.add(this.hemi);
    // bike front light: always present (so shaders never recompile), intensity driven by the night preset
    this.head = new THREE.SpotLight(0xfff1d6, 0, 70, 0.6, 0.55, 1.6);
    this.head.position.set(0, -0.05, -1.1); this.head.target.position.set(0, -1.0, -15);
    camera.add(this.head, this.head.target);
    this.fill = new THREE.PointLight(0xffe9c8, 0, 7, 2);               // soft spill around the front wheel
    this.fill.position.set(0, -0.5, -1.2); camera.add(this.fill);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = quality.shadows > 0;
    if (this.sun.castShadow) {
      const s = this.sun.shadow, e = 62;
      s.mapSize.set(quality.shadows, quality.shadows);
      s.camera.left = -e; s.camera.right = e; s.camera.top = e; s.camera.bottom = -e;
      s.camera.near = 1; s.camera.far = 420;
      s.bias = -0.0004; s.normalBias = 0.3;
      this.shadowExtent = e;
    }
    scene.add(this.sun, this.sun.target);

    // sky dome
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: { uTop: U.uSkyTop, uHor: U.uSkyHor, uSunDir: U.uSunDirWorld, uSunCol: U.uSunColor, uTime: U.uTime, uCloud: { value: 0.2 }, uStars: { value: 0 }, uSkyTex: { value: null }, uSkyK: { value: 0 }, uSkyAz: { value: 0 }, uSkyGain: { value: 1 } },
        vertexShader: `varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`,
        fragmentShader: /* glsl */`
          uniform vec3 uTop, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uStars, uSkyK, uSkyAz, uSkyGain; uniform sampler2D uSkyTex; varying vec3 vDir;
          float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
          float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i=0;i<4;i++){ s += a*vn(p); p *= 2.03; a *= 0.5; } return s; }
          void main(){
            vec3 d = normalize(vDir);
            float t = pow(clamp(d.y, 0.0, 1.0), 0.42);
            vec3 col = mix(uHor, uTop, t);
            float s = max(dot(d, uSunDir), 0.0);
            col += uSunCol * (pow(s, 5.0) * 0.28 + pow(s, 48.0) * 0.45 + smoothstep(0.9993, 0.9998, s) * 5.0);
            // clouds
            vec2 cp = d.xz / (d.y + 0.25) * 1.4 + uTime * 0.004;
            float c = fbm(cp * 1.6);
            float cov = smoothstep(1.02 - uCloud * 0.75, 1.1 - uCloud * 0.55, c + 0.12 * uCloud);
            vec3 cc = mix(uHor, vec3(1.0), 0.55) * (0.85 + 0.3 * s * s) + uSunCol * pow(s, 8.0) * 0.4;
            cc = mix(cc, uTop * 0.9 + 0.12, uCloud * 0.6);
            col = mix(col, cc, cov * smoothstep(-0.02, 0.25, d.y) * (0.35 + 0.65 * uCloud));
            if (uStars > 0.01) { vec2 sp = d.xz / (abs(d.y) + 0.35) * 90.0; vec2 id = floor(sp), fr = fract(sp) - 0.5; float h = h21(id); float st = step(0.965, h) * smoothstep(0.35, 0.0, length(fr + (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.5)); st *= 0.6 + 0.4 * sin(uTime * 2.0 + h * 50.0); col += vec3(0.85, 0.9, 1.0) * st * uStars * smoothstep(0.05, 0.4, d.y) * (1.0 - cov * 0.8); }
            if (uSkyK > 0.01) {   // a photographed sky (Poly Haven), turned so its sun sits where the game's sun is
              vec2 suv = vec2(fract(0.595 + (atan(d.z, d.x) - uSkyAz) / 6.2831853), 1.0 - (0.5 - asin(clamp(d.y, -1.0, 1.0)) / 3.14159265) / 0.5625);
              vec3 ph = texture2D(uSkyTex, suv).rgb * uSkyGain;
              ph += uSunCol * (pow(s, 48.0) * 0.3 + smoothstep(0.9993, 0.9998, s) * 5.0);
              ph = mix(ph, uHor, 0.8 * smoothstep(0.045, -0.01, d.y));   // the last few degrees melt into the haze the far hills fade to
              col = mix(col, ph, uSkyK);
            }
            col = mix(col, uHor, smoothstep(0.0, -0.25, d.y));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      })
    );
    sky.scale.setScalar(800); sky.frustumCulled = false; sky.renderOrder = -10;
    this.sky = sky; scene.add(sky);
    // a tiny copy of the sky over a dull ground, baked into a reflection map whenever the look changes
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    const es = new THREE.Mesh(sky.geometry, sky.material); es.scale.setScalar(50); this.envScene.add(es);
    this.envGround = new THREE.Mesh(new THREE.CircleGeometry(60, 24), new THREE.MeshBasicMaterial({ color: 0x302418, fog: false })); this.envGround.rotation.x = -Math.PI / 2; this.envGround.position.y = -1.5; this.envScene.add(this.envGround);
    this._envT = 0;

    this.shafts = new LightShafts(scene, quality.beams);
    this.leaves = new FallingLeaves(scene, 900);
    this.leaves.setCount(quality.leaves);
    this._apply(this.cur);
  }

  /** use a photographed sky for looks that name one; loads on first use, the painted sky shows until it arrives (and stays if it fails) */
  _sky(p) {
    const u = this.sky.material.uniforms, name = p.sky;
    u.uSkyAz.value = p.sunAz * D2R; u.uSkyGain.value = p.skyGain || 1;
    if (!name || this.noSky) { this._skyKT = 0; return; }
    const S = this._skies || (this._skies = {});
    if (S[name] && S[name].isTexture) { u.uSkyTex.value = S[name]; this._skyKT = 1; return; }
    this._skyKT = 0;
    if (!S[name]) S[name] = new Promise((res) => new THREE.TextureLoader().load(`./assets/scan/sky_${name}.jpg`, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; S[name] = t; res(t);
      if (this.target && this.target.sky === name) { u.uSkyTex.value = t; this._skyKT = 1; u.uSkyK.value = 1; this.bakeEnv(); }
    }, undefined, () => res(null)));
  }

  /** bake the current sky into the reflection map every registered material uses */
  bakeEnv() {
    const p = this.cur, g = this.envGround.material.color; g.setRGB(p.hemiGround[0] * 0.3, p.hemiGround[1] * 0.3, p.hemiGround[2] * 0.3, THREE.SRGBColorSpace).lerp(U.uFogColor.value, 0.35).multiplyScalar(0.25 + 0.75 * (1 - p.night));
    const old = this._envRT; this._envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 200); ENV.set(this._envRT.texture); if (old) old.dispose();
  }

  setPreset(name, instant = false) {
    if (!PRESETS[name]) return;
    this.name = name; this.target = PRESETS[name]; this._sky(this.target);
    if (instant) { this.cur = clone(PRESETS[name]); this._apply(this.cur); this.sky.material.uniforms.uSkyK.value = this._skyKT || 0; this.bakeEnv(); this._envT = 0; } else this._envT = 3;
  }

  _apply(p) {
    const c = (a, out) => out.setRGB(a[0], a[1], a[2], THREE.SRGBColorSpace);
    c(p.skyTop, U.uSkyTop.value); c(p.skyHor, U.uSkyHor.value);
    c(p.fog, U.uFogColor.value); U.uFogDensity.value = p.fogDensity * this.fogScale;
    this.scene.fog.color.copy(U.uFogColor.value); this.scene.fog.density = p.fogDensity * this.fogScale;
    c(p.sunColor, U.uSunColor.value);
    this.hemi.color.setRGB(...p.hemiSky, THREE.SRGBColorSpace);
    this.hemi.groundColor.setRGB(...p.hemiGround, THREE.SRGBColorSpace);
    this.hemi.intensity = p.hemiInt;
    this.sun.color.copy(U.uSunColor.value);
    this.sun.intensity = p.sunInt;
    this.renderer.toneMappingExposure = p.exposure;
    U.uWet.value = p.wet; U.uWind.value = p.wind; U.uLeafSat.value = p.leafSat; U.uLeafLight.value = p.leafLight;
    this.sky.material.uniforms.uCloud.value = p.cloud; this.sky.material.uniforms.uStars.value = p.stars;
    U.uMist.value = p.mist; U.uNight.value = p.night;
    this.night = p.night; this.head.intensity = p.night * 230; this.fill.intensity = p.night * 2.5;
    const el = p.sunElev * D2R, az = p.sunAz * D2R;
    this.sunDir.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).normalize();
    U.uSunDirWorld.value.copy(this.sunDir);
  }

  /** frame update: blend preset, move sun/shadow window with player, feed view-space sun to shaders. */
  update(dt, time, playerPos, camForward, groundY) {
    if (this.target) lerpParams(this.cur, this.target, 1 - Math.exp(-dt * 1.4));
    { const u = this.sky.material.uniforms.uSkyK; u.value += ((this._skyKT || 0) - u.value) * (1 - Math.exp(-dt * 1.4)); }
    if (this._envT > 0) { const a = this._envT; this._envT -= dt; if (this._envT <= 0 || Math.floor(a) !== Math.floor(this._envT)) this.bakeEnv(); }   // a blending look re-bakes the reflections once a second until it settles
    this._apply(this.cur);
    U.uTime.value = time;
    U.uCam.value.copy(this.camera.position);
    this.sky.position.copy(this.camera.position);

    // shadow window follows the player, snapped to the shadow texel grid (prevents shimmer)
    if (this.sun.castShadow) {
      const e = this.shadowExtent, tex = (2 * e) / this.q.shadows;
      const up = Math.abs(this.sunDir.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const r = new THREE.Vector3().crossVectors(up, this.sunDir).normalize();
      const u = new THREE.Vector3().crossVectors(this.sunDir, r).normalize();
      const a = Math.round(playerPos.dot(r) / tex) * tex, b = Math.round(playerPos.dot(u) / tex) * tex;
      const f = playerPos.dot(this.sunDir);
      const center = new THREE.Vector3().addScaledVector(r, a).addScaledVector(u, b).addScaledVector(this.sunDir, f);
      this.sun.target.position.copy(center);
      this.sun.position.copy(center).addScaledVector(this.sunDir, 200);
      this.sun.target.updateMatrixWorld();
    } else {
      this.sun.position.copy(playerPos).addScaledVector(this.sunDir, 100);
      this.sun.target.position.copy(playerPos);
      this.sun.target.updateMatrixWorld();
    }
    this.sun.visible = this.cur.sunInt > 0.01;

    U.uSunDirView.value.copy(this.sunDir).transformDirection(this.camera.matrixWorldInverse);

    const lowSun = THREE.MathUtils.clamp(1.15 - this.sunDir.y * 1.1, 0.25, 1);
    this.shafts.update(this.camera.position, camForward, this.sunDir, this.cur.beams * lowSun, groundY);
  }
}
