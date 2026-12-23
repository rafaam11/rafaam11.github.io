"""Surgical navigation film: phantom experiment in a theatre-like lab.

blender -b -P films/surgical-navigation.py -- build
blender -b -P films/surgical-navigation.py -- stills [engine] [shot ...]
blender -b -P films/surgical-navigation.py -- screens
blender -b -P films/surgical-navigation.py -- frames <folder> <percent> <samples> <step> [shot ...]
"""
import math
import os
import sys
import time

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))

import bpy
import numpy as np
from mathutils import Matrix, Vector

from lib import slices
from lib.core import *
from lib.equipment import *
from lib.motion import *
from lib.people import arm, grip, hand, headset, key_pose, palm_frame, person, settle, touch, turn

ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
ASSETS = ROOT + "/assets/"
WORK = ROOT + "/work/surgical-navigation/"
SKULL = Matrix.Translation((0, 0, 1.062)) @ Matrix.Rotation(math.radians(-90), 4, "X")
TRACKER = Vector((0.30, -2.05, 1.72))
HOLO_SKULL = Matrix.Translation((-0.34, 0.27, 1.30)) @ Matrix.Rotation(math.radians(62), 4, "Z") @ Matrix.Rotation(math.radians(-12), 4, "X")
LANDMARKS = [(0.030, -0.060), (-0.030, -0.060), (0.0, -0.025), (0.043, 0.012), (-0.043, 0.012)]

T0 = time.time()


def tick(label):
    print("TICK %-12s %.1f" % (label, time.time() - T0), flush=True)


def tag(obj, layer):
    """Mark an object and its children as an overlay that only some shots show."""
    for item in (obj, *obj.children_recursive):
        item["layer"] = layer
    return obj


def show(layers, hidden=()):
    """Hide by name prefix, including everything parented below. "FirstPerson" keeps only hands and sleeves."""
    body = bpy.data.objects["OperatorBody"]
    first = "FirstPerson" in hidden
    body.modifiers["Shown"].vertex_group = "HandsOnly" if first else "Shown"
    for obj in bpy.data.objects:
        line = [obj]
        while line[-1].parent:
            line.append(line[-1].parent)
        if "layer" in obj:
            obj.hide_render = obj["layer"] not in layers
        elif not obj.name.endswith("Collider"):
            obj.hide_render = any(o.name.startswith(h) for o in line for h in hidden)
            if first and any(o.name == "OperatorRig" for o in line):
                obj.hide_render = obj.name not in ("OperatorBody", "OperatorGown")


def drop(x, y, objects):
    """Highest point of the phantom under (x, y)."""
    best = None
    for obj in objects:
        inverse = obj.matrix_world.inverted()
        ok, loc, normal, _ = obj.ray_cast(inverse @ Vector((x, y, 2)), inverse.to_3x3() @ Vector((0, 0, -1)))
        if ok:
            loc = obj.matrix_world @ loc
            if best is None or loc.z > best.z:
                best = loc
    return best


def section_views(skull, tip, depth):
    """Tinted sections through the tool tip; the coronal plane lies `depth` below the surface."""
    local = SKULL.inverted() @ tip
    size = 0.245
    images = slices.sections(skull, local + Vector((0, depth, 0)), size)
    mid_z = -0.018
    marks = {"axial": (0.5 + local.x / size, 0.5 - local.y / size),
             "coronal": (0.5 + local.x / size, 0.5 + (local.z - mid_z) / size),
             "sagittal": (0.5 - local.y / size, 0.5 + (local.z - mid_z) / size)}
    return {k: slices.tint(v, marks[k]) for k, v in images.items()}


def preview_scene(skull):
    """Separate scene for the 3D view on the workstation."""
    scene = bpy.data.scenes.new("Preview")
    yellow = material("PreviewYellow", (0.75, 0.62, 0.06), 0.45)
    for part in skull:
        copy = part.copy()
        copy.data = part.data.copy()
        copy.data.materials.clear()
        copy.data.materials.append(yellow)
        copy.matrix_world = Matrix()
        scene.collection.objects.link(copy)
    cam = bpy.data.objects.new("PreviewCam", bpy.data.cameras.new("PreviewCam"))
    cam.data.lens = 60
    aim(cam, (-0.42, -0.60, 0.10), (0, 0, -0.02))
    scene.collection.objects.link(cam)
    sun = bpy.data.objects.new("PreviewSun", bpy.data.lights.new("PreviewSun", "SUN"))
    sun.data.energy = 3
    aim(sun, (-0.2, -1, 1), (0, 0, 0))
    scene.collection.objects.link(sun)
    scene.world = bpy.data.worlds.new("PreviewWorld")
    scene.world.use_nodes = True
    next(n for n in scene.world.node_tree.nodes if n.type == "BACKGROUND").inputs[0].default_value = (0.24, 0.24, 0.55, 1)
    scene.camera = cam
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = 640, 360
    return scene


