"""Film 3: digital occlusion workflow, on plaster casts in a dental planning room.

blender -b -P scripts/film/films/digital-occlusion-workflow.py -- build | stills ... | frames ... (see lib/film.py)
"""
import json
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector
from mathutils.bvhtree import BVHTree

from lib.core import *
from lib.equipment import *
from lib.film import *
from lib.furniture import *
from lib.motion import *
from lib.overlay import *

SLUG = "digital-occlusion-workflow"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../..")).replace("\\", "/")
ASSETS, WORK, PICTURES = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG, REPO + "/assets/projects/%s/%s-" % (SLUG, SLUG)

DESK = 0.74
# Skull frame -> room. The casts stand in an articulator on the desk.
JAW = Matrix.Translation((0.06, 0.12, DESK + 0.1329 + 0.018)) @ Matrix.Rotation(math.radians(-22), 4, "Z")
HINGE = Vector((0, 0.022, -0.050))
BITE = Vector((0, -0.055, -0.090))
CONTACT = ((0, (0.90, 0.05, 0.03)), (0.18, (0.98, 0.55, 0.05)), (0.38, (0.95, 0.90, 0.15)), (0.62, (0.20, 0.75, 0.35)), (0.85, (0.12, 0.40, 0.85)), (1, (0.80, 0.78, 0.72)))


def about(point, shift=(0, 0, 0), turn=(0, 0, 0)):
    """Rigid move about a point: millimetres and degrees."""
    return Matrix.Translation(Vector(point) + Vector(shift) / 1000) @ Euler([math.radians(a) for a in turn]).to_matrix().to_4x4() @ Matrix.Translation(-Vector(point))


def opened(angle):
    return about(HINGE, turn=(-angle, 0, 0)) @ CLOSED


CLOSED = about(BITE, (0, 0, -0.62))
PREMATURE = about(BITE, (0.2, 0.0, 0.42), (0.3, -2.3, 0.4))  # rests on one side only


