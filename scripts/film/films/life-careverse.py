"""Film 6: LIFE-Careverse, a consultation room and the VR room three people share.

blender -b -P scripts/film/films/life-careverse.py -- build | stills ... | frames ... (see lib/film.py)
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

from lib import slices
from lib.core import *
from lib.equipment import *
from lib.film import *
from lib.furniture import *
from lib.motion import *
from lib.overlay import *

SLUG = "life-careverse"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
ASSETS, WORK = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG

DESK = 0.74
V = Vector((30, 0, 0))  # the VR room stands far away from the real one
STAND = Matrix.Translation((0.42, 0.22, DESK + 0.225)) @ Matrix.Rotation(math.radians(-24), 4, "Z")  # skull model on the desk
JAW = V + Vector((0.02, 0.05, 1.22))
ZOOM = 1.9
ROLES = (("DOCTOR 1", (0.0, 0.42, 0.50), (-1.02, -0.10)), ("PATIENT", (0.95, 0.36, 0.06), (-0.42, 0.92)), ("DOCTOR 2", (0.32, 0.18, 0.95), (0.80, 0.70)))
DROP = -0.40  # standing phantom height -> seated avatar
CUTS = [round(-0.108 + i * 0.0042, 4) for i in range(34)]
CENTRE = Vector((0.0, -0.052, -0.050))


def seat(i):
    x, y = ROLES[i][2]
    turn = math.atan2(-(JAW.x - V.x - x), JAW.y - V.y - y) + math.pi  # -Y looks at the model
    return Matrix.Translation(V + Vector((x, y, DROP))) @ Matrix.Rotation(turn, 4, "Z")


def collect(fn, layer, move=None):
    """Run a set builder, shift what it made and put it on a layer."""
    before = set(bpy.data.objects)
    fn()
    bpy.context.view_layer.update()
    new = [o for o in bpy.data.objects if o not in before]
    for obj in new:
        if move and not obj.parent:
            obj.location += move
        if "layer" not in obj:
            obj["layer"] = layer


def headset(name, shell, pad, trim, parent):
    """Generic headset. Origin between the eyes on the face, looking along -Y."""
    root = empty(name, parent=parent)
    box(name + "Pad", (0.150, 0.040, 0.088), (0, -0.014, 0), pad, parent=root, round_=0.018)
    box(name + "Shell", (0.172, 0.046, 0.098), (0, -0.054, 0), shell, parent=root, round_=0.022)
    box(name + "Front", (0.150, 0.006, 0.074), (0, -0.0765, 0), trim, parent=root, round_=0.0028)
    for x in (-0.048, 0, 0.048):
        cylinder(name + "Eye", 0.0075, 0.004, (x, -0.0798, 0.004), pad, (math.pi / 2, 0, 0), root, round_=0.001)
    for x in (-0.033, 0.033):
        cylinder(name + "Lens", 0.022, 0.004, (x, 0.0068, 0), trim, (math.pi / 2, 0, 0), root, round_=0.001)
    for side in (-1, 1):
        box(name + "Arm", (0.010, 0.070, 0.026), (side * 0.080, 0.004, 0.002), shell, parent=root, round_=0.004)
    return root


def controller(name, shell, trim, parent, side):
    root = empty(name, parent=parent)
    rod(name + "Grip", (0, 0.045, -0.050), (0, -0.008, 0), 0.0155, shell, root, top=0.0185, round_=0.006)
    cylinder(name + "Face", 0.0235, 0.018, (0, -0.012, 0.007), shell, (math.radians(18), 0, 0), root, round_=0.006)
    cylinder(name + "Stick", 0.006, 0.012, (side * -0.006, -0.014, 0.020), trim, (math.radians(18), 0, 0), root, round_=0.002)
    return root


# --- pictures made from the public skull model --------------------------------------------------
def stroke(rgb, a, b, color, thick=1.6):
    """Anti-aliased line in fractional image coordinates (rows bottom-up)."""
    rows, cols = rgb.shape[:2]
    y, x = np.mgrid[:rows, :cols]
    a, b = np.array(a) * (cols, rows), np.array(b) * (cols, rows)
    d = b - a
    f = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / max(d @ d, 1e-9), 0, 1)
    dist = np.hypot(x - a[0] - f * d[0], y - a[1] - f * d[1])
    cover = np.clip(thick - dist, 0, 1)[..., None]
    rgb[:] = rgb * (1 - cover) + np.array(color) * cover


def side_view(pieces, pixels=720, size=0.26):
    """Lateral projection: the average of many sagittal sections."""
    total = np.zeros((pixels, pixels))
    offsets = np.linspace(-0.072, 0.072, 37)
    for x in offsets:
        for piece in pieces:
            total += slices._fill(slices._tree(piece), Vector((x, 0, -0.018)), Vector((0, -1, 0)), Vector((0, 0, 1)), size, size, pixels, pixels)
    grey = slices._blur(1 - np.exp(-total / len(offsets) * 5.0), 6)
    return np.repeat((0.05 + 0.85 * grey)[..., None], 3, axis=2)


def spot(y, z):
    """Skull (y, z) -> fractional position in the lateral picture."""
    return (0.5 - y / 0.26, 0.5 + (z + 0.018) / 0.26)


def pictures(pieces):
    side = side_view(pieces)
    marks = {"S": (0.012, -0.012), "N": (-0.092, 0.006), "A": (-0.088, -0.062), "B": (-0.080, -0.108), "Me": (-0.074, -0.127), "Go": (-0.004, -0.092)}
    teal, amber = (0.10, 0.85, 0.80), (1.0, 0.62, 0.10)
    for a, b in (("S", "N"), ("N", "A"), ("N", "B"), ("Go", "Me")):
        stroke(side, spot(*marks[a]), spot(*marks[b]), teal, 1.9)
    for p in marks.values():
        stroke(side, spot(*p), spot(*p), amber, 6.5)
    slices.save("Lateral", side, WORK + "lateral.png")
    images = slices.sections(pieces, CENTRE, pixels=420)
    for name, grey in images.items():
        slices.save(name, slices.tint(grey), WORK + name + ".png")

    def page(blocks, accent):
        out = np.ones((540, 960, 3)) * np.array((0.90, 0.93, 0.95))
        out[492:] = accent
        for picture, x, y, s in blocks:
            idx = (np.arange(s) * picture.shape[0] / s).astype(int)
            out[y:y + s, x:x + s] = picture[np.ix_(idx, idx)]
        return out

    tri = {k: slices.tint(v) for k, v in images.items()}
    lines = page([(side, 60, 36, 420)], (0.03, 0.33, 0.40))
    for i, w in enumerate((0.30, 0.24, 0.33, 0.20, 0.28, 0.24)):
        stroke(lines, (0.56, 0.76 - i * 0.105), (0.56 + w, 0.76 - i * 0.105), (0.55, 0.63, 0.68), 7)
    slices.save("Page0", lines, WORK + "page0.png")
    slices.save("Page1", page([(tri["axial"], 30, 116, 290), (tri["coronal"], 335, 116, 290), (tri["sagittal"], 640, 116, 290)], (0.18, 0.14, 0.45)), WORK + "page1.png")
    slices.save("Page2", page([(tri["coronal"], 50, 36, 420), (side, 490, 36, 420)], (0.42, 0.20, 0.05)), WORK + "page2.png")
    for i, z in enumerate(CUTS):
        slices.save("Cut%02d" % i, slices.tint(slices.sections(pieces, Vector((0, CENTRE.y, z)), pixels=260)["axial"]), WORK + "cut%02d.png" % i)


# --- sets ---------------------------------------------------------------------------------------
def real_room():
    shell = room(5.6, 5.2, 2.75, (0.78, 0.74, 0.68))
    mats = palette()
    recolor(shell["floor"], textured("FloorWood", "laminate_floor_02", 2.2, (0.85, 0.78, 0.70), 1.0))
    top = textured("DeskOak", "white_oak_veneer", 1.4, (0.95, 0.90, 0.84), 1.0)
    blind_window((-1.25, 2.59, 1.60), 0, 1.9, 1.35, 60)
    wall_shelf((1.05, 2.60, 1.55), 0, 1.4)
    books((0.45, 2.56, 1.564), 0, 8, 4)
    asset("potted_plant_04", (1.52, 2.47, 1.564), 0.5)
    cabinet((2.0, 2.32, 0), 0, 1.2, 1.2)
    asset("potted_plant_04", (-2.35, 2.05, 0), 0.4, 3.0)
    desk((0, 0.25, 0), 0, 1.9, 0.90, DESK, top)
    desk_monitor((-0.55, 0.48, DESK), 0.30, WORK + "page0.png", 0.60)
    asset("binder_notebook", (0.02, 0.42, DESK), 0.15, 0.8)
    office_chair((0.10, 1.20, 0), 0.10, (0.03, 0.14, 0.17))
    office_chair((-0.75, -0.75, 0), math.pi + 0.35, (0.03, 0.14, 0.17))
    office_chair((0.65, -0.95, 0), math.pi - 0.30, (0.03, 0.14, 0.17))
    white, dark = material("HeadsetWhite", (0.82, 0.83, 0.84), 0.38, coat=0.25), material("HeadsetPad", (0.03, 0.032, 0.036), 0.85)
    trim = material("HeadsetTrim", (0.012, 0.014, 0.018), 0.12, coat=0.6)
    unit = headset("DeskSet", white, dark, trim, None)
    unit.location, unit.rotation_euler = (-0.06, -0.02, DESK + 0.050), (0, 0, math.radians(18))
    loop = [(0.083 * math.cos(a), 0.022 + 0.165 * max(math.sin(a), 0) ** 0.8, 0.002 - 0.030 * math.sin(a)) for a in np.linspace(0, math.pi, 41)]
    for dz in (-0.007, 0, 0.007):
        tube("DeskStrap", [(x, y, z + dz) for x, y, z in loop], 0.0050, dark, unit)
    for side in (-1, 1):
        grip = controller("DeskGrip", white, trim, None, side)
        grip.location, grip.rotation_euler = (0.13 + side * 0.055, -0.115 + side * 0.012, DESK + 0.020), (math.radians(-46), 0, math.radians(25 - side * 8))
    # Skull model on a stand.
    cylinder("StandFoot", 0.070, 0.014, (0.42, 0.22, DESK + 0.007), mats["black"], round_=0.004)
    rod("StandPole", (0.42, 0.235, DESK + 0.01), (0.42, 0.235, DESK + 0.19), 0.006, mats["steel"])
    area("DeskKey", (-0.9, -1.2, 2.2), (0.1, 0.1, 0.85), 0.6, 10, (1.0, 0.94, 0.86))
    area("DeskRim", (1.4, 1.6, 2.2), (0.3, 0.2, 0.9), 0.5, 9, (0.85, 0.92, 1.0))


def vr_room():
    shell = room(7.4, 7.4, 3.2, (0.42, 0.47, 0.58), (0.10, 0.12, 0.17))
    mats = palette()
    for o in [o for o in bpy.data.objects if o.name.startswith("Skirting") and o.name.endswith((".003", ".004", ".005"))]:
        o.hide_render = False
    recolor(shell["floor"], material("VrFloor", (0.10, 0.125, 0.19), 0.22, coat=0.35, rough_noise=0.06))
    recolor(shell["ceiling"], material("VrCeiling", (0.34, 0.38, 0.48), 0.8))
    wood = textured("SlatOak", "oak_veneer_01", 0.8, (0.80, 0.66, 0.54), 1.0)
    for i in range(46):
        box("Slat", (0.045, 0.045, 3.2), (-3.4 + i * 0.151, 3.66, 1.6), wood, round_=0.004)
    white = material("VrTable", (0.84, 0.85, 0.88), 0.26, coat=0.4)
    top = cylinder("TableTop", 0.62, 0.035, (0, 0.05, 0.72), white, round_=0.012, seg=96)
    top.scale = (1.16, 1.0, 1.0)
    cylinder("TableStem", 0.10, 0.68, (0, 0.05, 0.36), white, top=0.16, round_=0.01)
    cylinder("TableFoot", 0.34, 0.025, (0, 0.05, 0.014), white, round_=0.008, seg=64)
    halo = glow("VrLine", (0.30, 0.62, 1.0), 2.2)
    warm = glow("VrLamp", (1.0, 0.93, 0.84), 5.0)
    for name, r, z, thick, mat in (("FloorRing", 2.15, 0.004, 0.008, halo), ("CeilRing", 1.25, 3.02, 0.026, warm)):
        tube(name, [(r * math.cos(a), 0.05 + r * math.sin(a), z) for a in np.linspace(0, math.tau, 129)], thick, mat)
    edge = [(0.722 * math.cos(a), 0.05 + 0.622 * math.sin(a), 0.700) for a in np.linspace(0, math.tau, 129)]
    tube("TableLine", edge, 0.0035, halo)
    box("ScreenFrame", (2.50, 0.05, 1.44), (0.25, 3.58, 1.72), mats["black"], round_=0.015)
    for i in range(3):
        obj = plane("WallPage%d" % i, 2.42, 2.42 * 9 / 16, screen("WallPage%d" % i, WORK + "page%d.png" % i, 0.85), (0.25, 3.552, 1.72))
        obj["layer"] = "page%d" % i
    for x in (-2.9, 3.0):
        asset("potted_plant_04", (x, 2.95, 0), 0.4, 3.4)
    area("VrKey", (-1.3, -1.9, 2.9), (0, 0.1, 1.1), 0.9, 34, (1.0, 0.95, 0.90))
    area("VrTop", (0.1, 0.05, 3.0), (0.1, 0.06, 0.0), 1.8, 38, (0.95, 0.97, 1.0))
    area("VrRim", (2.0, 2.6, 2.7), (0, 0.1, 1.1), 0.7, 30, (0.62, 0.76, 1.0))


def cut_away(obj, low, high):
    """Remove a block from a mesh."""
    block = box("Block", [h - l for l, h in zip(low, high)], [(l + h) / 2 for l, h in zip(low, high)], round_=0)
    mod = obj.modifiers.new("Cut", "BOOLEAN")
    mod.operation, mod.object, mod.solver = "DIFFERENCE", block, "EXACT"
    bpy.context.view_layer.update()
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    obj.data = mesh
    bpy.data.objects.remove(block)


def half(source, name, y, front, mat, parent):
    bm = bmesh.new()
    bm.from_mesh(source.data)
    out = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, y, 0), plane_no=(0, 1, 0), clear_outer=front, clear_inner=not front)
    rim = [e for e in out["geom_cut"] if isinstance(e, bmesh.types.BMEdge)]
    bmesh.ops.holes_fill(bm, edges=rim, sides=0)
    return from_bmesh(name, bm, mat, parent, True)


def avatar(i, bust, tree):
    title, color, _ = ROLES[i]
    root = empty("Avatar%d" % i)
    root.matrix_world = seat(i)
    lean = empty("Lean%d" % i, parent=root)
    body = link(bpy.data.objects.new("AvatarBody%d" % i, bust.data.copy()), lean)
    cloth = material("AvatarCloth%d" % i, color, 0.62, sheen=0.2)
    face_ = material("AvatarFace", (0.66, 0.60, 0.56), 0.50, sss=0.05)
    bm = bmesh.new()
    bm.from_mesh(body.data)
    co, no = Vector((0, -0.03, 1.405)), Vector((0, -0.38, 1)).normalized()
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no)
    for f in bm.faces:
        f.material_index = 1 if (f.calc_center_median() - co).dot(no) > 0 else 0
    bm.to_mesh(body.data)
    bm.free()
    body.data.materials.clear()
    body.data.materials.append(cloth)
    body.data.materials.append(face_)

    def skin(way, z):
        way = Vector(way).normalized()
        return tree.ray_cast(Vector((0, -0.03, z)) + way * 0.3, -way)[0]

    shell = material("AvatarSet%d" % i, tuple(0.55 + 0.35 * c for c in color), 0.34, coat=0.3)
    pad, trim = bpy.data.materials["HeadsetPad"], bpy.data.materials["HeadsetTrim"]
    front = skin((0, -1, 0), 1.600).y
    unit = headset("Worn%d" % i, shell, pad, trim, lean)
    unit.location = (0, front - 0.008, 1.592)
    band = []
    for a in np.linspace(math.radians(62), math.radians(298), 45):
        way = Vector((math.sin(a), -math.cos(a), 0))
        band.append(skin(way, 1.598 - 0.010 * math.cos(a)) + way * 0.004)
    for dz in (-0.008, 0, 0.008):
        tube("WornStrap%d" % i, [p + Vector((0, 0, dz)) for p in band], 0.0055, pad, lean)
    for side in (-1, 1):
        grip = controller("Grip%d" % i, shell, trim, lean, side)
        grip.location, grip.rotation_euler = (side * 0.17, -0.335, 1.245 + 0.02 * i), (math.radians(-10), 0, math.radians(side * -14))
    tone = glow("Tone%d" % i, color, 2.0)
    ring = tube("SeatRing%d" % i, [(0.26 * math.cos(a), -0.03 + 0.17 * math.sin(a), 1.165) for a in np.linspace(0, math.tau, 65)], 0.004, tone, lean)
    tag(root, "avatars")
    name = tag(label("Role%d" % i, title, 0.062), "roles")
    name.location = seat(i) @ Vector((0, -0.03, 1.80))
    tag(rod("Gaze%d" % i, (0, 0, 0), (0, 0, 1), 0.0024, tone), "gaze")
    # Speaking mark: a dot and three arcs.
    voice = empty("Voice%d" % i)
    sphere("VoiceDot%d" % i, 0.014, (-0.045, 0, 0), tone, voice, 20)
    for k in range(3):
        r = 0.032 + 0.024 * k
        tube("VoiceArc%d_%d" % (i, k), [(-0.045 + r * math.cos(a), r * math.sin(a), 0) for a in np.linspace(-0.8, 0.8, 21)], 0.0042, tone, voice)
    tag(voice, "voice")
    return ring


def build():
    reset()
    world(ASSETS + "hdri/hospital_room.hdr", 0.14)
    pieces = append(ASSETS + "skull.blend", ["Cranium", "Mandible", "TeethUpper", "TeethLower"])
    pictures(pieces)
    tick("pictures")
    collect(real_room, "real")
    collect(vr_room, "vr", V)
    tick("rooms")

    bone = material("Bone", (0.76, 0.69, 0.57), 0.52, sss=0.06, bump=(160, 0.05))
    teeth = material("Teeth", (0.86, 0.84, 0.78), 0.28, coat=0.3)
    purple, blue, aqua = material("SegMaxilla", (0.40, 0.20, 0.82), 0.42, coat=0.15), material("SegBody", (0.05, 0.30, 0.86), 0.42, coat=0.15), material("SegRamus", (0.02, 0.62, 0.58), 0.42, coat=0.15)

    # The skull on the desk.
    stand = empty("StandSkull")
    stand.matrix_world = STAND
    for obj in pieces:
        copy = link(bpy.data.objects.new("Stand" + obj.name, obj.data), stand)
        recolor(copy, teeth if "Teeth" in obj.name else bone)
        copy.data = copy.data.copy()
        recolor(copy, teeth if "Teeth" in obj.name else bone)
    tag(stand, "real")

    # The shared model in the VR room: cranium without the maxilla block, maxilla, mandibular body and rami.
    base = empty("Model")
    base.matrix_world = Matrix.Translation(JAW) @ Matrix.Scale(ZOOM, 4)
    inner = empty("ModelTurn", parent=base)
    parts = {n: empty("Seg" + n, parent=inner) for n in ("Skull", "Maxilla", "Body", "Ramus")}
    cranium, mandible, upper, lower = pieces
    half(mandible, "BodyBone", -0.028, True, blue, parts["Body"])
    half(mandible, "RamusBone", -0.028, False, aqua, parts["Ramus"])
    ghost = twin(cranium, "GhostSkull", glow("GhostGlow", (0.45, 0.70, 1.0), 0.8, 0.40, rim=True))
    ghost_low = twin(mandible, "GhostJaw", bpy.data.materials["GhostGlow"])
    cut_away(cranium, (-0.0525, -0.130, -0.130), (0.0525, -0.033, -0.0498))
    maxilla = append(ASSETS + "jaws.blend", ["Maxilla"])[0]
    for obj, parent, mat in ((cranium, "Skull", bone), (maxilla, "Maxilla", purple), (upper, "Maxilla", teeth), (lower, "Body", teeth)):
        obj.parent = parts[parent]
        obj.matrix_parent_inverse.identity()
        recolor(obj, mat)
    bpy.data.objects.remove(mandible)
    tag(base, "model")
    tick("model")

    # CT volume: a clear skull with section planes.
    volume = empty("Volume")
    volume.matrix_world = Matrix.Translation(JAW + Vector((0, 0, 0.02))) @ Matrix.Rotation(math.radians(20), 4, "Z") @ Matrix.Scale(ZOOM, 4)
    for obj in (ghost, ghost_low):
        obj.parent = volume
        obj.matrix_parent_inverse.identity()
    for i, z in enumerate(CUTS):
        plane("Cut%02d" % i, 0.26, 0.26, screen("Cut%02d" % i, WORK + "cut%02d.png" % i, 1.0), (0, 0, z), (math.pi / 2, 0, 0), volume)
    tag(volume, "volume")
    for i, name in enumerate(("axial", "coronal", "sagittal")):
        tag(panel("Slice%d" % i, WORK + name + ".png", 0.40), "slices")
        tag(label("SliceName%d" % i, name.upper(), 0.034), "slices")

    # Scene 2: measurement sheet. Scene 3: two people pointing at different places.
    tag(panel("Sheet", WORK + "lateral.png", 0.30), "sheet")
    for name, color in (("PointA", (1.0, 0.36, 0.02)), ("PointB", (0.0, 0.45, 1.0))):
        tone = glow(name, color, 1.8)
        tag(rod(name + "Ray", (0, 0, 0), (0, 0, 1), 0.0016, tone), "point")
        tag(sphere(name + "Dot", 0.0050, (0, 0, 0), tone, seg=24), "point")

    bust = append(ASSETS + "phantom.blend", ["Bust"])[0]
    tree = BVHTree.FromPolygons([v.co for v in bust.data.vertices], [tuple(p.vertices) for p in bust.data.polygons])
    for i in range(3):
        avatar(i, bust, tree)
    bpy.data.objects.remove(bust)
    for i in range(3):
        tag(panel("Page%d" % i, WORK + "page%d.png" % i, 0.92), "pages")
    tag(label("PageName", "PAGE 1 / 3", 0.050), "pages")
    tick("overlays")

    configure()
    show(("real", "vr", "page0"))
    bake_light((0, 0, 1.375), (2.75, 2.55, 1.36))
    bake_light(V + Vector((0, 0, 1.6)), (3.65, 3.65, 1.58))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects = bpy.data.objects

    def steer(name, right, up, back, turn_=0.0):
        obj = objects[name]
        turn = cam.matrix_world.to_3x3()
        obj.matrix_world = Matrix.Translation(cam.matrix_world @ Vector((right, up, -back))) @ (turn @ Matrix.Rotation(-math.pi / 2, 3, "X") @ Matrix.Rotation(turn_, 3, "Z")).to_4x4()

    def look(a, b, ta, tb, f, lens, fstop, focus, origin=Vector((0, 0, 0))):
        shoot(cam, origin + mix(a, b, f), origin + mix(ta, tb, f), lens, fstop, focus)

    def meet(t, layers=(), present=(1, 1, 1), speaker=None):
        """The VR room with the avatars; `present` scales each arrival."""
        show(("vr", "avatars") + (() if any(l.startswith("page") and l != "pages" for l in layers) else ("page0",)) + layers)
        for i in range(3):
            here = max(present[i], 1e-4)
            objects["Avatar%d" % i].matrix_world = seat(i) @ Matrix.Translation((0, 0, 1.165 * (1 - here))) @ Matrix.Scale(here, 4)
            nod = 1.5 if speaker == i else 0.5
            objects["Lean%d" % i].rotation_euler = (math.radians(nod * math.sin(t * 2.6 + i)), 0, math.radians(2.4 * math.sin(t * 0.9 + i * 2)))
            objects["Role%d" % i].hide_render |= present[i] < 0.6
        rest()

    def rest(turn=-24, slide=0.0):
        objects["ModelTurn"].rotation_euler = (0, 0, math.radians(turn))
        for name, way in (("Maxilla", (0, -0.026, -0.004)), ("Body", (0, -0.040, -0.016)), ("Ramus", (0, 0.004, -0.010))):
            objects["Seg" + name].location = Vector(way) * slide

    def eye(i):
        return objects["Avatar%d" % i].matrix_world @ Vector((0, -0.20, 1.592))

    def lab(t):
        show(("real",))
        look((-0.30, -0.62, 1.02), (-0.72, -1.55, 1.42), (0.02, 0.02, 0.80), (0.0, 0.35, 0.88), ease(t / 4.9), 34, 4.0, (0.0, 0.0, DESK + 0.05))

    def sheet(t):
        show(("real", "sheet"))
        look((0.18, -0.62, 1.05), (0.24, -0.58, 1.04), (0.24, 0.30, 0.955), (0.27, 0.30, 0.955), ease(t / 4.5), 38, 6.3, STAND.translation)
        steer("Sheet", -0.185, 0.012, 0.78 + 0.03 * (1 - ramp(t, 0.2, 1.4)), 0.22)

    def pointing(t):
        show(("real", "point"))
        look((0.10, -0.48, 1.00), (0.34, -0.52, 1.00), (0.42, 0.22, 0.935), (0.42, 0.22, 0.930), ease(t / 4.5), 44, 6.3, STAND.translation)
        drift = 0.004 * math.sin(t * 1.7)
        for name, start, goal, delay in (("PointA", (-0.12, -0.30, 1.16), (-0.020 + drift, -0.090, -0.066), 0.4), ("PointB", (0.98, -0.18, 1.02), (0.050, -0.056 + drift, -0.098), 1.1)):
            end = STAND @ Vector(goal)
            grow = ramp(t, delay, delay + 0.9)
            span(objects[name + "Ray"], start, end, 0, grow)
            objects[name + "Dot"].location = end
            objects[name + "Dot"].scale = (max(ramp(t, delay + 0.8, delay + 1.1), 1e-4),) * 3

    def arrive(t):
        meet(t, (), [ramp(t, 0.5 + i * 1.1, 1.4 + i * 1.1) for i in range(3)])
        look((1.45, -2.35, 1.85), (1.15, -2.05, 1.70), (-0.10, 0.45, 1.05), (-0.10, 0.45, 1.05), ease(t / 4.7), 30, 5.6, JAW, V)

    def roles(t):
        meet(t, ("roles",))
        look((0.55, -2.00, 1.62), (0.05, -1.95, 1.58), (-0.10, 0.45, 1.17), (-0.10, 0.45, 1.17), ease(t / 4.7), 30, 5.6, JAW + Vector((0, 0.4, 0)), V)
        for i in range(3):
            name = objects["Role%d" % i]
            face(name, cam)
            name.scale = (max(ramp(t, 0.4 + i * 0.9, 0.9 + i * 0.9), 1e-4),) * 3

    def together(t):
        meet(t, ("model", "gaze"))
        look((0.95, -1.75, 1.60), (0.55, -1.55, 1.52), (-0.10, 0.30, 1.16), (-0.06, 0.25, 1.17), ease(t / 4.7), 32, 5.6, JAW, V)
        grow = ramp(t, 0.1, 1.0)
        objects["Model"].matrix_world = Matrix.Translation(JAW) @ Matrix.Scale(ZOOM * max(grow, 1e-3), 4)
        goal = objects["Model"].matrix_world @ (Matrix.Rotation(math.radians(-24), 4, "Z") @ Vector((0, -0.092, -0.070)))
        for i in range(3):
            span(objects["Gaze%d" % i], eye(i), goal, 0, ramp(t, 1.1 + i * 0.35, 2.0 + i * 0.35))

    def shared(t):
        meet(t, ("model",))
        rest(-24 + 62 * ramp(t, 0.2, 2.3) - 58 * ramp(t, 3.0, 4.7), ramp(t, 2.0, 3.6))
        look((0.42, -1.12, 1.42), (0.30, -1.02, 1.36), (-0.02, 0.20, 1.17), (0.0, 0.20, 1.16), ease(t / 4.7), 35, 5.6, JAW - Vector((0, 0.15, 0)), V)

    def volume(t):
        meet(t, ("volume", "slices"))
        look((0.30, -1.32, 1.62), (0.10, -1.35, 1.56), (0.12, 0.30, 1.22), (0.12, 0.30, 1.22), ease(t / 4.7), 34, 6.3, JAW, V)
        pick = min(int(ramp(t, 0.4, 4.2) * len(CUTS)), len(CUTS) - 1)
        for i in range(len(CUTS)):
            objects["Cut%02d" % i].hide_render = i != pick
        for i in range(3):
            steer("Slice%d" % i, 0.50, 0.285 - 0.285 * i, 1.50, -0.18)
            objects["Slice%d" % i].scale = (0.64,) * 3
            name = objects["SliceName%d" % i]
            name.location = cam.matrix_world @ Vector((0.27, 0.275 - 0.285 * i, -1.46))
            face(name, cam)
            name.scale = (0.75,) * 3

    def pages(t):
        page = 0 if t < 1.4 else 1 if t < 2.9 else 2
        who = (0, 2, 1)[page]
        meet(t, ("model", "pages", "voice", "page%d" % page), speaker=who)
        rest(-24)
        look((0.75, -1.95, 1.70), (0.45, -1.90, 1.66), (0.10, 0.45, 1.24), (0.10, 0.45, 1.24), ease(t / 4.5), 31, 5.6, JAW + Vector((0, 0.3, 0)), V)
        for i in range(3):
            objects["Page%d" % i].matrix_world = Matrix.Translation(V + Vector((0.18, 1.62, 1.80))) @ Matrix.Rotation(math.radians(6), 4, "Z")
            for item in objects["Page%d" % i].children_recursive:
                item.hide_render = i != page
            voice = objects["Voice%d" % i]
            for item in voice.children_recursive:
                item.hide_render = i != who
            voice.location = seat(i) @ Vector((0, -0.03, 1.775))
            face(voice, cam)
            for k in range(3):
                objects["VoiceArc%d_%d" % (i, k)].scale = (1 + 0.16 * math.sin(t * 9 - k * 1.1),) * 3
        text = objects["PageName"]
        text.data.body = "PAGE %d / 3" % (page + 1)
        text.location = V + Vector((0.18, 1.58, 1.46))
        face(text, cam)

    def backdrop(t):
        meet(0)
        look((1.15, -2.05, 1.70), (0, 0, 0), (-0.10, 0.45, 1.05), (0, 0, 0), 0, 30, 5.6, JAW, V)

    def finale(t):
        show(("real",))
        look((0.95, -1.05, 1.25), (1.65, -2.05, 1.62), (0.05, 0.10, 0.86), (-0.15, 0.50, 0.92), ease(t / 6), 30, 4.0, (0.0, 0.0, DESK + 0.05))

    return {"01-room": (0, 4.9, lab, 4.2), "02-sheet": (4.9, 9.4, sheet, 3.0), "03-pointing": (9.4, 13.9, pointing, 3.4),
            "04-arrive": (13.9, 18.6, arrive, 3.2), "05-roles": (18.6, 23.3, roles, 4.0), "06-together": (23.3, 28.0, together, 3.6),
            "07-shared": (28.0, 32.7, shared, 3.6), "08-volume": (32.7, 37.4, volume, 2.6), "09-pages": (37.4, 41.9, pages, 2.2),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.2)}


run(WORK, build, film_shots)
