import * as THREE from 'three';
import { WORLD } from './Config.js';
import { ENV, U } from './Shared.js';
import { autumnColor } from './Palette.js';
import { makeLitter, normalFromCanvas } from './Textures.js';
import { smoothstep } from './Random.js';

const _c = new THREE.Color();
// normal map, faded out where the ground is grass, trail dirt or asphalt
const ShaderChunkNM = THREE.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN = mix(mapN, texture2D(uTrailNor, vNormalMapUv * uTrailRep).xyz * 2.0 - 1.0, trailNK); mapN.xy *= normalScale * mix(nmK, 1.0, trailNK);') + /* glsl */`
  { // relief you can see under the wheel: grain, pebbles and the worn groove down the trail, as real bumps that catch the light
    float nearK = trailK * (1.0 - smoothstep(14.0, 34.0, length(vViewPosition)));
    if (nearK > 0.01) {
      vec2 dH = vec2(dFdx(reliefH), dFdy(reliefH)) * nearK;
      vec3 sX = dFdx(-vViewPosition), sY = dFdy(-vViewPosition);
      vec3 r1 = cross(sY, normal), r2 = cross(normal, sX); float det = dot(sX, r1);
      normal = normalize(abs(det) * normal - sign(det) * (dH.x * r1 + dH.y * r2));
    }
    normal = normalize(mix(normal, nonPerturbedNormal, pud));   // standing water lies flat
  }`;
// reflections come from the sky map; the ambient light already comes from the hemisphere light, so take only the mirror part
const ShaderChunkIBL = THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '');

/** Builds ground + shoreline-water meshes for one chunk from the analytic Field. */
export class Terrain {
  constructor(field, renderer, quality = {}, scan = null) {
    this.field = field;
    const litter = makeLitter({ size: quality.tex || 512 });
    litter.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    this.groundMat = new THREE.MeshStandardMaterial({
      map: litter, vertexColors: true, roughness: 0.96, metalness: 0,
      normalMap: normalFromCanvas(litter.image, 3.2), normalScale: new THREE.Vector2(1.3, 1.3),
    });
    ENV.add(this.groundMat, 1.0);
    const sc = scan && scan.floor && scan.trail ? scan : null;
    if (sc) { this.groundMat.map = sc.floor.d; this.groundMat.normalMap = sc.floor.n; this.groundMat.normalScale.set(1.15, 1.15); }
    const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
    const flat = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); flat.needsUpdate = true;
    const B = field.biome, G = B.ground, rgb = (a) => new THREE.Color().setRGB(a[0], a[1], a[2], THREE.SRGBColorSpace);
    const dirt = rgb(G.dirt);
    const st = (G.st || [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1]]).map(rgb);
    this.groundMat.onBeforeCompile = (sh) => {
      sh.uniforms.uWet = U.uWet;
      sh.uniforms.uScan = { value: sc ? 1 : 0 }; sh.uniforms.uFloorGain = { value: sc ? sc.floorGain : 1 }; sh.uniforms.uTrailGain = { value: sc ? sc.trailGain : 1 };
      sh.uniforms.uTrailMap = { value: sc ? sc.trail.d : white }; sh.uniforms.uTrailNor = { value: sc ? sc.trail.n : flat }; sh.uniforms.uRockMap = { value: (sc && sc.rock) || white };
      sh.uniforms.uSandMap = { value: (scan && scan.sand) || white }; sh.uniforms.uMudMap = { value: (scan && scan.mud) || white }; sh.uniforms.uSandScan = { value: scan && scan.sand ? 1 : 0 }; sh.uniforms.uMudScan = { value: scan && scan.mud ? 1 : 0 };
      sh.uniforms.uRockScan = { value: sc && sc.rock ? 1 : 0 }; sh.uniforms.uTrailRep = { value: 1.0 };
      sh.uniforms.uDirt = { value: dirt };
      sh.uniforms.uGround = { value: rgb(G.base) };
      sh.uniforms.uLitter = { value: G.litter };
      sh.uniforms.uStrata = { value: G.strata }; sh.uniforms.uRoad = { value: G.road }; sh.uniforms.uSand = { value: G.sand };
      sh.uniforms.uRoadHalf = { value: (B.roadHalf || 3.9) - (G.dash ? 0.12 : 0.35) }; sh.uniforms.uDash = { value: G.dash || 0 };
      sh.uniforms.uSt = { value: st };
      sh.uniforms.uWaterY = { value: WORLD.waterLevel };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 mask;\nattribute vec4 aux;\nvarying vec4 vMask;\nvarying vec4 vAux;\nvarying vec3 vW;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMask = mask; vAux = aux; vW = (modelMatrix * vec4(position, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <normal_fragment_maps>', ShaderChunkNM)
        .replace('#include <lights_fragment_maps>', ShaderChunkIBL)
        .replace('#include <common>', `#include <common>
          varying vec4 vMask; varying vec4 vAux; varying vec3 vW;
          uniform float uScan, uFloorGain, uTrailGain, uRockScan, uTrailRep; uniform sampler2D uTrailMap, uTrailNor, uRockMap, uSandMap, uMudMap; uniform float uSandScan, uMudScan;
          uniform float uWet; uniform vec3 uDirt; uniform vec3 uGround; uniform float uLitter, uStrata, uRoad, uSand, uWaterY, uRoadHalf, uDash; uniform vec3 uSt[5];
          float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(h21(i), h21(i+vec2(1.0,0.0)), f.x), mix(h21(i+vec2(0.0,1.0)), h21(i+vec2(1.0,1.0)), f.x), f.y); }
          vec3 stCol(float i){ float h = h21(vec2(i, 3.7)) * 4.999; int k = int(floor(h));
            vec3 c = uSt[0]; if (k == 1) c = uSt[1]; else if (k == 2) c = uSt[2]; else if (k == 3) c = uSt[3]; else if (k == 4) c = uSt[4]; return c; }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.18, smoothstep(0.3, 0.8, vAux.w) * step(0.5, vn(vW.xz * 0.9) + 0.25));\nroughnessFactor = mix(roughnessFactor, mix(0.5, 0.3, onRoadK), 0.75 * smoothstep(0.3, 1.0, uWet) * flatK);\nroughnessFactor = mix(roughnessFactor, 0.03, pud);')
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 tex = diffuseColor.rgb;
          float trailNK = 0.0; vec3 trailTex = texture2D(uTrailMap, vMapUv * uTrailRep).rgb;
          float onRoadK = 0.0, pud = 0.0, reliefH = 0.0, trailK = 0.0, flatK = 1.0 - smoothstep(0.05, 0.35, vMask.w);
          float nmK = max(uLitter, uScan) * (1.0 - smoothstep(0.0, 0.4, vAux.x)) * (1.0 - 0.6 * vMask.x) * (1.0 - uRoad * (1.0 - smoothstep(3.4, 3.9, abs(vAux.y * vAux.z))));
          float tl = dot(tex, vec3(0.3, 0.5, 0.2));
          diffuseColor.rgb = mix(uGround * (0.5 + 1.2 * tl) * (0.85 + 0.3 * vn(vW.xz * 0.35)), tex, uLitter);
          if (uScan > 0.5) diffuseColor.rgb = tex * uFloorGain * (0.88 + 0.24 * vn(vW.xz * 0.07));   // the scanned forest floor, with slow patchiness so the tiling does not show
          // open fields: green and straw-yellow grass, never leaf litter
          float gr = vAux.x;
          if (gr > 0.003) {
            vec2 gp = vW.xz;
            float pat = vn(gp * 0.045 + 3.0) * 0.65 + vn(gp * 0.19) * 0.35;
            vec3 gGreen = vec3(0.06, 0.14, 0.025), gYel = vec3(0.34, 0.26, 0.08);
            vec3 gc = mix(gGreen, gYel, smoothstep(0.45, 0.72, pat));
            float blade = vn(vec2(gp.x * 9.0, gp.y * 2.2) + vn(gp * 3.0) * 3.0) * 0.55 + vn(gp * 11.0) * 0.45;
            gc *= 0.62 + 0.75 * blade;
            gc = mix(gc, gc * vec3(1.15, 1.05, 0.7), smoothstep(0.5, 0.9, vn(gp * 0.8)) * 0.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, gc, smoothstep(0.0, 0.5, gr));
          }
          float gl = dot(diffuseColor.rgb, vec3(0.3, 0.5, 0.2));
          vec3 dirtCol = uDirt * (0.6 + 1.1 * gl);
          { // packed earth: fine grain, tiny pebbles and the odd darker scuff, so the trail has detail right under the wheel
            float dg = 0.7 + 0.55 * vn(vW.xz * 6.5) + 0.35 * vn(vW.xz * 21.0) + 0.2 * vn(vW.xz * 47.0);
            float peb = smoothstep(0.80, 0.9, vn(vW.xz * 13.0 + 4.0));
            dirtCol = dirtCol * dg * (1.0 - 0.18 * smoothstep(0.6, 0.9, vn(vW.xz * 2.1))) + vec3(0.07, 0.065, 0.055) * peb;
          }
          if (uScan > 0.5) dirtCol = mix(dirtCol, trailTex * uTrailGain * (0.9 + 0.2 * vn(vW.xz * 0.6)), 0.85 * (1.0 - uRoad));   // scanned trail dirt
          if (uLitter > 0.5 && uScan < 0.5) diffuseColor.rgb *= mix(1.3, 1.0, smoothstep(0.0, 0.5, vAux.x));
          // beach sand at and under the waterline
          if (uSand > 0.5) {
            float sh = vW.y - uWaterY;
            float sandM = 1.0 - smoothstep(0.9, 2.6, sh);
            vec3 sand = vec3(0.7, 0.58, 0.36) * (0.8 + 0.4 * vn(vW.xz * 1.3));
            if (uSandScan > 0.5) sand *= clamp(texture2D(uSandMap, vMapUv * 0.8).rgb / vec3(0.231, 0.176, 0.109), 0.5, 1.7);   // scanned beach sand
            sand *= mix(0.62, 1.0, smoothstep(-0.2, 1.0, sh));
            diffuseColor.rgb = mix(diffuseColor.rgb, sand, sandM * (1.0 - smoothstep(0.1, 0.4, vMask.w)) * (1.0 - smoothstep(0.0, 0.5, vAux.x)));
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(dirtCol, diffuseColor.rgb, 0.16), vMask.x);
          // exposed stone on steep / high ground; sandstone strata in the desert and on the sea cliffs
          vec3 rockCol = vec3(0.43, 0.41, 0.38) * (0.7 + 0.55 * gl);
          if (uStrata > 0.5) {
            float hh = vW.y * 0.4 + 1.6 * vn(vW.xz * 0.011) + 0.3 * vn(vW.xz * 0.15);
            float bi = floor(hh), bf = fract(hh);
            vec3 sc = mix(stCol(bi), stCol(bi + 1.0), smoothstep(0.86, 1.0, bf));
            sc *= 0.78 + 0.45 * vn(vec2(vW.x + vW.z, vW.y * 7.0) * 1.1) + 0.2 * vn(vW.xz * 2.5);
            rockCol = sc * 1.1;
          }
          if (uRockScan > 0.5) { vec3 rt = texture2D(uRockMap, vMapUv * 0.55).rgb; rockCol *= clamp(rt / 0.16, 0.45, 1.9); }   // scanned rock face modulates the stone
          diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, smoothstep(0.1, 0.5, vMask.w));
          // paved road with a yellow double centre line and white edge lines
          if (uRoad > 0.5) {
            float latM = vAux.y * vAux.z;
            float aw = fwidth(latM) + 0.003;
            float al = abs(latM);
            vec3 asp = vec3(0.034, 0.034, 0.037) * mix(vec3(1.0), vec3(4.1, 3.8, 3.3), uDash) * (0.8 + 0.5 * vn(vW.xz * 2.3) + 0.25 * vn(vW.xz * 11.0));
            float cl = uDash > 0.5 ? (1.0 - smoothstep(0.055 - aw, 0.055 + aw, al)) * step(0.45, fract(vW.z / 7.6))
                                   : 1.0 - smoothstep(0.05 - aw, 0.05 + aw, abs(al - 0.14));
            float el = (1.0 - uDash) * (1.0 - smoothstep(0.075 - aw, 0.075 + aw, abs(al - (uRoadHalf - 0.35))));
            asp *= 1.0 - 0.25 * uDash * smoothstep(uRoadHalf - 0.35, uRoadHalf, al);   // worn, darker edges on the bike path
            asp = mix(asp, vec3(0.78, 0.55, 0.04), cl * 0.95);
            asp = mix(asp, vec3(0.62), el * 0.9);
            float onRoad = 1.0 - smoothstep(uRoadHalf - 0.05, uRoadHalf + 0.3, al); onRoadK = onRoad;
            if (uScan > 0.5) asp *= clamp(trailTex / 0.107, 0.45, 1.9);   // scanned asphalt: aggregate, cracks and wear
            #ifdef USE_COLOR
              asp /= max(vColor.rgb, vec3(0.25));   // the ground's autumn tint is applied after this: keep asphalt neutral grey
            #endif
            diffuseColor.rgb = mix(diffuseColor.rgb, asp, onRoad);
          }
          { // the worn line down a dirt trail: a shallow groove, darker and damper than the rest, with grain and pebbles in relief
            trailK = vMask.x * (1.0 - onRoadK) * flatK;
            trailNK = uScan * max(vMask.x * (1.0 - uRoad), onRoadK);
            float lat = vAux.y * vAux.z + 0.35 * (vn(vW.xz * 0.21) - 0.5);
            float groove = exp(-lat * lat / 0.09) * (0.6 + 0.4 * vn(vW.xz * vec2(0.6, 0.6)));
            reliefH = 0.012 * vn(vW.xz * 6.5) + 0.004 * vn(vW.xz * 21.0) + 0.009 * smoothstep(0.68, 0.95, vn(vW.xz * 13.0 + 4.0)) - 0.03 * groove;
            diffuseColor.rgb *= 1.0 - 0.22 * groove * trailK;
            // rain: puddles gather in the low spots of the trail and the road and mirror the sky
            float low = vn(vW.xz * 0.33 + 7.0) * 0.65 + vn(vW.xz * 1.25) * 0.35 + 0.12 * groove * trailK;
            pud = smoothstep(0.53, 0.6, low) * smoothstep(0.5, 1.0, uWet) * flatK * (0.25 + 0.75 * max(vMask.x, onRoadK)) * (1.0 - smoothstep(0.0, 0.3, vAux.x));
            diffuseColor.rgb *= 1.0 - 0.5 * pud;
          }
          // wet mud: dark, glossy, with standing puddles
          float mudM = smoothstep(0.05, 0.6, vAux.w);
          vec3 mudC = vec3(0.075, 0.05, 0.03) * (0.75 + 0.5 * vn(vW.xz * 2.7));
          if (uMudScan > 0.5) mudC = texture2D(uMudMap, vMapUv * 0.9).rgb * 0.95;   // scanned wet mud
          diffuseColor.rgb = mix(diffuseColor.rgb, mudC, mudM);
          diffuseColor.rgb *= mix(1.0, 0.6, uWet);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.5, 0.68, 0.3) + 0.01, vMask.y * 0.65 * (1.0 - uRoad));
          // beyond the shadow-map range the canopy no longer shades the floor, so fake it by forest density
          diffuseColor.rgb *= 1.0 - 0.5 * vMask.z * smoothstep(38.0, 80.0, length(vViewPosition));`);
    };

    this.waterMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {
        uTime: U.uTime, uCam: U.uCam, uSkyTop: U.uSkyTop, uSkyHor: U.uSkyHor, uSunDir: U.uSunDirWorld,
        uSunCol: U.uSunColor, uFogColor: U.uFogColor, uFogDensity: U.uFogDensity,
        uWPaint: { value: B.water.paint }, uWShallow: { value: rgb(B.water.shallow) }, uWDeep: { value: rgb(B.water.deep) },
      },
      vertexShader: /* glsl */`
        attribute float depth; varying float vDepth; varying vec3 vWorld;
        void main(){ vDepth = depth; vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: /* glsl */`
        uniform float uTime; uniform vec3 uCam, uSkyTop, uSkyHor, uSunDir, uSunCol, uFogColor; uniform float uFogDensity; uniform float uWPaint; uniform vec3 uWShallow, uWDeep;
        varying float vDepth; varying vec3 vWorld;
        vec2 wave(vec2 p, vec2 dir, float k, float w, float a, out float h){
          float ph = dot(p, dir) * k + uTime * w; h += a * sin(ph); return dir * (a * k * cos(ph)); }
        void main(){
          vec3 V = uCam - vWorld; float dist = length(V); V /= dist;
          vec2 p = vWorld.xz; float h = 0.0;
          vec2 g = wave(p, normalize(vec2(1.0, 0.3)), 1.6, 0.9, 0.012, h)
                 + wave(p, normalize(vec2(-0.4, 1.0)), 2.7, 1.2, 0.008, h)
                 + wave(p, normalize(vec2(0.7, -0.8)), 4.3, 1.7, 0.005, h);
          g *= 1.0 / (1.0 + dist * 0.03);
          vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 R = reflect(-V, N); R.y = abs(R.y);
          vec3 sky = mix(uSkyHor, uSkyTop, pow(clamp(R.y, 0.0, 1.0), 0.22)) * 0.95;
          // fake shoreline-foliage reflection: warm vertical streaks, strongest at grazing angles
          vec2 q = vec2(p.x * 0.5 + g.x * 14.0, p.y * 0.03 + g.y * 2.0);
          float m1 = 0.5 + 0.5 * sin(q.x * 0.9 + sin(q.x * 0.31) * 2.0);
          float m2 = 0.5 + 0.5 * sin(q.x * 0.37 + 1.7);
          vec3 fol = mix(vec3(0.62, 0.10, 0.04), vec3(0.98, 0.5, 0.08), m1);
          fol = mix(fol, vec3(0.95, 0.74, 0.16), smoothstep(0.55, 0.95, m2));
          float shore = 1.0 - smoothstep(0.0, 2.6, vDepth);
          float band = smoothstep(0.42, 0.04, R.y);
          float k = clamp(band * (0.6 + 0.5 * shore) * (0.55 + 0.45 * sin(q.x * 2.3 + m2 * 6.0)), 0.0, 0.9) * (1.0 - uWPaint);
          vec3 refl = mix(sky, fol * (0.35 + 0.65 * uSkyHor), k);
          refl += uSunCol * pow(max(dot(R, uSunDir), 0.0), 500.0) * 6.0;
          float F = 0.03 + 0.97 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
          vec3 deep = mix(vec3(0.012, 0.04, 0.075) + uSkyTop * 0.02, mix(uWShallow, uWDeep, smoothstep(0.3, 9.0, vDepth)) * (0.35 + 0.65 * uSkyHor), uWPaint);
          vec3 col = mix(deep, refl, clamp(F * 1.0 + 0.2 - 0.12 * uWPaint, 0.0, 1.0));
          float f = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
          col = mix(col, uFogColor, clamp(f, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(vDepth * 1.8, 0.0, 1.0) * mix(0.95, 0.97, uWPaint));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
  }

  recycle(g) { (this.pool || (this.pool = [])).length < 40 ? this.pool.push(g) : g.dispose(); }

  /** returns { group, minH, maxH } */
  buildChunk(cx, cz) { const g = this.buildChunkGen(cx, cz); let r; while (!(r = g.next()).done); return r.value; }
  /** the same, in slices: yields every few rows so streaming a chunk never stalls a frame */
  *buildChunkGen(cx, cz) {
    const S = WORLD.chunkSize, N = WORLD.terrainSegments, step = S / N;
    const x0 = cx * S, z0 = cz * S, field = this.field;
    const W = N + 3;
    const H = new Float32Array(W * W);
    const T = new Float32Array(W * W), SD = new Float32Array(W * W), HF = new Float32Array(W * W);
    const tmp = { h: 0, trailW: 0, d: 0 };
    let minH = 1e9, maxH = -1e9;
    for (let j = 0; j < W; j++) {
      if (j && j % 12 === 0) yield;
      for (let i = 0; i < W; i++) {
        field.sampleFull(x0 + (i - 1) * step, z0 + (j - 1) * step, tmp);
        H[j * W + i] = tmp.h; T[j * W + i] = tmp.trailW; SD[j * W + i] = tmp.sd || 0; HF[j * W + i] = (tmp.half || 1.5) / 1.5;
        if (i > 0 && j > 0 && i < W - 1 && j < W - 1) { minH = Math.min(minH, tmp.h); maxH = Math.max(maxH, tmp.h); }
      }
    }
    yield;
    const V = N + 1;
    const pg = this.pool && this.pool.pop(), A = pg && pg.attributes;   // reuse a pooled chunk geometry: no new buffers
    const pos = A ? A.position.array : new Float32Array(V * V * 3), nor = A ? A.normal.array : new Float32Array(V * V * 3);
    const col = A ? A.color.array : new Float32Array(V * V * 3), uv = A ? A.uv.array : new Float32Array(V * V * 2), mask = A ? A.mask.array : new Float32Array(V * V * 4), aux = A ? A.aux.array : new Float32Array(V * V * 4);
    for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
      if (i === 0 && j && j % 16 === 0) yield;
      const hi = (j + 1) * W + (i + 1);
      const wx = x0 + i * step, wz = z0 + j * step, h = H[hi];
      const k = j * V + i;
      pos[k * 3] = wx - x0; pos[k * 3 + 1] = h; pos[k * 3 + 2] = wz - z0;
      const dx = (H[hi + 1] - H[hi - 1]) / (2 * step), dz = (H[hi + W] - H[hi - W]) / (2 * step);
      const il = 1 / Math.hypot(dx, 1, dz);
      nor[k * 3] = -dx * il; nor[k * 3 + 1] = il; nor[k * 3 + 2] = -dz * il;
      uv[k * 2] = wx / 2.8; uv[k * 2 + 1] = wz / 2.8;
      // ground tint follows the canopy colour mood so reds above sit over red litter
      const mood = field.colorMood(wx, wz);
      autumnColor(Math.min(mood, 0.8), _c);
      const mix = 0.4, md = field.meadow(wx, wz);
      col[k * 3] = (1 - mix) + _c.r * mix * 1.3 + 0.1;
      col[k * 3 + 1] = (1 - mix) + _c.g * mix * 1.3 + 0.1;
      col[k * 3 + 2] = (1 - mix) + _c.b * mix * 1.3 + 0.1;
      if (field.bid !== 'forest' && field.bid !== 'barrington') { col[k * 3] = 1; col[k * 3 + 1] = 1; col[k * 3 + 2] = 1; }
      else if (md > 0) { col[k * 3] += (1 - col[k * 3]) * md; col[k * 3 + 1] += (1 - col[k * 3 + 1]) * md; col[k * 3 + 2] += (1 - col[k * 3 + 2]) * md; }   // grass, not leaf-tinted
      aux[k * 4] = md; aux[k * 4 + 1] = SD[hi]; aux[k * 4 + 2] = HF[hi]; aux[k * 4 + 3] = field.mudAt(wx, wz);
      mask[k * 4] = T[hi];
      const shore = 1 - smoothstep(0.0, 1.6, h - WORLD.waterLevel);
      mask[k * 4 + 1] = shore;
      mask[k * 4 + 2] = field.forestDensity(wx, wz);
      const rk = Math.min(1, field.rockBase(wx, wz) + smoothstep(0.05, 0.2, 1 - il) * 1.1);
      mask[k * 4 + 3] = rk * (1 - 0.65 * T[hi]);
    }
    let g = pg;
    if (g) { for (const k of ['position', 'normal', 'color', 'uv', 'mask', 'aux']) g.attributes[k].needsUpdate = true; }
    else {
      const idx = new Uint32Array(N * N * 6);
      let q = 0;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const a = j * V + i, b = a + 1, c = a + V, d = c + 1;
        idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d;
      }
      g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setAttribute('mask', new THREE.BufferAttribute(mask, 4));
      g.setAttribute('aux', new THREE.BufferAttribute(aux, 4));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.userData.terrain = true;
    }
    g.boundingBox = new THREE.Box3(new THREE.Vector3(0, minH, 0), new THREE.Vector3(S, maxH, S));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(S / 2, (minH + maxH) / 2, S / 2), Math.hypot(S / 2, S / 2, (maxH - minH) / 2));

    const group = new THREE.Group();
    group.position.set(x0, 0, z0);
    const mesh = new THREE.Mesh(g, this.groundMat);
    mesh.receiveShadow = true;
    group.add(mesh);

    if (minH < WORLD.waterLevel + 0.2) {
      const wp = new Float32Array(V * V * 3), wd = new Float32Array(V);
      const dep = new Float32Array(V * V);
      for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) {
        const k = j * V + i;
        wp[k * 3] = i * step; wp[k * 3 + 1] = WORLD.waterLevel; wp[k * 3 + 2] = j * step;
        dep[k] = WORLD.waterLevel - pos[k * 3 + 1];
      }
      const widx = [];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const a = j * V + i, b = a + 1, c = a + V, d = c + 1;
        if (dep[a] > -0.4 || dep[b] > -0.4 || dep[c] > -0.4 || dep[d] > -0.4) widx.push(a, c, b, b, c, d);
      }
      if (widx.length) {
        const wg = new THREE.BufferGeometry();
        wg.setAttribute('position', new THREE.BufferAttribute(wp, 3));
        wg.setAttribute('depth', new THREE.BufferAttribute(dep, 1));
        wg.setIndex(widx);
        wg.boundingSphere = g.boundingSphere.clone();
        const wm = new THREE.Mesh(wg, this.waterMat);
        wm.renderOrder = 2;
        group.add(wm);
      }
    }
    return { group, minH, maxH };
  }
}
