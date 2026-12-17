import { SPECIES_LIST } from '../src/engine/Species.js';
import { buildTree } from '../src/engine/TreeFactory.js';
for (const sp of SPECIES_LIST) for (const lod of [0, 1]) {
  const t = buildTree(sp, 1234, lod);
  console.log(sp.key.padEnd(6), 'lod', lod, 'wood tris', t.wood.index.count / 3 | 0, 'leaf tris', t.leaf.index.count / 3 | 0, 'H', t.height.toFixed(1));
}
