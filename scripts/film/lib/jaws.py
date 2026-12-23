"""Derive jaw models from skull.blend: fractured mandible, maxilla section and plaster casts.

Run: blender -b --factory-startup -P scripts/film/lib/jaws.py -- <asset root>
Output: <asset root>/jaws.blend with FragmentA/B, TeethA/B, Maxilla, TeethUpper, CastUpper, CastLower.
Each tooth centre and cusp point is stored as JSON in the "teeth" property of TeethUpper and FragmentA.
Same frame as skull.blend: metres, +Z up, the face looks along -Y.
"""
import json
import math
import os
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector, noise

ROOT = sys.argv[sys.argv.index("--") + 1]


def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def mesh_object(name, bm):
    mesh = bpy.data.meshes.new(name)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    return link(bpy.data.objects.new(name, mesh))


def apply(obj):
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    obj.data = mesh
    return obj


def boolean(source, cutter, operation, name):
    obj = link(source.copy())
    obj.data = source.data.copy()
    obj.name = obj.data.name = name
    mod = obj.modifiers.new("Cut", "BOOLEAN")
    mod.object, mod.operation, mod.solver, mod.material_mode = cutter, operation, "MANIFOLD", "TRANSFER"
    return apply(obj)


def split_teeth(obj):
    """Loose parts as lists of coordinates, ordered along the arch from the left molars to the right ones."""
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.verts.ensure_lookup_table()
    seen, teeth = set(), []
    for vert in bm.verts:
        if vert.index in seen:
            continue
        stack, part = [vert], []
        seen.add(vert.index)
        while stack:
            v = stack.pop()
            part.append(v.index)
            for e in v.link_edges:
                o = e.other_vert(v)
                if o.index not in seen:
                    seen.add(o.index)
                    stack.append(o)
        teeth.append(part)
    co = np.array([v.co[:] for v in bm.verts])
    bm.free()
    teeth = [t for t in teeth if len(t) > 200]
    back = max(co[t].mean(0)[1] for t in teeth) + 0.004
    teeth.sort(key=lambda t: -math.atan2(co[t].mean(0)[0], back - co[t].mean(0)[1]))
    return co, teeth


def describe(co, teeth, up):
    """Crown centre, cusp point and neck height of each tooth. `up` is +1 for lower teeth, -1 for upper ones."""
    rows = []
    for t in teeth:
        p = co[t] * (1, 1, up)
        top, low = p[:, 2].max(), p[:, 2].min()
        crown = min(0.0092, max(0.0068, 0.40 * (top - low)))
        c = p[p[:, 2] > top - crown]
        tip = p[p[:, 2].argmax()]
        size = c.max(0) - c.min(0)
        rows.append({"centre": [*c.mean(0)[:2], up * (top - crown / 2)], "tip": [*tip[:2], up * tip[2]],
                     "neck": up * (top - crown), "size": size[:2].tolist()})
    return [{k: [float(x) for x in v] if isinstance(v, (list, tuple)) else float(v) for k, v in r.items()} for r in rows]


def fracture_cutter(front, back):
    """Closed solid whose first wall is a rough fracture surface between two teeth."""
    a, b = Vector(front["centre"]), Vector(back["centre"])
    along = (b - a)
    along.z = 0
    along.normalize()
    out = Vector((along.y, -along.x, 0))
    middle = (a + b) / 2
    print("FRACTURE", [round(x, 4) for x in middle], [round(x, 3) for x in along], [round(x, 3) for x in out])
    cols, rows = 110, 170
    bm = bmesh.new()
    grid, rear = [], []
    for r in range(rows + 1):
        line, line2 = [], []
        for c in range(cols + 1):
            u, v = c / cols * 0.050 - 0.020, 0.016 - r / rows * 0.070
            p = middle + out * u + Vector((0, 0, v))
            depth = max(0, min(1, (0.004 - v) / 0.02))  # straight between the crowns, rough below
            slant = 0.30 * max(0, -v) + 0.12 * u
            q = p * 1000
            rough = (3.2 * noise.noise(q * 0.09 + Vector((3, 1, 7))) + 1.5 * noise.noise(q * 0.26)
                     + 0.7 * noise.noise(q * 0.7) + 0.28 * noise.noise(q * 1.9))
            line.append(bm.verts.new(p + along * (slant + rough * 0.001 * depth)))
            line2.append(bm.verts.new((0.003 + 0.13 * c / cols, 0.12, p.z + (0.48 if r == 0 else -0.06 * r / rows))))
        grid.append(line)
        rear.append(line2)
    for sheet in (grid, rear):
        for r in range(rows):
            for c in range(cols):
                bm.faces.new((sheet[r][c], sheet[r][c + 1], sheet[r + 1][c + 1], sheet[r + 1][c]))
    rim = ([(0, c) for c in range(cols)] + [(r, cols) for r in range(rows)]
           + [(rows, c) for c in range(cols, 0, -1)] + [(r, 0) for r in range(rows, 0, -1)])
    for (r, c), (r2, c2) in zip(rim, rim[1:] + rim[:1]):
        bm.faces.new((grid[r][c], grid[r2][c2], rear[r2][c2], rear[r][c]))
    cutter = mesh_object("Cutter", bm)
    return cutter, middle, along


