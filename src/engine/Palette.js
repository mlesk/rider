import * as THREE from 'three';

// One continuous autumn colour ramp, t in [0,1]:
// deep red -> scarlet -> orange -> amber -> gold -> yellow-green -> summer green.
// Species pick sub-ranges; the world's colour field picks t, so a hillside shares a colour mood
// (the patchy red/orange/yellow quilt visible in the reference photos).
const STOPS = [
  [0.00, [0.46, 0.05, 0.04]],
  [0.16, [0.76, 0.12, 0.06]],
  [0.34, [0.93, 0.33, 0.06]],
  [0.52, [0.98, 0.55, 0.09]],
  [0.70, [0.98, 0.74, 0.16]],
  [0.84, [0.82, 0.76, 0.17]],
  [0.93, [0.52, 0.64, 0.15]],
  [1.00, [0.25, 0.44, 0.12]],
];

export function autumnColor(t, out = new THREE.Color()) {
  t = Math.min(1, Math.max(0, t));
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, c0] = STOPS[i - 1], [t1, c1] = STOPS[i];
      const k = (t - t0) / (t1 - t0);
      return out.setRGB(c0[0] + (c1[0] - c0[0]) * k, c0[1] + (c1[1] - c0[1]) * k, c0[2] + (c1[2] - c0[2]) * k, THREE.SRGBColorSpace);
    }
  }
  return out.setRGB(...STOPS[STOPS.length - 1][1], THREE.SRGBColorSpace);
}
