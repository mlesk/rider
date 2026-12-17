"""
Autumn Engine - Blender asset kit generator
===========================================

Builds the same asset families the procedural JS engine builds (trees in 2 LODs, ferns, shrubs, rocks, a log),
but inside Blender, so you can (a) inspect/sculpt/retopo them, (b) bake AO into vertex colours, (c) swap in
hand-made meshes with identical names, and (d) export everything to ONE .glb that the engine auto-loads.

Run headless (Blender 3.6 - 5.x):

    blender -b -P blender/generate_tree_kit.py -- --out public/assets/forest_kit.glb --seed 1234

or with the `bpy` pip module:

    python blender/generate_tree_kit.py --out public/assets/forest_kit.glb

Naming contract (see src/engine/AssetKit.js):
    <species>_<variant>_lod<0|1>_wood   trunk + branches   (UV: u around, v along length)
    <species>_<variant>_lod<0|1>_leaf   leaf-cluster cards (UV 0..1 per card), 'Col' = baked AO/hue jitter
    fern_0, shrub_0_lod0/1, rock_0, rock_1, log_0

Z is up in Blender; the glTF exporter converts to Y-up, which is what three.js expects.
Foliage uses custom split normals pointing away from the crown centre ("ball normals") so flat cards shade
like a soft volume - the single most important trick for convincing foliage.
"""
import sys, math, random, argparse

import bpy
import bmesh
from mathutils import Vector, noise

UP = Vector((0, 0, 1))

# ---- species table: mirrors src/engine/Species.js (heights in metres) ---------------------------------------
SPECIES = {
    'maple': dict(type='round',   height=(16, 22), trunkR=(0.26, 0.38), trunkFrac=0.44, limbs=(6, 9), limbAngle=(0.65, 1.05),
                  limbLen=(0.36, 0.5),  tropism=0.32,  cluster=dict(size=3.1, count=190, flat=0.1),  variants=3),
    'oak':   dict(type='round',   height=(17, 24), trunkR=(0.34, 0.5),  trunkFrac=0.40, limbs=(6, 8), limbAngle=(0.95, 1.4),
                  limbLen=(0.42, 0.62), tropism=0.1,   cluster=dict(size=3.3, count=200, flat=0.15), variants=2),
    'beech': dict(type='round',   height=(15, 20), trunkR=(0.24, 0.34), trunkFrac=0.40, limbs=(6, 8), limbAngle=(0.75, 1.25),
                  limbLen=(0.4, 0.58),  tropism=0.0,   cluster=dict(size=2.9, count=190, flat=0.2),  variants=2),
    'birch': dict(type='narrow',  height=(11, 16), trunkR=(0.1, 0.17),  trunkFrac=0.42, limbs=(6, 9), limbAngle=(0.4, 0.8),
                  limbLen=(0.22, 0.34), tropism=-0.12, cluster=dict(size=2.1, count=120, flat=0.1),  variants=2),
    'pine':  dict(type='conifer', height=(19, 28), trunkR=(0.3, 0.45),  trunkFrac=0.30, limbs=(0, 0), limbAngle=(1.35, 1.55),
                  limbLen=(0.28, 0.34), tropism=-0.05, cluster=dict(size=3.0, count=150, flat=0.75), variants=2),
}