def build():
    reset()
    world(ASSETS + "hdri/hospital_room.hdr", 0.15)
    room(6.4, 5.6, 2.9, (0.76, 0.81, 0.80))
    mats = palette()
    top = material("DeskTopGrey", (0.17, 0.215, 0.225), 0.42, coat=0.2, rough_noise=0.05)
    blind_window((1.55, 2.79, 1.62), 0, 1.9, 1.35, 65)
    cabinet((-2.25, 2.52, 0), 0)
    wall_shelf((-0.55, 2.80, 1.62), 0, 1.5)
    books((-1.20, 2.76, 1.634), 0, 8, 9)
    asset("potted_plant_04", (-0.02, 2.67, 1.634), 0.5)
    desk((0, 0.40, 0), 0, 2.0, 0.86, DESK, top)
    desk_monitor((-0.40, 0.60, DESK), 0.20, PICTURES + "poster-01.png", 0.64)
    keyboard((-0.42, 0.18, DESK), 0.10)
    mouse((-0.13, 0.14, DESK), -0.1)
    asset("desk_lamp_arm_01", (0.62, 0.68, DESK), math.pi + 0.5, 0.75)
    asset("binder_notebook", (0.70, 0.22, DESK), 0.2, 0.8)
    office_chair((-1.05, -0.35, 0), math.pi + 0.9, (0.05, 0.12, 0.13))
    desk((-2.60, 0.0, 0), math.pi / 2, 1.7, 0.7, DESK, top)
    desk_monitor((-2.68, 0.25, DESK), math.pi / 2 - 0.2, None, 0.56)
    tick("room")

    stone = material("Stone", (0.80, 0.71, 0.54), 0.72, sss=0.04, bump=(420, 0.12), rough_noise=0.08)
    material("ScanUpper", (0.62, 0.72, 0.86), 0.38, coat=0.2).use_fake_user = True
    material("ScanLower", (0.86, 0.62, 0.46), 0.38, coat=0.2).use_fake_user = True
    bone = material("Bone", (0.74, 0.66, 0.53), 0.55, sss=0.06, bump=(160, 0.05))
    base = empty("Jaw")
    base.matrix_world = JAW
    upper = empty("Upper", parent=base)
    cast_u, cast_l, teeth_a, teeth_u = append(ASSETS + "jaws.blend", ["CastUpper", "CastLower", "FragmentA", "TeethUpper"])
    marks_l, marks_u = json.loads(teeth_a["teeth"]), json.loads(teeth_u["teeth"])
    for obj in (teeth_a, teeth_u):
        bpy.data.objects.remove(obj)
    for obj, parent in ((cast_u, upper), (cast_l, base)):
        obj.parent = parent
        obj.matrix_parent_inverse.identity()
        recolor(obj, stone)

    # Articulator: lower frame, two posts with the hinge, and the upper arm that carries the maxillary cast.
    brass, steel = material("Brass", (0.72, 0.52, 0.22), 0.28, 1.0), mats["steel"]
    floor = -0.1329
    box("ArtPlate", (0.110, 0.125, 0.012), (0, -0.030, floor - 0.012), steel, parent=base, round_=0.004)
    box("ArtMount", (0.052, 0.046, 0.006), (0, -0.045, floor - 0.003), mats["white"], parent=base)
    for x in (-0.046, 0.046):
        rod("ArtPost", (x, 0.022, floor - 0.008), (x, 0.022, HINGE.z), 0.0048, steel, base)
        cylinder("ArtKnob", 0.0085, 0.014, (x * 1.18, HINGE.y, HINGE.z), brass, (0, math.pi / 2, 0), base)
    rod("ArtAxle", (-0.054, HINGE.y, HINGE.z), (0.054, HINGE.y, HINGE.z), 0.0034, steel, base)
    box("ArtArm", (0.030, 0.105, 0.008), (0, -0.030, -0.043), steel, parent=upper, round_=0.003)
    box("ArtCross", (0.088, 0.016, 0.010), (0, HINGE.y, -0.046), steel, parent=upper, round_=0.003)
    box("ArtMountTop", (0.050, 0.044, 0.0085), (0, -0.045, -0.0512), mats["white"], parent=upper)
    cylinder("ArtScrew", 0.008, 0.014, (0, -0.045, -0.033), brass, parent=upper)
    tick("articulator")

    # Scene 2: the tools as separate windows. Scene 3: the same casts in four unlinked views.
    for i, name in enumerate(("landmark-01", "occlusion-01", "evaluation-01")):
        tag(panel("Window%d" % i, PICTURES + name + ".png", 0.30), "windows")
    for i, turn in enumerate(((0, 0, 0), (0, 0, 88), (0, 0, -88), (78, 0, 0))):
        holder = empty("View%d" % i)
        inner = empty("ViewTurn%d" % i, parent=holder)
        inner.rotation_euler = [math.radians(a) for a in turn]
        for source, mat in ((cast_u, "ScanUpper"), (cast_l, "ScanLower")):
            if i == 3 and source is cast_u:
                continue
            copy = link(bpy.data.objects.new("ViewCast", source.data.copy()), inner)
            recolor(copy, bpy.data.materials[mat])
            copy.location = -BITE + Vector((0, 0.022, 0))
        w, h = 0.055, 0.044
        corners = [(-w, 0, -h), (w, 0, -h), (w, 0, h), (-w, 0, h)]
        for a, b in zip(corners, corners[1:] + corners[:1]):
            rod("ViewEdge", a, b, 0.0006, glow("PanelEdge", (0.55, 0.80, 1.0), 1.4), holder)
        tag(holder, "views")

    # Scenes 4 and 5: the four source surfaces and sixty landmarks.
    skull = empty("Skull")
    skull.matrix_world = Matrix.Translation((0.06, 0.12, DESK + 0.17)) @ Matrix.Rotation(math.radians(-22), 4, "Z")
    pieces = append(ASSETS + "skull.blend", ["Cranium", "Mandible", "TeethUpper", "TeethLower"])
    for obj, mat in zip(pieces, (bone, bone, "ScanUpper", "ScanLower")):
        holder = empty("Source" + obj.name.split(".")[0], parent=skull)
        obj.parent = holder
        obj.matrix_parent_inverse.identity()
        recolor(obj, bpy.data.materials[mat] if isinstance(mat, str) else mat)
    amber, cyan = glow("Amber", (1.0, 0.30, 0.0), 1.5), glow("Cyan", (0.0, 0.38, 1.0), 1.5)
    cranium, mandible = [BVHTree.FromPolygons([v.co for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons]) for o in pieces[:2]]
    spots = [("front", 0, z) for z in (-0.008, -0.020, -0.068, -0.075, -0.112, -0.124)]
    for side in (-1, 1):
        spots += [("front", side * x, z) for x, z in ((0.034, -0.046), (0.026, -0.013), (0.054, -0.056), (0.050, -0.018), (0.015, -0.062), (0.027, -0.055), (0.021, -0.078), (0.026, -0.115))]
        spots += [("side", side * y, z) for y, z in ((-0.012, -0.050), (-0.022, -0.098), (-0.030, -0.030), (-0.042, -0.110))]
    bones = 0
    for kind, a, z in spots:
        if kind == "front":
            start, way = Vector((a, -0.25, z)), Vector((0, 1, 0))
        else:
            side = 1 if a > 0 else -1
            start, way = Vector((side * 0.25, -abs(a), z)), Vector((-side, 0, 0))
        hits = [h for h in (cranium.ray_cast(start, way), mandible.ray_cast(start, way)) if h[0]]
        if not hits:
            print("NOTE landmark missed", kind, a, z)
            continue
        sphere("BoneMark%02d" % bones, 0.00175, min(hits, key=lambda h: h[3])[0], cyan, skull, 16)
        bones += 1
    tips = [r["tip"] for r in marks_u] + [r["tip"] for r in marks_l]
    tips += [((Vector(r[6]["tip"]) + Vector(r[7]["tip"])) / 2)[:] for r in (marks_u, marks_l)]
    for i, p in enumerate(tips):
        sphere("ToothMark%02d" % i, 0.00125, p, amber, skull, 16)
    print("NOTE landmarks", len(tips), bones)
    tag(skull, "skull")

    # Scene 7: handles. Scenes 8 and 9: distance to the opposing cast, 0-3 mm.
    handle = tag(gizmo("Handle", 0.052, upper), "handle")
    handle.location = BITE + Vector((0, -0.002, 0.012))
    contact = color_map("ContactMap", CONTACT, 0.06)
    chart = twin(cast_l, "MapLower", contact, base)
    faces = [tuple(p.vertices) for p in cast_u.data.polygons]
    points = [v.co.copy() for v in chart.data.vertices]
    facing = np.array([v.normal.z for v in chart.data.vertices])
    for_pose = []
    for move in (PREMATURE, CLOSED):
        tree = BVHTree.FromPolygons([move @ v.co for v in cast_u.data.vertices], faces)
        reach = np.array([(tree.find_nearest(p, 0.004)[3] or 0.004) if n > 0.1 else 0.004 for p, n in zip(points, facing)])
        for_pose.append(reach / 0.003)
    first = for_pose[0]
    print("NOTE closest mm before %.2f after %.2f, contact share %.3f %.3f" % (first.min() * 3, for_pose[1].min() * 3, (first < 0.15).mean(), (for_pose[1] < 0.15).mean()))
    paint(chart, *for_pose)
    tag(chart, "map")
    spot = points[int(first.argmin())]
    spot = spot - Vector((math.copysign(0.0032, spot.x), 0, 0))  # the contact is on the outer cusp: ring the whole tooth
    ring = [spot + Vector((math.cos(a) * 0.0062, math.sin(a) * 0.0062, 0.0035)) for a in np.linspace(0, math.tau, 49)]
    tag(tube("GrindRing", ring, 0.00035, amber, base), "grind")
    tick("overlays")

    area("CastKey", (-0.35, -0.50, 1.40), JAW @ BITE, 0.30, 3.6, (1.0, 0.95, 0.88))
    area("CastRim", (0.60, 0.75, 1.30), JAW @ BITE, 0.25, 4.0, (0.80, 0.90, 1.0))
    configure()
    show()
    bake_light((0, 0, 1.45), (3.15, 2.75, 1.42))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects, materials = bpy.data.objects, bpy.data.materials
    upper = objects["Upper"]
    skull = objects["Skull"].matrix_world.copy()
    frame = ("Art",)

    def pose(move, look="stone"):
        upper.matrix_basis = move
        for name, scan in (("CastUpper", "ScanUpper"), ("CastLower", "ScanLower")):
            objects[name].data.materials[0] = materials["Stone" if look == "stone" else scan]

    def view(a, b, target, target_b, f, lens, fstop=6.3, matrix=JAW):
        shoot(cam, matrix @ Vector(a).lerp(Vector(b), f), matrix @ Vector(target).lerp(Vector(target_b), f), lens, fstop, matrix @ Vector(target))

    def steer(name, spot, right, up, back, face_):
        """Place a floating panel in camera space so it always faces the lens."""
        obj = objects[name]
        turn = cam.matrix_world.to_3x3()
        obj.matrix_world = Matrix.Translation(cam.matrix_world @ Vector((right, up, -back))) @ (turn @ Matrix.Rotation(-math.pi / 2, 3, "X") @ Matrix.Rotation(face_, 3, "Z")).to_4x4()

    def lab(t):
        show()
        pose(opened(18))
        f = ease(t / 4.9)
        shoot(cam, mix((-0.55, -1.10, 1.30), (-0.22, -0.46, 1.03), f), mix((0.0, 0.45, 0.84), (0.02, 0.22, 0.82), f), 32, 4.0, JAW @ BITE)

    def windows(t):
        show(("windows",), ("Monitor",))
        pose(opened(18))
        f = ease(t / 4.5)
        shoot(cam, mix((-0.02, -0.62, 1.12), (0.02, -0.66, 1.13), f), (0.03, 0.35, 0.86), 35, 5.6, (0.03, 0.02, 1.0))
        bpy.context.view_layer.update()
        apart = ramp(t, 0.5, 3.2)
        for i, (x, y, z, turn) in enumerate(((-0.262, 0.050, 0.80, 0.30), (0.0, 0.092, 0.88, 0.0), (0.262, 0.050, 0.80, -0.30))):
            steer("Window%d" % i, None, x * (0.72 + 0.28 * apart), y + 0.03 * apart * (i - 1), z, turn * apart)

    def views(t):
        show(("views",), ("Upper", "Cast", "Art", "Monitor"))
        f = ease(t / 4.5)
        shoot(cam, mix((-0.02, -0.40, 1.00), (0.03, -0.40, 1.02), f), (0.03, 0.35, 0.86), 45, 8.0, (0.03, 0.05, 0.94))
        bpy.context.view_layer.update()
        gap = 0.0035 + 0.005 * ramp(t, 0.8, 3.0)
        for i in range(4):
            col, row = i % 2, i // 2
            steer("View%d" % i, None, (col - 0.5) * 2 * (0.055 + gap), (0.5 - row) * 2 * (0.044 + gap), 0.50, 0)
            objects["ViewTurn%d" % i].rotation_euler.z = math.radians((0, 88, -88, 0)[i] + 7 * math.sin(t * 0.9 + i * 1.7))

    def sources(t):
        show(("skull",), ("Upper", "Cast", "Art", "BoneMark", "ToothMark"))
        for obj in objects:
            if obj.name.startswith(("BoneMark", "ToothMark")):
                obj.hide_render = True
        left = 1 - ramp(t, 0.9, 3.2)
        for name, shift in (("Cranium", (0, 0.0, 0.012)), ("Mandible", (0, 0, -0.030)), ("TeethUpper", (0.0, -0.075, 0.004)), ("TeethLower", (0.0, -0.075, -0.026))):
            objects["Source" + name].location = Vector(shift) * left
        view((-0.46, -0.52, 0.00), (-0.32, -0.62, 0.00), (0, -0.045, -0.050), (0, -0.03, -0.035), ease(t / 4.7), 50, matrix=skull)

    def landmarks(t):
        show(("skull",), ("Upper", "Cast", "Art"))
        for name in ("Cranium", "Mandible", "TeethUpper", "TeethLower"):
            objects["Source" + name].location = (0, 0, 0)
        for prefix, delay in (("ToothMark", 0.3), ("BoneMark", 1.5)):
            for i in range(30):
                dot = objects.get("%s%02d" % (prefix, i))
                if dot:
                    dot.scale = (max(ramp(t, delay + i * 0.05, delay + 0.25 + i * 0.05), 1e-4),) * 3
        view((-0.17, -0.42, -0.050), (0.10, -0.45, -0.040), (0, -0.05, -0.067), (0, -0.05, -0.063), ease(t / 4.7), 52, matrix=skull)

    def close(t):
        show()
        pose(opened(22 * (1 - ramp(t, 0.6, 3.4))), "scan")
        view((-0.17, -0.27, -0.045), (-0.09, -0.29, -0.060), (0, -0.040, -0.088), (0, -0.045, -0.092), ease(t / 4.7), 47)

    def handles(t):
        show(("handle",), frame)
        a, b, c = ramp(t, 0.5, 1.6), ramp(t, 1.7, 2.9), ramp(t, 3.0, 4.3)
        # Down, then roll, then settle onto the lower cast.
        pose(about(BITE, (2.5 * (1 - a), 0, 9 - 4 * a - 5 * c), (0, 7 - 7 * b, 6 * (1 - b))), "scan")
        view((-0.16, -0.27, -0.020), (-0.20, -0.24, -0.015), (0, -0.050, -0.086), (0, -0.050, -0.086), ease(t / 4.7), 45)

    def contacts(t):
        show(("map",), frame + ("CastLower",))
        lift = ramp(t, 0.5, 2.2)
        pose(about(BITE, (0, 0, 55 * lift)) @ PREMATURE, "scan")
        objects["CastUpper"].hide_render = lift > 0.98
        map_blend("ContactMap", 0)
        view((-0.06, -0.24, -0.020), (0.0, -0.155, 0.040), (0, -0.058, -0.094), (0, -0.066, -0.094), ease(t / 4.0), 46)

    def grinding(t):
        show(("map", "grind"), frame + ("CastLower", "Upper"))
        map_blend("ContactMap", ramp(t, 1.5, 3.2))
        fade("Amber", 1 - ramp(t, 2.6, 3.2))
        view((0.0, -0.155, 0.040), (0.03, -0.140, 0.035), (0, -0.066, -0.094), (0.0, -0.066, -0.094), ease(t / 4.5), 47)

    def backdrop(t):
        show()
        pose(opened(0))
        shoot(cam, (-0.30, -0.68, 1.12), (0.0, 0.28, 0.85), 32, 4.0, JAW @ BITE)

    def finale(t):
        show()
        pose(opened(0))
        f = ease(t / 6)
        shoot(cam, mix((0.28, -0.34, 0.97), (0.62, -1.15, 1.28), f), mix((0.05, 0.12, 0.82), (-0.06, 0.38, 0.87), f), 32, 4.0, JAW @ BITE)

    return {"01-lab": (0, 4.9, lab, 4.2), "02-windows": (4.9, 9.4, windows, 3.4), "03-views": (9.4, 13.9, views, 3.0),
            "04-sources": (13.9, 18.6, sources, 1.6), "05-landmarks": (18.6, 23.3, landmarks, 4.0), "06-close": (23.3, 28.0, close, 2.0),
            "07-handles": (28.0, 32.7, handles, 1.6), "08-contacts": (32.7, 37.4, contacts, 3.8), "09-grinding": (37.4, 41.9, grinding, 3.8),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.5)}


run(WORK, build, film_shots)
