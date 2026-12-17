// Biome descriptors: plain data read by Field (shape), World (plants), Terrain (ground shader) and main (atmosphere).
// Colours are sRGB triplets.
export const BIOMES = {
  forest: {
    id: 'forest', label: 'Northeast autumn', blurb: 'Maple, oak and birch hills',
    species: ['maple', 'oak', 'beech', 'birch', 'pine'], presets: ['golden', 'clear', 'overcast', 'night'],
    saplings: true, cellMul: 1, treeClear: 2.7, ferns: 150, shrubs: 64, rocks: 90, logs: 5, logP: 0.55, logScale: 1, leaves: 1,
    fernCol: null, shrubCol: null, rockTint: null,
    ground: { base: [0.3, 0.2, 0.12], litter: 1, dirt: [0.58, 0.45, 0.31], strata: 0, road: 0, sand: 0 },
    water: { paint: 0, shallow: [0.1, 0.5, 0.5], deep: [0.02, 0.2, 0.35] },
    halfMul: 1, profScale: 1, jumps: true, meadows: true,
  },
  redwood: {
    id: 'redwood', label: 'Redwood grove', blurb: 'Giant trunks, ferns, red dirt',
    species: ['redwood', 'fir', 'tanoak'], presets: ['redwood', 'overcast', 'golden', 'night'],
    saplings: false, cellMul: 1.9, treeClear: 6.5, ferns: 420, shrubs: 40, rocks: 24, logs: 16, logP: 0.9, logScale: 2.3, leaves: 0.15,
    fernCol: [0.2, 0.42, 0.12], shrubCol: [0.2, 0.36, 0.12], rockTint: [0.75, 0.7, 0.65],
    ground: { base: [0.36, 0.19, 0.11], litter: 0.12, dirt: [0.64, 0.33, 0.19], strata: 0, road: 0, sand: 0 },
    water: { paint: 0, shallow: [0.1, 0.5, 0.5], deep: [0.02, 0.2, 0.35] },
    halfMul: 1.25, profScale: 0.45, jumps: true, meadows: false,
  },
  canyon: {
    id: 'canyon', label: 'Red rock canyon', blurb: 'Sandstone mesas and a desert road',
    species: ['juniper', 'cottonwood'], presets: ['canyon', 'sunset', 'night'],
    saplings: false, cellMul: 1.9, treeClear: 5.2, ferns: 0, shrubs: 150, rocks: 130, logs: 0, logP: 0, logScale: 1, leaves: 0,
    fernCol: null, shrubCol: [0.42, 0.45, 0.24], rockTint: [1.5, 0.75, 0.5],
    ground: { base: [0.6, 0.29, 0.16], litter: 0, dirt: [0.64, 0.36, 0.22], strata: 1, road: 1, sand: 0,
      st: [[0.86, 0.66, 0.44], [0.74, 0.34, 0.15], [0.56, 0.2, 0.11], [0.38, 0.13, 0.09], [0.92, 0.78, 0.58]] },
    water: { paint: 0, shallow: [0.1, 0.5, 0.5], deep: [0.02, 0.2, 0.35] },
    halfMul: 1, roadHalf: 3.9, profScale: 0.55, jumps: false, meadows: false, terrace: true,
  },
  coast: {
    id: 'coast', label: 'Big Sur coast', blurb: 'Cliff road above a turquoise sea',
    species: ['cypress', 'juniper'], presets: ['coast', 'sunset', 'overcast', 'night'],
    saplings: false, cellMul: 2.2, treeClear: 4.5, ferns: 0, shrubs: 170, rocks: 80, logs: 0, logP: 0, logScale: 1, leaves: 0,
    fernCol: null, shrubCol: [0.36, 0.42, 0.22], rockTint: [1.35, 0.85, 0.65],
    ground: { base: [0.4, 0.42, 0.2], litter: 0, dirt: [0.62, 0.4, 0.26], strata: 1, road: 1, sand: 1,
      st: [[0.62, 0.36, 0.22], [0.52, 0.26, 0.15], [0.7, 0.45, 0.28], [0.4, 0.22, 0.14], [0.58, 0.4, 0.3]] },
    water: { paint: 1, shallow: [0.06, 0.72, 0.68], deep: [0.01, 0.22, 0.4] },
    halfMul: 1, roadHalf: 3.9, profScale: 0, jumps: false, meadows: false, coast: true,
  },
};
BIOMES.barrington = {
  id: 'barrington', label: 'Bikepath', blurb: 'Coastal bike path along the bay',
  species: ['maple', 'oak', 'beech', 'birch', 'pine'], presets: ['bay', 'golden', 'overcast', 'night'],
  saplings: true, cellMul: 1.1, treeClear: 4.4, ferns: 30, shrubs: 70, rocks: 14, logs: 1, logP: 0.3, logScale: 1, leaves: 0.8,
  fernCol: null, shrubCol: null, rockTint: null,
  ground: { base: [0.3, 0.2, 0.12], litter: 1, dirt: [0.5, 0.42, 0.32], strata: 0, road: 1, dash: 1, sand: 1 },
  water: { paint: 1, shallow: [0.1, 0.33, 0.36], deep: [0.02, 0.11, 0.2] },
  halfMul: 1, roadHalf: 1.75, profScale: 0, jumps: false, meadows: true, rail: true, noObstacles: true,
};
export const BIOME_ORDER = ['forest', 'redwood', 'canyon', 'coast', 'barrington'];