# ---- geometry accumulator --------------------------------------------------------------------------------
class Geo:
    def __init__(self):
        self.v, self.f, self.uv, self.col, self.nrm = [], [], [], [], []

    def vert(self, p, n, uv, col=(1, 1, 1)):
        self.v.append(tuple(p)); self.nrm.append(tuple(n)); self.uv.append(uv); self.col.append(col)
        return len(self.v) - 1

    def tube(self, pts, radii, sides, uv_per_m=0.5, color_fn=None):
        n = len(pts)
        t = (pts[1] - pts[0]).normalized()
        nrm = Vector((1, 0, 0)) if abs(t.x) < 0.9 else Vector((0, 1, 0))
        nrm = (nrm - t * nrm.dot(t)).normalized()
        start, length = len(self.v), 0.0
        for k in range(n):
            if k:
                length += (pts[k] - pts[k - 1]).length
            a, b = pts[max(0, k - 1)], pts[min(n - 1, k + 1)]
            t = (b - a).normalized()
            nrm = (nrm - t * nrm.dot(t)).normalized()
            binm = t.cross(nrm)
            col = color_fn(k / (n - 1)) if color_fn else (1, 1, 1)
            for s in range(sides + 1):
                th = s / sides * math.tau
                d = nrm * math.cos(th) + binm * math.sin(th)
                self.vert(pts[k] + d * radii[k], d, (s / sides, length * uv_per_m), col)
        ring = sides + 1
        for k in range(n - 1):
            for s in range(sides):
                a = start + k * ring + s
                b, c, d = a + 1, a + ring, a + ring + 1
                self.f.append((a, b, d, c))      # outward-facing winding (CCW seen from outside)

    def card(self, c, r, u, n, col, flip=False):
        c0, c1 = (1, 0) if flip else (0, 1)
        i = [self.vert(c - r - u, n, (c0, 0), col), self.vert(c + r - u, n, (c1, 0), col),
             self.vert(c + r + u, n, (c1, 1), col), self.vert(c - r + u, n, (c0, 1), col)]
        self.f.append(tuple(i))

    def to_object(self, name, custom_normals=False):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.v, [], self.f)
        mesh.update()
        uvl = mesh.uv_layers.new(name='UVMap')
        for loop in mesh.loops:
            uvl.data[loop.index].uv = self.uv[loop.vertex_index]
        try:
            ca = mesh.color_attributes.new(name='Col', type='FLOAT_COLOR', domain='POINT')
            for i, c in enumerate(self.col):
                ca.data[i].color = (c[0], c[1], c[2], 1.0)
        except AttributeError:   # very old Blender
            vc = mesh.vertex_colors.new(name='Col')
            for loop in mesh.loops:
                c = self.col[loop.vertex_index]; vc.data[loop.index].color = (c[0], c[1], c[2], 1.0)
        mesh.polygons.foreach_set('use_smooth', [True] * len(mesh.polygons))
        if custom_normals:
            try:
                if hasattr(mesh, 'use_auto_smooth'):
                    mesh.use_auto_smooth = True            # <= 4.0 needs this
                mesh.normals_split_custom_set_from_vertices(self.nrm)
            except Exception as e:                         # keep going: geometry is still valid
                print('custom normals unavailable:', e)
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.scene.collection.objects.link(obj)
        return obj


def rr(rnd, ab):
    return ab[0] + (ab[1] - ab[0]) * rnd.random()


BARK_TINT = {
    'dark':   lambda t: (lambda m: (m, m * (0.96 + 0.04 * t), 0.9 * m))(0.78 + 0.3 * min(1, t * 4)),
    'smooth': lambda t: (lambda m: (m, m * 0.99, 0.94 * m))(0.85 + 0.25 * min(1, t * 3)),
}


