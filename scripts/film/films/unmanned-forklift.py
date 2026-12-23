"""Film 8: unmanned forklift in a warehouse. Truck, carts and racks are generic shapes, not a real product.

blender -b -P scripts/film/films/unmanned-forklift.py -- build | stills ... | frames ... (see lib/film.py)
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import bmesh
import bpy
import numpy as np
from mathutils import Euler, Matrix, Vector

from lib import slices
from lib.core import *
from lib.equipment import *
from lib.film import *
from lib.furniture import *
from lib.motion import *
from lib.overlay import *

SLUG = "unmanned-forklift"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
ASSETS, WORK = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG

W, D, H = 14.0, 11.0, 5.2
CART = 1.70  # cart centre on the X axis; the truck drives towards +X
DOCKED = 0.52  # truck position with the forks fully under the cart
WHEELS = [(-0.44, -0.27), (-0.44, 0.27), (0.44, -0.27), (0.44, 0.27)]
TOF, RGB, LIDAR = Vector((0.52, 0.085, 1.66)), Vector((0.52, -0.085, 1.66)), Vector((0.24, -0.47, 0.30))
PITCH = math.radians(34)
SPAN = 0.63  # width of the signal strip
PERIODS = (0.045, 0.070, 0.105)


def merged(name, parts, mat, parent=None):
    """One mesh from many plain boxes given as (size, centre)."""
    bm = bmesh.new()
    for size, centre in parts:
        bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation(centre) @ Matrix.Diagonal((*size, 1)))
    obj = from_bmesh(name, bm, mat, parent, smooth=False)
    edge = obj.modifiers.new("Edge", "BEVEL")
    edge.width, edge.segments = 0.003, 2
    return obj


def copy_of(obj, loc, turn=0.0, parent=None):
    new = link(bpy.data.objects.new(obj.name, obj.data), parent)
    for source in obj.modifiers:
        edge = new.modifiers.new("Edge", "BEVEL")
        edge.width, edge.segments = source.width, source.segments
    new.location, new.rotation_euler = loc, (0, 0, turn)
    return new


def shell():
    """Steel-frame hall with a painted floor, wall sheets, trusses and high-bay lamps."""
    mats = palette()
    floor = textured("HallFloor", "concrete_floor_painted", 3.2, (0.62, 0.70, 0.72), 0.75)
    wall = material("HallWall", (0.62, 0.66, 0.68), 0.6)
    frame = material("HallFrame", (0.30, 0.34, 0.38), 0.5, 0.3)
    box("Floor", (W, D, 0.06), (0, 0, -0.03), floor, round_=0)
    box("Roof", (W, D, 0.06), (0, 0, H + 0.03), material("HallRoof", (0.55, 0.57, 0.58), 0.8), round_=0)
    for name, size, loc in (("WallN", (W, 0.1, H), (0, D / 2 + 0.05, H / 2)), ("WallS", (W, 0.1, H), (0, -D / 2 - 0.05, H / 2)),
                            ("WallE", (0.1, D, H), (W / 2 + 0.05, 0, H / 2)), ("WallW", (0.1, D, H), (-W / 2 - 0.05, 0, H / 2))):
        box(name, size, loc, wall, round_=0)
    ribs = [((0.05, 0.03, H - 1.2), (x, D / 2 - 0.015, H / 2 + 0.6)) for x in np.arange(-W / 2 + 0.15, W / 2, 0.25)]
    ribs += [((0.03, 0.05, H - 1.2), (s * (W / 2 - 0.015), y, H / 2 + 0.6)) for s in (-1, 1) for y in np.arange(-D / 2 + 0.15, D / 2, 0.25)]
    merged("WallRibs", ribs, wall)
    base = material("HallPlinth", (0.20, 0.25, 0.29), 0.6)
    merged("Plinth", [((W, 0.05, 1.15), (0, D / 2 - 0.02, 0.575)), ((0.05, D, 1.15), (W / 2 - 0.02, 0, 0.575)), ((0.05, D, 1.15), (-W / 2 + 0.02, 0, 0.575))], base)
    beams = []
    for x in (-5.0, -1.7, 1.7, 5.0):
        beams += [((0.16, D, 0.10), (x, 0, H - 0.10)), ((0.12, D, 0.07), (x, 0, H - 0.62))]
        beams += [((0.05, 0.05, 0.46), (x, y, H - 0.36)) for y in np.arange(-D / 2 + 0.4, D / 2, 0.8)]
        beams += [((0.22, 0.22, H), (x, s * (D / 2 - 0.12), H / 2)) for s in (-1, 1)]
    merged("Truss", beams, frame)
    lamp = glow("HighBay", (0.95, 0.98, 1.0), 9)
    for x in (-3.4, 0.0, 3.4):
        for y in (-2.4, 2.0):
            box("BayShade", (1.30, 0.30, 0.07), (x, y, H - 0.74), mats["white"], round_=0.01)
            box("BayLamp", (1.22, 0.24, 0.012), (x, y, H - 0.780), lamp, round_=0)
            area("BayLight", (x, y, H - 0.80), (x, y, 0), 1.2, 170, (0.95, 0.98, 1.0), 0.5)
    area("HallFill", (0, 0, H - 0.05), (0, 0, 0), W * 0.8, 330, (0.94, 0.97, 1.0), D * 0.8)
    sky = glow("DaySky", (0.80, 0.90, 1.0), 3.0)
    for y in (-3.0, 0.0, 3.0):
        plane("HighWindow", 1.9, 0.75, sky, (W / 2 - 0.06, y, 3.9), (0, 0, -math.pi / 2))
        for dy in (-0.97, 0, 0.97):
            box("WindowBar", (0.06, 0.05, 0.80), (W / 2 - 0.08, y + dy, 3.9), mats["white"])
        for dz in (-0.39, 0.39):
            box("WindowBar", (0.06, 1.98, 0.05), (W / 2 - 0.08, y, 3.9 + dz), mats["white"])
    line = material("LaneYellow", (0.90, 0.62, 0.04), 0.5)
    for y in (-1.75, 1.75):
        box("Lane", (W - 1.0, 0.07, 0.002), (0, y, 0.001), line, round_=0)
    for x in (0.95, 2.55):
        box("BayMark", (0.05, 1.30, 0.002), (x, 0, 0.001), line, round_=0)


def racks():
    """Pallet racking along the north wall with wrapped loads."""
    pick = random.Random(4)
    blue, orange = material("RackBlue", (0.03, 0.12, 0.34), 0.42, 0.2), material("RackOrange", (0.85, 0.24, 0.03), 0.42, 0.2)
    wood = textured("PalletWood", "oak_veneer_01", 0.9, (0.85, 0.66, 0.45))
    cartons = [material("Carton%d" % i, c, 0.78, bump=(60, 0.05)) for i, c in enumerate(((0.44, 0.29, 0.16), (0.52, 0.36, 0.21), (0.36, 0.23, 0.13)))]
    tape = material("Tape", (0.62, 0.49, 0.30), 0.35)
    y, deep, bay = D / 2 - 0.85, 1.0, 2.75
    uprights = []
    for i in range(5):
        x = -5.5 + i * bay
        for dy in (-deep / 2, deep / 2):
            uprights.append(((0.09, 0.07, 4.1), (x, y + dy, 2.05)))
        uprights += [((0.03, deep, 0.03), (x, y, z)) for z in (0.25, 1.1, 1.95, 2.8, 3.65)]
    merged("RackPost", uprights, blue)
    levels = (0.0, 1.45, 2.80)
    merged("RackBeam", [((bay - 0.09, 0.05, 0.11), (-5.5 + (i + 0.5) * bay, y + dy, z - 0.06)) for i in range(4) for z in levels[1:] for dy in (-deep / 2, deep / 2)], orange)
    slats = [((1.10, 0.10, 0.022), (0, yy, 0.129)) for yy in np.linspace(-0.40, 0.40, 7)]
    slats += [((0.10, 0.90, 0.022), (xx, 0, 0.107)) for xx in (-0.48, 0, 0.48)] + [((0.10, 0.10, 0.085), (xx, yy, 0.053)) for xx in (-0.48, 0, 0.48) for yy in (-0.38, 0, 0.38)]
    pallet = merged("Pallet", slats, wood)
    pallet.location = (4.6, -3.6, 0)
    copy_of(pallet, (4.62, -3.58, 0.142), 0.05)
    copy_of(pallet, (4.58, -3.62, 0.284), -0.03)
    shapes = []
    for i, (sx, sy, sz) in enumerate(((0.52, 0.42, 0.34), (0.52, 0.42, 0.28), (0.35, 0.42, 0.31))):
        block = box("Carton", (sx, sy, sz), (0, 0, -5), cartons[i], round_=0.006)
        strip = box("CartonTape", (sx + 0.002, 0.05, sz + 0.002), (0, 0, -5), tape, round_=0.004)
        shapes.append((block, strip, (sx, sy, sz)))
    for i in range(4):
        for z in levels:
            for side in (-1, 1):
                if pick.random() < 0.12:
                    continue
                x = -5.5 + (i + 0.5) * bay + side * 0.64
                copy_of(pallet, (x, y, z))
                block, strip, (sx, sy, sz) = shapes[pick.randrange(3)]
                nx = 2 if sx > 0.4 else 3
                for layer in range(pick.choice((1, 2, 2, 3))):
                    for a in range(nx):
                        for b in range(2):
                            at = (x + (a - (nx - 1) / 2) * (sx + 0.008), y + (b - 0.5) * (sy + 0.008), z + 0.142 + sz * (layer + 0.5))
                            turn = pick.uniform(-0.02, 0.02)
                            copy_of(block, at, turn)
                            copy_of(strip, at, turn)
    return cartons, tape


def trolley(name, kind, mat, parent=None):
    """Generic cart: platform, cage or shelf type. The push handle is on the +X end."""
    mats = palette()
    root = empty(name, parent=parent)
    box(name + "Deck", (1.10, 0.68, 0.040), (0, 0, 0.275), mat, parent=root, round_=0.012)
    box(name + "Mat", (1.02, 0.60, 0.006), (0, 0, 0.297), material("CartMat", (0.05, 0.055, 0.06), 0.8), parent=root)
    for x, y in WHEELS:
        cylinder(name + "Tyre", 0.075, 0.034, (x, y, 0.076), mats["rubber"], (math.pi / 2, 0, 0), root, round_=0.008)
        cylinder(name + "Hub", 0.036, 0.038, (x, y, 0.076), mats["steel"], (math.pi / 2, 0, 0), root)
        for s in (-1, 1):
            box(name + "Fork", (0.034, 0.004, 0.130), (x, y + s * 0.022, 0.135), mats["steel"], parent=root)
        box(name + "Plate", (0.085, 0.070, 0.055), (x, y, 0.226), mats["steel"], parent=root)
    top = 1.02 if kind == "platform" else 1.35
    ends = (0.52,) if kind == "platform" else (-0.52, 0.52)
    for x in ends:
        for y in (-0.29, 0.29):
            rod(name + "Post", (x, y, 0.28), (x, y, top), 0.016, mat, root)
        rod(name + "Bar", (x, -0.29, top), (x, 0.29, top), 0.016, mat, root)
        rod(name + "Bar", (x, -0.29, top * 0.66), (x, 0.29, top * 0.66), 0.011, mat, root)
    if kind == "cage":
        for y in (-0.29, 0.29):
            for z in (0.62, 0.98, top):
                rod(name + "Rail", (-0.52, y, z), (0.52, y, z), 0.010, mat, root)
            for x in np.linspace(-0.40, 0.40, 7):
                rod(name + "Wire", (x, y, 0.28), (x, y, top), 0.005, mat, root)
    if kind == "shelf":
        for z in (0.68, 1.04, top):
            box(name + "Shelf", (1.04, 0.58, 0.022), (0, 0, z), mat, parent=root, round_=0.004)
    return root


def truck():
    """Generic counterbalance vehicle without a seat. Origin on the floor below the front axle, forward +X."""
    mats = palette()
    body = material("TruckShell", (0.78, 0.80, 0.81), 0.28, coat=0.5)
    dark = material("TruckDark", (0.045, 0.055, 0.070), 0.42, coat=0.15)
    steel = material("MastSteel", (0.09, 0.10, 0.115), 0.34, 0.7)
    trim = material("TruckTeal", (0.01, 0.30, 0.36), 0.32, coat=0.4)
    root = empty("Truck")
    box("Chassis", (1.46, 0.84, 0.30), (-0.50, 0, 0.27), dark, parent=root, round_=0.05)
    box("Body", (1.34, 0.88, 0.40), (-0.55, 0, 0.60), body, parent=root, round_=0.09)
    box("Belt", (1.352, 0.892, 0.045), (-0.55, 0, 0.475), trim, parent=root, round_=0.02)
    box("Cabinet", (0.74, 0.78, 0.60), (-0.78, 0, 1.06), body, parent=root, round_=0.09)
    box("CabinetFace", (0.02, 0.56, 0.36), (-0.405, 0, 1.08), dark, parent=root, round_=0.008)
    for i in range(6):
        box("Louvre", (0.012, 0.44, 0.016), (-1.228, 0, 0.52 + i * 0.036), dark, parent=root)
    for name, x, y, r, wide in (("WheelFL", 0.0, 0.40, 0.165, 0.13), ("WheelFR", 0.0, -0.40, 0.165, 0.13), ("WheelBL", -0.96, 0.36, 0.14, 0.11), ("WheelBR", -0.96, -0.36, 0.14, 0.11)):
        wheel = empty(name, (x, y, r), parent=root)
        cylinder("Tyre", r, wide, (0, 0, 0), mats["rubber"], (math.pi / 2, 0, 0), wheel, round_=0.02, seg=64)
        out = math.copysign(wide / 2, y)
        cylinder("Rim", r * 0.62, 0.012, (0, out, 0), mats["steel"], (math.pi / 2, 0, 0), wheel, round_=0.003)
        for k in range(5):
            a = k / 5 * math.tau
            cylinder("Bolt", 0.010, 0.012, (r * 0.4 * math.cos(a), out + math.copysign(0.008, y), r * 0.4 * math.sin(a)), dark, (math.pi / 2, 0, 0), wheel, seg=12)
    for y in (-0.27, 0.27):
        merged("Mast", [((0.10, 0.020, 2.15), (0.33, y, 1.20)), ((0.018, 0.060, 2.15), (0.288, y - math.copysign(0.03, y), 1.20)), ((0.018, 0.060, 2.15), (0.372, y - math.copysign(0.03, y), 1.20))], steel, root)
        cylinder("Lift", 0.024, 1.6, (0.25, y * 0.72, 0.95), mats["steel"], parent=root)
    for z in (0.20, 1.30, 2.24):
        box("MastBar", (0.06, 0.56, 0.08), (0.30, 0, z), steel, parent=root, round_=0.008)
    carriage = empty("Forks", parent=root)
    for z in (0.20, 0.50):
        box("CarriageBar", (0.035, 0.72, 0.075), (0.420, 0, z), steel, parent=carriage, round_=0.006)
    for y in (-0.16, 0.16):
        bm = bmesh.new()
        outline = [(0.440, 0.60), (0.475, 0.60), (0.482, 0.150), (1.58, 0.128), (1.62, 0.118), (1.60, 0.106), (0.50, 0.095), (0.440, 0.110)]
        front = [bm.verts.new((x, y - 0.052, z)) for x, z in outline]
        back = [bm.verts.new((x, y + 0.052, z)) for x, z in outline]
        bm.faces.new(front)
        bm.faces.new(back[::-1])
        for i in range(len(outline)):
            j = (i + 1) % len(outline)
            bm.faces.new((front[j], front[i], back[i], back[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        blade = from_bmesh("Blade", bm, steel, carriage, smooth=False)
        edge = blade.modifiers.new("Edge", "BEVEL")
        edge.width, edge.segments = 0.006, 2
    for y in np.linspace(-0.33, 0.33, 7):
        rod("Backrest", (0.420, y, 0.52), (0.420, y, 1.12), 0.009, steel, carriage)
    rod("BackrestTop", (0.420, -0.345, 1.12), (0.420, 0.345, 1.12), 0.013, steel, carriage)
    # Sensors: depth and color camera on the mast, two scanners low on opposite corners.
    box("SensorBar", (0.05, 0.36, 0.05), (0.43, 0, 1.665), dark, parent=root, round_=0.006)
    for name, at, mat in (("Tof", TOF, dark), ("Rgb", RGB, body)):
        unit = empty(name + "Unit", at, (0, PITCH, 0), root)
        box(name + "Case", (0.075, 0.120, 0.070), (-0.035, 0, 0), mat, parent=unit, round_=0.010)
        for dy in ((-0.032, 0.032) if name == "Tof" else (0,)):
            cylinder(name + "Lens", 0.021, 0.012, (0.005, dy, 0), mats["glass"], (0, math.pi / 2, 0), unit)
            cylinder(name + "Ring", 0.026, 0.008, (0.002, dy, 0), mats["steel"], (0, math.pi / 2, 0), unit)
    for at in (LIDAR, Vector((-1.20, 0.47, 0.30))):
        cylinder("ScannerBase", 0.050, 0.05, at - Vector((0, 0, 0.045)), trim, parent=root, round_=0.006)
        cylinder("ScannerHead", 0.044, 0.045, at, mats["glass"], parent=root, round_=0.006)
        cylinder("ScannerCap", 0.048, 0.02, at + Vector((0, 0, 0.032)), dark, parent=root, round_=0.006)
    # Emergency stop and signal lights.
    box("StopPlate", (0.13, 0.012, 0.13), (-0.70, -0.393, 1.12), material("StopYellow", (0.92, 0.66, 0.02), 0.4), parent=root, round_=0.006)
    cylinder("StopStem", 0.020, 0.040, (-0.70, -0.415, 1.12), mats["black"], (math.pi / 2, 0, 0), root)
    cylinder("StopButton", 0.040, 0.026, (-0.70, -0.440, 1.12), material("StopRed", (0.75, 0.012, 0.010), 0.28, coat=0.6), (math.pi / 2, 0, 0), root, round_=0.010)
    cylinder("BeaconBase", 0.045, 0.03, (-0.78, 0, 1.375), dark, parent=root)
    for layer, color in (("go", (0.05, 0.90, 0.30)), ("warn", (1.0, 0.50, 0.01)), ("halt", (1.0, 0.03, 0.02))):
        light = glow("Signal_" + layer, color, 3.0)
        tag(cylinder("Beacon_" + layer, 0.038, 0.075, (-0.78, 0, 1.425), light, parent=root, round_=0.012), layer)
        for y in (-0.442, 0.442):
            tag(box("Strip_" + layer, (1.10, 0.006, 0.018), (-0.55, y, 0.735), light, parent=root), layer)
    return root


def ground_shape(name, x0, x1, half, z, color, alpha, parent):
    """Rounded floor zone with a bright outline."""
    radius, points = 0.35, []
    for cx, cy, start in ((x1 - radius, half - radius, 0), (x0 + radius, half - radius, 90), (x0 + radius, -half + radius, 180), (x1 - radius, -half + radius, 270)):
        points += [Vector((cx + radius * math.cos(math.radians(start + a)), cy + radius * math.sin(math.radians(start + a)), z)) for a in range(0, 91, 10)]
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(p) for p in points])
    area_ = from_bmesh(name + "Area", bm, glow(name + "Fill", color, 0.9, alpha), parent, smooth=False)
    ring = glow(name + "Line", color, 2.0)
    lines = [rod(name + "Line", a, b, 0.010, ring, parent) for a, b in zip(points, points[1:] + points[:1])]
    return [area_, *lines]


def board(path):
    """Calibration board: chequers with a random bit pattern in the white squares."""
    dice = np.random.default_rng(7)
    cell, nx, ny = 60, 7, 5
    image = np.ones((ny * cell, nx * cell, 3))
    for r in range(ny):
        for c in range(nx):
            block = image[r * cell:(r + 1) * cell, c * cell:(c + 1) * cell]
            if (r + c) % 2 == 0:
                block[:] = 0.02
            else:
                bits = dice.integers(0, 2, (4, 4))
                block[12:48, 12:48] = 0.02
                block[18:42, 18:42] = np.kron(bits, np.ones((6, 6)))[..., None] * 0.96 + 0.02
    slices.save("Board", np.pad(image, ((20, 20), (20, 20), (0, 0)), constant_values=1.0), path)


def depth_points(tof):
    """Ray-cast the scene from the depth camera and build one mesh of small points."""
    scene, graph = bpy.context.scene, bpy.context.evaluated_depsgraph_get()
    origin, turn = tof.translation, tof.to_3x3()
    points, depth = [], []
    for v in np.linspace(-0.50, 0.50, 92):
        for u in np.linspace(-0.62, 0.62, 122):
            way = (turn @ Vector((1, u, v))).normalized()
            hit, at, _, _, obj, _ = scene.ray_cast(graph, origin + way * 0.10, way, distance=3.6)
            line = obj
            while line and line.name not in ("Cart", "Board", "Floor"):
                line = line.parent
            if hit and line and abs(at.y) < 1.35 and at.x > 0.6:
                points.append(at - way * 0.004)
                depth.append((at - origin).length)
    bm, r = bmesh.new(), 0.0062
    for p in points:
        corners = [bm.verts.new(p + Vector(d) * r) for d in ((1, 0, 0), (0, 1, 0), (-1, 0, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))]
        for i in range(4):
            bm.faces.new((corners[i], corners[(i + 1) % 4], corners[4]))
            bm.faces.new((corners[(i + 1) % 4], corners[i], corners[5]))
    cloud = from_bmesh("Cloud", bm, color_map("CloudColor", glow_=1.3), smooth=False)
    depth = np.array(depth)
    paint(cloud, np.repeat(1 - (depth - depth.min()) / np.ptp(depth), 6))
    print("POINTS", len(points))
    return cloud


def build():
    reset()
    world(ASSETS + "hdri/empty_warehouse_01.hdr", 0.25)
    shell()
    cartons, tape = racks()
    blue = material("CartBlue", (0.02, 0.13, 0.42), 0.36, 0.1, coat=0.3)
    cart = trolley("Cart", "platform", blue)
    cart.location.x = CART
    for x, y, z, sx, sy, sz, i, turn in ((-0.22, -0.01, 0.30, 0.52, 0.50, 0.34, 0, 0.03), (0.24, 0.02, 0.30, 0.34, 0.44, 0.27, 1, -0.05), (-0.20, 0.01, 0.64, 0.38, 0.34, 0.22, 2, 0.10)):
        box("CartLoad", (sx, sy, sz), (x, y, z + sz / 2), cartons[i], (0, 0, turn), cart, 0.006)
        box("CartLoadTape", (sx + 0.002, 0.05, sz + 0.002), (x, y, z + sz / 2), tape, (0, 0, turn), cart, 0.004)
    truck()
    asset("korean_fire_extinguisher_01", (6.55, 2.2, 0), -math.pi / 2)
    asset("steel_frame_shelves_02", (6.55, -0.6, 0), -math.pi / 2)
    asset("wooden_crate_01", (5.9, 1.2, 0), 0.4)
    asset("wooden_crate_02", (-6.0, 2.6, 0), 1.3)
    for i, kind in enumerate(("cage", "shelf")):
        spare = trolley("Spare%d" % i, kind, material("CartGreen", (0.05, 0.24, 0.13), 0.4, coat=0.2) if i else blue)
        spare.location, spare.rotation_euler.z = (4.2 + 1.35 * i, 2.75 + 0.1 * i, 0), math.pi / 2 + 0.05 * i
    trolleyman = empty("Obstacle")
    asset("hand_truck", (0, 0, 0), 0, parent=trolleyman)
    tag(trolleyman, "obstacle")
    tick("hall")

    # Scene 2: every sensor has its own frame. Pulses blink at different rates.
    root = bpy.data.objects["Truck"]
    for name, at, turn, size in (("Tof", TOF, (0, PITCH, 0), 0.24), ("Rgb", RGB, (math.radians(-90), 0, math.radians(-90)), 0.24), ("Scan", LIDAR, (0, 0, math.radians(-45)), 0.26)):
        tag(axes(name + "Axes", size, root, at + Vector((0.03, 0, 0)), turn, 1.7), "frames")
        tag(sphere("Pulse" + name, 0.030, at + Vector((0.03, 0, 0)), glow("PulseWhite", (0.7, 0.9, 1.0), 3.0), root, 24), "frames")
        tag(label("Name" + name, {"Tof": "ToF", "Rgb": "RGB", "Scan": "LiDAR"}[name], 0.075), "frames")
    # Scene 3: the three streams on one strip.
    strip = empty("Signals")
    box("SignalPlate", (SPAN + 0.17, 0.001, 0.235), (-0.055, 0.004, 0), glow("SignalPlate", (0.012, 0.020, 0.032), 1.0, 0.86), parent=strip, round_=0)
    for row, (color, name) in enumerate((((0.0, 0.70, 0.95), "ToF"), ((1.0, 0.45, 0.02), "RGB"), ((0.35, 0.90, 0.25), "LiDAR"))):
        z, mat = 0.070 - row * 0.070, glow("Stream%d" % row, color, 1.9)
        rod("StreamLine", (-SPAN / 2, 0, z), (SPAN / 2, 0, z), 0.0006, mat, strip)
        for i in range(round(SPAN / PERIODS[row])):
            box("Beat%d_%d" % (row, i), (0.0045, 0.002, 0.034), (0, -0.001, z), mat, parent=strip, round_=0)
        name = label("Stream%dName" % row, name, 0.022)
        name.parent, name.rotation_euler, name.location = strip, (math.pi / 2, 0, 0), (-SPAN / 2 - 0.066, -0.004, z - 0.007)
    rod("SignalNow", (0.10, -0.003, -0.105), (0.10, -0.003, 0.105), 0.0011, glow("NowWhite", (0.9, 0.95, 1.0), 2.2), strip)
    tag(strip, "signals")
    # Scene 4: mask, wheel pairs and pose.
    mask = glow("CartMask", (0.02, 0.55, 0.95), 0.9, 0.42)
    for part in [o for o in cart.children_recursive if o.type == "MESH"]:
        copy = twin(part, "Mask" + part.name, mask, part.parent)
        copy.matrix_local = part.matrix_local.copy()
        copy.modifiers.new("Out", "DISPLACE").strength = 0.004
        tag(copy, "mask")
    ring = glow("WheelRing", (1.0, 0.72, 0.03), 2.4)
    for i, (x, y) in enumerate(WHEELS):
        side = math.copysign(0.026, y)
        circle = [(x + 0.092 * math.cos(a), y + side, 0.076 + 0.092 * math.sin(a)) for a in np.linspace(0, math.tau, 33)]
        tag(tube("WheelMark%d" % i, circle, 0.006, ring, cart), "pose")
    for i, x in enumerate((-0.44, 0.44)):
        tag(rod("PairLine%d" % i, (x, -0.40, 0.076), (x, 0.40, 0.076), 0.006, ring, cart), "pose")
    tag(rod("MidLine", (-0.80, 0, 0.076), (0.80, 0, 0.076), 0.006, glow("MidCyan", (0.1, 0.85, 1.0), 2.2), cart), "pose")
    tag(axes("CartAxes", 0.34, cart, (-0.62, 0, 0.30), strength=1.8), "pose")
    # Scene 5: three candidates, the best one framed.
    for i, kind in enumerate(("platform", "cage", "shelf")):
        mini = trolley("Mini%d" % i, kind, (blue, material("CartGreen", (0, 0, 0)), material("CartGrey", (0.34, 0.37, 0.40), 0.4, 0.3))[i])
        card = empty("Card%d" % i)
        mini.parent, mini.scale, mini.location = card, (0.105,) * 3, (0, -0.02, -0.055)
        mini.rotation_euler.z = 0.5
        edge = glow("CardBest", (0.10, 0.90, 0.35), 2.0) if i == 0 else glow("CardEdge", (0.45, 0.60, 0.72), 1.0)
        w, h = 0.088, 0.112
        corners = [(-w, 0, -h), (w, 0, -h), (w, 0, h), (-w, 0, h)]
        for a, b in zip(corners, corners[1:] + corners[:1]):
            rod("CardEdge", a, b, 0.0014 if i == 0 else 0.0007, edge, card)
        plane("CardBack", w * 2, h * 2, glow("CardPlate", (0.030, 0.050, 0.075), 1.0, 0.86), (0, 0.075, 0), parent=card)
        rod("CardBar", (-0.07, -0.002, -0.088), (-0.07 + (0.140, 0.062, 0.030)[i], -0.002, -0.088), 0.0042, edge, card)
        name = label("Card%dName" % i, str(i + 1), 0.026)
        name.parent, name.rotation_euler, name.location = card, (math.pi / 2, 0, 0), (-0.066, -0.004, 0.078)
        tag(card, "cards")
    # Scene 6: depth points drift onto the color view in three stages.
    board(WORK + "board.png")
    stand = empty("Board", (1.55, 0.98, 0), (0, 0, math.radians(-68)))
    plane("BoardFace", 0.62, 0.46, screen("BoardPicture", WORK + "board.png", 0.62), (0, -0.0165, 0.72), parent=stand)
    box("BoardBack", (0.64, 0.03, 0.48), (0, 0, 0.72), palette()["white"], parent=stand)
    for x in (-0.24, 0.24):
        rod("BoardLeg", (x, 0.02, 0), (x, 0.02, 0.60), 0.012, palette()["steel"], stand)
        box("BoardFoot", (0.04, 0.40, 0.02), (x, 0.02, 0.01), palette()["steel"], parent=stand)
    root.location.x = -1.15
    bpy.context.view_layer.update()
    tag(depth_points(bpy.data.objects["TofUnit"].matrix_world.copy()), "cloud")
    tag(stand, "cloud")
    eye = bpy.data.objects["RgbUnit"].matrix_world.copy()
    far = [eye @ Vector((2.15, u * 1.15, v * 0.82)) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    view = glow("RgbView", (1.0, 0.50, 0.05), 1.3)
    for i, p in enumerate(far):
        tag(rod("ViewRay", eye.translation, p, 0.0035, view), "cloud")
        tag(rod("ViewEdge", p, far[(i + 1) % 4], 0.0045, view), "cloud")
    for i in range(3):
        tag(label("Stage%d" % i, "STAGE %d / 3" % (i + 1), 0.028), "stage")
    # Scene 7: fork line against cart line.
    tag(rod("ForkLine", (0.50, 0, 0.16), (2.60, 0, 0.16), 0.007, glow("MidCyan", (0, 0, 0)), root), "servo")
    tag(rod("CartLine", (-1.60, 0, 0.16), (0.75, 0, 0.16), 0.007, ring, cart), "servo")
    tag(label("Trial", "EXPERIMENTAL", 0.026), "servo")
    # Scenes 8-9: floor zones.
    for part in ground_shape("Warn", -2.0, 3.10, 1.50, 0.006, (1.0, 0.52, 0.01), 0.20, root):
        tag(part, "zones")
    for part in ground_shape("Stop", -1.55, 2.05, 0.88, 0.011, (1.0, 0.04, 0.02), 0.30, root):
        tag(part, "zones")
    tag(rod("Range", (0, 0, 0), (0, 0, 1), 0.0045, glow("RangeWhite", (0.8, 0.95, 1.0), 2.0)), "zones")
    for name, text, layer in (("ZoneWarn", "WARNING", "zones"), ("ZoneStop", "STOP", "zones"), ("Early", "EARLY DESIGN", "zones"), ("Latched", "E-STOP  LATCHED", "latched")):
        tag(label(name, text, 0.026), layer)
    tick("overlays")

    configure()
    show(("go",))
    root.location.x = -3.4
    bake_light((0, 0, H / 2), (W / 2 - 0.05, D / 2 - 0.05, H / 2 - 0.02), (18, 14, 8))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects = bpy.data.objects

    def rig(x, lift=0.0, y=0.0, yaw=0.0, carried=False):
        """Truck, forks and cart for this frame; everything that moves is set here."""
        objects["Truck"].location, objects["Truck"].rotation_euler.z = (x, y, 0), yaw
        objects["Forks"].location.z = lift
        for name, r in (("WheelFL", 0.165), ("WheelFR", 0.165), ("WheelBL", 0.14), ("WheelBR", 0.14)):
            objects[name].rotation_euler.y = x / r
        cart = objects["Cart"]
        cart.location = (x + CART - DOCKED, y, max(0.0, lift - 0.115)) if carried else (CART, 0, 0)
        cart.rotation_euler.z = yaw if carried else 0
        bpy.context.view_layer.update()

    def look(a, b, ta, tb, f, lens, fstop, focus):
        shoot(cam, mix(a, b, f), mix(ta, tb, f), lens, fstop, focus)

    def steer(name, right, up, back, scale=1.0, turn_=0.0):
        obj = objects[name]
        turn = cam.matrix_world.to_3x3() @ Matrix.Rotation(-math.pi / 2, 3, "X") @ Matrix.Rotation(turn_, 3, "Z")
        obj.matrix_world = Matrix.LocRotScale(cam.matrix_world @ Vector((right, up, -back)), turn.to_quaternion(), (max(scale, 1e-4),) * 3)

    def floating(name, at, scale=1.0):
        obj = objects[name]
        obj.location = at
        obj.scale = (max(scale, 1e-4),) * 3
        face(obj, cam)

    def screen_spot(right, up, back):
        return cam.matrix_world @ Vector((right, up, -back))

    def hall(t):
        show(("go",))
        rig(-4.3 + 0.52 * t)
        look((3.7, -4.7, 1.95), (2.7, -4.3, 1.60), (-1.0, 0.3, 1.0), (-0.7, 0.2, 0.9), ease(t / 4.9), 29, 5.6, (-2.2, 0, 1))

    def frames(t):
        show(("go", "frames"))
        rig(-1.6)
        look((0.55, -2.25, 1.75), (0.75, -2.05, 1.85), (-1.12, 0, 1.02), (-1.12, 0, 1.04), ease(t / 4.5), 33, 5.6, (-1.1, -0.2, 1.2))
        for name, at, hz, start, off in (("Tof", TOF, 3.0, 0.3, (0.10, 0.22, 0.22)), ("Rgb", RGB, 1.7, 0.7, (0.10, -0.20, -0.20)), ("Scan", LIDAR, 0.9, 1.1, (0.12, -0.18, 0.30))):
            grow = ramp(t, start, start + 0.6)
            objects[name + "Axes"].scale = (max(grow, 1e-4),) * 3
            objects["Pulse" + name].scale = (max(grow * (1 - (t * hz) % 1), 1e-4),) * 3
            floating("Name" + name, objects["Truck"].matrix_world @ (at + Vector(off)), grow)

    def signals(t):
        show(("go", "signals"))
        rig(-1.6)
        look((0.75, -2.05, 1.85), (0.85, -2.15, 1.80), (-1.12, 0, 1.04), (-1.0, 0, 1.04), ease(t / 4.5), 33, 2.8, cam.location + Vector((-0.4, 0.6, -0.2)))
        steer("Signals", 0.035, 0.015, 0.92, ramp(t, 0, 0.5))
        for row, period in enumerate(PERIODS):
            for i in range(round(SPAN / period)):
                beat = objects["Beat%d_%d" % (row, i)]
                x = (i * period + 0.013 * row - 0.05 * t) % SPAN - SPAN / 2
                beat.location.x = x
                near = max(0.0, 1 - abs(x - 0.10) / 0.012)
                beat.scale = (1 + 0.7 * near, 1, 1 + 0.45 * near)

    def recognise(t):
        layers = ["go"] + (["mask"] if t > 0.7 else []) + (["pose"] if t > 1.8 else [])
        show(layers)
        rig(-1.6)
        look((0.10, -2.15, 1.55), (0.35, -2.25, 1.25), (1.62, 0, 0.42), (1.66, 0, 0.42), ease(t / 4.7), 34, 7.1, (CART, -0.2, 0.4))
        fade("CartMask", 0.42 * ramp(t, 0.7, 1.4) * (1 - 0.55 * ramp(t, 1.9, 2.5)))
        for i in range(4):
            objects["WheelMark%d" % i].hide_render = t < 1.8 + 0.2 * i
        for i in range(2):
            objects["PairLine%d" % i].scale.z = max(ramp(t, 2.5 + 0.2 * i, 3.0 + 0.2 * i), 1e-4)
        objects["MidLine"].scale.z = max(ramp(t, 3.0, 3.5), 1e-4)
        objects["CartAxes"].scale = (max(ramp(t, 3.3, 3.8), 1e-4),) * 3

    def classify(t):
        show(("go", "cards"))
        rig(-1.6)
        look((0.35, -2.25, 1.25), (0.55, -2.30, 1.22), (1.66, 0, 0.60), (1.70, 0, 0.60), ease(t / 4.7), 34, 4.0, cam.location + Vector((0.4, 0.8, -0.2)))
        for i in range(3):
            pop = ramp(t, 0.3 + 0.35 * i, 0.8 + 0.35 * i)
            best = ramp(t, 2.4, 2.9)
            steer("Card%d" % i, -0.215 + 0.215 * i, 0.045, 0.98, pop * (1 + 0.08 * best if i == 0 else 1 - 0.08 * best))
            objects["Mini%d" % i].rotation_euler.z = 0.5 + 0.45 * t

    def calibrate(t):
        show(("go", "cloud", "stage"))
        rig(-1.15)
        look((-0.10, -2.55, 1.85), (0.25, -2.65, 1.65), (1.28, 0.15, 0.52), (1.36, 0.15, 0.52), ease(t / 4.7), 32, 8.0, (CART, 0, 0.4))
        steps = [ramp(t, a, a + 0.6) for a in (0.9, 2.0, 3.1)]
        left = 1 - 0.62 * steps[0] - 0.28 * steps[1] - 0.10 * steps[2]
        cloud = objects["Cloud"]
        cloud.rotation_euler = (0, 0, 0.16 * left)
        cloud.location = Vector((-0.10, 0.05, 0.24)) * left
        now = 0 if t < 1.95 else 1 if t < 3.05 else 2
        for i in range(3):
            objects["Stage%d" % i].hide_render = objects["Stage%dPlate" % i].hide_render = i != now or t < 0.6
            floating("Stage%d" % i, screen_spot(0, 0.205, 0.95))

    def servo(t):
        show(("go", "servo"))
        f = ease(min(1, t / 4.4))
        side = 0.24 * (1 - ramp(t, 0.2, 2.6))
        rig(-1.75 + (DOCKED - 0.10 + 1.75) * f, 0.0, side, -0.10 * (1 - ramp(t, 0.5, 2.8)))
        look((0.10, -2.55, 2.35), (0.60, -2.55, 1.35), (0.85, 0, 0.35), (1.15, 0, 0.42), ease(t / 4.7), 32, 7.1, (1.1, 0, 0.3))
        floating("Trial", screen_spot(-0.26, 0.195, 0.95), ramp(t, 0.2, 0.6))

    def safety(t, latched=False):
        """Obstacle walks in from the right: warning zone in shot 8, stop zone in shot 9."""
        x = -1.2
        if latched:
            in_ = 1.55 - 0.62 * ramp(t, 0, 0.8) + 2.6 * ramp(t, 2.0, 4.4)
            state = "halt" if t > 0.7 else "warn"
        else:
            in_ = 3.6 - 2.05 * ramp(t, 0.6, 4.2)
            state = "warn" if in_ < 1.95 else "go"
        layers = [state, "zones", "obstacle"] + (["latched"] if latched and t > 0.9 else [])
        show(layers, ("Cart",))
        rig(x + (0.25 * min(t, 3.0) / 3.0 - 0.25 if not latched else 0))
        spot = Vector((in_, -0.42, 0))
        objects["Obstacle"].location = spot
        objects["Obstacle"].rotation_euler.z = math.pi / 2 if not latched or t < 2.0 else math.pi / 2
        if latched:
            look((1.15, -3.55, 1.95), (0.95, -3.35, 1.85), (-0.55, 0, 0.62), (-0.55, 0, 0.66), ease(t / 4.5), 30, 7.1, (-1, -0.3, 0.8))
        else:
            look((3.0, -4.3, 3.3), (2.4, -4.2, 2.9), (0.25, -0.1, 0.35), (0.10, -0.1, 0.40), ease(t / 4.7), 30, 8.0, (0, 0, 0.5))
        scanner = objects["Truck"].matrix_world @ LIDAR
        near = in_ < 1.95
        objects["Range"].hide_render = not near
        span(objects["Range"], scanner, spot + Vector((-0.10, 0, 0.32)))
        body = objects["Truck"].matrix_world
        floating("ZoneWarn", body @ Vector((2.55, 1.15, 0.12)), 6.5 if not latched else 5)
        floating("ZoneStop", body @ Vector((1.55, 0.45, 0.12)), 6.5 if not latched else 5)
        floating("Early", screen_spot(-0.27, 0.205, 0.95), 1)
        floating("Latched", screen_spot(0.10, 0.180, 0.95), ramp(t, 0.9, 1.2))
        button = objects["StopButton"]
        button.location.y = -0.440 + (0.014 * ramp(t, 0.6, 0.8) if latched else 0)

    def backdrop(t):
        show(("go",))
        rig(-1.6)
        look((3.7, -4.7, 1.95), (0, 0, 0), (-0.4, 0.3, 1.0), (0, 0, 0), 0, 29, 5.6, (0, 0, 1))

    def finale(t):
        show(("go",))
        rig(DOCKED - 0.42 * max(0, t - 1.4) * ramp(t, 1.4, 2.4), 0.115 + 0.24 * ramp(t, 0.0, 1.4), 0, 0, True)
        look((3.4, -2.9, 1.35), (4.3, -4.5, 2.15), (0.5, 0, 0.75), (-0.5, 0.3, 1.0), ease(t / 6), 29, 5.6, (0.5, 0, 0.8))

    return {"01-hall": (0, 4.9, hall, 3.8), "02-frames": (4.9, 9.4, frames, 3.0), "03-signals": (9.4, 13.9, signals, 2.6),
            "04-recognise": (13.9, 18.6, recognise, 4.2), "05-classify": (18.6, 23.3, classify, 3.4), "06-calibrate": (23.3, 28.0, calibrate, 1.7),
            "07-servo": (28.0, 32.7, servo, 1.9), "08-safety": (32.7, 37.4, safety, 3.7), "09-latched": (37.4, 41.9, lambda t: safety(t, True), 3.2),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 4.0)}


run(WORK, build, film_shots)