def navigation_screen(scene, views, path):
    """Compose the four-view workstation image."""
    scene.render.filepath = WORK + "view3d.png"
    bpy.ops.render.render(write_still=True, scene=scene.name)
    image = bpy.data.images.load(WORK + "view3d.png")
    view = np.array(image.pixels[:], np.float32).reshape(360, 640, 4)[..., :3]
    bpy.data.images.remove(image)
    canvas = np.full((720, 1280, 3), 0.055, np.float32)
    canvas[362:718, 642:1278] = view[2:358, 2:638]
    for key, (r, c) in {"axial": (360, 0), "coronal": (0, 0), "sagittal": (0, 640)}.items():
        canvas[r + 2:r + 358, c + 142:c + 498] = views[key][2:358, 2:358]
    for (r, c), tone in zip(((360, 0), (0, 0), (0, 640)), ((0.85, 0.22, 0.18), (0.30, 0.72, 0.30), (0.88, 0.74, 0.20))):
        canvas[r + 344:r + 357, c + 3:c + 637] = np.array(tone) * 0.75
    canvas[358:362, :] = 0.35
    canvas[:, 638:642] = 0.35
    return slices.save("Navigation", canvas, path)


def build():
    reset()
    os.makedirs(WORK, exist_ok=True)
    mats = palette()
    world(ASSETS + "hdri/hospital_room.hdr", 0.18)
    room()
    cabinet((3.36, 0.9, 0), math.radians(-90))
    cabinet((3.36, -0.75, 0), math.radians(-90))
    instrument_table((1.45, -1.25, 0), math.radians(12))
    frosted_window((-0.9, 3.19, 1.62))
    door((1.85, 3.19, 0))
    frosted_window((-3.59, 0.55, 1.62), math.radians(90))
    door((-3.59, -1.75, 0), math.radians(90))
    frosted_window((0.2, -3.19, 1.62), math.radians(180), 3.0)
    tick("room")

    # Phantom on a covered bench.
    bone = material("Phantom", (0.80, 0.77, 0.70), 0.52, sss=0.08, bump=(140, 0.10), rough_noise=0.08)
    skull = append(ASSETS + "skull.blend", ["Cranium", "Mandible", "TeethUpper", "TeethLower"])
    for part in skull:
        part.data.materials.clear()
        part.data.materials.append(bone)
        part.matrix_world = SKULL
    box("BenchTop", (0.62, 1.80, 0.07), (0, -0.60, 0.865), mats["white"], round_=0.012)
    box("BenchColumn", (0.34, 0.62, 0.70), (0, -0.60, 0.48), mats["white"], round_=0.03)
    box("BenchFoot", (0.56, 1.10, 0.13), (0, -0.60, 0.065), mats["grey"], round_=0.03)
    block = box("SkullRest", (0.17, 0.20, 0.052), (0, 0.0, 0.928), mats["black"], round_=0.015)
    top = box("ClothTable", (0.66, 1.84, 0.075), (0, -0.60, 0.8655), round_=0.02)
    top.hide_render = True
    proxy = skull[0].copy()
    proxy.data = skull[0].data.copy()
    proxy.name = "ClothSkull"
    link(proxy)
    lighter = proxy.modifiers.new("Decimate", "DECIMATE")
    lighter.ratio = 0.02
    proxy.data = bpy.data.meshes.new_from_object(proxy.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    proxy.modifiers.clear()
    proxy.matrix_world = SKULL
    blue = material("DrapeBlue", (0.022, 0.13, 0.46), 0.90, sheen=0.4, bump=(1100, 0.25))
    green = material("DrapeGreen", (0.012, 0.19, 0.105), 0.92, sheen=0.4, bump=(1100, 0.25))
    under = draped_cloth("DrapeB", (1.15, 2.25), (0, -0.60, 0.93), [top], blue, 90, 45)
    # Rolled towels around the head carry the fenestrated drape, so only the face shows in its opening.
    roll = tube("ClothRoll", [(0.135 * math.cos(a), -0.015 + 0.185 * math.sin(a), 1.035 + 0.010 * math.sin(a * 2 + 1)) for a in np.linspace(0, math.tau, 13)], 0.056)
    roll.hide_render = True
    ring = link(bpy.data.objects.new("ClothRing", bpy.data.meshes.new_from_object(roll.evaluated_get(bpy.context.evaluated_depsgraph_get()))))
    raised = box("ClothTable2", (0.70, 1.88, 0.075), (0, -0.60, 0.8755), round_=0.02)
    over = draped_cloth("DrapeG", (1.10, 1.12), (0.0, -0.03, 1.20), [raised, ring, proxy], green, 130, 60, ((0, 0.005), (0.066, 0.106)))
    bpy.context.view_layer.update()
    lay_over(over, under)
    # A cushion closes the gap between the head and the edge of the opening.
    pad = sphere("HeadPad", 1.0, (0, 0.02, 1.025), green)
    pad.scale = (0.125, 0.185, 0.066)
    for helper in (proxy, top, roll, ring, raised):
        bpy.data.objects.remove(helper)
    tick("drapes")

    # Tracked objects.
    bpy.context.view_layer.update()
    tip = drop(0.030, -0.040, skull)
    fore = drop(-0.030, 0.060, skull)
    ref = reference()
    ref.location = fore
    ref.rotation_euler = (math.radians(-10), math.radians(-14), 0)
    next(c for c in ref.children if c.name.startswith("RefBodyRoot")).rotation_euler = (math.radians(52), 0, math.radians(10))
    tool = pointer()
    shaft = Vector((0.50, 0.16, 0.80)).normalized()
    side = Vector((0.1, -1, 0.15))
    side = (side - shaft * side.dot(shaft)).normalized()
    pose = Matrix((side.cross(shaft), side, shaft)).transposed().to_4x4()
    tool.matrix_world = Matrix.Translation(tip) @ pose
    tracker(TRACKER, (0, 0, 1.18))
    bpy.context.view_layer.update()

    views = section_views(skull, tip, 0.012)
    for key, view in views.items():
        slices.save("Slice-" + key, view, WORK + "slice-%s.png" % key)
    preview = preview_scene(skull)
    screen_path = navigation_screen(preview, views, WORK + "screen.png")
    bpy.data.scenes.remove(preview)
    monitor_cart((-0.10, 1.42, 0), math.radians(-28), screen("NavigationScreen", screen_path, 1.5))
    lamp = (-0.35, 0.35, 2.18)
    theatre_light(lamp, (0, 0, 1.1), 26)
    light_arm((0.7, 1.3, 3.0), lamp)
    tick("equipment")

    operator(tip, shaft)
    overlays(skull, tip, shaft, ref, tool)
    configure("BLENDER_EEVEE")
    bpy.context.scene.frame_set(26)
    show((), ())
    bake_light((-0.12, 0, 1.5), (3.6, 3.3, 1.6))
    tick("light")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)
    tick("saved")


