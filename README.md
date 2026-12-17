# Autumn Engine

A generative, first-person autumn-forest engine for the browser (three.js), designed so the same
data and generators can later ship as a native iOS app. Walk or run through an endless
north-east hardwood forest: maples, oaks, beech, paper birch and white pine, leaf-carpeted trails,
ponds, fog, low-sun light shafts, falling leaves, wind and a procedural soundscape.

![golden mist](docs/golden-mist.png)

## Run it

```bash
npm install
npm run dev          # http://localhost:5173  (add --host is already set, so open it on your phone too)
npm run build        # static site in dist/
```

Click **Enter the forest** (desktop uses pointer-lock; touch devices get a joystick + drag-look).

| Input | Action |
|---|---|
| W A S D / left stick | walk |
| Shift / RUN button | run (drains stamina; slopes slow you down) |
| Space / JUMP | jump |
| Mouse / right-side drag | look |
| 1 / 2 / 3 | golden mist / clear blue / overcast-wet (blends smoothly) |
| R | grow a new forest (new random seed) |
| M | mute, F3 stats overlay |

URL parameters: `?seed=1234` (same seed = same forest), `?quality=ultra|high|medium|low`,
`?preset=golden|clear|overcast`, `?kit=1` (use the Blender GLB kit instead of the procedural trees),
`?debug=1&paused=1` (no overlay, no draw loop; used by `tools/shoot.py` for headless screenshots).

## How it works

The world is **a pure function of (seed, x, z)** - `Field.js`. Nothing is stored. The renderer streams
80 m chunks around the player and rebuilds any chunk identically on demand, so the world is unbounded.

| File (`src/engine/`) | Role |
|---|---|
| `Field.js` | terrain height, trails (two meandering trails crossing at spawn), ponds, forest density, colour "mood" patches, species mix |
| `Terrain.js` | chunk mesh (normals from a 1-vertex border so seams match), leaf-litter ground shader, shoreline water |
| `TreeFactory.js`, `Species.js` | procedural trees: forked trunk + limbs + sub-branches, foliage as leaf-cluster cards with soft "ball" normals and baked inner-crown darkening; 2 LODs |
| `Understory.js` | ferns, shrubs, boulders / stepping-stone slabs, fallen logs |
| `World.js` | chunk streaming, deterministic scatter, per-chunk `InstancedMesh`, LOD/shadow/understory by ring distance, trunk collision |
| `Materials.js` | foliage shader patch: wind sway + flutter, sun-through-leaf translucency, wetness / saturation controls |
| `Atmosphere.js` | sky dome, sun + snapped shadow window, fog, the 3 look presets, drives all shared uniforms |
| `LightShafts.js`, `FallingLeaves.js` | volumetric-looking shafts (additive ribbons, depth-occluded) and GPU-only falling leaves |
| `Player.js`, `Input.js`, `Audio.js` | walk/run/stamina/slope/jump, keyboard+mouse+touch, WebAudio wind/birds/footsteps (no audio files) |
| `Engine.js` | renderer + MSAA HDR -> bloom -> ACES -> grade (low quality renders straight to screen) |
| `AssetKit.js` | optional override of any procedural mesh by a Blender-authored GLB |

Look tuning lives in `Atmosphere.js` (`PRESETS`), species in `Species.js`, the autumn colour ramp in `Palette.js`,
quality budgets in `Config.js`.

## Blender pipeline

`blender/generate_tree_kit.py` rebuilds the same asset families inside Blender (trees x species x variants x 2 LODs,
fern, shrub, rocks, log), with UVs, baked-style vertex colour (`Col`) and custom foliage normals, and exports one GLB.

```bash
npm run kit:blender      # blender -b -P blender/generate_tree_kit.py -- --out public/assets/forest_kit.glb
npm run kit              # same, using the `bpy` pip module (pip install bpy)
# then open http://localhost:5173/?kit=1
```

Add `--save-blend kit.blend` to get a .blend you can sculpt in. Any mesh keeps the name contract
(`maple_0_lod0_wood`, `maple_0_lod0_leaf`, `rock_1`, ...), so replacing a mesh in Blender and re-exporting swaps
it in the engine with no code changes. Missing names silently fall back to the procedural version. Textures and
materials stay in the engine (leaf/bark textures are generated in `Textures.js`); replace those with painted
atlases next.

Verified here: the script runs headless on Blender 5.3 (via `bpy`) and the exported GLB loads and renders in the engine.

## Going to iOS

1. **Fastest path (works with this code):** wrap `dist/` with Capacitor (`capacitor.config.json` is included):
   `npm i @capacitor/core @capacitor/cli @capacitor/ios && npx cap add ios && npm run build && npx cap sync ios && npx cap open ios`.
   WebGL2 in WKWebView runs this engine; touch controls and `quality=medium` are selected automatically on phones.
2. **Before shipping:** profile on a real device (F3 overlay shows fps, draw calls and triangles), pick default quality per
   device class, bake the Blender kit instead of generating trees at startup, and add a loading-time budget.
3. **Native later:** because the world is data (`Field` + species tables + the GLB kit), a Metal/RealityKit renderer can
   reimplement only the renderer and reuse the generators' output (or port `Field`/placement to Swift).

## Known limits (honest list)

- Not yet measured on a real GPU or iPhone: development machine had software GL only. Measured here at `medium`
  (21 chunks): about 1.2-1.6 M triangles and ~315 draw calls per frame; budget knobs are in `Config.js`.
- Water reflections are faked (sky gradient + warm streaks), not planar reflections.
- Far trees are still real geometry (LOD1). Impostor billboards for the far ring are the next big mobile win.
- Collision: tree trunks, water edge and terrain only (no rocks / logs yet).
- Trails are two noise curves; there are no bridges, boardwalks or stepping-stone stairs yet.

## Roadmap ideas

Impostor LOD2 · planar/SSR water · rope bridge and boardwalk generators along trails · streams · wildlife ·
time-of-day cycle · seed sharing / photo mode · baked AO + painted leaf atlases from Blender · save "favourite forests".

`tools/shoot.py` renders deterministic headless screenshots (Playwright + Chrome) for regression comparisons.
