"""Film 6: surface-guided respiratory tracking, on a silicone torso phantom in a sensor test room.

blender -b -P scripts/film/films/respiratory-surface-guidance.py -- build | stills ... | frames ... (see lib/film.py)
Sensors are synthetic shapes without brands. Color maps, clouds and waveforms are illustrations, not measured data.
No treatment equipment appears in this film.
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import bmesh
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

SLUG = "respiratory-surface-guidance"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../..")).replace("\\", "/")
ASSETS, WORK, PICTURES = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG, REPO + "/assets/projects/%s/%s-" % (SLUG, SLUG)

BENCH = 0.76
FLOOR = 0.932  # cut height of the torso in its own frame
# Torso frame -> room: facing +X along the rail, leaning back on a board.
BODY = Matrix.Translation((-1.72, 0, BENCH + 0.026)) @ Matrix.Rotation(math.pi / 2, 4, "Z") @ Matrix.Rotation(math.radians(-34), 4, "X") @ Matrix.Translation((0, -0.094, -FLOOR))
CHEST, BELLY = (0.0, 1.265), (0.0, 1.045)  # x and height of the two regions in the torso frame
FRONT = (BODY @ Vector((0, -0.12, 1.16))).x
NEAR, FAR = 0.5, 3.0
CYCLE = 3.1


def breath(t, lag=0.0):
    return (0.5 - 0.5 * math.cos((t - lag) / CYCLE * math.tau)) ** 1.35


def dots(name, points, radius, mat, parent=None):
    bm = bmesh.new()
    for p in points:
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=radius, matrix=Matrix.Translation(p))
    return from_bmesh(name, bm, mat, parent, True)


def eye(parent, x, z, y, radius, mats, ring=None):
    """Lens with a barrel, looking along -Y."""
    cylinder("LensBarrel", radius * 1.35, 0.008, (x, y - 0.003, z), ring or mats["black"], (math.pi / 2, 0, 0), parent, round_=0.001)
    glass = sphere("LensGlass", radius, (x, y - 0.006, z), mats["glass"], parent, 24)
    glass.scale = (1, 0.35, 1)


def sensors(parent, z):
    """Five depth sensors side by side, looking along -Y, standing on height z."""
    mats = palette()
    silver = material("Alu", (0.62, 0.64, 0.66), 0.34, 0.9)
    dark = material("SensorBlack", (0.018, 0.020, 0.023), 0.45, bump=(500, 0.05))
    amber = material("LensAmber", (0.55, 0.25, 0.02), 0.25, coat=0.5)
    green = material("LensGreen", (0.05, 0.30, 0.10), 0.20, coat=0.6)
    roots = []
    for i in range(5):
        roots.append(empty("Sensor%d" % i, ((i - 2) * 0.150, 0, z), parent=parent))
    # Stereo bar on a small tripod.
    a = roots[0]
    for k in range(3):
        w = k / 3 * math.tau + math.pi / 2
        rod("MiniLeg", (0, 0, 0.060), (0.036 * math.cos(w), 0.036 * math.sin(w), 0.004), 0.0042, silver, a)
    sphere("MiniBall", 0.009, (0, 0, 0.068), silver, a, 24)
    box("StereoBody", (0.124, 0.026, 0.030), (0, 0, 0.092), silver, parent=a, round_=0.012)
    box("StereoFace", (0.114, 0.003, 0.021), (0, -0.0135, 0.092), dark, parent=a, round_=0.001)
    for x, r in ((-0.044, 0.0052), (-0.014, 0.0052), (0.012, 0.0040), (0.043, 0.0052)):
        eye(a, x, 0.092, -0.014, r, mats)
    # Two time-of-flight cubes.
    for i, tone in ((1, green), (2, amber)):
        b = roots[i]
        box("CubeBody", (0.072, 0.078, 0.072), (0, 0, 0.038), dark, parent=b, round_=0.005)
        eye(b, 0, 0.038, -0.040, 0.0135, mats)
        for x in (-0.026, 0.026):
            for up in (0.014, 0.062):
                box("CubeLight", (0.012, 0.002, 0.012), (x, -0.0395, up), tone, parent=b, round_=0.0008)
        for k in range(5):
            box("CubeFin", (0.060, 0.004, 0.003), (0, 0.040, 0.016 + k * 0.011), mats["grey"], parent=b, round_=0.0005)
    # Metal box with two flat windows.
    c = roots[3]
    box("MetalBody", (0.098, 0.050, 0.084), (0, 0, 0.044), material("Brushed", (0.52, 0.49, 0.45), 0.36, 1.0, rough_noise=0.10), parent=c, round_=0.003)
    pane = material("Window", (0.72, 0.60, 0.55), 0.20, coat=0.5)
    for x in (-0.021, 0.021):
        box("MetalWindow", (0.030, 0.002, 0.026), (x, -0.0255, 0.040), pane, parent=c, round_=0.0006)
    # Slim bar on a foot.
    d = roots[4]
    box("SlimFoot", (0.070, 0.040, 0.006), (0, 0, 0.004), dark, parent=d, round_=0.002)
    rod("SlimNeck", (0, 0, 0.006), (0, 0, 0.026), 0.006, dark, d)
    box("SlimBody", (0.122, 0.034, 0.036), (0, 0, 0.042), silver, parent=d, round_=0.014)
    box("SlimFace", (0.110, 0.003, 0.024), (0, -0.0175, 0.042), dark, parent=d, round_=0.001)
    for x in (-0.030, 0.034):
        eye(d, x, 0.042, -0.018, 0.0058, mats)
    return roots


def wave(name, lag, height, color, parent, seconds=4.7, width=0.30):
    """Waveform on a dark plate. The curve is revealed with bevel_factor_end; one point per frame keeps it in step."""
    root = empty(name, parent=parent)
    box(name + "Plate", (width + 0.030, 0.0015, 0.105), (0, 0.003, 0), glow("WavePlate", (0.010, 0.020, 0.032), 1.0), parent=root)
    grid = glow("WaveGrid", (0.12, 0.20, 0.27), 1.0)
    for i in range(5):
        z = -0.036 + i * 0.018
        rod(name + "Grid", (-width / 2, 0.0015, z), (width / 2, 0.0015, z), 0.00025, grid, root)
    count = int(seconds * 30)
    curve = bpy.data.curves.new(name + "Curve", "CURVE")
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution = "3D", 0.0011, 3
    spline = curve.splines.new("POLY")
    spline.points.add(count)
    for i, p in enumerate(spline.points):
        p.co = (-width / 2 + width * i / count, 0, -0.034 + height * breath(i / 30, lag), 1)
    curve.bevel_factor_mapping_end = "SEGMENTS"
    mat = glow(name + "Glow", color, 1.5)
    link(bpy.data.objects.new(name + "Curve", curve), root, mat)
    sphere(name + "Dot", 0.0032, (0, 0, 0), mat, root, 20)
    root["height"], root["lag"], root["width"], root["seconds"] = height, lag, width, seconds
    return root


def build():
    reset()
    world(ASSETS + "hdri/hospital_room.hdr", 0.13)
    shell = room(7.0, 5.4, 2.8, (0.56, 0.60, 0.62))
    mats = palette()
    recolor(shell["floor"], material("FloorEpoxy", (0.20, 0.225, 0.24), 0.36, coat=0.2, rough_noise=0.10))
    blind_window((1.55, 2.69, 1.62), 0, 1.9, 1.3, 42)
    cabinet((-2.35, 2.42, 0), 0)
    wood = textured("DeskOak", "white_oak_veneer", 1.1, (0.80, 0.76, 0.70))
    desk((-0.15, 2.22, 0), 0, 1.7, 0.75, 0.74, wood)
    desk_monitor((-0.15, 2.38, 0.74), 0.0, PICTURES + "lead-01.png", 0.66)
    keyboard((-0.18, 2.02, 0.74), 0.0)
    mouse((0.12, 2.00, 0.74), 0.0)
    office_chair((0.25, 1.55, 0), math.pi + 0.5)
    asset("potted_plant_04", (2.95, 2.25, 0.0), 0.4, 3.0)

    # Bench with a rail; the carriage carries all five sensors.
    top = material("BenchTop", (0.085, 0.10, 0.115), 0.44, coat=0.15, rough_noise=0.05)
    alu = material("Alu", (0.62, 0.64, 0.66), 0.34, 0.9)
    box("BenchPlate", (4.10, 0.92, 0.035), (-0.18, 0, BENCH - 0.0175), top, round_=0.004)
    for x in (-2.10, -0.18, 1.74):
        for y in (-0.40, 0.40):
            box("BenchLeg", (0.055, 0.055, BENCH - 0.035), (x, y, (BENCH - 0.035) / 2), mats["white"], round_=0.004)
        box("BenchTie", (0.045, 0.76, 0.045), (x, 0, 0.18), mats["white"], round_=0.004)
    start, end = FRONT + 0.30, 1.72
    for y in (-0.10, 0.10):
        box("Rail", (end - start, 0.030, 0.030), ((start + end) / 2, y, BENCH + 0.016), alu, round_=0.002)
        box("RailSlot", (end - start - 0.01, 0.008, 0.002), ((start + end) / 2, y, BENCH + 0.0315), mats["black"], round_=0)
    for x in (start + 0.02, end - 0.02):
        box("RailEnd", (0.03, 0.27, 0.040), (x, 0, BENCH + 0.020), mats["black"], round_=0.004)
    stop = glow("StopGlow", (0.10, 0.75, 1.0), 1.4)
    for i in range(5):
        x = FRONT + NEAR + (FAR - NEAR) * i / 4
        box("StopMark", (0.010, 0.10, 0.003), (x, -0.27, BENCH + 0.0015), mats["white"], round_=0.0005)
        tag(box("StopLight%d" % i, (0.016, 0.11, 0.004), (x, -0.27, BENCH + 0.002), stop, round_=0.001), "stops")
    carriage = empty("Carriage", (FRONT + NEAR, 0, 0))
    box("CarriagePlate", (0.13, 0.28, 0.016), (0, 0, BENCH + 0.040), mats["black"], parent=carriage, round_=0.004)
    for y in (-0.07, 0.07):
        rod("CarriagePost", (0.01, y, BENCH + 0.045), (0.01, y, 1.045), 0.010, alu, carriage)
    box("CarriageBar", (0.105, 0.80, 0.014), (0, 0, 1.050), alu, parent=carriage, round_=0.003)
    sensors(empty("SensorRow", rot=(0, 0, -math.pi / 2), parent=carriage), 1.057)
    tick("room")

    # Torso phantom with two breathing shape keys.
    skin = material("Silicone", (0.33, 0.265, 0.215), 0.54, sss=0.08, bump=(330, 0.05), rough_noise=0.06)
    torso = append(ASSETS + "phantom.blend", ["Torso"])[0]
    recolor(torso, skin)
    torso.matrix_world = BODY
    local = np.array([v.co for v in torso.data.vertices])
    normals = np.array([v.normal for v in torso.data.vertices])
    front = np.clip(-normals[:, 1] * 1.6, 0, 1)
    weight = {}
    torso.shape_key_add(name="Basis")
    for name, (x, z), sx, sz, rise in (("Chest", CHEST, 0.115, 0.080, 0.011), ("Belly", BELLY, 0.095, 0.070, 0.015)):
        weight[name] = np.exp(-((local[:, 0] - x) / sx) ** 2 - ((local[:, 2] - z) / sz) ** 2) * front
        key = torso.shape_key_add(name=name)
        moved = local.copy()
        moved[:, 1] -= weight[name] * rise
        key.data.foreach_set("co", moved.astype(np.float32).ravel())
    board = empty("Board")
    board.matrix_world = BODY
    box("BoardPlate", (0.46, 0.022, 0.80), (0, 0.094 + 0.012, FLOOR + 0.39), mats["white"], parent=board, round_=0.006)
    box("BoardPad", (0.10, 0.060, 0.10), (0, 0.066, 1.595), mats["black"], parent=board, round_=0.02)
    top_edge = BODY @ Vector((0, 0.115, FLOOR + 0.62))
    for y in (-0.17, 0.17):
        rod("BoardStrut", (top_edge.x, y, top_edge.z), (top_edge.x - 0.02, y, BENCH), 0.010, alu)
    # Ledge that carries the torso, on two short legs.
    box("BoardLedge", (0.46, 0.235, 0.018), (0, -0.012, FLOOR - 0.010), mats["white"], parent=board, round_=0.005)
    for x in (-0.18, 0.18):
        foot = BODY @ Vector((x, -0.105, FLOOR - 0.015))
        rod("LedgeLeg", foot, (foot.x, foot.y, BENCH), 0.010, alu)
    tree = BVHTree.FromPolygons([Vector(p) for p in local], [tuple(p.vertices) for p in torso.data.polygons])

    def surface(x, z, off=0.0):
        hit, normal = tree.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))[:2]
        return hit + normal * off

    # Spread of repeated depth readings: larger where the surface turns away from the sensor (illustration).
    rng = np.random.default_rng(3)
    slope = 1 - np.clip(-normals[:, 1], 0, 1)
    grain = rng.random(len(local))
    spread_map = twin(torso, "SigmaTorso", color_map("SigmaMap", glow_=0.10, rough=0.6), None)
    spread_map.matrix_world = BODY
    paint(spread_map, 0.30 + 0.55 * slope + 0.45 * (grain - 0.5), 0.05 + 0.80 * slope ** 1.5 + 0.03 * (grain - 0.5))
    tag(spread_map, "sigma")
    depth = twin(torso, "DepthTorso", color_map("DepthMap", ((0, (0.10, 0.22, 0.48)), (0.35, (0.10, 0.52, 0.66)), (0.7, (0.45, 0.80, 0.45)), (1, (0.98, 0.85, 0.20))), 0.10, 0.6), None)
    depth.matrix_world = BODY
    paint(depth, np.full(len(local), 0.06), 0.06 + 0.60 * weight["Chest"] + 0.90 * weight["Belly"])
    tag(depth, "depth")

    # Far range: a cloud over the front of the phantom.
    seen = local[(normals[:, 1] < -0.25) & (local[:, 2] > FLOOR + 0.03)]
    cloud = tag(dots("Cloud", spread(seen[::7], 620), 0.0023, glow("CloudCyan", (0.0, 0.52, 1.0), 1.5)), "cloud")
    cloud.matrix_world = BODY
    # Near range: two regions drawn on the surface.
    holder = empty("Regions")
    holder.matrix_world = BODY
    for name, (x, z), w, h, color in (("Chest", CHEST, 0.085, 0.045, (0.0, 0.52, 1.0)), ("Belly", BELLY, 0.075, 0.045, (1.0, 0.50, 0.0))):
        mat = glow("Region" + name + "Glow", color, 1.6)
        line = []
        for a, b in (((-w, -h), (w, -h)), ((w, -h), (w, h)), ((w, h), (-w, h)), ((-w, h), (-w, -h))):
            line += [surface(x + a[0] + (b[0] - a[0]) * k / 14, z + a[1] + (b[1] - a[1]) * k / 14, 0.004) for k in range(14)]
        root = empty("Region" + name, parent=holder)
        tube("RegionEdge", line + line[:1], 0.0016, mat, root)
        grid = [surface(x + (i / 8 - 1) * w * 0.86, z + (j / 4 - 1) * h * 0.80, 0.003) for i in range(17) for j in range(9)]
        dots("RegionDots", grid, 0.0012, mat, root)
        tag(root, "regions")
        tag(rod("Ray" + name, (0, 0, 0), (0, 0, 1), 0.0012, mat), "rays")
    beam = glow("BeamGlow", (0.25, 0.75, 1.0), 1.0, 0.35)
    for i in range(4):
        tag(rod("Beam%d" % i, (0, 0, 0), (0, 0, 1), 0.0016, beam), "beam")
    tag(wave("WaveChest", 0.0, 0.050, (0.0, 0.52, 1.0), None), "wavechest")
    tag(wave("WaveBelly", 0.28, 0.068, (1.0, 0.50, 0.0), None), "wavebelly")
    tick("overlays")

    middle = BODY @ Vector((0, -0.10, 1.17))
    area("BodyKey", (-0.55, -1.35, 2.25), middle, 0.6, 10, (1.0, 0.95, 0.89))
    area("BodyRim", (-1.95, 1.25, 2.05), middle, 0.5, 11, (0.80, 0.90, 1.0))
    area("RowKey", (0.3, -1.4, 2.0), (FRONT + 1.4, 0, 1.0), 0.8, 9)
    print("NOTE front x %.3f middle" % FRONT, [round(c, 3) for c in middle])
    configure()
    show()
    bake_light((0, 0, 1.40), (3.45, 2.65, 1.38))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects = bpy.data.objects
    middle = BODY @ Vector((0, -0.10, 1.17))
    carriage = objects["Carriage"]

    def breathe(t, still_=False):
        chest, belly = (0, 0) if still_ else (breath(t), breath(t, 0.28))
        keys = objects["Torso"].data.shape_keys.key_blocks
        keys["Chest"].value, keys["Belly"].value = chest, belly
        return chest, belly

    def ride(distance):
        carriage.location.x = FRONT + distance

    def row():
        """Middle of the sensor row in the room."""
        return Vector((carriage.location.x, 0, 1.11))

    def regions(chest, belly):
        objects["RegionChest"].location.y = -0.0105 * chest
        objects["RegionBelly"].location.y = -0.0140 * belly
        lens = row() + Vector((-0.045, 0, 0.0))
        for name, (x, z), rise, value in (("Chest", CHEST, 0.0105, chest), ("Belly", BELLY, 0.0140, belly)):
            span(objects["Ray" + name], lens, BODY @ Vector((x, -0.125 - rise * value, z)))

    def board(name, right, up, back, t, scale=1.0):
        """Place a waveform in camera space and draw it up to time t."""
        obj = objects[name]
        turn = cam.matrix_world.to_3x3()
        obj.matrix_world = Matrix.Translation(cam.matrix_world @ Vector((right, up, -back))) @ (turn @ Matrix.Rotation(-math.pi / 2, 3, "X")).to_4x4() @ Matrix.Scale(scale, 4)
        part = min(max(t / obj["seconds"], 0.002), 1)
        objects[name + "Curve"].data.bevel_factor_end = part
        objects[name + "Dot"].location = (-obj["width"] / 2 + obj["width"] * part, 0, -0.034 + obj["height"] * breath(part * obj["seconds"], obj["lag"]))

    def opening(t):
        show()
        breathe(0, True)
        ride(1.15)
        f = ease(t / 4.9)
        shoot(cam, mix((1.55, -2.35, 1.72), (0.55, -1.95, 1.52), f), mix((-0.45, 0.1, 0.95), (-0.85, 0.0, 1.02), f), 28, 4.5, middle)

    def bare(t):
        show(hidden=("Carriage",))
        breathe(t)
        f = ease(t / 4.5)
        shoot(cam, mix((-0.72, -0.78, 1.42), (-0.86, -0.62, 1.36), f), middle + Vector((0, 0, 0.01)), 42, 4.5, middle)

    def lineup(t):
        show()
        breathe(0, True)
        ride(1.15)
        f = ease(t / 4.5)
        at = row()
        shoot(cam, at + mix((-0.62, -0.62, 0.26), (-0.72, 0.42, 0.24), f), at + mix((0, -0.06, -0.01), (0, 0.04, -0.01), f), 38, 5.6, at + Vector((-0.03, 0, 0)))

    def travel(t):
        show(("stops",))
        breathe(0, True)
        step = 0.80
        k = min(int(t / step), 4)
        moving = ramp(t - k * step, step * 0.40, step) if k < 4 else 0
        place = k + moving
        ride(NEAR + (FAR - NEAR) * place / 4)
        for i in range(5):
            objects["StopLight%d" % i].hide_render = i > k
        f = ease(t / 4.7)
        shoot(cam, mix((-0.55, -2.35, 1.75), (0.0, -2.58, 1.80), f), mix((-0.75, 0, 0.98), (-0.12, 0, 0.98), f), 28 - 4.5 * f, 8.0, (-0.4, 0, 1.0))

    def sigma(t):
        show(("sigma",), ("Torso",))
        ride(1.05)
        map_blend("SigmaMap", ramp(t, 0.9, 3.8))
        f = ease(t / 4.7)
        shoot(cam, mix((-0.62, -0.72, 1.40), (-0.55, -0.55, 1.42), f), middle + Vector((0.02, 0, 0.01)), 42, 6.3, middle)

    def fitting(t):
        show(("cloud", "beam"))
        breathe(0, True)
        ride(FAR)
        left = 1.0
        for i in range(5):
            left *= 1 - 0.60 * ramp(t, 1.0 + i * 0.55, 1.35 + i * 0.55)
        left *= 1 - ramp(t, 3.6, 4.0)
        pivot = Vector((0, -0.05, 1.17))
        turn = Matrix.Translation(pivot) @ Euler([math.radians(a) * left for a in (8, 10, -14)]).to_matrix().to_4x4() @ Matrix.Translation(-pivot)
        objects["Cloud"].matrix_world = BODY @ Matrix.Translation(Vector((-0.05, -0.115, 0.03)) * left) @ turn
        grown = ramp(t, 0.1, 0.9)
        for i, (x, z) in enumerate(((-0.17, 1.33), (0.17, 1.33), (0.13, 0.95), (-0.13, 0.95))):
            span(objects["Beam%d" % i], row() + Vector((-0.045, 0, 0)), BODY @ Vector((x, -0.09, z)), 0, max(grown, 0.001))
        f = ease(t / 4.7)
        shoot(cam, mix((-0.55, -0.98, 1.52), (-0.72, -0.80, 1.42), f), mix((-1.50, 0.0, 1.06), (-1.56, 0.0, 1.04), f), 36, 8.0, middle)

    def close(t):
        show(("regions", "rays"))
        chest, belly = breathe(t)
        ride(NEAR)
        regions(chest, belly)
        f = ease(t / 4.7)
        shoot(cam, mix((-1.02, -1.02, 1.46), (-0.86, -0.98, 1.50), f), mix((-1.40, 0, 1.05), (-1.38, 0, 1.05), f), 36, 7.1, middle)

    def becomes(t):
        show(("depth", "wavechest"), ("Torso", "Carriage"))
        map_blend("DepthMap", breath(t))
        f = ease(t / 4.7)
        shoot(cam, mix((-0.66, -0.62, 1.40), (-0.70, -0.56, 1.42), f), middle + Vector((0.13, 0.12, 0.0)), 38, 7.1, middle)
        board("WaveChest", 0.150, 0.020, 0.78, t)

    def pair(t):
        show(("regions", "wavechest", "wavebelly"), ("Carriage",))
        chest, belly = breathe(t)
        regions(chest, belly)
        f = ease(t / 4.5)
        shoot(cam, mix((-0.60, -0.60, 1.40), (-0.56, -0.64, 1.42), f), middle + Vector((0.13, 0.12, 0.0)), 38, 7.1, middle)
        board("WaveChest", 0.150, 0.072, 0.78, t)
        board("WaveBelly", 0.150, -0.046, 0.78, t)

    def backdrop(t):
        show()
        breathe(0, True)
        ride(1.7)
        shoot(cam, (0.75, -1.95, 1.55), (-0.45, 0.2, 1.02), 30, 4.0, middle)

    def finale(t):
        show()
        breathe(t)
        ride(1.7)
        f = ease(t / 6)
        shoot(cam, mix((-0.35, -1.45, 1.45), (1.15, -2.35, 1.72), f), mix((-1.05, 0.1, 1.05), (-0.40, 0.3, 0.95), f), 28, 4.5, middle)

    return {"01-room": (0, 4.9, opening, 3.6), "02-bare": (4.9, 9.4, bare, 2.6), "03-lineup": (9.4, 13.9, lineup, 1.4),
            "04-travel": (13.9, 18.6, travel, 2.5), "05-sigma": (18.6, 23.3, sigma, 2.2), "06-fitting": (23.3, 28.0, fitting, 1.2),
            "07-close": (28.0, 32.7, close, 2.0), "08-becomes": (32.7, 37.4, becomes, 4.4), "09-pair": (37.4, 41.9, pair, 4.2),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.2)}


run(WORK, build, film_shots)