def build_tree(key, sp, seed, lod):
    rnd = random.Random(seed)
    wood, leaf = Geo(), Geo()
    H, R0 = rr(rnd, sp['height']), rr(rnd, sp['trunkR'])
    Ht = H * sp['trunkFrac']
    sides_main, sides_br = (8 if lod == 0 else 5), 3
    tint = BARK_TINT['smooth' if key == 'beech' else 'dark']
    anchors = []
    kind = sp['type']
    crown_c = Vector((0, 0, Ht + (H - Ht) * (0.5 if kind == 'conifer' else 0.52)))
    crown_r = H * (0.2 if kind in ('narrow', 'conifer') else 0.3)

    def jitter(d, amt):
        d.x += (rnd.random() - 0.5) * amt; d.y += (rnd.random() - 0.5) * amt; d.z += (rnd.random() - 0.5) * amt * 0.5
        d.normalize()

    def branch(start, direction, length, r0, r1, segs, sides, level, max_level, tropism):
        pts, radii = [start.copy()], [r0]
        cur, d = start.copy(), direction.copy()
        for s in range(1, segs + 1):
            jitter(d, 0.22 + 0.1 * level)
            d.z += tropism / segs; d.normalize()
            cur = cur + d * (length / segs)
            pts.append(cur.copy()); radii.append(r0 + (r1 - r0) * s / segs)
        wood.tube(pts, radii, sides, 0.6, tint)
        for s in range(math.ceil(segs * 0.5), segs + 1):
            anchors.append(pts[s].copy())
        if level < max_level:
            for _ in range(3 if (level == 1 and lod == 0) else 2):
                t = 0.3 + 0.65 * rnd.random()
                idx = min(segs - 1, int(t * segs))
                base = pts[idx].lerp(pts[idx + 1], t * segs - idx)
                dir_p = (pts[idx + 1] - pts[idx]).normalized()
                ax = Vector((rnd.random() - .5, rnd.random() - .5, rnd.random() - .5)).cross(dir_p).normalized()
                from mathutils import Quaternion
                cd = Quaternion(ax, 0.5 + rnd.random() * 0.7) @ dir_p
                branch(base, cd, length * (0.45 + 0.3 * rnd.random()), max(0.012, radii[idx] * 0.6), 0.008, 2,
                       sides_br, level + 1, max_level, tropism * 0.8)

    if kind == 'conifer':
        seg = 12 if lod == 0 else 6
        pts = [Vector(((rnd.random() - .5) * 0.04, (rnd.random() - .5) * 0.04, i / seg * H)) for i in range(seg + 1)]
        radii = [R0 * (1.5 if i == 0 else 1.15 if i == 1 else 1.0) * (1 - i / seg) ** 0.9 + 0.02 for i in range(seg + 1)]
        wood.tube(pts, radii, sides_main, 0.5, BARK_TINT['dark'])
        y0, l_max = Ht * 1.1, H * sp['limbLen'][1]
        y, k = y0, 0
        step = 1.0 if lod == 0 else 2.0
        while y < H * 0.97:
            t = (y - y0) / (H - y0)
            n = 3 if lod == 0 else 2
            for b in range(n):
                az = k * 2.4 + b / n * math.tau + rnd.random() * 0.5
                L = l_max * (1 - t) ** 0.85 * (0.65 + 0.5 * rnd.random()) + 0.5
                d = Vector((math.cos(az), math.sin(az), 0.18 + 0.1 * rnd.random() - 0.1 * t)).normalized()
                branch(Vector((0, 0, y)), d, L, max(0.025, R0 * 0.16 * (1 - t)), 0.01, 3, sides_br, 2, 2, sp['tropism'])
            y += step * (0.8 + 0.4 * rnd.random()); k += 1
        crown_r = l_max * 0.9
    else:
        seg = 10 if lod == 0 else 6
        top = H * (0.95 if kind == 'narrow' else 0.88)
        x = y = 0.0
        lean = Vector((rnd.random() - .5, rnd.random() - .5, 0)) * 0.5
        pts, radii = [], []
        for s in range(seg + 1):
            t = s / seg
            x += lean.x * 0.12 + (rnd.random() - .5) * 0.12; y += lean.y * 0.12 + (rnd.random() - .5) * 0.12
            pts.append(Vector((x, y, t * top)))
            radii.append(R0 * (1.55 if s == 0 else 1.18 if s == 1 else 1.0) * (1 - t * 0.78) + 0.03)
        wood.tube(pts, radii, sides_main, 0.5, tint)
        n_l = round(rr(rnd, sp['limbs']) * (1 if lod == 0 else 0.75))
        for l in range(n_l):
            t_att = 0.55 + 0.4 * l / n_l + (rnd.random() - .5) * 0.06
            ia = min(seg - 1, int(t_att * seg))
            base = pts[ia].lerp(pts[ia + 1], t_att * seg - ia)
            az = l * 2.399 + rnd.random() * 0.6
            phi = rr(rnd, sp['limbAngle']) * (0.85 + 0.3 * (1 - t_att))
            d = Vector((math.sin(phi) * math.cos(az), math.sin(phi) * math.sin(az), math.cos(phi)))
            shape = (1 - 0.55 * (t_att - 0.5)) if kind == 'narrow' else math.sin(min(1, t_att + 0.12) * math.pi * 0.85) + 0.25
            L = H * rr(rnd, sp['limbLen']) * (0.55 + 0.6 * shape)
            branch(base, d, L, radii[ia] * 0.52, 0.02, 4 if lod == 0 else 3, sides_br + 1, 1, 2 if lod == 0 else 1, sp['tropism'])
        for s in range(int(seg * 0.6), seg + 1):
            anchors.append(pts[s].copy())
        crown_r = max(crown_r, H * sp['limbLen'][1] * 0.9)

    # foliage cards
    cl = sp['cluster']
    n_cards = round(cl['count'] * (1 if lod == 0 else 0.42))
    size = cl['size'] * (1 if lod == 0 else 1.55) * (0.9 + 0.2 * rnd.random())
    rnd.shuffle(anchors)
    if not anchors:
        anchors.append(crown_c.copy())
    for i in range(n_cards):
        a = anchors[i % len(anchors)]
        spread = size * (0.35 if kind == 'conifer' else 0.55)
        c = a + Vector(((rnd.random() - .5) * spread, (rnd.random() - .5) * spread, (rnd.random() - .4) * spread * 0.8))
        out = c - crown_c
        dn = min(1.0, out.length / (crown_r * 1.05))
        n = (out.normalized() * 0.8 + Vector((0, 0, 0.55))).normalized()
        nrm = Vector((rnd.random() - .5, rnd.random() - .5, rnd.random() - .5)).normalized().lerp(UP, cl['flat']).normalized()
        right = Vector((rnd.random() - .5, rnd.random() - .5, rnd.random() - .5)).cross(nrm).normalized()
        up = nrm.cross(right).normalized()
        s = size * (0.75 + 0.5 * rnd.random()) * 0.5
        ao = 0.38 + 0.8 * dn ** 0.8
        hj = rnd.random() - 0.5
        col = (ao * (1 + hj * 0.22), ao * (1 - hj * 0.28), ao)
        leaf.card(c, right * s, up * s, n, col, rnd.random() < 0.5)
        leaf.card(c, nrm * s, up * s, n, col, rnd.random() < 0.5)
    return wood, leaf