def keep_parts(name, obj, parts, co):
    """Copy of `obj` with only the listed loose parts."""
    wanted = {i for part in parts for i in part}
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in wanted], context="VERTS")
    new = mesh_object(name, bm)
    new.data.shade_smooth()
    return new


def cast(name, teeth_obj, rows, up):
    """Trimmed plaster study model: gum ridge, vault or floor, and an angular base, fused with the teeth."""
    parts = []
    back = max(r["centre"][1] for r in rows) + 0.010
    neck = sum(r["neck"] for r in rows) / len(rows)

    # Gum ridge: a loft along the arch whose margin dips at each tooth and rises between teeth.
    points = [Vector(r["centre"]) for r in rows]
    count = len(rows)
    half_width = np.array([4.9, 5.0, 4.3, 4.0, 3.8, 3.2, 3.0]) / 1000 + (0.0003 if up < 0 else 0)
    half_width = np.concatenate((half_width, half_width[::-1]))
    knots = np.array([(points[0] + Vector((0, 0.008, 0)))[:], *(p[:] for p in points), (points[-1] + Vector((0, 0.008, 0)))[:]])
    steps = np.linspace(-0.9, count - 0.1, count * 8 + 1)
    path = np.array([np.interp(steps, np.arange(-1, count + 1), knots[:, i]) for i in range(2)]).T
    for _ in range(4):
        path[1:-1] = (path[:-2] + 2 * path[1:-1] + path[2:]) / 4
    bm, rings = bmesh.new(), []
    for k, s in enumerate(steps):
        ahead, behind = path[min(k + 1, len(path) - 1)], path[max(k - 1, 0)]
        tangent = Vector((*(ahead - behind), 0)).normalized()
        out = Vector((tangent.y, -tangent.x, 0))
        w = float(np.interp(s, range(count), half_width))
        margin = float(np.interp(s, range(count), [r["neck"] for r in rows]))
        margin += up * (0.0019 * abs(math.sin(math.pi * s)) ** 2 if 0 < s < count - 1 else -0.0004)
        profile = ((-w + 0.0010, 0.022), (-w - 0.0030, 0.0105), (-w - 0.0022, 0.0035), (-w - 0.0006, 0.0003), (-w + 0.0012, -0.0004),
                   (w - 0.0012, -0.0004), (w + 0.0006, 0.0003), (w + 0.0022, 0.0035), (w + 0.0030, 0.0105), (w - 0.0010, 0.022))
        centre = Vector((*path[k], margin))
        rings.append([bm.verts.new(centre + out * o - Vector((0, 0, up * d))) for o, d in profile])
    for ring, following in zip(rings, rings[1:]):
        for j in range(len(ring)):
            n = (j + 1) % len(ring)
            bm.faces.new((ring[j], ring[n], following[n], following[j]))
    bm.faces.new(rings[0])
    bm.faces.new(rings[-1])
    parts.append(mesh_object("Ridge", bm))

    # Outline of the base, a little outside the ridge.
    half = max(abs(p.x) for p in points) + 0.0118
    front = min(p.y for p in points) - 0.0112
    canine = front + 0.011
    if up < 0:
        outline = [(-half, back), (-half + 0.002, back - 0.022), (-0.0262, canine), (0, front - 0.0030), (0.0262, canine), (half - 0.002, back - 0.022), (half, back)]
    else:
        arc = [(-math.sin(a) * 0.0265, canine + 0.003 - math.cos(a) * 0.0145) for a in np.linspace(1.25, -1.25, 13)]
        outline = [(-half, back), (-half + 0.001, back - 0.020), *arc, (half - 0.001, back - 0.020), (half, back)]
    shoulder, foot = neck - up * 0.0125, neck - up * 0.0300
    bm = bmesh.new()
    rings = [[bm.verts.new((x, y, z)) for x, y in outline] for z in (shoulder, foot)]
    for i in range(len(outline)):
        j = (i + 1) % len(outline)
        bm.faces.new((rings[0][i], rings[0][j], rings[1][j], rings[1][i]))
    bm.faces.new(rings[0])
    bm.faces.new(rings[1])
    base = mesh_object("Base", bm)
    bevel = base.modifiers.new("Bevel", "BEVEL")
    bevel.width, bevel.segments = 0.0008, 2
    parts.append(apply(base))
    if up < 0:  # palate: a shallow dome that rises towards the ridge
        bm = bmesh.new()
        bmesh.ops.create_grid(bm, x_segments=40, y_segments=40, size=0.5)
        for v in bm.verts:
            y = front + 0.014 + (v.co.y + 0.5) * (back - front - 0.015)
            row = min(range(count // 2), key=lambda i: abs(points[i].y - y))
            x = v.co.x * 2 * abs(points[row].x)  # stay inside the ridge
            arch = min(1, (x / 0.022) ** 2 + max(0, (front + 0.030 - y) / 0.022) ** 2)
            v.co = (x, y, neck - up * (0.0128 - 0.0105 * arch))
        ret = bmesh.ops.extrude_face_region(bm, geom=list(bm.faces))
        for v in ret["geom"]:
            if isinstance(v, bmesh.types.BMVert):
                v.co.z = neck - up * 0.020
        parts.append(mesh_object("Palate", bm))

    def fuse(items, voxel, rounds):
        bpy.ops.object.select_all(action="DESELECT")
        for item in items:
            item.select_set(True)
        bpy.context.view_layer.objects.active = items[0]
        if len(items) > 1:
            bpy.ops.object.join()
        obj = bpy.context.view_layer.objects.active
        remesh = obj.modifiers.new("Remesh", "REMESH")
        remesh.mode, remesh.voxel_size = "VOXEL", voxel
        relax = obj.modifiers.new("Smooth", "SMOOTH")
        relax.factor, relax.iterations = 0.5, rounds
        return apply(obj)

    gum = fuse(parts, 0.0005, 9)
    teeth = link(teeth_obj.copy())
    teeth.data = teeth_obj.data.copy()
    obj = fuse([gum, teeth], 0.00032, 2)
    obj.name = obj.data.name = name
    # Roots and anything else outside the base must not poke through its foot.
    for v in obj.data.vertices:
        if (v.co.z - foot) * up < 0:
            v.co.z = foot
    obj.data.shade_smooth()
    return obj


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    with bpy.data.libraries.load(os.path.join(ROOT, "skull.blend")) as (_, target):
        target.objects = ["Cranium", "Mandible", "TeethUpper", "TeethLower"]
    cranium, mandible, upper, lower = (link(o) for o in target.objects)
    surface = bpy.data.materials.new("BoneSurface")
    section = bpy.data.materials.new("BoneSection")
    for obj in (cranium, mandible, upper, lower):
        obj.data.materials.clear()
        obj.data.materials.append(surface)

    co, teeth = split_teeth(lower)
    rows = describe(co, teeth, 1)
    co_up, teeth_up = split_teeth(upper)
    rows_up = describe(co_up, teeth_up, -1)
    print("TEETH", len(teeth), len(teeth_up))
    # Left first premolar and canine: positions 3 and 4 counted from the left second molar.
    cutter, middle, along = fracture_cutter(rows[4], rows[3])
    cutter.data.materials.append(section)
    fragments = [boolean(mandible, cutter, "DIFFERENCE", "FragmentA"), boolean(mandible, cutter, "INTERSECT", "FragmentB")]
    keep_parts("TeethA", lower, teeth[4:], co)
    keep_parts("TeethB", lower, teeth[:4], co)
    for name in ("TeethA", "TeethB"):
        bpy.data.objects[name].data.materials.append(surface)
    fragments[0]["teeth"] = json.dumps(rows)
    fragments[0]["fracture"] = [*middle, *along]
    upper["teeth"] = json.dumps(rows_up)

    roof = max(co_up[:, 2]) + 0.016
    back = max(r["centre"][1] for r in rows_up) + 0.020
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    low = min(co_up[:, 2]) - 0.02
    bmesh.ops.transform(bm, verts=bm.verts, matrix=Matrix.Translation((0, back - 0.10, (roof + low) / 2)) @ Matrix.Diagonal((0.105, 0.20, roof - low, 1)))
    block = mesh_object("Block", bm)
    block.data.materials.append(section)
    maxilla = boolean(cranium, block, "INTERSECT", "Maxilla")

    cast("CastUpper", upper, rows_up, -1)
    cast("CastLower", lower, rows, 1)
    for name in ("Cranium", "Mandible", "TeethLower", "Cutter", "Block"):
        bpy.data.objects.remove(bpy.data.objects[name])
    for obj in bpy.data.objects:
        box = [[round(f(v.co[i] for v in obj.data.vertices), 4) for i in range(3)] for f in (min, max)]
        print("PART", obj.name, len(obj.data.vertices), box, [m and m.name for m in obj.data.materials])
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "jaws.blend"))


main()
