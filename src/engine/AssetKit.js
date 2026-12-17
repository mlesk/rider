import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Optional Blender-authored asset kit. If /assets/forest_kit.glb exists it can override any procedural
 * geometry. Naming convention (produced by blender/generate_tree_kit.py):
 *
 *   <species>_<variant>_lod<0|1>_wood      e.g. maple_0_lod0_wood
 *   <species>_<variant>_lod<0|1>_leaf      e.g. maple_0_lod0_leaf   (UV 0..1 leaf-cluster cards)
 *   fern_0, shrub_0_lod0 / shrub_0_lod1, rock_0, rock_1, log_0
 *
 * Meshes may carry a `color` vertex attribute (baked AO / hue jitter) - same convention as the procedural builder.
 * Anything missing simply stays procedural, so the engine always runs with zero binary assets.
 */
export async function loadAssetKit(url = './assets/forest_kit.glb') {
  const kit = new Map();
  try {
    const head = await fetch(url, { method: 'HEAD' });
    if (!head.ok || /text\/html/.test(head.headers.get('content-type') || '')) return kit;
    const gltf = await new GLTFLoader().loadAsync(url);
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.clone();
      o.updateWorldMatrix(true, false);
      g.applyMatrix4(o.matrixWorld);           // bake node transform
      // Blender is Z-up, glTF exporter converts to Y-up already.
      if (!g.attributes.color) {
        const n = g.attributes.position.count;
        g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
      } else if (g.attributes.color.itemSize === 4) {
        const c4 = g.attributes.color, c3 = new Float32Array(c4.count * 3);
        for (let i = 0; i < c4.count; i++) { c3[i * 3] = c4.getX(i); c3[i * 3 + 1] = c4.getY(i); c3[i * 3 + 2] = c4.getZ(i); }
        g.setAttribute('color', new THREE.BufferAttribute(c3, 3));
      }
      g.computeBoundingSphere(); g.computeBoundingBox();
      kit.set(o.name, g);
    });
    console.info(`[AssetKit] loaded ${kit.size} meshes from ${url}`);
  } catch (e) {
    console.info('[AssetKit] no Blender kit found - using procedural assets');
  }
  return kit;
}