def build_fern(seed=1):
    rnd, g = random.Random(seed), Geo()
    for k in range(8):
        az = k / 8 * math.tau + rnd.random() * 0.5
        out = Vector((math.cos(az), math.sin(az), 0)); side = Vector((-out.y, out.x, 0))
        reach, rise, w = 0.7 + rnd.random() * 0.35, 0.5 + rnd.random() * 0.3, 0.34 + rnd.random() * 0.12
        rows = [(0.0, 0.0, 0.5), (reach * 0.45, rise, 1.0), (reach, rise * 0.8 - 0.1, 0.75)]
        ids = []
        for ri, (o, h, ww) in enumerate(rows):
            base = out * o + Vector((0, 0, h)); hw = w * ww * 0.5 + 0.02; v = ri / 2
            n = (UP + out * 0.3).normalized(); sh = 0.7 + 0.5 * v
            ids += [g.vert(base - side * hw, n, (0, v), (sh,) * 3), g.vert(base + side * hw, n, (1, v), (sh,) * 3)]
        for r in range(2):
            g.f.append((ids[r * 2], ids[r * 2 + 1], ids[r * 2 + 3], ids[r * 2 + 2]))
    return g


def build_shrub(seed=1, lod=0):
    rnd, g = random.Random(seed), Geo()
    stems = []
    for _ in range(4):
        top = Vector(((rnd.random() - .5) * 0.7, (rnd.random() - .5) * 0.7, 0.9 + rnd.random() * 0.5)); stems.append(top)
        g.tube([Vector((0, 0, 0)), top * 0.5, top], [0.03, 0.022, 0.012], 3, 1, lambda t: (0.5, 0.42, 0.35))
    for i in range(20 if lod == 0 else 11):
        st = stems[i % 4]
        c = Vector((st.x + (rnd.random() - .5) * 0.9, st.y + (rnd.random() - .5) * 0.9, st.z * (0.45 + rnd.random() * 0.65)))
        n = (Vector((c.x, c.y, c.z - 0.3)).normalized() * 0.7 + Vector((0, 0, 0.6))).normalized()
        t1 = Vector((rnd.random() - .5, rnd.random() - .5, rnd.random() - .2)).normalized()
        r = Vector((rnd.random() - .5, rnd.random() - .5, rnd.random() - .5)).cross(t1).normalized()
        u = t1.cross(r).normalized()
        s = (0.5 + rnd.random() * 0.35) * (1 if lod == 0 else 1.35) * 0.5
        ao = 0.6 + 0.5 * min(1, c.length / 1.1)
        g.card(c, r * s, u * s, n, (ao, ao, ao)); g.card(c, t1 * s, u * s, n, (ao, ao, ao))
    return g