def operator(tip, shaft):
    parts = person("Operator", height=0.62)
    headset(parts)
    rig = parts["rig"]
    rig.location = (0.60, -0.02, 0)
    rig.rotation_euler = (0, 0, math.radians(-90))
    bpy.context.view_layer.update()
    key_pose(rig, 1)
    turn(rig, "spine04", 5, (1, 0, 0))
    turn(rig, "spine02", 5, (1, 0, 0))
    turn(rig, "neck01", 10, (1, 0, 0))
    turn(rig, "head", 16, (1, 0, 0))
    # Place the index knuckle beside the handle, then let each finger reach its own contact point.
    hold = tip + shaft * 0.165
    fingers = Vector((-0.86, -0.36, 0.28)).normalized()
    palm = Vector((0.34, -0.86, -0.04))
    palm = (palm - fingers * palm.dot(fingers)).normalized()
    knuckle = hold + shaft * 0.012 - fingers * 0.050 - palm * 0.044
    wrist = hold + Vector((0.13, 0.08, 0.06))
    for _ in range(5):
        arm(rig, "R", wrist, (0.25, 0.75, -0.75))
        hand(rig, "R", fingers, palm)
        wrist += knuckle - rig.matrix_world @ rig.pose.bones["finger2-1.R"].head
    out = (fingers - shaft * fingers.dot(shaft)).normalized()
    contacts = {1: hold - out * 0.0155, 2: hold + shaft * 0.010 + out * 0.0150, 3: hold - shaft * 0.010 + out * 0.0150,
                4: hold - shaft * 0.030 + out * 0.0150, 5: hold - shaft * 0.046 + out * 0.012 - palm * 0.004}
    for finger, spot in contacts.items():
        print("FINGER %d miss %.1f mm" % (finger, touch(rig, "R", finger, spot) * 1000), flush=True)
    arm(rig, "L", (0.27, -0.30, 1.03), (0.35, -0.75, -0.6))
    hand(rig, "L", (-0.85, 0.40, -0.22), (0, 0, -1))
    grip(rig, "L", [(16, 16, 10), (18, 20, 12), (20, 22, 12), (24, 24, 14)])
    key_pose(rig, 26)
    settle(parts, 44)
    tick("operator")


