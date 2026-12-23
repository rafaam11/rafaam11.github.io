"""Film 2: occlusion-based planning of a mandibular fracture reduction, on a jaw model in a research lab.

blender -b -P scripts/film/films/mandibular-fracture.py -- build | stills ... | frames ... (see lib/film.py)
"""
import json
import math
import os
import random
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

ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
ASSETS, WORK = ROOT + "/assets/", ROOT + "/work/mandibular-fracture/"
PICTURES = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../assets/projects/mandibular-fracture")).replace("\\", "/") + "/"

DESK = 0.74
# Skull frame -> room: the model stands on its plate, turned a little to the camera's right.
JAW = Matrix.Translation((0.13, 0.13, DESK + 0.1286 + 0.022)) @ Matrix.Rotation(math.radians(-24), 4, "Z")
PIVOT = Vector((0.0375, -0.030, -0.085))  # near the middle of the left fragment


def offset(shift, turn):
    """Pose of the left fragment relative to its anatomical position: millimetres and degrees about its middle."""
    return (Matrix.Translation(PIVOT + Vector(shift) / 1000) @ Euler([math.radians(a) for a in turn]).to_matrix().to_4x4()
            @ Matrix.Translation(-PIVOT))


BROKEN = offset((5.5, -2.0, -3.5), (5, -7, 7))
ALIGNED = offset((1.6, -0.9, -1.0), (1.6, -1.8, 2.0))
REDUCED = offset((0.10, -0.05, -0.05), (0.15, -0.1, 0.2))


def blend(a, b, f):
    pa, qa, _ = a.decompose()
    pb, qb, _ = b.decompose()
    # Interpolate about the fragment's middle, not the skull origin.
    ca, cb = a @ PIVOT, b @ PIVOT
    q = qa.slerp(qb, f).to_matrix().to_4x4()
    return Matrix.Translation(ca.lerp(cb, f)) @ q @ Matrix.Translation(-PIVOT)


