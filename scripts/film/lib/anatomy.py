"""Build a clean skull + mandible .blend from BodyParts3D (CC BY 4.0, DBCLS).

Run: blender -b --factory-startup -P scripts/film/lib/anatomy.py -- <asset root>
Output: <asset root>/skull.blend with objects Cranium, Mandible, TeethUpper, TeethLower.
Units are metres, +Z is up, the face looks along -Y, origin is the skull centre.
"""
import os
import sys
from collections import defaultdict

import bpy
from mathutils import Matrix, Vector

ROOT = sys.argv[sys.argv.index("--") + 1]
OBJ = os.path.join(ROOT, "bp3d", "obj")

CRANIUM = [
    "frontal bone", "occipital bone", "sphenoid bone", "right temporal bone", "left temporal bone",
    "ethmoid", "right lacrimal bone", "left lacrimal bone", "right nasal bone", "left nasal bone",
    "right palatine bone", "left palatine bone", "right zygomatic bone", "left zygomatic bone",
    "right parietal bone", "left parietal bone", "vomer", "right maxilla", "left maxilla",
    "right inferior nasal concha", "left inferior nasal concha",
]


def element_table():
    table = defaultdict(set)
    with open(os.path.join(ROOT, "bp3d", "isa_elem.txt"), encoding="utf8") as handle:
        for line in handle:
            parts = line.rstrip("\n").split("\t")
            if len(parts) == 3:
                table[parts[1]].add(parts[2])
    return table


def load(ids, name, voxel, smooth):
    parts = []
    for element in sorted(ids):
        bpy.ops.wm.obj_import(filepath=os.path.join(OBJ, element + ".obj"),
                              forward_axis="Y", up_axis="Z")
        parts.extend(bpy.context.selected_objects)
    bpy.ops.object.select_all(action="DESELECT")
    for part in parts:
        part.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = obj.data.name = name
    obj.data.materials.clear()
    obj.data.transform(Matrix.Scale(0.001, 4) @ obj.matrix_world)
    obj.matrix_world = Matrix.Identity(4)
    if voxel:
        remesh = obj.modifiers.new("Remesh", "REMESH")
        remesh.mode = "VOXEL"
        remesh.voxel_size = voxel
        relax = obj.modifiers.new("Smooth", "CORRECTIVE_SMOOTH")
        relax.use_only_smooth = True
        relax.iterations = smooth
    else:
        obj.modifiers.new("Subsurf", "SUBSURF").levels = 2
    bpy.ops.object.convert(target="MESH")
    obj.data.shade_smooth()
    return obj


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    table = element_table()
    upper = {e for n, ids in table.items() if "upper" in n and "tooth" in n for e in ids}
    lower = {e for n, ids in table.items() if "lower" in n and "tooth" in n for e in ids}
    objects = [
        load({e for n in CRANIUM for e in table[n]}, "Cranium", 0.0007, 6),
        load(table["mandible"], "Mandible", 0.0006, 6),
        load(upper, "TeethUpper", 0, 0),
        load(lower, "TeethLower", 0, 0),
    ]
    corners = [v.co for v in objects[0].data.vertices]
    low = Vector(min(c[i] for c in corners) for i in range(3))
    high = Vector(max(c[i] for c in corners) for i in range(3))
    centre = (low + high) / 2
    for obj in objects:
        obj.data.transform(Matrix.Translation(-centre))
        points = [v.co for v in obj.data.vertices]
        print("PART", obj.name, len(points),
              [round(min(p[i] for p in points), 3) for i in range(3)],
              [round(max(p[i] for p in points), 3) for i in range(3)])
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "skull.blend"))


main()