def overlays(skull, tip, shaft, ref, tool):
    """Graphics that explain the system: sight lines, registration and holograms."""
    beam = glow("Beam", (1.0, 0.12, 0.06), 1.3, 0.35)
    balls = [o for o in (*ref.children_recursive, *tool.children_recursive) if "Ball" in o.name]
    aim_dir = (Vector((0, 0, 1.18)) - TRACKER).normalized()
    across = aim_dir.cross(Vector((0, 0, 1))).normalized()
    for ball in balls:
        goal = ball.matrix_world.translation
        for x in (-0.225, 0.225):
            tag(rod("Beam", TRACKER + across * x + aim_dir * 0.06, goal, 0.0009, beam), "beams")
        halo = sphere("Halo", 0.0095, goal, glow("Halo", (1.0, 0.25, 0.12), 2.5, 0.55, rim=True))
        tag(halo, "beams")
    tag(axes("AxisTracker", 0.16, loc=TRACKER + aim_dir * 0.10), "axes")
    tag(axes("AxisRef", 0.055, loc=ref.matrix_world @ Vector((0, 0, 0.088)), rot=ref.rotation_euler), "axes")
    tag(axes("AxisSkull", 0.075, loc=SKULL @ Vector((0.0, -0.10, 0.02))), "axes")

    # Image model floating above the phantom, joined to it by landmark pairs.
    lift = Vector((0.21, -0.17, 0.17))
    ghost = material("ImageModel", (0.10, 0.42, 0.85), 0.35, emit=(0.05, 0.30, 0.75), emit_strength=0.35)
    holo = material("HoloSkull", (0.85, 0.84, 0.78), 0.5, emit=(0.85, 0.88, 0.85), emit_strength=0.22)
    pair = glow("Pair", (1.0, 0.72, 0.10), 2.6)
    for part in skull:
        for mat, layer, matrix in ((ghost, "registration", Matrix.Translation(lift) @ SKULL), (holo, "holo", HOLO_SKULL)):
            copy = part.copy()
            copy.data = part.data.copy()
            copy.data.materials.clear()
            copy.data.materials.append(mat)
            copy.name = layer + part.name
            link(copy)
            copy.matrix_world = matrix
            tag(copy, layer)
    for x, y in LANDMARKS:
        spot = drop(x, y, skull)
        tag(sphere("MarkA", 0.0042, spot, pair), "registration")
        tag(sphere("MarkB", 0.0042, spot + lift, pair), "registration")
        tag(rod("MarkLine", spot, spot + lift, 0.0007, pair), "registration")

    # Hologram panel with three sections, and the tool line inside the holographic skull.
    eye = Vector((0.34, 0.02, 1.60))
    centre = Vector((-0.52, -0.24, 1.285))
    facing = (centre - eye).to_track_quat("Y", "Z").to_euler()
    board = empty("Board", centre, facing)
    navy = glow("BoardNavy", (0.035, 0.045, 0.30), 0.9, 0.80)
    edge = glow("BoardEdge", (0.45, 0.65, 1.0), 1.6, 0.9)
    plane("BoardBack", 0.66, 0.27, navy, parent=board)
    for sx, sz, x, z in ((0.66, 0.002, 0, 0.135), (0.66, 0.002, 0, -0.135), (0.002, 0.27, 0.33, 0), (0.002, 0.27, -0.33, 0)):
        plane("BoardLine", sx, sz, edge, (x, -0.002, z), parent=board)
    for i, key in enumerate(("axial", "coronal", "sagittal")):
        x = (i - 1) * 0.212
        plane("BoardSlice", 0.200, 0.200, screen("Board-" + key, WORK + "slice-%s.png" % key, 0.95), (x, -0.004, -0.018), parent=board)
        curve = bpy.data.curves.new("BoardText", "FONT")
        curve.body = key.capitalize()
        curve.size = 0.020
        curve.align_x = "CENTER"
        label = link(bpy.data.objects.new("BoardText", curve), board, glow("BoardWhite", (0.9, 0.95, 1), 1.3, 1.0))
        label.location = (x, -0.005, 0.100)
        label.rotation_euler = (math.pi / 2, 0, 0)
    tag(board, "holo")
    bpy.context.view_layer.update()
    move = HOLO_SKULL @ SKULL.inverted()
    line = glow("ToolLine", (0.15, 1.0, 0.30), 1.8, 0.95)
    tag(rod("HoloTool", move @ tip, move @ (tip + shaft * 0.20), 0.0016, line), "holo")
    tag(sphere("HoloTip", 0.005, move @ tip, line), "holo")
    tag(sphere("TipHalo", 0.0055, tip, glow("TipHalo", (0.15, 1.0, 0.30), 1.6, 0.6, rim=True)), "tip")


SHOTS = {
    # name: (camera, target, lens, f-stop, layers, hidden)
    "1-room": ((-2.45, -1.75, 1.72), (0.18, 0.02, 1.13), 31, 5.6, (), ()),
    "2-screens": ((-0.92, 0.22, 1.50), (-0.02, 1.25, 1.36), 40, 2.8, (), ()),
    "3-tracking": ((-1.80, 0.45, 1.78), (0.15, -0.95, 1.24), 26, 8.0, ("beams",), ()),
    "4-registration": ((-0.72, -0.80, 1.62), (0.10, -0.06, 1.23), 42, 16.0, ("registration", "axes"), ("Pointer", "Operator", "Headset")),
    "5-tool": ((-0.34, -0.42, 1.42), (0.055, -0.01, 1.21), 45, 5.6, ("tip",), ()),
    "6-hologram": ((0.40, 0.03, 1.60), (-0.26, -0.02, 1.17), 21, 8.0, ("holo", "tip"),
                   ("FirstPerson",)),
}


