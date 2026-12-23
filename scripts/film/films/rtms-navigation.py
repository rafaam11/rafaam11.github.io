"""Film 5: rTMS coil navigation, on a head phantom in a treatment room.

blender -b -P scripts/film/films/rtms-navigation.py -- build | stills ... | frames ... (see lib/film.py)
Every device is a synthetic shape. The distance and tilt read-outs are computed from the scene, not measured data.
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

SLUG = "rtms-navigation"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../..")).replace("\\", "/")
ASSETS, WORK, PICTURES = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG, REPO + "/assets/projects/%s/%s-" % (SLUG, SLUG)

HEAD = Matrix.Translation((0, 0.0, 0.80 - 1.173))  # phantom frame -> room
CENTRE = HEAD @ Vector((0, -0.040, 1.590))
SHOULDER = Vector((0.74, 0.34, 1.10))  # robot shoulder joint
UPPER, FORE = 0.44, 0.44
FLANGE = Vector((0, -0.020, 0.150))  # wrist joint in the coil frame
REST = Matrix.Translation((0.42, -0.18, 1.48)) @ Euler((math.radians(-28), math.radians(24), math.radians(150))).to_matrix().to_4x4()
DEVICES = ("Image", "Tracker", "Tablet", "Robot")


def dots(name, points, radius, mat, parent=None):
    """Many small spheres in one mesh."""
    bm = bmesh.new()
    for p in points:
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=radius, matrix=Matrix.Translation(p))
    return from_bmesh(name, bm, mat, parent, True)


def circle(name, radius, thick, mat, parent, z=0.0):
    return tube(name, [(radius * math.cos(a), radius * math.sin(a), z) for a in np.linspace(0, math.tau, 65)], thick, mat, parent)


def chair(leather, frame):
    """Reclining treatment chair, sitter faces -Y."""
    mats = palette()
    root = empty("Chair")
    box("ChairBase", (0.52, 0.66, 0.05), (0, 0.05, 0.035), mats["grey"], parent=root, round_=0.02)
    box("ChairColumn", (0.20, 0.26, 0.34), (0, 0.06, 0.22), frame, parent=root, round_=0.03)
    box("ChairSeat", (0.56, 0.58, 0.13), (0, -0.04, 0.465), leather, parent=root, round_=0.045)
    box("ChairShell", (0.50, 0.52, 0.05), (0, -0.02, 0.39), frame, parent=root, round_=0.02)
    back = empty("ChairBack", (0, 0.235, 0.50), (math.radians(-17), 0, 0), root)
    box("BackPad", (0.54, 0.11, 0.70), (0, 0, 0.36), leather, parent=back, round_=0.045)
    box("BackShell", (0.48, 0.04, 0.66), (0, 0.065, 0.36), frame, parent=back, round_=0.018)
    leg = empty("ChairLeg", (0, -0.33, 0.45), (math.radians(-32), 0, 0), root)
    box("LegPad", (0.46, 0.09, 0.40), (0, 0, -0.21), leather, parent=leg, round_=0.035)
    for x in (-0.335, 0.335):
        box("ArmPad", (0.09, 0.44, 0.05), (x, -0.02, 0.69), leather, parent=root, round_=0.022)
        box("ArmPost", (0.035, 0.09, 0.27), (x, 0.06, 0.55), frame, parent=root, round_=0.012)
        box("ArmFoot", (0.10, 0.09, 0.035), (x * 0.90, 0.06, 0.43), frame, parent=root, round_=0.01)
    return root


def coil_head(shell, trim):
    """Figure-of-eight coil. Origin: centre of the contact face; +Z points away from the head; the handle runs along -Y."""
    mats = palette()
    root = empty("Coil")
    for x in (-0.043, 0.043):
        cylinder("CoilWing", 0.047, 0.020, (x, 0, 0.011), shell, parent=root, round_=0.007, seg=64)
        circle("CoilGroove", 0.031, 0.0022, trim, root, 0.0205).location.x = x
        cylinder("CoilCap", 0.014, 0.004, (x, 0, 0.022), trim, parent=root, round_=0.0015)
    box("CoilBridge", (0.060, 0.050, 0.028), (0, -0.004, 0.016), shell, parent=root, round_=0.008)
    box("CoilNeck", (0.036, 0.070, 0.026), (0, -0.055, 0.020), shell, parent=root, round_=0.009)
    rod("CoilHandle", (0, -0.075, 0.020), (0, -0.200, 0.026), 0.0145, trim, root, round_=0.005)
    rod("CoilMount", (0, -0.018, 0.026), FLANGE - Vector((0, 0, 0.030)), 0.019, mats["steel"], root)
    cylinder("CoilFlange", 0.036, 0.018, (0, -0.0195, 0.112), mats["black"], parent=root, round_=0.003)
    array = empty("CoilArray", (0, -0.150, 0.075), (math.radians(20), 0, 0), root)
    rod("ArrayPost", (0, -0.150, 0.030), (0, -0.150, 0.078), 0.0035, mats["steel"], root)
    marker_array("CoilBody", [(-0.050, 0.010, 0.010), (0.045, 0.030, 0.010), (0.022, -0.042, 0.010), (-0.030, -0.052, 0.010)], mats["black"], array)
    return root


def robot(shell, joint):
    """Six-axis arm on a wheeled cart. Links are placed by reach()."""
    mats = palette()
    root = empty("RobotCart", (SHOULDER.x, SHOULDER.y, 0))
    box("CartBody", (0.46, 0.54, 0.66), (0, 0.03, 0.44), shell, parent=root, round_=0.07)
    box("CartFoot", (0.56, 0.64, 0.07), (0, 0.03, 0.11), mats["grey"], parent=root, round_=0.03)
    box("CartPanel", (0.22, 0.006, 0.13), (0, -0.2405, 0.58), mats["black"], parent=root, round_=0.004)
    sphere("CartLamp", 0.006, (0.07, -0.245, 0.58), glow("StatusGreen", (0.1, 1.0, 0.35), 4), root, 16)
    for x in (-0.22, 0.22):
        for y in (-0.22, 0.28):
            cylinder("CartWheel", 0.042, 0.028, (x, y, 0.043), mats["rubber"], (0, math.pi / 2, 0), root)
    cylinder("ArmPlinth", 0.095, 0.03, (0, 0, 0.785), joint, parent=root, round_=0.006)
    cylinder("ArmBase", 0.070, 0.26, (0, 0, 0.925), shell, parent=root, round_=0.012, seg=48)
    cylinder("ArmBand", 0.0712, 0.012, (0, 0, 0.93), joint, parent=root, seg=48)
    yaw = empty("ArmYaw", SHOULDER)
    cylinder("ShoulderHub", 0.070, 0.17, (0, 0, 0), shell, (math.pi / 2, 0, 0), yaw, round_=0.016, seg=48)
    cylinder("ShoulderCap", 0.050, 0.182, (0, 0, 0), joint, (math.pi / 2, 0, 0), yaw, round_=0.006, seg=48)
    for name, length, r in (("ArmUpper", UPPER, 0.050), ("ArmFore", FORE, 0.041)):
        part = empty(name)
        rod(name + "Tube", (0, 0, 0.03), (0, 0, length - 0.03), r, shell, part, top=r * 0.86)
        cylinder(name + "Ring", r * 1.03, 0.012, (0, 0, 0.10), joint, parent=part, seg=48)
        cylinder(name + "Hub", r * 1.16, r * 2.9, (0, 0, length), shell, (math.pi / 2, 0, 0), part, round_=0.012, seg=48)
        cylinder(name + "Cap", r * 0.82, r * 3.1, (0, 0, length), joint, (math.pi / 2, 0, 0), part, round_=0.005, seg=48)
    sphere("ArmWrist", 0.044, (0, 0, 0), joint)
    return root


def reach(coil):
    """Place the coil and solve the two-link arm for its wrist joint."""
    objects = bpy.data.objects
    objects["Coil"].matrix_world = coil
    wrist = coil @ FLANGE
    line = wrist - SHOULDER
    far = min(line.length, UPPER + FORE - 0.002)
    along = line.normalized()
    side = along.cross(Vector((0, 0, 1))).normalized()
    lift = side.cross(along)
    a = (UPPER ** 2 - FORE ** 2 + far ** 2) / (2 * far)
    elbow = SHOULDER + along * a + lift * math.sqrt(max(UPPER ** 2 - a ** 2, 0))
    for name, start, end in (("ArmUpper", SHOULDER, elbow), ("ArmFore", elbow, wrist)):
        z = (end - start).normalized()
        turn = Matrix((side.cross(z) * -1, side, z)).transposed()  # hubs stay perpendicular to the arm plane
        if turn.determinant() < 0:
            turn = Matrix((side.cross(z), side, z)).transposed()
        objects[name].matrix_world = Matrix.Translation(start) @ turn.to_4x4()
    objects["ArmYaw"].matrix_world = Matrix.Translation(SHOULDER) @ Matrix.Rotation(math.atan2(line.y, line.x), 4, "Z")
    objects["ArmWrist"].location = wrist


def build():
    reset()
    world(ASSETS + "hdri/hospital_room.hdr", 0.16)
    shell = room(6.0, 5.6, 2.8, (0.50, 0.58, 0.60))
    mats = palette()
    recolor(shell["floor"], textured("FloorWood", "laminate_floor_02", 2.2, (0.80, 0.76, 0.72), 1.0))
    blind_window((-1.55, 2.79, 1.62), 0, 1.7, 1.3, 40)
    cabinet((1.95, 2.52, 0), 0)
    asset("potted_plant_04", (-2.55, 2.45, 0.0), 0.4, 3.2)
    leather = material("Leather", (0.035, 0.075, 0.09), 0.46, coat=0.12, bump=(260, 0.10), rough_noise=0.08)
    white = material("ArmWhite", (0.80, 0.82, 0.82), 0.30, coat=0.35)
    grey = material("ArmGrey", (0.16, 0.18, 0.20), 0.40)
    chair(leather, white)
    robot(white, grey)
    coil_head(material("CoilBlue", (0.02, 0.13, 0.42), 0.30, coat=0.4), material("CoilDark", (0.02, 0.025, 0.035), 0.42))
    monitor_cart((-1.02, 0.62, 0), math.radians(-24), screen("NavScreen", PICTURES + "lead-01.png", 1.3))
    # Tablet on a floor stand.
    stand = empty("Tablet", (-0.72, -0.42, 0), (0, 0, math.radians(-30)))
    cylinder("TabletFoot", 0.15, 0.018, (0, 0, 0.012), mats["white"], parent=stand, round_=0.005, seg=48)
    rod("TabletPole", (0, 0, 0.02), (0, 0, 0.93), 0.011, mats["steel"], stand)
    face_ = empty("TabletHead", (0, -0.012, 0.98), (math.radians(-28), 0, 0), stand)
    box("TabletBody", (0.27, 0.011, 0.185), mat=mats["black"], parent=face_, round_=0.005)
    plane("TabletScreen", 0.250, 0.158, screen("TabletPicture", PICTURES + "gallery-01.png", 1.1), (0, -0.0062, 0), parent=face_)
    _, eyes = tracker((-1.22, -0.62, 1.55), CENTRE)
    tick("room")

    # The phantom sits on a block; a headband carries the head reference.
    skin = material("Silicone", (0.33, 0.265, 0.215), 0.56, sss=0.08, bump=(330, 0.05), rough_noise=0.06)
    bust = append(ASSETS + "phantom.blend", ["Bust"])[0]
    recolor(bust, skin)
    bust.matrix_world = HEAD
    box("PhantomBlock", (0.34, 0.20, 0.27), (0, -0.030, 0.665), mats["white"], round_=0.012)
    faces = [tuple(p.vertices) for p in bust.data.polygons]
    tree = BVHTree.FromPolygons([HEAD @ v.co for v in bust.data.vertices], faces)
    band = []
    for i in range(48):
        a = i / 48 * math.tau
        way = Vector((math.sin(a), -math.cos(a), 0))
        start = Vector((0, CENTRE.y, HEAD.translation.z + 1.622 + 0.006 * math.cos(a)))
        hit = tree.ray_cast(start + way * 0.3, -way)[0]
        band.append(hit + way * 0.0022)
    strap = tube("HeadBand", band + band[:1], 0.0036, mats["black"])
    front, out = band[39], Vector((math.sin(39 / 48 * math.tau), -math.cos(39 / 48 * math.tau), 0))
    rod("HeadPost", front, front + out * 0.028 + Vector((0, 0, 0.010)), 0.0045, mats["steel"])
    head_array = empty("HeadArray", front + out * 0.030 + Vector((0, 0, 0.012)), (out + Vector((0, -0.5, 0.35))).to_track_quat("Z", "Y").to_euler())
    marker_array("HeadBody", [(-0.042, 0.008, 0.010), (0.038, 0.022, 0.010), (0.024, -0.030, 0.010), (-0.020, 0.044, 0.010)], mats["black"], head_array)

    # Left frontal target on the scalp and the frame the coil has to reach (+Z outwards, handle to the back left).
    way = Vector((0.62, -0.42, 0.66)).normalized()
    spot, normal = tree.ray_cast(CENTRE + way * 0.3, -way)[:2]
    normal = (normal * 0.4 + way * 0.6).normalized()
    y = Vector((-0.45, -0.85, 0))
    y = (y - normal * y.dot(normal)).normalized()
    goal = Matrix((y.cross(normal), y, normal)).transposed().to_4x4()
    goal.translation = spot + normal * 0.004
    empty("Goal").matrix_world = goal
    print("NOTE target", [round(c, 3) for c in spot], "wrist reach %.3f of %.3f" % ((goal @ FLANGE - SHOULDER).length, UPPER + FORE), "rest %.3f" % (REST @ FLANGE - SHOULDER).length)

    # Scenes 2-3: one triad per device.
    line = glow("ChainLine", (0.55, 0.80, 1.0), 1.5)
    for name in DEVICES:
        tag(axes("Frame" + name, 0.23, strength=1.4), "frames")
        tag(label("Name" + name, name.upper(), 0.046), "frames")
    for i in range(3):
        tag(rod("Chain%d" % i, (0, 0, 0), (0, 0, 1), 0.0035, line), "chain")

    # Scene 4: the image head with the same landmarks. Scene 5: surface samples.
    ghost = empty("Ghost")
    head_only = twin(bust, "GhostHead", glow("GhostGlow", (0.30, 0.68, 1.0), 0.9, 0.55, rim=True), ghost)
    bm = bmesh.new()
    bm.from_mesh(head_only.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < 1.475], context="VERTS")
    bm.to_mesh(head_only.data)
    bm.free()
    inverse = HEAD.inverted()
    marks = []
    for start, aim_ in (((0, -0.3, 1.588), (0, 1, 0)), ((0.3, -0.040, 1.572), (-1, 0, 0)), ((-0.3, -0.040, 1.572), (1, 0, 0)), ((0, -0.3, 1.550), (0, 1, 0)),
                        ((0.045, -0.3, 1.574), (0, 1, 0)), ((-0.045, -0.3, 1.574), (0, 1, 0))):
        hit = tree.ray_cast(HEAD @ Vector(start), Vector(aim_))[0]
        marks.append(inverse @ hit)
    real, image = glow("MarkReal", (1.0, 0.34, 0.0), 1.6), glow("MarkImage", (0.02, 0.75, 0.10), 1.5)
    body = empty("RealMarks")
    body.matrix_world = HEAD
    for i, p in enumerate(marks):
        sphere("RealMark%d" % i, 0.0046, p, real, body, 20)
        sphere("ImageMark%d" % i, 0.0046, p, image, ghost, 20)
        tag(rod("Pair%d" % i, (0, 0, 0), (0, 0, 1), 0.0009, line), "pairs")
    tag(body, "marks")
    tag(ghost, "ghost")
    scalp = [v.co for v in bust.data.vertices if v.co.z > 1.545]
    cloud = tag(dots("Cloud", spread([tuple(p) for p in scalp[::9]], 420), 0.0017, glow("CloudCyan", (0.0, 0.52, 1.0), 1.5)), "cloud")
    cloud.matrix_world = HEAD
    tick("overlays")

    # Scenes 6-8: bullseye on the target, the aim line and the read-outs.
    eye = empty("Bullseye")
    eye.matrix_world = goal
    red, green = glow("AimRed", (1.0, 0.02, 0.01), 1.4), glow("AimGreen", (0.01, 0.58, 0.05), 1.4)
    circle("RingOuter", 0.046, 0.0016, red, eye, 0.002)
    for r in (0.034, 0.022, 0.010):
        circle("RingInner", r, 0.0012, green, eye, 0.002)
    for way_ in (Vector((1, 0, 0)), Vector((0, 1, 0))):
        for sign in (-1, 1):
            rod("AimCross", way_ * sign * 0.006 + Vector((0, 0, 0.002)), way_ * sign * 0.056 + Vector((0, 0, 0.002)), 0.0009, green, eye)
    tag(eye, "bullseye")
    yellow = glow("AimYellow", (1.0, 0.58, 0.0), 1.5)
    tag(sphere("AimDot", 0.0042, (0, 0, 0), yellow, seg=24), "aim")
    tag(rod("AimLine", (0, 0, 0), (0, 0, 1), 0.0013, yellow), "aim")
    for name, text in (("ReadDist", "Dist.  000 mm"), ("ReadTilt", "Tilt  00.0\u00b0")):
        tag(label(name, text, 0.013), "read")

    # Scene 9: gated steps beside the workstation.
    for i, text in enumerate(("IMAGE", "REGISTRATION", "TARGET", "SESSION")):
        step = label("Step%d" % i, text, 0.034)
        tag(step, "steps")
        lamp = glow("StepGlow%d" % i, (0.05, 0.85, 0.22), 1.8)
        tag(sphere("StepLamp%d" % i, 0.013, (0, 0, 0), lamp, seg=24), "steps")
        if i:
            tag(rod("StepLink%d" % i, (0, 0, 0), (0, 0, 1), 0.0022, line), "steps")

    area("HeadKey", (-0.9, -1.3, 2.3), CENTRE, 0.6, 9, (1.0, 0.95, 0.89))
    area("HeadRim", (0.5, 1.3, 2.2), CENTRE, 0.5, 11, (0.80, 0.90, 1.0))
    reach(REST)
    configure()
    show()
    bake_light((0, 0, 1.40), (2.95, 2.75, 1.38))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects = bpy.data.objects
    goal = objects["Goal"].matrix_world.copy()
    tracker_frame = objects["TrackerHead"].matrix_world.copy()
    tablet_frame = objects["TabletHead"].matrix_world.copy()
    centre = CENTRE
    spot = goal.translation.copy()
    homes = {"Image": Matrix.Translation(CENTRE + Vector((0, -0.02, 0.20))) @ Euler((0.5, 0.2, 0.5)).to_matrix().to_4x4(),
             "Tracker": Matrix.Translation(tracker_frame.translation + Vector((0, 0, 0.10))) @ tracker_frame.to_3x3().to_4x4(),
             "Tablet": Matrix.Translation(tablet_frame.translation + Vector((0, 0, 0.13))) @ tablet_frame.to_3x3().to_4x4(),
             "Robot": Matrix.Translation(SHOULDER + Vector((0.05, -0.16, -0.10))) @ Euler((0, 0, 2.3)).to_matrix().to_4x4()}

    def between(a, b, f):
        spin = a.to_quaternion().slerp(b.to_quaternion(), f)
        return Matrix.Translation(a.translation.lerp(b.translation, f)) @ spin.to_matrix().to_4x4()

    def offset(slide=(0, 0), away=0.0, tilt=0.0, roll=0.0):
        """Coil pose relative to the goal: metres and degrees."""
        return goal @ Matrix.Translation((slide[0], slide[1], away)) @ Euler((math.radians(tilt), math.radians(roll), 0)).to_matrix().to_4x4()

    def place(name, loc, scale=1.0):
        objects[name].location = loc
        objects[name].scale = (scale,) * 3
        face(objects[name], cam)

    def frames(moved, chain):
        for i, name in enumerate(DEVICES):
            slot = Matrix.Translation((-0.86 + i * 0.48, -0.60, 1.65)) @ Euler((0.42, 0, -0.42)).to_matrix().to_4x4()
            now = between(homes[name], slot, moved)
            objects["Frame" + name].matrix_world = now
            low = -0.075
            place("Name" + name, now.translation + Vector((0, -0.02 - 0.16 * (1 - moved), low * moved + (1 - moved) * {"Image": 0.27, "Tracker": -0.26}.get(name, -0.11))))
        for i in range(3):
            a, b = (objects["Frame" + DEVICES[k]].matrix_world.translation for k in (i, i + 1))
            span(objects["Chain%d" % i], a, b, 0.0, max(min(chain * 3 - i, 1), 0))

    def opening(t):
        show()
        reach(REST)
        f = ease(t / 4.9)
        shoot(cam, mix((1.55, -2.45, 1.62), (0.85, -1.95, 1.50), f), mix((-0.15, 0.1, 0.98), (-0.05, 0.05, 1.12), f), 30, 4.0, centre)

    def scattered(t):
        show(("frames",))
        reach(REST)
        f = ease(t / 4.5)
        shoot(cam, mix((0.35, -2.75, 1.72), (0.15, -2.70, 1.66), f), (-0.28, 0.0, 1.22), 27, 8.0, centre)
        frames(0, 0)
        for i, name in enumerate(DEVICES):
            grown = max(ramp(t, 0.3 + i * 0.45, 0.8 + i * 0.45), 1e-4)
            objects["Frame" + name].scale = (grown,) * 3
            objects["Name" + name].scale = (grown,) * 3

    def aligned(t):
        show(("frames", "chain"))
        reach(REST)
        f = ease(t / 4.5)
        shoot(cam, mix((0.15, -2.70, 1.66), (0.0, -2.25, 1.55), f), mix((-0.28, 0.0, 1.22), (0.0, 0.0, 1.30), f), 27, 8.0, mix(centre, (0, -0.55, 1.42), f))
        for name in DEVICES:
            objects["Frame" + name].scale = (1, 1, 1)
        frames(ramp(t, 0.4, 2.2), ramp(t, 2.2, 3.4))

    def head_view(a, b, f, lens, fstop=5.6, target=(0, -0.01, -0.02), target_b=None):
        shoot(cam, centre + Vector(a).lerp(Vector(b), f), centre + Vector(target).lerp(Vector(target_b or target), f), lens, fstop, centre + Vector((0, -0.06, 0)))

    def landmarks(t):
        show(("marks", "ghost", "pairs"), ("HeadArray", "HeadPost", "HeadBand", "Tablet"))
        reach(REST)
        move = ramp(t, 2.0, 3.7)
        away = Matrix.Translation(centre) @ Matrix.Rotation(math.radians(-24 * (1 - move)), 4, "Z") @ Matrix.Translation(-centre)
        ghost = Matrix.Translation(Vector((-0.255, -0.03, 0.015)) * (1 - move)) @ away @ HEAD
        objects["Ghost"].matrix_world = ghost
        for i in range(6):
            grown = max(ramp(t, 0.3 + i * 0.18, 0.6 + i * 0.18), 1e-4)
            objects["RealMark%d" % i].scale = objects["ImageMark%d" % i].scale = (grown,) * 3
            local = objects["RealMark%d" % i].location
            span(objects["Pair%d" % i], ghost @ local, HEAD @ local, 0, ramp(t, 1.0 + i * 0.1, 1.5 + i * 0.1) if move < 0.97 else 0)
        head_view((-0.22, -0.86, 0.10), (-0.10, -0.80, 0.08), ease(t / 4.7), 45, 8.0, (-0.115, 0, -0.03), (-0.04, 0, -0.03))

    def surface(t):
        show(("cloud",), ("HeadArray", "HeadPost", "HeadBand", "Tablet"))
        reach(REST)
        # Each pass closes part of the remaining gap, as an iterative fit does.
        left = 1.0
        for i in range(5):
            left *= 1 - 0.62 * ramp(t, 0.8 + i * 0.6, 1.2 + i * 0.6)
        left *= 1 - ramp(t, 3.6, 4.0)
        turn = Matrix.Translation(centre) @ Euler([math.radians(a) * left for a in (9, -11, 16)]).to_matrix().to_4x4() @ Matrix.Translation(-centre)
        objects["Cloud"].matrix_world = Matrix.Translation(Vector((-0.045, -0.040, 0.050)) * left) @ turn @ HEAD
        head_view((-0.42, -0.62, 0.16), (-0.20, -0.72, 0.18), ease(t / 4.7), 50, 8.0, (0, 0, 0.0))

    def goal_view(a, b, f, lens, fstop=5.6, target=(0, 0, 0)):
        shoot(cam, goal @ Vector(a).lerp(Vector(b), f), goal @ Vector(target), lens, fstop, spot)

    def aim_at(slide, away):
        tip = goal @ Vector((slide[0], slide[1], 0.004))
        objects["AimDot"].location = tip
        span(objects["AimLine"], tip, goal @ Vector((slide[0] * 1.6, slide[1] * 1.6, away)))

    def bullseye(t):
        show(("bullseye", "aim"), ("Coil", "Arm", "Tablet", "HeadArray", "HeadPost", "HeadBand"))
        left = 1 - ramp(t, 1.0, 3.8)
        aim_at((0.040 * left * math.cos(left * 2.2), 0.036 * left * math.sin(left * 2.2 + 0.4)), 0.09)
        goal_view((-0.10, 0.12, 0.40), (-0.05, 0.05, 0.36), ease(t / 4.7), 52, 6.3)

    def guidance(t):
        show(("bullseye", "aim", "read"), ("Tablet",))
        near = ramp(t, 0.6, 4.2)
        away, tilt = 0.088 - 0.058 * near, 21 - 14 * near
        coil = offset((0.012 * (1 - near), 0.010), away, tilt * 0.55, tilt * 0.835)
        reach(coil)
        objects["AimDot"].location = goal @ Vector((0, 0, 0.004))
        span(objects["AimLine"], spot, coil.translation)
        shoot(cam, centre + mix((-0.28, -0.66, 0.24), (-0.22, -0.64, 0.23), ease(t / 4.7)), centre + Vector((0.075, -0.03, 0.085)), 45, 7.1, spot)
        angle = math.degrees(coil.to_3x3().col[2].angle(goal.to_3x3().col[2]))
        objects["ReadDist"].data.body = "Dist.  %d mm" % round((coil.translation - spot).length * 1000)
        objects["ReadTilt"].data.body = "Tilt  %.1f\u00b0" % angle
        turn = cam.matrix_world.to_3x3()
        for name, up in (("ReadDist", 0.070), ("ReadTilt", 0.046)):
            place(name, spot + turn @ Vector((-0.155, up, 0.03)))

    def contact(t):
        show(("bullseye",), ("Tablet",))
        near = ramp(t, 0.3, 2.8)
        reach(offset((0, 0.010 * (1 - near)), 0.030 * (1 - near) + 0.002, 3.9 * (1 - near), 5.8 * (1 - near)))
        f = ease(t / 4.7)
        shoot(cam, centre + mix((-0.30, -0.78, 0.26), (-0.52, -1.02, 0.34), f), centre + mix((0.09, 0, 0.05), (0.16, 0.05, 0.04), f), 42, 5.6, spot)

    def steps(t):
        show(("steps",), ("Tablet",))
        reach(offset(away=0.002))
        f = ease(t / 4.5)
        shoot(cam, mix((-0.80, -0.92, 1.52), (-0.72, -0.86, 1.50), f), (-0.98, 0.62, 1.44), 30, 5.6, (-1.0, 0.55, 1.42))
        turn = cam.matrix_world.to_3x3()
        origin = cam.matrix_world.translation
        places = []
        for i in range(4):
            done = ramp(t, 0.5 + i * 0.75, 0.85 + i * 0.75)
            at = origin + turn @ Vector((0.40, 0.20 - i * 0.115, -1.05))
            place("Step%d" % i, at + turn @ Vector((0.0, -0.012, 0)), 0.55 + 0.25 * done)
            objects["StepLamp%d" % i].location = at + turn @ Vector((-0.155, 0, 0))
            objects["StepLamp%d" % i].scale = (0.45 + 0.35 * done,) * 3
            fade("StepGlow%d" % i, 0.25 + 0.75 * done)
            places.append((objects["StepLamp%d" % i].location.copy(), done))
        for i in range(1, 4):
            span(objects["StepLink%d" % i], places[i - 1][0], places[i][0], 0.12, 0.12 + 0.76 * places[i][1])

    def backdrop(t):
        show()
        reach(offset(away=0.002))
        shoot(cam, (0.55, -1.95, 1.52), (-0.20, 0.1, 1.12), 32, 4.0, centre)

    def finale(t):
        show()
        reach(offset(away=0.002))
        f = ease(t / 6)
        shoot(cam, mix((0.55, -1.35, 1.52), (1.35, -2.50, 1.66), f), mix((0.02, 0.0, 1.20), (-0.18, 0.15, 1.0), f), 30, 4.0, centre)

    return {"01-room": (0, 4.9, opening, 3.6), "02-scattered": (4.9, 9.4, scattered, 3.4), "03-aligned": (9.4, 13.9, aligned, 4.0),
            "04-landmarks": (13.9, 18.6, landmarks, 1.8), "05-surface": (18.6, 23.3, surface, 1.4), "06-bullseye": (23.3, 28.0, bullseye, 2.2),
            "07-guidance": (28.0, 32.7, guidance, 2.0), "08-contact": (32.7, 37.4, contact, 3.4), "09-steps": (37.4, 41.9, steps, 3.4),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.2)}


run(WORK, build, film_shots)