def build_rock(seed=1, flat=0.0):
    rnd = random.Random(seed)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)
    ph = [rnd.random() * 6 for _ in range(4)]
    for v in bm.verts:
        p = v.co.copy()
        d = (1 + 0.22 * math.sin(p.x * 2.3 + ph[0]) * math.cos(p.y * 2.1 + ph[1]) + 0.12 * math.sin(p.z * 4 + p.x * 3 + ph[2])
             + 0.05 * noise.noise(p * 9 + Vector((ph[3], 0, 0))))
        v.co = p * d
        v.co.z *= 0.62 - flat * 0.38; v.co.x *= 1 + flat * 0.25
    bm.normal_update()
    verts = [tuple(v.co) for v in bm.verts]
    cols = []
    for v in bm.verts:
        up = max(0.0, v.normal.z); m = 0.34 + 0.1 * math.sin(v.co.x * 7 + ph[1])
        moss = up ** 2.2 * (0.55 + 0.4 * math.sin(v.co.x * 3 + ph[0]))
        cols.append((m * (1 - moss) + 0.2 * moss, m * (1 - moss) + 0.3 * moss, m * 0.9 * (1 - moss) + 0.1 * moss))
    faces = [tuple(l.vert.index for l in f.loops) for f in bm.faces]
    bm.free()
    g = Geo()
    for v, c in zip(verts, cols):
        g.vert(v, (0, 0, 1), (0, 0), c)
    g.f = faces
    return g


def build_log(seed=1):
    rnd, g = random.Random(seed), Geo()
    L, r = 3 + rnd.random() * 2.5, 0.18 + rnd.random() * 0.12
    pts = [Vector((-L / 2 + i / 6 * L, math.sin(i / 6 * 2.2 + seed) * 0.12, r * 0.8 + math.sin(i / 6 * 3 + seed) * 0.05)) for i in range(7)]
    g.tube(pts, [r * (1 - i / 6 * 0.25) for i in range(7)], 7, 0.6, lambda t: (0.55 + 0.1 * t, 0.58 + 0.15 * t, 0.5 + 0.12 * t))
    return g


def export(path):
    bpy.ops.object.select_all(action='SELECT')
    base = dict(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True)
    attempts = [dict(export_materials='NONE', export_vertex_color='ACTIVE'),
                dict(export_materials='NONE', export_active_vertex_color_when_no_material=True),
                dict(export_materials='NONE'), dict()]
    for extra in attempts:
        try:
            bpy.ops.export_scene.gltf(**base, **extra)
            print('exported', path, 'with', extra); return
        except TypeError as e:
            print('export option mismatch, retrying:', e)
    raise RuntimeError('glTF export failed')


def main():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default='forest_kit.glb')
    ap.add_argument('--seed', type=int, default=1)
    ap.add_argument('--save-blend', default='', help='also save a .blend for hand editing')
    a = ap.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    stats = []
    for si, (key, sp) in enumerate(SPECIES.items()):
        for v in range(sp['variants']):
            for lod in (0, 1):
                wood, leaf = build_tree(key, sp, a.seed * 1000 + si * 100 + v * 10 + 7, lod)
                w = wood.to_object(f'{key}_{v}_lod{lod}_wood'); l = leaf.to_object(f'{key}_{v}_lod{lod}_leaf', custom_normals=True)
                stats.append((w.name, len(w.data.polygons)))
                stats.append((l.name, len(l.data.polygons)))
    build_fern(a.seed).to_object('fern_0', custom_normals=False)
    for lod in (0, 1):
        build_shrub(a.seed, lod).to_object(f'shrub_0_lod{lod}', custom_normals=True)
    build_rock(a.seed, 0.0).to_object('rock_0'); build_rock(a.seed + 1, 0.8).to_object('rock_1')
    build_log(a.seed).to_object('log_0')
    print(f'{len(bpy.data.objects)} objects; polygon counts:'); [print('  ', n, c) for n, c in stats[:10]]
    if a.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=a.save_blend)
    export(a.out)


if __name__ == '__main__':
    main()