def stills(engine, names):
    bpy.ops.wm.open_mainfile(filepath=WORK + "set.blend")
    samples = {"BLENDER_EEVEE": 48, "CYCLES": 96}[engine]
    configure(engine, samples=samples)
    bpy.context.scene.frame_set(26)
    for name, (loc, target, lens, fstop, layers, hidden) in SHOTS.items():
        if names and name[0] not in names:
            continue
        show(layers, hidden)
        cam = camera("Cam" + name, loc, target, lens, fstop)
        start = time.time()
        still(WORK + "stills/%s-%s.png" % (name, engine[-6:].lower()), cam)
        print("TICK %s %s %.1f" % (engine, name, time.time() - start), flush=True)


# ---------------------------------------------------------------- animation

STEPS = 48  # positions of the tool along its path, each with its own screen images
SKULL_PARTS = ("Cranium", "Mandible", "TeethUpper", "TeethLower")


def tool_path(skull):
    """Smooth line over the cheekbone that the tool tip follows, sampled at STEPS points."""
    ys = np.linspace(-0.058, -0.022, STEPS)
    zs = [drop(-0.048, y, skull).z for y in ys]
    fit = np.polyval(np.polyfit(ys, zs, 3), ys)
    print("PATH fit error %.2f mm" % (np.abs(fit - zs).max() * 1000), flush=True)
    return [Vector((-0.048, y, z + 0.0004)) for y, z in zip(ys, fit)]


def screens():
    """Render the workstation and hologram images for every tool position."""
    bpy.ops.wm.open_mainfile(filepath=WORK + "set.blend")
    bpy.context.view_layer.update()
    skull = [bpy.data.objects[n] for n in SKULL_PARTS]
    shaft = (bpy.data.objects["Pointer"].matrix_world.to_3x3() @ Vector((0, 0, 1))).normalized()
    os.makedirs(WORK + "screens", exist_ok=True)
    scene = preview_scene(skull)
    line = rod("PreviewTool", (0, 0, 0), (0, 0, 0.16), 0.0032, glow("PreviewLine", (0.10, 1.0, 0.25), 1.6))
    bpy.context.scene.collection.objects.unlink(line)
    scene.collection.objects.link(line)
    inverse = SKULL.inverted()
    for i, tip in enumerate(tool_path(skull)):
        views = section_views(skull, tip, 0.006)
        for key, view in views.items():
            slices.save("Slice", view, WORK + "screens/%s-%02d.png" % (key, i))
        span(line, inverse @ tip, inverse @ (tip + shaft * 0.16))
        navigation_screen(scene, views, WORK + "screens/screen-%02d.png" % i)
    tick("screens")


