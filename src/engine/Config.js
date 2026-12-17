// Central tunables. Quality presets exist because the same code must later run on iPhone GPUs.

export const WORLD = {
  chunkSize: 80,          // metres per chunk edge
  terrainSegments: 56,    // quads per chunk edge
  eyeHeight: 1.7,
  waterLevel: -3.2,
  hillAmplitude: 26,
  trailWidth: 1.5,        // half-width of the packed-dirt centre
};

export const QUALITY = {
  ultra:  { viewChunks: 4, shadows: 4096, shadowChunks: 1, pixelRatio: 2,   treeCell: 5.2, bloom: true,  post: true, msaa: 4, bloomK: 0.2, grass: 46, grassD: 2.2, tex: 1024, leaves: 900, beams: 16, understory: 2, antialias: true },
  high:   { viewChunks: 3, shadows: 2048, shadowChunks: 1, pixelRatio: 1.5, treeCell: 5.8, bloom: true,  post: true, msaa: 4, bloomK: 0.2, grass: 40, grassD: 1.8, tex: 1024, leaves: 600, beams: 12, understory: 2, antialias: true },
  medium: { viewChunks: 2, shadows: 2048, shadowChunks: 1, pixelRatio: 1.5, treeCell: 6.2, bloom: true, post: true, msaa: 2, bloomK: 0.16, grass: 32, grassD: 1.4, tex: 1024, leaves: 220, beams: 5,  understory: 1, antialias: true },
  low:    { viewChunks: 2, shadows: 0,    shadowChunks: 0, pixelRatio: 1,   treeCell: 7.0, bloom: false, post: false, grass: 0, grassD: 0, tex: 512, leaves: 150, beams: 4,  understory: 1, antialias: false },
};

export function detectQuality() {
  const q = new URLSearchParams(location.search).get('quality');
  if (q && QUALITY[q]) return q;
  const mobile = /iPhone|iPad|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && innerWidth < 1100);
  return mobile ? 'medium' : 'high';
}
