"""Silicone phantoms cut from the MakeHuman body: "Bust" (head and shoulders) and "Torso" (head to pelvis, no limbs).

blender -b -P scripts/film/lib/phantom.py -- D:/dev/portfolio-films/assets   -> phantom.blend
Both keep the standing body's frame: metres, +Z up, facing -Y. Object property "bones" holds joint positions.
"""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import bmesh
import bpy
from mathutils import Vector

from lib.core import link, reset
from lib.people import person

ARMS = ("upperarm02", "lowerarm", "wrist", "finger", "metacarpal")
LEGS = ("upperleg", "lowerleg", "foot", "toe")


def carve(body, eyes, name, floor, voxel):
    """Body skin without limbs, closed, evenly remeshed and cut flat at height `floor`."""
    names = {g.index: g.name for g in body.vertex_groups}
    drop = set()
    for v in body.data.vertices:
        weights = {names[g.group]: g.weight for g in v.groups}
        limb = sum(w for n, w in weights.items() if n.startswith(ARMS))
        if weights.get("body", 0) < 0.5 or limb > 0.5 or v.co.z < floor - 0.12:
            drop.add(v.index)
    bm = bmesh.new()
    bm.from_mesh(body.data)
    bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[bm.verts[i] for i in drop], context="VERTS")
    bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)
    for eye in eyes:
        bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=0.0135, matrix=__import__("mathutils").Matrix.Translation(eye))
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = link(bpy.data.objects.new(name, mesh))
    remesh = obj.modifiers.new("Remesh", "REMESH")
    remesh.mode, remesh.voxel_size, remesh.use_smooth_shade = "VOXEL", voxel, True
    smooth = obj.modifiers.new("Smooth", "SMOOTH")
    smooth.factor, smooth.iterations = 0.5, 4
    bpy.context.view_layer.update()
    done = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    bm = bmesh.new()
    bm.from_mesh(done)
    cut = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, floor), plane_no=(0, 0, 1), clear_inner=True)
    rim = [e for e in cut["geom_cut"] if isinstance(e, bmesh.types.BMEdge)]
    for face in bmesh.ops.holes_fill(bm, edges=rim, sides=0)["faces"]:
        face.smooth = False
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(done)
    bm.free()
    obj.data = done
    return obj


def main(folder):
    reset()
    parts = person("Phantom", height=0.55, weight=0.52, gown=None, gloves=None, cap=None, mask=False)
    bones = parts["rig"].data.bones
    eyes = [bones["eye." + s].head_local.copy() for s in "LR"]
    places = {b.name: list(b.head_local) for b in bones if not b.name.startswith(("finger", "metacarpal", "toe"))}
    shoulder, hip = bones["upperarm01.L"].head_local.z, bones["upperleg01.L"].head_local.z
    kept = [carve(parts["body"], eyes, "Bust", shoulder - 0.16, 0.0030), carve(parts["body"], eyes, "Torso", hip + 0.045, 0.0045)]
    for obj in kept:
        obj["bones"] = json.dumps(places)
        low, high = [Vector([f(v.co[i] for v in obj.data.vertices) for i in range(3)]) for f in (min, max)]
        print("NOTE", obj.name, len(obj.data.vertices), [round(c, 3) for c in low], [round(c, 3) for c in high])
    print("NOTE", {k: [round(c, 3) for c in v] for k, v in places.items() if k in ("head", "neck01", "eye.L", "upperarm01.L", "upperleg01.L", "spine01", "spine03", "breast.L")})
    bpy.data.libraries.write(folder + "/phantom.blend", set(kept), fake_user=True)


if __name__ == "__main__":
    main(sys.argv[sys.argv.index("--") + 1].replace("\\", "/"))