class Stage:
    """The saved set plus everything that moves. `operate` poses tool, operator and screens together."""

    def __init__(self):
        bpy.ops.wm.open_mainfile(filepath=WORK + "set.blend")
        scene = bpy.context.scene
        scene.frame_set(26)
        bpy.context.view_layer.update()
        obj = bpy.data.objects
        self.path = tool_path([obj[n] for n in SKULL_PARTS])
        self.tool, self.rig = obj["Pointer"], obj["OperatorRig"]
        self.rest = self.tool.matrix_world.copy()
        self.tip = self.rest.translation.copy()
        self.shaft = (self.rest.to_3x3() @ Vector((0, 0, 1))).normalized()
        # The baked pose becomes the base of every frame.
        self.basis = {b.name: b.matrix_basis.copy() for b in self.rig.pose.bones}
        self.rig.animation_data_clear()
        self.hands = {}
        for side in "LR":
            frame = self.rig.matrix_world.to_3x3() @ palm_frame(self.rig, side)
            wrist = self.rig.matrix_world @ self.rig.pose.bones["wrist." + side].head
            self.hands[side] = (wrist, frame.col[0].copy(), frame.col[2].copy())
        self.cam = camera("FilmCam", (0, -2, 1.5), (0, 0, 1.2), 35, 5.6)

        self.balls = [o for o in (*obj["Reference"].children_recursive, *self.tool.children_recursive) if "Ball" in o.name]
        self.beams, self.halos = by_name("Beam"), by_name("Halo")
        direction = (Vector((0, 0, 1.18)) - TRACKER).normalized()
        across = direction.cross(Vector((0, 0, 1))).normalized()
        self.eyes = [TRACKER + across * x + direction * 0.06 for x in (-0.225, 0.225)]
        self.marks = [(a, b, line, a.location.copy(), b.location.copy()) for a, b, line in
                      zip(by_name("MarkA"), by_name("MarkB"), by_name("MarkLine"))]
        self.lift = self.marks[0][4] - self.marks[0][3]
        self.ghosts = [obj["registration" + n] for n in SKULL_PARTS]
        for ghost in self.ghosts:
            # Slightly larger than the phantom, so the merged surfaces do not flicker.
            puff = ghost.modifiers.new("Puff", "DISPLACE")
            puff.strength, puff.mid_level = 0.0012, 0
        self.ghost_bsdf = next(n for n in bpy.data.materials["ImageModel"].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
        self.holo = [(o, o.matrix_world.copy()) for o in (obj["HoloTool"], obj["HoloTip"])]
        self.holo_skull = [obj["holo" + n] for n in SKULL_PARTS]
        self.board = obj["Board"]
        self.images = {"screen": self._image("NavigationScreen")}
        for key in ("axial", "coronal", "sagittal"):
            self.images[key] = self._image("Board-" + key)
        self._chain()

    @staticmethod
    def _image(name):
        return next(n for n in bpy.data.materials[name].node_tree.nodes if n.type == "TEX_IMAGE")

    def _chain(self):
        """Coordinate axes and links for the disconnected and the connected state."""
        self.nodes = {}
        for key, text, size in (("image", "IMAGE", 0.13), ("patient", "PATIENT", 0.085), ("marker", "MARKER", 0.085),
                                ("tool", "TOOL", 0.085), ("tracker", "TRACKER", 0.17)):
            root = tag(axes("Node-" + key, size), "chain")
            text = tag(label("NodeLabel-" + key, text, size * 0.36), "chain")
            tag(text.children[0], "chain")
            self.nodes[key] = (root, text, size)
        solid, broken = glow("LinkSolid", (0.20, 1.0, 0.55), 2.2), glow("LinkBroken", (1.0, 0.45, 0.08), 2.0)
        self.links = {}
        for a, b in (("image", "patient"), ("patient", "marker"), ("marker", "tool"), ("tracker", "patient")):
            line = tag(rod("Link", (0, 0, 0), (0, 0, 1), 0.0016, solid), "chain")
            pulse = tag(sphere("LinkPulse", 0.0075, (0, 0, 0), solid), "chain")
            dashes = [tag(rod("Dash", (0, 0, 0), (0, 0, 1), 0.0034, broken), "chain") for _ in range(18)]
            self.links[a, b] = (line, pulse, dashes)

    # -------------------------------------------------------------- poses

    def operate(self, t, s=0.35, look=(0, 0), sway=1.0):
        """Place the tool at path position `s` (0-1) and let the operator follow it."""
        place = max(0, min(1, s)) * (STEPS - 1)
        low = min(int(place), STEPS - 2)
        goal = self.path[low].lerp(self.path[low + 1], place - low)
        tilt = (Matrix.Rotation(math.radians(2.2 * sway * math.sin(t * 1.15)), 4, "Y")
                @ Matrix.Rotation(math.radians(1.6 * sway * math.sin(t * 0.83 + 1)), 4, "X"))
        move = Matrix.Translation(goal) @ tilt @ Matrix.Translation(-self.tip)
        self.tool.matrix_world = move @ self.rest
        for name, basis in self.basis.items():
            self.rig.pose.bones[name].matrix_basis = basis
        bpy.context.view_layer.update()
        turn(self.rig, "spine02", 0.35 * math.sin(t * 1.5), (1, 0, 0))
        turn(self.rig, "head", look[0] + 0.6 * math.sin(t * 0.7), (0, 0, 1))
        turn(self.rig, "head", look[1] + 0.5 * math.sin(t * 0.9 + 2), (1, 0, 0))
        wrist, fingers, palm = self.hands["R"]
        spin = move.to_3x3()
        arm(self.rig, "R", move @ wrist, (0.25, 0.75, -0.75))
        hand(self.rig, "R", spin @ fingers, spin @ palm)
        wrist, fingers, palm = self.hands["L"]
        arm(self.rig, "L", wrist, (0.35, -0.75, -0.6))
        hand(self.rig, "L", fingers, palm)
        index = round(place)
        for key, node in self.images.items():
            node.image = bpy.data.images.load(WORK + "screens/%s-%02d.png" % (key, index), check_existing=True)
        bpy.data.objects["TipHalo"].location = goal
        carry = HOLO_SKULL @ SKULL.inverted()
        for item, rest in self.holo:
            item.matrix_world = carry @ move @ carry.inverted() @ rest
        bpy.context.view_layer.update()

    def track(self, t, begin=0.5, every=0.28):
        """Sight lines reach the markers one after another."""
        for i, ball in enumerate(self.balls):
            goal = ball.matrix_world.translation
            f = ramp(t, begin + i * every, begin + i * every + 0.45)
            for eye, beam in zip(self.eyes, self.beams[i * 2:i * 2 + 2]):
                span(beam, eye, goal, 0, f, 1.8)
            halo = self.halos[i]
            halo.location = goal
            since = t - begin - i * every - 0.45
            halo.scale = (Vector((1, 1, 1)) * (1 + 1.3 * math.exp(-since * 5))) if since > 0 else (0, 0, 0)

    def chain(self, t, joined, links, spots, scatter=1.0, big=1.0):
        """Axes with links. `joined` maps time to 0-1 alignment; `links` lists (pair, start time)."""
        f = joined(t)
        for i, (key, (root, text, size)) in enumerate(self.nodes.items()):
            visible = key in spots
            root.scale = text.scale = (big, big, big) if visible else (0, 0, 0)
            if not visible:
                continue
            drift = Vector((math.sin(t * 0.9 + i * 2.1), math.cos(t * 0.7 + i * 1.3), math.sin(t * 0.8 + i)))
            root.location = Vector(spots[key]) + drift * 0.012 * (1 - f) * scatter
            wild = Vector((0.9 * math.sin(i * 2.4 + 1), 0.8 * math.cos(i * 1.7), 1.5 * math.sin(i * 3.1))) * scatter
            root.rotation_euler = (wild + drift * 0.18) * (1 - f)
            text.location = root.location - Vector((0, 0, size * 0.75 * big))
            face(text, self.cam)
        wanted = dict(links)
        for pair, (line, pulse, dashes) in self.links.items():
            for item in (line, pulse, *dashes):
                item.scale = (0, 0, 0)
            if pair not in wanted:
                continue
            a, b = (self.nodes[k][0].location.copy() for k in pair)
            grown = ramp(t, wanted[pair], wanted[pair] + 0.7)
            if grown > 0:
                span(line, a, b, 0, grown, 1.5)
                run = (t - wanted[pair] - 0.7) / 1.1
                if run > 0:
                    pulse.location = a.lerp(b, ease(run % 1.0) if run < 3 else 1)
                    pulse.scale = (1, 1, 1)
            else:
                # Dashes from both ends that never meet.
                reach = 0.30 + 0.06 * math.sin(t * 2.2 + len(pair[0]))
                for i, dash in enumerate(dashes):
                    half = i % 9
                    p = (half + (t * 0.9) % 1.0) / 9 * reach
                    q = min(reach, p + reach / 18)
                    if q > p:
                        span(dash, *((a, b) if i < 9 else (b, a)), p, q)

    def register(self, t, appear=None, merge=0.0):
        """Landmark pairs appear at the times in `appear`; `merge` moves the image model onto the phantom."""
        gap = self.lift * (1 - merge)
        for ghost in self.ghosts:
            ghost.matrix_world = Matrix.Translation(gap) @ SKULL
        for i, (a, b, line, spot, _) in enumerate(self.marks):
            begin = appear + i * 0.55 if appear is not None else -9
            pop = lambda start: 0 if t <= start else 1 + 0.9 * math.exp(-(t - start) * 6)
            a.scale = Vector((1, 1, 1)) * pop(begin)
            b.location = spot + gap
            b.scale = Vector((1, 1, 1)) * pop(begin + 0.45)
            span(line, spot, spot + gap, 0, ramp(t, begin + 0.05, begin + 0.5) if merge < 0.999 else 0)

    def tint_model(self, f):
        """Image model turns from blue to a translucent green once it is registered."""
        node = self.ghost_bsdf
        node.inputs["Base Color"].default_value = (*mix((0.10, 0.42, 0.85), (0.10, 0.75, 0.32), f), 1)
        node.inputs["Emission Color"].default_value = (*mix((0.05, 0.30, 0.75), (0.05, 0.75, 0.25), f), 1)
        node.inputs["Alpha"].default_value = 1 - 0.40 * f


def film_shots(stage):
    """Name: (start, end, pose). Cuts sit in the gaps between the subtitles."""
    cam, phantom = stage.cam, Vector((0.06, -0.02, 1.18))
    screen_centre = Vector((-0.094, 1.43, 1.403))

    def room(t):
        show((), ("Tracker",))  # only a tripod leg would cross the corner of this frame
        stage.operate(t)
        f = t / 4.9
        shoot(cam, mix((-2.78, -2.06, 1.80), (-2.34, -1.64, 1.70), f), mix((0.16, 0.05, 1.12), (0.18, 0.02, 1.13), f), 31, 5.6)

    def apart(t):
        show(())
        stage.operate(t + 5)
        f = ramp(t, 1.7, 3.3)
        loc = mix((-0.94, 0.20, 1.50), (-0.90, 0.10, 1.52), t / 4.5)
        shoot(cam, loc, mix(screen_centre + Vector((0.06, 0, -0.04)), phantom + Vector((0.10, 0, 0.06)), f), 38, 4.0)

    def broken(t):
        show(("chain",))
        stage.operate(t + 9)
        spots = {"image": (-0.08, 1.40, 1.80), "patient": (-0.16, 0.0, 1.36), "tracker": TRACKER + Vector((0, 0, 0.34))}
        shoot(cam, mix((-3.02, -0.50, 1.92), (-2.95, -0.47, 1.90), t / 4.5), (0, -0.33, 1.34), 24, 11)
        stage.chain(t, lambda _: 0, [(("image", "patient"), 99), (("tracker", "patient"), 99)], spots, 1.0, 1.7)

    def tracking(t):
        show(("beams",))
        stage.operate(t + 14, 0.35 + 0.25 * math.sin(max(0, t - 2.9) * 1.6), sway=2.0)
        stage.track(t)
        shoot(cam, mix((-1.95, 0.62, 1.86), (-1.66, 0.36, 1.74), t / 4.7), mix((0.16, -1.00, 1.27), (0.14, -0.88, 1.24), t / 4.7), 26, 8)

    def chained(t):
        show(("chain",))
        stage.operate(t + 19, sway=0.6)
        array = bpy.data.objects["PointerArray"].matrix_world.translation
        spots = {"image": (-0.08, 1.38, 1.76), "patient": (0.0, -0.06, 1.23), "marker": (-0.12, 0.20, 1.52),
                 "tool": array + Vector((0.0, 0, 0.10))}
        shoot(cam, mix((-1.58, -1.16, 1.70), (-1.42, -0.98, 1.66), t / 4.7), mix((0.02, 0.42, 1.36), (0.02, 0.38, 1.36), t / 4.7), 33, 8)
        stage.chain(t, lambda x: ramp(x, 0.4, 1.5),
                    [(("image", "patient"), 1.4), (("patient", "marker"), 2.0), (("marker", "tool"), 2.6)], spots, 0.8)

    def pairs(t):
        show(("registration", "axes"), ("Pointer", "Operator", "Headset"))
        stage.operate(t)
        stage.tint_model(0)
        stage.register(t, 0.5)
        shoot(cam, mix((-0.78, -0.72, 1.60), (-0.72, -0.80, 1.62), t / 4.7), (0.10, -0.06, 1.23), 42, 16)

    def merged(t):
        show(("registration",), ("Pointer", "Operator", "Headset"))
        stage.operate(t)
        f = ramp(t, 0.35, 2.3)
        stage.register(t, None, f)
        stage.tint_model(ramp(t, 2.2, 2.9))
        shoot(cam, mix((-0.72, -0.80, 1.62), (-0.52, -0.62, 1.50), ease(t / 4.7)), mix((0.10, -0.06, 1.23), (0.0, -0.01, 1.14), ease(t / 4.7)), 42, 16)

    def contact(t):
        show(("tip",))
        stage.operate(t + 30, ramp(t, 0.2, 4.4))
        shoot(cam, mix((-0.44, -0.44, 1.36), (-0.42, -0.37, 1.35), t / 2.3), (0.0, -0.02, 1.205), 42, 8, stage.tool.location)

    def monitor(t):
        show(("tip",))
        stage.operate(t + 32.3, ramp(t + 2.3, 0.2, 4.4))
        shoot(cam, mix((-0.62, 0.52, 1.47), (-0.58, 0.60, 1.46), t / 2.4), screen_centre, 38, 5.6)

    def hologram(t):
        show(("holo", "tip"), ("FirstPerson",))
        stage.operate(t + 37, 0.95 - 0.8 * ramp(t, 1.6, 4.3))
        grow, open_ = ramp(t, 0.2, 1.0), ramp(t, 0.6, 1.4)
        stage.board.scale = (open_, 1, open_) if open_ > 0 else (0, 0, 0)
        for part in stage.holo_skull:
            part.matrix_world = HOLO_SKULL @ Matrix.Scale(max(grow, 1e-4), 4)
        for item, _ in stage.holo:
            item.hide_render = grow < 1
        drift = Vector((0.010 * math.sin(t * 0.9), 0.012 * math.sin(t * 0.7 + 1), 0.006 * math.sin(t * 1.3)))
        shoot(cam, Vector((0.40, 0.03, 1.60)) + drift, mix((-0.22, -0.02, 1.13), (-0.27, -0.02, 1.18), ease(t / 2)) + drift * 0.5, 21, 8)

    def finale(t):
        show((), ("Tracker",))  # the pull-back ends beside the tripod, as in room()
        stage.operate(t + 54)
        f = t / 6
        shoot(cam, mix((-2.05, -1.62, 1.62), (-2.75, -2.25, 1.88), ease(f)), mix((0.12, 0.05, 1.18), (0.16, 0.02, 1.08), ease(f)), 30, 5.6)

    def backdrop(t):
        show(())
        stage.operate(t + 42)
        shoot(cam, (-2.10, -1.45, 1.66), (0.10, 0.25, 1.20), 35, 5.6)

    return {"01-room": (0, 4.9, room), "02-apart": (4.9, 9.4, apart), "03-broken": (9.4, 13.9, broken),
            "04-tracking": (13.9, 18.6, tracking), "05-chain": (18.6, 23.3, chained), "06-pairs": (23.3, 28.0, pairs),
            "07-merged": (28.0, 32.7, merged), "08-contact": (32.7, 35.0, contact), "09-monitor": (35.0, 37.4, monitor),
            "10-hologram": (37.4, 41.9, hologram), "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop), "12-finale": (54.0, 60.0, finale)}


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:]
    if args[0] == "build":
        build()
    elif args[0] == "screens":
        screens()
    elif args[0] == "frames":
        stage = Stage()
        render_frames(film_shots(stage), WORK + args[1], stage.cam, args[5:], int(args[2]), int(args[3]), int(args[4]))
    else:
        stills(args[1] if len(args) > 1 else "BLENDER_EEVEE", args[2:])