def build():
    reset()
    world(ASSETS + "hdri/hospital_room.hdr", 0.15)
    walls = room(6.4, 5.6, 2.9, (0.80, 0.79, 0.75))
    walls["floor"].data.materials[0] = textured("LabFloor", "laminate_floor_02", 2.0, (0.92, 0.90, 0.88))
    mats = palette()
    blind_window((-1.35, 2.79, 1.62), 0, 2.0, 1.35, 70)
    asset("drawer_cabinet", (1.55, 2.50, 0), 0)
    books((1.13, 2.62, 1.44), 0, 11, 4)
    asset("industrial_pastic_container", (1.85, 2.48, 1.72), 0.2, 0.42)
    asset("potted_plant_04", (1.95, 2.50, 1.44), 0.3)
    desk((0, 0.40, 0), 0, 1.9, 0.86, DESK)
    desk_monitor((-0.44, 0.60, DESK), 0.22, PICTURES + "mandibular-fracture-lead-01.png", 0.62)
    keyboard((-0.46, 0.20, DESK), 0.10)
    mouse((-0.17, 0.17, DESK), -0.1)
    asset("industrial_microscope", (0.68, 0.56, DESK), -0.5)
    asset("binder_notebook", (0.66, 0.16, DESK), 0.25, 0.85)
    asset("screwdrivers_02", (0.40, 0.20, DESK), 0.9, 0.8)
    asset("metal_stool_02", (0.95, -0.55, 0), 0.4)
    office_chair((-1.05, -0.35, 0), math.pi + 0.9)
    desk((2.55, 0.2, 0), -math.pi / 2, 1.7, 0.7, DESK)
    desk_monitor((2.62, 0.35, DESK), -math.pi / 2 + 0.2, None, 0.56)
    asset("plastic_crate_03", (2.60, -0.25, DESK), 1.4)
    tick("room")

    # The jaw model on a stand: plate, two cradles, post and arm that carries the maxilla.
    resin = material("Resin", (0.80, 0.74, 0.62), 0.46, sss=0.10, bump=(160, 0.06), rough_noise=0.08)
    ivory = material("ToothResin", (0.86, 0.83, 0.74), 0.24, sss=0.10, coat=0.3)
    spongy = material("Spongy", (0.66, 0.44, 0.30), 0.80, bump=(700, 0.9), rough_noise=0.1)
    material("BlueBone", (0.05, 0.20, 0.72), 0.42, coat=0.15).use_fake_user = True
    material("GreenBone", (0.05, 0.50, 0.16), 0.42, coat=0.15).use_fake_user = True
    material("RedBone", (0.66, 0.07, 0.05), 0.42, coat=0.15).use_fake_user = True
    names = ["FragmentA", "TeethA", "FragmentB", "TeethB", "Maxilla", "TeethUpper"]
    parts = dict(zip(names, append(ASSETS + "jaws.blend", names)))
    base = empty("Jaw")
    base.matrix_world = JAW
    holders = {key: empty("Part" + key, parent=base) for key in ("A", "B", "Upper")}
    for name, obj in parts.items():
        obj.parent = holders["Upper" if name in ("Maxilla", "TeethUpper") else name[-1]]
        obj.matrix_parent_inverse.identity()
        obj.data.materials[0] = ivory if name.startswith("Teeth") else resin
        if len(obj.data.materials) > 1:
            obj.data.materials[1] = spongy if name.startswith("Fragment") else resin
    foot = -0.1286 - 0.022
    box("StandPlate", (0.150, 0.150, 0.010), (0, -0.030, foot + 0.005), mats["black"], parent=base, round_=0.003)
    rod("StandPost", (0, 0.034, foot + 0.01), (0, 0.034, 0.012), 0.0045, mats["steel"], base)
    clear = material("Acrylic", (0.85, 0.93, 0.95), 0.06, alpha=0.32, coat=0.5)
    for x, y, top in ((-0.012, -0.066, -0.1275), (-0.045, -0.016, -0.1080)):
        rod("StandCradle", (x, y, foot + 0.01), (x, y, top), 0.0045, clear, holders["A"])
    rod("StandCradleB", (0.043, -0.020, foot + 0.01), (0.043, -0.020, -0.1080), 0.0045, clear, base)
    up = holders["Upper"]
    cylinder("StandClamp", 0.0085, 0.018, (0, 0.034, -0.032), mats["steel"], parent=up)
    rod("StandArm", (0, 0.034, -0.032), (0, -0.052, -0.032), 0.0036, mats["steel"], up)
    cylinder("StandMount", 0.012, 0.016, (0, -0.052, -0.0400), mats["black"], parent=up)
    tick("jaw")

    lower, upper = json.loads(parts["FragmentA"]["teeth"]), json.loads(parts["TeethUpper"]["teeth"])
    amber, cyan, red = glow("Amber", (1.0, 0.30, 0.0), 1.5), glow("Cyan", (0.0, 0.38, 1.0), 1.5), glow("RedDot", (1.0, 0.02, 0.01), 1.5)
    for i, tooth in enumerate(lower):
        dot = sphere("MarkLower%02d" % i, 0.00105, tooth["tip"], amber, holders["B" if i < 4 else "A"], 20)
        tag(dot, "marks")
    for i, tooth in enumerate(upper):
        tag(sphere("MarkUpper%02d" % i, 0.00105, tooth["tip"], cyan, up, 20), "marks")
    for name, rows, shift in (("ArchA", lower[4:], 0.0012), ("ArchB", lower[:4], 0.0012), ("ArchUpper", upper, -0.0012)):
        line = tube(name, [Vector(r["tip"]) + Vector((0, 0, shift)) for r in rows], 0.00055, glow("ArchLine", (1.0, 0.62, 0.0), 1.6), holders[name[4:]])
        tag(line, "arch")
    for key in "AB":
        mesh = parts["Fragment" + key].data
        centres = [p.center[:] for p in mesh.polygons if p.material_index == 1]
        for i, p in enumerate(spread(centres, 26)):
            tag(sphere("Crack%s%02d" % (key, i), 0.00065, p, red if key == "A" else cyan, holders[key], 16), "crack")

    # Candidate positions of the fragment, and the swarm that searches among them.
    ghost = glow("Ghost", (0.10, 0.55, 1.0), 1.5, 0.30, rim=True)
    for i in range(5):
        holder = empty("Ghost%d" % i, parent=base)
        for source in ("FragmentB", "TeethB"):
            copy = link(bpy.data.objects.new("Ghost" + source, parts[source].data.copy()), holder)
            slim = copy.modifiers.new("Slim", "DECIMATE")
            slim.ratio = 0.25
            copy.data.materials.clear()
            copy.data.materials.append(ghost)
        tag(holder, "ghost")
    for i in range(90):
        tag(sphere("Swarm%02d" % i, 0.0010, (0, 0, 0), (cyan, amber)[i % 6 == 0], base, 12), "swarm")

    # Distance from each vertex of the placed fragment to the surface at its anatomical position.
    colored = color_map("DistanceMap")
    for source in ("FragmentB", "TeethB"):
        copy = link(bpy.data.objects.new("Map" + source, parts[source].data.copy()), holders["B"])
        copy.data.materials.clear()
        copy.data.materials.append(colored)
        for polygon in copy.data.polygons:
            polygon.material_index = 0
        tree = BVHTree.FromPolygons([v.co for v in copy.data.vertices], [tuple(p.vertices) for p in copy.data.polygons])
        for name, pose in (("Before", ALIGNED), ("After", REDUCED)):
            values = np.array([tree.find_nearest(pose @ v.co)[3] for v in copy.data.vertices]) / 0.0020
            copy.data.attributes.new(name, "FLOAT", "POINT").data.foreach_set("value", np.clip(values, 0, 1).astype(np.float32))
        tag(copy, "map")
    tick("overlays")

    area("JawKey", (-0.35, -0.55, 1.45), JAW @ Vector((0, -0.05, -0.09)), 0.35, 4.2, (1.0, 0.95, 0.88))
    area("JawRim", (0.65, 0.75, 1.35), JAW @ Vector((0, -0.05, -0.08)), 0.25, 5, (0.80, 0.90, 1.0))
    configure()
    show()
    bake_light((0, 0, 1.45), (3.15, 2.75, 1.42))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects, materials = bpy.data.objects, bpy.data.materials
    part_b, part_up = objects["PartB"], objects["PartUpper"]
    swarm, dice = by_name("Swarm") or [o for o in objects if o.name.startswith("Swarm")], random.Random(7)
    starts = [(Vector([dice.gauss(0, 1) for _ in range(3)]).normalized() * dice.uniform(0.016, 0.040), dice.uniform(0.5, 1.3), dice.uniform(0, 6.28)) for _ in swarm]
    candidates = [offset(s, r) for s, r in (((12, -6, 5), (8, -12, 14)), ((15, 3, -9), (-14, 6, 4)), ((3, -9, 11), (10, 14, -8)), ((19, -3, 2), (0, -18, 20)), ((8, 7, -13), (-10, -8, -14)))]
    looks = {
        "resin": {"FragmentA": "Resin", "FragmentB": "Resin", "Maxilla": "Resin", "TeethA": "ToothResin", "TeethB": "ToothResin", "TeethUpper": "ToothResin"},
        "digital": {"FragmentA": "BlueBone", "FragmentB": "GreenBone", "Maxilla": "RedBone", "TeethA": "BlueBone", "TeethB": "GreenBone", "TeethUpper": "RedBone"},
        "reference": {"FragmentA": "Resin", "FragmentB": "Resin", "Maxilla": "Resin", "TeethA": "ToothResin", "TeethB": "ToothResin", "TeethUpper": "ToothResin"},
    }

    def pose(fragment, opened=0.0, look="resin"):
        part_b.matrix_basis = fragment
        part_up.location = (0, 0, opened)
        for name, mat in looks[look].items():
            objects[name].data.materials[0] = materials[mat]

    def at(*p):
        return JAW @ Vector(p)

    def view(a, b, target, target_b, f, lens, fstop=5.6, focus=None):
        shoot(cam, at(*Vector(a).lerp(Vector(b), f)), at(*Vector(target).lerp(Vector(target_b), f)), lens, fstop, at(*focus) if focus else None)

    def lab(t):
        show()
        pose(BROKEN, 0.022)
        f = ease(t / 4.9)
        shoot(cam, mix((-0.55, -1.15, 1.32), (-0.20, -0.52, 1.06), f), mix((0.02, 0.45, 0.84), (0.07, 0.25, 0.84), f), 32, 4.0, at(0, -0.06, -0.09))

    def candidates_(t):
        show(("ghost",), ("PartUpper",))
        pose(BROKEN)
        for i, target in enumerate(candidates):
            objects["Ghost%d" % i].matrix_basis = blend(BROKEN, target, ramp(t, 0.5 + i * 0.35, 1.7 + i * 0.35))
        fade("Ghost", 0.30 * ramp(t, 0.4, 1.0))
        view((-0.03, -0.36, 0.05), (0.04, -0.35, 0.07), (0.018, -0.04, -0.082), (0.022, -0.04, -0.080), ease(t / 4.5), 50)

    def malocclusion(t):
        show()
        pose(BROKEN, 0.010 * (1 - ramp(t, 0.3, 2.2)))
        view((0.05, -0.30, -0.060), (0.080, -0.285, -0.062), (0.010, -0.06, -0.090), (0.012, -0.06, -0.090), ease(t / 4.5), 54)

    def landmarks(t):
        show(("marks",))
        pose(BROKEN, 0.030)
        for i in range(14):
            for name, delay in (("MarkLower", 0.4), ("MarkUpper", 1.5)):
                size = ramp(t, delay + i * 0.09, delay + 0.25 + i * 0.09)
                objects["%s%02d" % (name, i)].scale = (max(size, 1e-4),) * 3
        view((-0.075, -0.245, -0.015), (0.0, -0.265, -0.005), (0.002, -0.066, -0.083), (0.004, -0.066, -0.083), ease(t / 4.7), 52)

    def crack(t):
        show(("crack",), ("PartUpper",))
        pose(blend(BROKEN, offset((21, 5, -1), (4, -6, 24)), ramp(t, 0.1, 1.8)))
        for key in "AB":
            for i in range(26):
                objects["Crack%s%02d" % (key, i)].scale = (max(ramp(t, 1.5 + i * 0.05, 1.75 + i * 0.05), 1e-4),) * 3
        view((-0.045, -0.225, -0.045), (-0.055, -0.205, -0.050), (0.024, -0.072, -0.100), (0.026, -0.072, -0.101), ease(t / 4.7), 62, 6.3)

    def arches(t):
        show(("arch",))
        pose(blend(BROKEN, ALIGNED, ramp(t, 1.0, 3.0)), 0.026 - 0.018 * ramp(t, 2.2, 4.0), "digital")
        view((0.045, -0.29, -0.020), (0.015, -0.29, -0.040), (0.006, -0.058, -0.083), (0.004, -0.058, -0.086), ease(t / 4.7), 54)

    def search(t):
        show(("swarm", "ghost"), ("PartUpper",))
        fit = ramp(t, 1.0, 3.7)
        pose(blend(ALIGNED, REDUCED, fit), 0, "digital")
        focus = Vector((0.026, -0.062, -0.098))
        for obj, (offset_, speed, phase) in zip(swarm, starts):
            left = math.exp(-1.15 * speed * max(0, t - 0.4)) if t > 0.4 else 1
            swirl = Matrix.Rotation(phase * 0.2 + 1.8 * t * speed, 3, "Z") @ offset_
            obj.location = focus + swirl * left
            obj.scale = (0.45 + 0.55 * left,) * 3
        for i, target in enumerate(candidates):
            objects["Ghost%d" % i].matrix_basis = blend(target, REDUCED, ramp(t, 0.3 + i * 0.3, 2.4 + i * 0.3))
        fade("Ghost", 0.20 * (1 - ramp(t, 2.6, 3.6)))
        view((0.115, -0.285, 0.020), (0.085, -0.265, 0.000), (0.026, -0.055, -0.088), (0.024, -0.058, -0.092), ease(t / 4.7), 52)

    def distances(t):
        show(("map",), ("FragmentB", "TeethB", "PartUpper"))
        f = ramp(t, 1.6, 3.2)
        pose(blend(ALIGNED, REDUCED, f))
        map_blend("DistanceMap", f)
        view((0.20, -0.235, 0.000), (0.175, -0.255, 0.010), (0.014, -0.045, -0.088), (0.012, -0.045, -0.088), ease(t / 4.7), 47)

    def reduced(t):
        show()
        pose(REDUCED, 0.012 * (1 - ramp(t, 0.3, 2.6)))
        view((0.10, -0.33, -0.045), (-0.02, -0.34, -0.040), (0.004, -0.045, -0.088), (0.002, -0.045, -0.088), ease(t / 4.5), 52)

    def backdrop(t):
        show()
        pose(REDUCED)
        shoot(cam, (-0.30, -0.72, 1.14), (0.04, 0.28, 0.85), 32, 4.0, at(0, -0.06, -0.09))

    def finale(t):
        show()
        pose(REDUCED)
        f = ease(t / 6)
        shoot(cam, mix((0.30, -0.36, 0.98), (0.66, -1.10, 1.28), f), mix((0.12, 0.12, 0.83), (-0.02, 0.36, 0.86), f), 32, 4.0, at(0, -0.06, -0.09))

    return {"01-lab": (0, 4.9, lab, 4.2), "02-candidates": (4.9, 9.4, candidates_, 3.6), "03-malocclusion": (9.4, 13.9, malocclusion),
            "04-landmarks": (13.9, 18.6, landmarks, 4.0), "05-crack": (18.6, 23.3, crack, 4.0), "06-arches": (23.3, 28.0, arches, 3.4),
            "07-search": (28.0, 32.7, search, 1.7), "08-distances": (32.7, 37.4, distances, 1.4), "09-reduced": (37.4, 41.9, reduced, 3.4),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.5)}


run(WORK, build, film_shots)
