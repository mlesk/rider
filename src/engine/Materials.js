import * as THREE from 'three';
import { U } from './Shared.js';
import { makeLeafCluster, makeBark, makeFern, normalFromCanvas } from './Textures.js';

/**
 * Shared material library. Foliage materials patch MeshStandardMaterial so that:
 *  - leaves sway/flutter in the wind (vertex, keyed to instance position)
 *  - leaves glow when you look toward the sun through them (cheap translucency)
 *  - global wetness / saturation / exposure controls from Atmosphere apply
 */
export class Materials {
  constructor(renderer, quality = {}) {
    const T = Math.max(256, (quality.tex || 512) / 2);
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.tex = {
      leafy: makeLeafCluster({ seed: 5, size: T }),
      maple: makeLeafCluster({ seed: 8, maple: true, leaves: 120, size: T }),
      needle: makeLeafCluster({ seed: 3, needles: true, size: T }),
      fern: makeFern(),
    };
    Object.values(this.tex).forEach((t) => (t.anisotropy = aniso));
    this.foliage = {
      leafy: this._foliage(this.tex.leafy),
      maple: this._foliage(this.tex.maple),
      needle: this._foliage(this.tex.needle, { back: 0.25 }),
      fern: this._foliage(this.tex.fern, { wind: 2.2, back: 0.5 }),
    };
    this.depth = {};
    for (const k of Object.keys(this.foliage)) {
      this.depth[k] = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex[k], alphaTest: 0.4 });
    }
    this.bark = {
      dark: this._bark(makeBark({ base: [138, 116, 98], dark: [70, 56, 46], seed: 3 })),
      smooth: this._bark(makeBark({ base: [158, 152, 142], dark: [110, 104, 98], seed: 7 })),
      birch: this._bark(makeBark({ birch: true, seed: 4 })),
      red: this._bark(makeBark({ base: [150, 84, 58], dark: [66, 30, 22], seed: 21 })),
      pine: this._bark(makeBark({ base: [140, 100, 78], dark: [62, 44, 36], seed: 12 })),
    };
    Object.values(this.bark).forEach((m) => (m.map.anisotropy = aniso));
    this.rock = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 });
    // weathered stone: world-space mottling, mineral streaks, lichen in the crevices, crisp micro-bumps
    this.rock.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRW;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvRW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vRW;
        float rh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float rn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(rh(i), rh(i + vec3(1,0,0)), f.x), mix(rh(i + vec3(0,1,0)), rh(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(rh(i + vec3(0,0,1)), rh(i + vec3(1,0,1)), f.x), mix(rh(i + vec3(0,1,1)), rh(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float n1 = rn(vRW * 1.3), n2 = rn(vRW * 5.0), n3 = rn(vRW * 17.0);
          diffuseColor.rgb *= 0.62 + 0.5 * n1 + 0.22 * n2 + 0.16 * n3;
          diffuseColor.rgb *= 1.0 - 0.25 * smoothstep(0.55, 0.8, rn(vec3(vRW.x * 3.0, vRW.y * 0.4, vRW.z * 3.0)));
          float lich = smoothstep(0.62, 0.8, rn(vRW * 2.2 + 7.0)) * smoothstep(0.2, 0.9, vNormal.y + 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.38, 0.42, 0.2) * (0.7 + 0.5 * n3), lich * 0.55);`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          vec3 gq = vec3(rn(vRW * 9.0 + 1.0), rn(vRW * 9.0 + 2.0), rn(vRW * 9.0 + 3.0)) - 0.5;
          normal = normalize(normal + gq * 0.55);`);
    };
  }

  /** swap in photo-scanned bark and rock surfaces (once; they are shared by every world) */
  applyScan(scan) {
    if (!scan) return;
    const std = (s, gain) => new THREE.MeshStandardMaterial({ map: s.d, normalMap: s.n, vertexColors: true, roughness: 0.92, metalness: 0, color: new THREE.Color().setScalar(gain) });
    if (scan.fern && !this.scanFern) { this.scanFern = this._foliage(scan.fern, { wind: 1.6, back: 0.5 }); this.scanFern.alphaTest = 0; this.scanFern.alphaToCoverage = false; }
    if (scan.stump && !this.scanStump) this.scanStump = std(scan.stump, 1.5);
    if (scan.log && !this.scanLog) this.scanLog = std(scan.log, 1.9);
    if (scan.crags && !this.scanCrag) this.scanCrag = scan.crags.map((s) => std(s, 1.35));
    if (scan.bark && !this._scanned) {
      for (const [k, s, gain] of [['dark', scan.bark.broad, 1.55], ['smooth', scan.bark.broad, 1.9], ['red', scan.bark.conifer, 1.7], ['pine', scan.bark.conifer, 1.5]]) {
        const m = this.bark[k]; m.map = s.d; m.normalMap = s.n; m.normalScale.set(1.4, 1.4); m.color.setScalar(gain); m.needsUpdate = true;
      }
    }
    if (scan.rocks && !this.scanRock) this.scanRock = scan.rocks.map((s, i) => new THREE.MeshStandardMaterial({ map: s.d, normalMap: s.n, vertexColors: true, roughness: 0.92, metalness: 0, color: new THREE.Color().setScalar(i ? 2.4 : 1.3) }));
    this._scanned = true;
  }

  _bark(map) {
    const m = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.95, metalness: 0, normalMap: normalFromCanvas(map.image, 4.5), normalScale: new THREE.Vector2(1.6, 1.6) });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uWet = U.uWet;
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uWet;')
        .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= mix(1.0, 0.62, uWet);');
    };
    return m;
  }

  _foliage(map, { wind = 1, back = 1 } = {}) {
    const m = new THREE.MeshStandardMaterial({
      map, vertexColors: true, side: THREE.DoubleSide, roughness: 0.78, metalness: 0,
      alphaTest: 0.38, alphaToCoverage: true,
    });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, {
        uTime: U.uTime, uWind: U.uWind, uSunDirView: U.uSunDirView, uSunColor: U.uSunColor,
        uLeafSat: U.uLeafSat, uLeafLight: U.uLeafLight, uWet: U.uWet,
      });
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uWind;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          #ifdef USE_INSTANCING
            vec3 iP = vec3(instanceMatrix[3]);
          #else
            vec3 iP = vec3(0.0);
          #endif
          float ph = dot(iP.xz, vec2(0.11, 0.07));
          float hh = max(position.y, 0.0);
          float gust = 0.65 + 0.35 * sin(uTime * 0.31 + iP.x * 0.02 + iP.z * 0.013);
          float sway = (sin(uTime * 1.1 + ph) + 0.5 * sin(uTime * 2.3 + ph * 1.7)) * 0.0012 * uWind * ${wind.toFixed(2)} * gust;
          transformed.x += sway * hh * hh;
          transformed.z += sway * 0.6 * hh * hh;
          transformed += vec3(sin(uTime * 3.1 + position.x * 5.0 + ph), sin(uTime * 2.7 + position.y * 4.0 + ph * 1.3), cos(uTime * 3.3 + position.z * 5.0 + ph)) * 0.035 * uWind * gust;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 uSunDirView; uniform vec3 uSunColor; uniform float uLeafSat; uniform float uLeafLight; uniform float uWet;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float lumL = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
          diffuseColor.rgb = mix(vec3(lumL), diffuseColor.rgb, uLeafSat * (1.0 + 0.12 * uWet)) * uLeafLight * mix(1.0, 0.8, uWet);`)
        .replace('#include <opaque_fragment>', `
          vec3 vdir = normalize(vViewPosition);
          float backL = pow(clamp(-dot(vdir, uSunDirView), 0.0, 1.0), 2.2);
          vec3 trans = diffuseColor.rgb * uSunColor * backL * (0.55 + 1.6 * lumL) * ${(0.9 * back).toFixed(2)};
          outgoingLight += trans;
          #include <opaque_fragment>`);
    };
    return m;
  }
}
