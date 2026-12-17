import * as THREE from 'three';

// Uniform objects shared by every custom material. Mutating `.value` updates all materials at once,
// which is how Atmosphere drives wetness, wind and sun backlighting across the whole forest.
// The sky as a reflection map. Atmosphere re-bakes it for every look; any material registered here mirrors the real sky
// (bike metal and paint, riders, wet ground, puddles).
export const ENV = {
  tex: null, mats: new Set(),
  add(m, k = 1) { m.envMapIntensity = k; m.envMap = this.tex; this.mats.add(m); return m; },
  set(tex) { const first = !this.tex; this.tex = tex; for (const m of this.mats) { m.envMap = tex; if (first) m.needsUpdate = true; } },
};
export const U = {
  uTime:       { value: 0 },
  uWind:       { value: 1 },
  uWet:        { value: 0 },
  uSunDirView: { value: new THREE.Vector3(0, 1, 0) },  // direction toward the sun, view space
  uSunColor:   { value: new THREE.Color(1, 0.85, 0.6) },
  uLeafSat:    { value: 1 },
  uLeafLight:  { value: 1 },
  uCam:        { value: new THREE.Vector3() },
  uFogColor:   { value: new THREE.Color(0.8, 0.7, 0.5) },
  uFogDensity: { value: 0.006 },
  uSkyTop:     { value: new THREE.Color(0.4, 0.55, 0.8) },
  uSkyHor:     { value: new THREE.Color(0.9, 0.8, 0.6) },
  uSunDirWorld:{ value: new THREE.Vector3(0, 1, 0) },
  uMist:       { value: 1 },
  uMistY:      { value: 0 },
  uNight:      { value: 0 },
};
