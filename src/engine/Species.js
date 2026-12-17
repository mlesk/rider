// Species descriptors for the procedural generator. Units: metres. t-ranges index the autumn ramp (Palette.js).
// Everything here is plain data on purpose: the Blender kit (blender/generate_tree_kit.py) mirrors these
// names so a GLB with the same key can transparently replace a procedural species (see AssetKit.js).

export const SPECIES = {
  maple: {   // sugar / red maple: the scarlet-orange backbone of the northeast fall palette
    key: 'maple', tex: 'maple', bark: 'dark', type: 'round',
    height: [16, 22], trunkR: [0.26, 0.38], trunkFrac: 0.44,
    limbs: [6, 9], limbAngle: [0.65, 1.05], limbLen: [0.36, 0.5], tropism: 0.32,
    cluster: { size: 3.1, count: 190, flat: 0.1 },
    tRange: [0.1, 0.62], tJitter: 0.07, variants: 3, weight: 1.0, light: 1.0,
  },
  oak: {     // northern red oak: broad, russet-orange
    key: 'oak', tex: 'leafy', bark: 'dark', type: 'round',
    height: [17, 24], trunkR: [0.34, 0.5], trunkFrac: 0.4,
    limbs: [6, 8], limbAngle: [0.95, 1.4], limbLen: [0.42, 0.62], tropism: 0.1,
    cluster: { size: 3.3, count: 200, flat: 0.15 },
    tRange: [0.22, 0.46], tJitter: 0.06, variants: 2, weight: 0.65, light: 0.95,
  },
  beech: {   // American beech: smooth grey bark, copper-gold leaves
    key: 'beech', tex: 'leafy', bark: 'smooth', type: 'round',
    height: [15, 20], trunkR: [0.24, 0.34], trunkFrac: 0.4,
    limbs: [6, 8], limbAngle: [0.75, 1.25], limbLen: [0.4, 0.58], tropism: 0.0,
    cluster: { size: 2.9, count: 190, flat: 0.2 },
    tRange: [0.5, 0.64], tJitter: 0.05, variants: 2, weight: 0.55, light: 1.0,
  },
  birch: {   // paper birch: white trunk, bright yellow narrow crown
    key: 'birch', tex: 'leafy', bark: 'birch', type: 'narrow',
    height: [11, 16], trunkR: [0.1, 0.17], trunkFrac: 0.42,
    limbs: [6, 9], limbAngle: [0.4, 0.8], limbLen: [0.22, 0.34], tropism: -0.12,
    cluster: { size: 2.1, count: 120, flat: 0.1 },
    tRange: [0.66, 0.8], tJitter: 0.04, variants: 2, weight: 0.35, light: 1.1,
  },
  pine: {    // eastern white pine: persistent green to contrast the fire colours
    key: 'pine', tex: 'needle', bark: 'pine', type: 'conifer',
    height: [19, 28], trunkR: [0.3, 0.45], trunkFrac: 0.3,
    limbs: [0, 0], limbAngle: [1.35, 1.55], limbLen: [0.28, 0.34], tropism: -0.05,
    cluster: { size: 3.0, count: 150, flat: 0.75 },
    tRange: [0.97, 1.0], tJitter: 0.0, variants: 2, weight: 0.18, light: 0.75, fixedColor: [0.12, 0.28, 0.1],
  },
};

// ---- other biomes ----------------------------------------------------------------------------
SPECIES.redwood = {   // coast redwood: columnar, bare for the lower half, small high crown
  key: 'redwood', tex: 'needle', bark: 'red', type: 'conifer',
  height: [58, 82], trunkR: [1.5, 2.6], trunkFrac: 0.52,
  limbs: [0, 0], limbAngle: [1.35, 1.55], limbLen: [0.07, 0.1], tropism: -0.05,
  cluster: { size: 5.2, count: 230, flat: 0.7 },
  tRange: [0.97, 1.0], tJitter: 0, variants: 3, weight: 1.0, light: 0.8, fixedColor: [0.1, 0.25, 0.09],
};
SPECIES.fir = {       // Douglas fir among the redwoods
  key: 'fir', tex: 'needle', bark: 'pine', type: 'conifer',
  height: [30, 42], trunkR: [0.5, 0.8], trunkFrac: 0.3,
  limbs: [0, 0], limbAngle: [1.35, 1.55], limbLen: [0.2, 0.26], tropism: -0.05,
  cluster: { size: 3.4, count: 170, flat: 0.75 },
  tRange: [0.97, 1.0], tJitter: 0, variants: 2, weight: 0.3, light: 0.8, fixedColor: [0.11, 0.27, 0.1],
};
SPECIES.tanoak = {    // broadleaf understory tree beneath the giants
  key: 'tanoak', tex: 'leafy', bark: 'dark', type: 'round',
  height: [11, 16], trunkR: [0.2, 0.3], trunkFrac: 0.4,
  limbs: [6, 8], limbAngle: [0.8, 1.2], limbLen: [0.4, 0.56], tropism: 0.05,
  cluster: { size: 2.8, count: 150, flat: 0.15 },
  tRange: [0.97, 1.0], tJitter: 0, variants: 2, weight: 0.4, light: 0.9, fixedColor: [0.16, 0.32, 0.1],
};
SPECIES.juniper = {   // desert juniper / pinyon: squat, dense, sage-green
  key: 'juniper', tex: 'needle', bark: 'dark', type: 'round',
  height: [4, 7], trunkR: [0.12, 0.22], trunkFrac: 0.28,
  limbs: [5, 7], limbAngle: [0.9, 1.35], limbLen: [0.4, 0.62], tropism: 0.1,
  cluster: { size: 1.7, count: 120, flat: 0.2 },
  tRange: [0.97, 1.0], tJitter: 0, variants: 3, weight: 1.0, light: 1.0, fixedColor: [0.2, 0.31, 0.16],
};
SPECIES.cottonwood = { // yellow-green broadleaf along the washes
  key: 'cottonwood', tex: 'leafy', bark: 'smooth', type: 'round',
  height: [10, 15], trunkR: [0.25, 0.4], trunkFrac: 0.4,
  limbs: [6, 8], limbAngle: [0.7, 1.15], limbLen: [0.4, 0.56], tropism: 0.05,
  cluster: { size: 2.8, count: 150, flat: 0.15 },
  tRange: [0.72, 0.96], tJitter: 0.06, variants: 2, weight: 0.25, light: 1.0,
};
SPECIES.cypress = {   // windswept Monterey cypress / coastal oak
  key: 'cypress', tex: 'needle', bark: 'dark', type: 'round',
  height: [6, 11], trunkR: [0.2, 0.35], trunkFrac: 0.3,
  limbs: [6, 8], limbAngle: [1.2, 1.5], limbLen: [0.45, 0.68], tropism: 0.0,
  cluster: { size: 2.4, count: 130, flat: 0.3 },
  tRange: [0.97, 1.0], tJitter: 0, variants: 3, weight: 1.0, light: 0.9, fixedColor: [0.13, 0.25, 0.12],
};

export const SPECIES_LIST = Object.values(SPECIES);
