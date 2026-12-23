"""Film 7: SKADI tracking software on a tracking test bench with generic equipment.

blender -b -P scripts/film/films/skadi-tracking-software.py -- build | stills ... | frames ... (see lib/film.py)
"""
import math
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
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

SLUG = "skadi-tracking-software"
ROOT = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/")
REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../..")).replace("\\", "/")
ASSETS, WORK, PICTURES = ROOT + "/assets/", ROOT + "/work/%s/" % SLUG, REPO + "/assets/projects/%s/skadi-" % SLUG

DESK = 0.78
STAGE = Vector((-0.12, -0.02, DESK))
BALLS = [(-0.052, -0.022, 0.012), (0.050, -0.034, 0.012), (0.034, 0.046, 0.012), (-0.030, 0.034, 0.012)]
TRAY = Vector((0.40, -0.10, DESK + 0.190))
SHOULDER = Vector((1.52, 0.42, 1.08))
UPPER, FORE = 0.42, 0.42
FLANGE = Vector((0, 0, 0.170))  # wrist joint in the tool frame
TARGET = Matrix.Translation((0.86, -0.02, DESK + 0.075)) @ Euler((math.radians(12), math.radians(-10), math.radians(20))).to_matrix().to_4x4()
REST = Matrix.Translation((1.02, 0.02, 1.16)) @ Euler((math.radians(-16), math.radians(-14), math.radians(30))).to_matrix().to_4x4()
NEAR = Matrix.Translation((0.88, -0.02, 0.995)) @ Euler((math.radians(6), math.radians(-6), math.radians(20))).to_matrix().to_4x4()


def robot(shell, joint):
    """Generic arm on a pedestal. Links are placed by reach()."""
    mats = palette()
    box("PlinthBody", (0.36, 0.36, 0.72), (SHOULDER.x, SHOULDER.y, 0.40), joint, round_=0.02)
    box("PlinthFoot", (0.52, 0.52, 0.04), (SHOULDER.x, SHOULDER.y, 0.02), mats["steel"], round_=0.006)
    cylinder("ArmFlange", 0.105, 0.03, (SHOULDER.x, SHOULDER.y, 0.775), mats["steel"], round_=0.004)
    cylinder("ArmBase", 0.075, 0.24, (SHOULDER.x, SHOULDER.y, 0.905), shell, round_=0.012)
    yaw = empty("ArmYaw", SHOULDER)
    cylinder("ShoulderHub", 0.074, 0.18, (0, 0, 0), shell, (math.pi / 2, 0, 0), yaw, round_=0.016)
    cylinder("ShoulderCap", 0.052, 0.194, (0, 0, 0), joint, (math.pi / 2, 0, 0), yaw, round_=0.006)
    for name, length, r in (("ArmUpper", UPPER, 0.050), ("ArmFore", FORE, 0.040)):
        part = empty(name)
        rod(name + "Tube", (0, 0, 0.03), (0, 0, length - 0.03), r, shell, part, top=r * 0.86)
        cylinder(name + "Ring", r * 1.03, 0.012, (0, 0, 0.10), joint, parent=part)
        cylinder(name + "Hub", r * 1.16, r * 2.9, (0, 0, length), shell, (math.pi / 2, 0, 0), part, round_=0.012)
        cylinder(name + "Cap", r * 0.82, r * 3.1, (0, 0, length), joint, (math.pi / 2, 0, 0), part, round_=0.005)
    sphere("ArmWrist", 0.043, (0, 0, 0), joint)
    tool = empty("Tool")
    rod("ToolNeck", (0, 0, 0.085), FLANGE, 0.026, shell, tool)
    cylinder("ToolFlange", 0.036, 0.016, (0, 0, 0.088), mats["steel"], parent=tool, round_=0.003)
    box("ToolBody", (0.070, 0.046, 0.040), (0, 0, 0.060), joint, parent=tool, round_=0.006)
    for x in (-0.022, 0.022):
        box("ToolJaw", (0.010, 0.022, 0.048), (x, 0, 0.018), mats["steel"], parent=tool, round_=0.002)
    plate = empty("ToolArray", (0, -0.060, 0.082), (math.radians(62), 0, 0), tool)
    rod("ToolPost", (0, -0.020, 0.070), (0, -0.060, 0.080), 0.004, mats["steel"], tool)
    marker_array("ToolBody2", [(-0.040, -0.016, 0.010), (0.038, -0.026, 0.010), (0.026, 0.034, 0.010), (-0.022, 0.028, 0.010)], mats["black"], plate)


def reach(tool):
    """Place the tool and solve the two-link arm for its wrist joint."""
    objects = bpy.data.objects
    objects["Tool"].matrix_world = tool
    wrist = tool @ FLANGE
    line = wrist - SHOULDER
    far = min(line.length, UPPER + FORE - 0.002)
    along = line.normalized()
    side = along.cross(Vector((0, 0, 1))).normalized()
    lift = side.cross(along)
    a = (UPPER ** 2 - FORE ** 2 + far ** 2) / (2 * far)
    elbow = SHOULDER + along * a + lift * math.sqrt(max(UPPER ** 2 - a ** 2, 0))
    for name, start, end in (("ArmUpper", SHOULDER, elbow), ("ArmFore", elbow, wrist)):
        z = (end - start).normalized()
        turn = Matrix((side.cross(z), side, z)).transposed()
        objects[name].matrix_world = Matrix.Translation(start) @ turn.to_4x4()
    objects["ArmYaw"].matrix_world = Matrix.Translation(SHOULDER) @ Matrix.Rotation(math.atan2(line.y, line.x), 4, "Z")
    objects["ArmWrist"].location = wrist


def stage(mats, plate):
    """Rail, carriage, turntable and tilt bracket that carry the marker under test."""
    dark = material("StageBlack", (0.035, 0.038, 0.045), 0.36, 0.6)
    box("RailBase", (0.62, 0.095, 0.016), STAGE + Vector((0, 0, 0.008)), plate, round_=0.002)
    for y in (-0.028, 0.028):
        box("Rail", (0.60, 0.010, 0.012), STAGE + Vector((0, y, 0.022)), mats["steel"], round_=0.001)
    for x in (-0.30, 0.30):
        box("RailEnd", (0.018, 0.095, 0.036), STAGE + Vector((x, 0, 0.026)), dark, round_=0.002)
    rod("RailScrew", STAGE + Vector((-0.29, 0, 0.024)), STAGE + Vector((0.29, 0, 0.024)), 0.005, mats["steel"])
    carriage = empty("Carriage", STAGE)
    box("CarriageBlock", (0.10, 0.10, 0.022), (0, 0, 0.040), dark, parent=carriage, round_=0.003)
    cylinder("TurnBase", 0.044, 0.018, (0, 0, 0.060), plate, parent=carriage, round_=0.002, seg=64)
    turn = empty("Turntable", (0, 0, 0.070), parent=carriage)
    cylinder("TurnDisc", 0.040, 0.010, (0, 0, 0.004), dark, parent=turn, round_=0.0015, seg=64)
    for i in range(24):
        a = i / 24 * math.tau
        box("TurnTick", (0.0008, 0.005 if i % 6 else 0.009, 0.0004), (0.0345 * math.cos(a), 0.0345 * math.sin(a), 0.0093), mats["white"], (0, 0, a - math.pi / 2), turn, 0)
    rod("TurnPost", (0, 0, 0.008), (0, 0, 0.082), 0.0070, mats["steel"], turn)
    for x in (-0.017, 0.017):
        box("Fork", (0.005, 0.018, 0.034), (x, 0, 0.096), dark, parent=turn, round_=0.001)
    box("ForkBase", (0.040, 0.018, 0.006), (0, 0, 0.080), dark, parent=turn, round_=0.001)
    tilt = empty("Tilt", (0, 0, 0.104), parent=turn)
    rod("TiltAxle", (-0.022, 0, 0), (0.022, 0, 0), 0.0036, mats["steel"], tilt)
    rod("TiltPost", (0, 0, 0), (0, 0, 0.022), 0.0045, mats["steel"], tilt)
    array = empty("TestArray", (0, 0, 0.028), parent=tilt)
    marker_array("Test", BALLS, mats["black"], array)


def tray(mats):
    """Synthetic U-shaped lattice tray with a marker plate on its handle."""
    resin = material("TrayResin", (0.46, 0.66, 0.72), 0.34, coat=0.3, sss=0.05)
    cylinder("TrayFoot", 0.055, 0.014, (TRAY.x, TRAY.y + 0.035, DESK + 0.007), mats["black"], round_=0.003)
    rod("TrayPole", (TRAY.x, TRAY.y + 0.035, DESK + 0.01), (TRAY.x, TRAY.y + 0.035, TRAY.z - 0.004), 0.005, mats["steel"])
    root = empty("Tray", TRAY)
    sphere("TrayJoint", 0.0085, (0, 0.035, 0), mats["steel"], root)

    def arch(r, a, z):
        return Vector((r * math.sin(a), 0.020 - r * 1.32 * max(math.cos(a), -0.42), z))

    angles = np.linspace(-1.98, 1.98, 27)
    for z in (0.004, 0.011):
        for r in (0.023, 0.030, 0.037):
            tube("TrayRib", [arch(r, a, z) for a in np.linspace(-1.98, 1.98, 65)], 0.00095, resin, root)
        for a in angles:
            rod("TrayBar", arch(0.023, a, z), arch(0.037, a, z), 0.0008, resin, root)
    for a in angles[::2]:
        for r in (0.023, 0.037):
            rod("TrayPin", arch(r, a, 0.004), arch(r, a, 0.011), 0.0008, resin, root)
    rod("TrayBridge", arch(0.023, -1.98, 0.004), arch(0.023, 1.98, 0.004), 0.0022, resin, root)
    box("TrayHandle", (0.016, 0.060, 0.006), (0, -0.056, 0.0075), resin, parent=root, round_=0.002)
    array = empty("TrayArray", (0, -0.094, 0.020), (math.radians(34), 0, 0), root)
    marker_array("TrayBody", [(-0.032, -0.010, 0.010), (0.030, -0.020, 0.010), (0.020, 0.026, 0.010), (-0.018, 0.024, 0.010)], mats["black"], array, 0.0052)
    rod("TrayPost", (0, -0.080, 0.008), (0, -0.094, 0.020), 0.003, mats["steel"], root)


def ct_picture():
    pieces = append(ASSETS + "skull.blend", ["Cranium", "Mandible", "TeethUpper", "TeethLower"])
    images = slices.sections(pieces, Vector((0.012, -0.052, -0.070)), pixels=420)
    gap = np.full((420, 12, 3), 0.10)
    parts = []
    for name in ("axial", "coronal", "sagittal"):
        parts += [slices.tint(images[name]), gap]
    slices.save("Ct", np.concatenate(parts[:-1], axis=1), WORK + "ct.png")
    for obj in pieces:
        bpy.data.objects.remove(obj)


def build():
    reset()
    world(ASSETS + "hdri/studio_small_09.hdr", 0.16)
    ct_picture()
    shell = room(6.4, 5.6, 2.9, (0.60, 0.64, 0.68), (0.34, 0.37, 0.40))
    mats = palette()
    recolor(shell["floor"], textured("FloorConcrete", "concrete_floor_painted", 2.4, (0.72, 0.76, 0.80), 1.0))
    blind_window((-1.75, 2.79, 1.66), 0, 1.6, 1.3, 45)
    plate = material("StagePlate", (0.42, 0.44, 0.47), 0.34, 0.9, rough_noise=0.08)
    top = material("BenchTop", (0.135, 0.150, 0.170), 0.46, coat=0.12, rough_noise=0.06)
    desk((0, 0.20, 0), 0, 2.1, 0.95, DESK, top)
    desk_monitor((-0.52, 0.44, DESK), 0.24, PICTURES + "desktop-tracker-6dof-01.png", 0.60)
    keyboard((-0.66, -0.06, DESK), 0.12)
    mouse((-0.40, -0.16, DESK), 0)
    asset("steel_frame_shelves_01", (0.75, 2.45, 0), 0)
    asset("plastic_crate_03", (-0.35, 2.40, 0), 0.2)
    asset("industrial_pastic_container", (2.55, 2.30, 0), -0.4)
    asset("metal_stool_02", (-0.95, -0.85, 0), 0.3)
    asset("desk_lamp_arm_01", (0.10, 0.52, DESK), math.pi, 0.75)
    asset("screwdrivers_02", (0.16, 0.24, DESK), 0.4)
    stage(mats, plate)
    tray(mats)
    # Target marker on a low block, and two spare markers waiting at the back of the bench.
    base = empty("Target")
    base.matrix_world = TARGET
    marker_array("TargetBody", [(-0.044, -0.018, 0.010), (0.040, -0.030, 0.010), (0.028, 0.038, 0.010), (-0.026, 0.030, 0.010)], mats["black"], base)
    box("TargetBlock", (0.075, 0.075, 0.060), (0.86, -0.02, DESK + 0.030), plate, round_=0.003)
    for i, (x, y, turn) in enumerate(((0.36, 0.42, 0.5), (0.56, 0.46, -0.4))):
        cylinder("SpareFoot", 0.034, 0.010, (x, y, DESK + 0.005), plate, round_=0.002)
        rod("SparePost", (x, y, DESK), (x, y, DESK + 0.10 + 0.03 * i), 0.004, mats["steel"])
        spare = empty("Spare%d" % i, (x, y, DESK + 0.105 + 0.03 * i), (math.radians(38), 0, turn))
        marker_array("SpareBody%d" % i, [(-0.036 - 0.006 * i, -0.010, 0.010), (0.034, -0.022, 0.010), (0.020 + 0.012 * i, 0.032, 0.010), (-0.020, 0.036, 0.010)], mats["black"], spare)
    robot(material("ArmWhite", (0.80, 0.81, 0.82), 0.30, coat=0.35), material("ArmSlate", (0.05, 0.12, 0.20), 0.36, coat=0.2))
    reach(REST)
    root, eyes = tracker((-1.45, 0.30, 1.72), STAGE + Vector((0.2, 0, 0.12)))
    bpy.context.view_layer.update()
    eye = eyes.matrix_world.copy()
    tick("room")

    # Scenes 2-3: three applications, three different ways to connect.
    tones = [glow(n, c, 1.8) for n, c in (("LinkAmber", (1.0, 0.42, 0.02)), ("LinkViolet", (0.42, 0.20, 1.0)), ("LinkCyan", (0.0, 0.62, 0.95)))]
    for i, name in enumerate(("medical-ct-workspace-01", "medical-tray-01", "industrial-robot-field-01")):
        tag(panel("App%d" % i, PICTURES + name + ".png", (0.42, 0.34, 0.215)[i]), "apps")
        tag(rod("Way%d" % i, (0, 0, 0), (0, 0, 1), 0.0035, tones[i]), "apps")
        for k in range(9):
            tag(rod("Dash%d_%d" % (i, k), (0, 0, 0), (0, 0, 1), 0.0035, tones[i]), "apps")
        tag(label("State%d" % i, ("status = 1", "OPEN", "true")[i], 0.036), "states")
        tag(sphere("StateLamp%d" % i, 0.013, (0, 0, 0), glow("Lamp%d" % i, ((0.05, 0.85, 0.22), (1.0, 0.55, 0.02), (0.75, 0.80, 0.85))[i], 2.0), seg=24), "states")

    # Scene 4: sight lines and lit markers.
    line = glow("SightLine", (0.35, 0.72, 1.0), 1.2)
    lit = glow("BallLit", (0.45, 0.85, 1.0), 2.6)
    array = bpy.data.objects["TestArray"]
    for i, p in enumerate(BALLS):
        tag(sphere("Lit%d" % i, 0.0069, p, lit, array, 24), "lit")
        tag(rod("Sight%d" % i, (0, 0, 0), (0, 0, 1), 0.0011, line), "sight")
        tag(label("BallNo%d" % i, str(i + 1), 0.0105), "define")
    # Scene 5: distances between the balls define the marker.
    edge, good = glow("EdgeAmber", (1.0, 0.45, 0.02), 1.8), glow("EdgeGood", (0.05, 0.85, 0.25), 1.8)
    pairs = [(a, b) for a in range(4) for b in range(a + 1, 4)]
    for k, (a, b) in enumerate(pairs):
        tag(rod("Edge%d" % k, BALLS[a], BALLS[b], 0.0009, edge, array), "define")
        tag(rod("Good%d" % k, BALLS[a], BALLS[b], 0.0010, good, array), "good")
        if k in (0, 1, 3, 5):
            tag(label("Gap%d" % k, "%.1f mm" % ((Vector(BALLS[a]) - Vector(BALLS[b])).length * 1000), 0.0080), "define")
    # Scene 6: pose read-out.
    tag(axes("TestAxes", 0.085, array, (0, 0, 0.012), strength=1.6), "pose")
    tag(axes("TrackerAxes", 0.20, None, strength=1.5), "pose").matrix_world = eye
    tag(label("ReadMove", "X -0000.0   Y -0000.0   Z -0000.0 mm", 0.0135), "pose")
    tag(label("ReadTurn", "Rx -000.0   Ry -000.0   Rz -000.0 deg", 0.0135), "pose")
    # Scene 7: one call, two handled outcomes.
    white, green, red = glow("FlowWhite", (0.62, 0.80, 1.0), 1.6), glow("FlowGreen", (0.05, 0.85, 0.25), 1.8), glow("FlowRed", (1.0, 0.09, 0.03), 1.8)
    for name, text in (("NodeOpen", "OpenEx()"), ("NodeYes", "SUCCESS"), ("NodeNo", "ERROR"), ("NodeTrack", "TRACKING"), ("NodeSafe", "HANDLED")):
        tag(label(name, text, 0.026), "flow")
    for name, mat in (("FlowIn", white), ("FlowYes", green), ("FlowYes2", green), ("FlowNo", red), ("FlowNo2", red)):
        tag(rod(name, (0, 0, 0), (0, 0, 1), 0.0016, mat), "flow")
    tag(sphere("PulseYes", 0.0060, (0, 0, 0), green, seg=24), "flow")
    tag(sphere("PulseNo", 0.0060, (0, 0, 0), red, seg=24), "flow")
    # Scene 8: section view that follows the tray.
    ct = tag(panel("CtView", WORK + "ct.png", 0.42), "ct")
    cross = glow("CrossGreen", (0.10, 0.95, 0.30), 1.4)
    for i in range(3):
        rod("CrossH%d" % i, (-0.068, 0, 0), (0.068, 0, 0), 0.0005, cross, ct)
        rod("CrossV%d" % i, (0, 0, -0.068), (0, 0, 0.068), 0.0005, cross, ct)
    tag(ct, "ct")
    tag(axes("TrayAxes", 0.050, bpy.data.objects["TrayArray"], (0, 0, 0.010), strength=1.6), "ct")
    # Scene 9: robot end and target marker frames.
    tag(axes("ToolAxes", 0.080, bpy.data.objects["ToolArray"], (0, 0, 0.010), strength=1.6), "robot")
    tag(axes("TargetAxes", 0.080, base, (0, 0, 0.010), strength=1.6), "robot")
    tag(rod("Between", (0, 0, 0), (0, 0, 1), 0.0015, glow("LinkCyan", (0, 0, 0))), "robot")
    for name, text in (("NameTool", "ROBOT END"), ("NameTarget", "TARGET")):
        tag(label(name, text, 0.020), "robot")
    tick("overlays")

    area("BenchKey", (-0.8, -1.5, 2.4), STAGE + Vector((0.2, 0, 0.1)), 0.6, 15, (1.0, 0.95, 0.89))
    area("BenchRim", (0.9, 1.6, 2.4), STAGE + Vector((0.3, 0, 0.1)), 0.5, 15, (0.80, 0.90, 1.0))
    configure()
    show()
    bake_light((0, 0, 1.45), (3.15, 2.75, 1.43))
    tick("bake")
    bpy.ops.wm.save_as_mainfile(filepath=WORK + "set.blend", compress=False)


def film_shots(cam):
    objects = bpy.data.objects
    eye = objects["TrackerHead"].matrix_world.copy()
    source = eye.translation.copy()

    def steer(name, right, up, back, turn_=0.0):
        obj = objects[name]
        turn = cam.matrix_world.to_3x3()
        obj.matrix_world = Matrix.Translation(cam.matrix_world @ Vector((right, up, -back))) @ (turn @ Matrix.Rotation(-math.pi / 2, 3, "X") @ Matrix.Rotation(turn_, 3, "Z")).to_4x4()

    def look(a, b, ta, tb, f, lens, fstop, focus):
        shoot(cam, mix(a, b, f), mix(ta, tb, f), lens, fstop, focus)

    def bench(x=0.0, yaw=18, tilt=26, tray_=(0, 0, 0), tray_turn=(0, 0, 0), tool=REST):
        """Pose everything that moves, so no shot inherits another one's state."""
        objects["Carriage"].location = STAGE + Vector((x, 0, 0))
        objects["Turntable"].rotation_euler.z = math.radians(yaw)
        objects["Tilt"].rotation_euler.x = math.radians(tilt)
        objects["Tray"].location = TRAY + Vector(tray_)
        objects["Tray"].rotation_euler = [math.radians(a) for a in tray_turn]
        reach(tool)
        bpy.context.view_layer.update()

    def test():
        return objects["TestArray"].matrix_world

    def floating(name, right, up, back, scale=1.0):
        obj = objects[name]
        obj.location = cam.matrix_world @ Vector((right, up, -back))
        obj.scale = (max(scale, 1e-4),) * 3
        face(obj, cam)
        return obj

    def lab(t):
        show()
        bench(0.06 * math.sin(t * 0.8), 18 + 9 * t)
        look((0.42, -0.72, 1.12), (1.05, -1.95, 1.62), (-0.10, 0.02, 0.92), (-0.05, 0.35, 0.98), ease(t / 4.9), 31, 4.0, STAGE + Vector((0, 0, 0.2)))

    APPS = ((-0.36, 0.120, 1.30), (0.10, 0.150, 1.38), (0.48, 0.110, 1.30))

    def apps(t, states=False):
        show(("apps", "states") if states else ("apps",), ("Monitor",))
        bench()
        f = ease((t + (4.5 if states else 0)) / 9.0)
        look((0.55, -1.75, 1.52), (0.40, -1.62, 1.48), (-0.10, 0.35, 1.18), (-0.06, 0.35, 1.18), f, 32, 5.6, (0.1, -0.35, 1.25))
        for i, (x, y, z) in enumerate(APPS):
            steer("App%d" % i, x, y + 0.004 * math.sin(t * 1.2 + i * 2), z, (0.16, 0, -0.16)[i])
            end = cam.matrix_world @ Vector((x, y - (0.128, 0.126, 0.130)[i], -z))
            grow = 1.0 if states else ramp(t, 0.4 + 0.7 * i, 1.5 + 0.7 * i)
            way, dashes = objects["Way%d" % i], [objects["Dash%d_%d" % (i, k)] for k in range(9)]
            for d in dashes + [way]:
                d.hide_render = True
            if i == 0:  # solid, dashed, stepped: three separate implementations
                way.hide_render = False
                span(way, source, end, 0.06, 0.06 + 0.94 * grow)
            elif i == 1:
                for k, d in enumerate(dashes):
                    a, b = 0.06 + k * 0.105, 0.06 + k * 0.105 + 0.06
                    d.hide_render = b > 0.06 + 0.94 * grow
                    span(d, source, end, a, min(b, 1))
            else:
                corner = [source.lerp(end, 0.06), Vector((source.x + 0.25, source.y - 0.25, 1.98)), Vector((end.x, end.y, 1.98)), end]
                for k in range(3):
                    part = max(0.0, min(1.0, grow * 3 - k))
                    dashes[k].hide_render = part <= 0
                    span(dashes[k], corner[k], corner[k + 1], 0, part)
            if states:
                pop = ramp(t, 0.5 + 0.8 * i, 0.9 + 0.8 * i)
                floating("State%d" % i, x + 0.012, y - 0.190, z - 0.02, pop)
                lamp = objects["StateLamp%d" % i]
                lamp.location = cam.matrix_world @ Vector((x - (0.125, 0.080, 0.075)[i], y - 0.178, -z + 0.03))
                blink = 1.0 if i == 0 else 0.55 + 0.45 * math.sin(t * (7 if i == 1 else 2.5)) ** 2
                lamp.scale = (max(pop * blink, 1e-4),) * 3

    def recognise(t):
        show(("lit", "sight"))
        bench(0.0, 18 + 6 * math.sin(t * 0.8))
        look((0.16, -0.62, 1.16), (0.30, -0.78, 1.20), (-0.22, 0.02, 1.04), (-0.30, 0.05, 1.10), ease(t / 4.7), 30, 5.6, STAGE + Vector((0, 0, 0.2)))
        for i, p in enumerate(BALLS):
            goal = test() @ Vector(p)
            go = ramp(t, 0.4 + 0.25 * i, 1.4 + 0.25 * i)
            span(objects["Sight%d" % i], source, goal, 0.05, 0.05 + 0.95 * go)
            objects["Lit%d" % i].scale = (max(ramp(t, 1.4 + 0.25 * i, 1.7 + 0.25 * i), 1e-4) * (1 + 0.05 * math.sin(t * 6)),) * 3

    def define(t):
        show(("lit", "define", "good"))
        bench(0.0, 18, 34)
        middle = test() @ Vector((0, 0.004, 0.012))
        look(middle + Vector((0.05, -0.250, 0.180)), middle + Vector((-0.03, -0.235, 0.190)), middle, middle, ease(t / 4.7), 42, 9.0, middle)
        for i, p in enumerate(BALLS):
            objects["Lit%d" % i].scale = (1, 1, 1)
            name = objects["BallNo%d" % i]
            out = Vector((p[0], p[1], 0)).normalized() * 0.017
            name.location = test() @ (Vector(p) + out + Vector((0, 0, 0.004)))
            face(name, cam)
            name.scale = (max(ramp(t, 0.2 + 0.15 * i, 0.45 + 0.15 * i), 1e-4),) * 3
        done = ramp(t, 3.1, 3.5)
        for k in range(6):
            a, b = [(a, b) for a in range(4) for b in range(a + 1, 4)][k]
            go = ramp(t, 0.9 + 0.25 * k, 1.4 + 0.25 * k)
            objects["Edge%d" % k].hide_render = done > 0.5
            objects["Good%d" % k].hide_render = done <= 0.5
            objects["Edge%d" % k].scale = (1, 1, max(go, 1e-4))
            gap = objects.get("Gap%d" % k)
            if gap:
                at = Vector(BALLS[a]).lerp(Vector(BALLS[b]), 0.5)
                gap.location = test() @ (at + Vector((at.x, at.y, 0)) * 0.32 + Vector((0, 0, 0.007)))
                face(gap, cam)
                gap.scale = (max(go, 1e-4),) * 3

    def pose6(t):
        show(("lit", "pose"))
        bench(-0.10 + 0.22 * ramp(t, 0.4, 2.2), 18 + 70 * ramp(t, 1.4, 3.6), 26 - 38 * ramp(t, 2.4, 4.3))
        for i in range(4):
            objects["Lit%d" % i].scale = (1, 1, 1)
        look((0.12, -0.60, 1.22), (0.26, -0.56, 1.18), (-0.10, 0.0, 0.965), (-0.06, 0.0, 0.965), ease(t / 4.7), 38, 6.3, STAGE + Vector((0, 0, 0.2)))
        local = eye.inverted() @ test()
        x, y, z = local.translation * 1000
        rx, ry, rz = [math.degrees(a) for a in local.to_euler()]
        objects["ReadMove"].data.body = "X %+7.1f   Y %+7.1f   Z %+7.1f mm" % (x, y, z)
        objects["ReadTurn"].data.body = "Rx %+6.1f   Ry %+6.1f   Rz %+6.1f deg" % (rx, ry, rz)
        floating("ReadMove", 0.0, 0.118, 0.56)
        floating("ReadTurn", 0.0, 0.093, 0.56)

    def branch(t):
        show(("flow",), ("Monitor",))
        bench()
        look((0.10, -1.05, 1.30), (0.02, -1.02, 1.30), (-0.40, 0.25, 1.15), (-0.40, 0.25, 1.15), ease(t / 4.7), 35, 2.8, cam.location + Vector((-0.2, 0.55, 0)))
        spots = {"NodeOpen": (-0.200, 0.030), "NodeYes": (0.010, 0.095), "NodeNo": (0.010, -0.035), "NodeTrack": (0.205, 0.095), "NodeSafe": (0.205, -0.035)}
        for (name, (x, y)), delay in zip(spots.items(), (0.1, 0.9, 1.9, 1.5, 2.5)):
            floating(name, x, y, 0.66, ramp(t, delay, delay + 0.35))

        def at(x, y):
            return cam.matrix_world @ Vector((x, y + 0.009, -0.665))

        routes = (("FlowYes", at(-0.115, 0.030), at(-0.065, 0.095), 0.7), ("FlowYes2", at(0.083, 0.095), at(0.125, 0.095), 1.3),
                  ("FlowNo", at(-0.115, 0.030), at(-0.050, -0.035), 1.7), ("FlowNo2", at(0.066, -0.035), at(0.130, -0.035), 2.3))
        for name, a, b, delay in routes:
            span(objects[name], a, b, 0, ramp(t, delay, delay + 0.4))
        span(objects["FlowIn"], at(-0.330, 0.030), at(-0.282, 0.030), 0, ramp(t, 0, 0.3))
        for name, first, second, start in (("PulseYes", routes[0], routes[1], 2.9), ("PulseNo", routes[2], routes[3], 3.6)):
            f = (t - start) / 0.9
            ball = objects[name]
            ball.hide_render = not 0 < f < 1 or 0.45 < f < 0.55
            a, b = (first[1], first[2]) if f < 0.5 else (second[1], second[2])
            ball.location = a.lerp(b, max(0, min(1, (f * 2) % 1)))

    def medical(t):
        show(("ct",), ("Lamp",))
        dx, dz, yaw = 0.016 * math.sin(t * 1.25), 0.010 * math.sin(t * 1.7 + 0.6), 10 * math.sin(t * 0.9)
        bench(tray_=(dx, 0, dz * 0.4), tray_turn=(5 * math.sin(t * 1.1), 0, yaw))
        look((0.36, -0.52, 1.17), (0.42, -0.50, 1.17), (0.44, -0.10, 1.022), (0.45, -0.10, 1.022), ease(t / 4.7), 40, 6.3, TRAY)
        steer("CtView", 0.0, 0.082, 0.52)
        objects["CtView"].scale = (0.92,) * 3
        cell = 0.42 / 1284
        for i, (u, v) in enumerate(((dx, -yaw * 0.0012), (dx, dz), (yaw * 0.0012, dz))):
            centre = (i * 432 + 210) * cell - 0.21
            objects["CrossH%d" % i].location = (centre, -0.0015, -0.012 + v)
            objects["CrossV%d" % i].location = (centre + u * 1.3, -0.0015, 0)

    def industrial(t):
        show(("robot",), ("Lamp",))
        f = ramp(t, 0.6, 3.6)
        tool = Matrix.LocRotScale(REST.translation.lerp(NEAR.translation, f), REST.to_quaternion().slerp(NEAR.to_quaternion(), f), None)
        bench(tool=tool)
        look((0.62, -0.92, 1.26), (0.74, -0.82, 1.20), (1.02, 0.08, 1.02), (0.98, 0.05, 0.99), ease(t / 4.5), 34, 5.6, (0.95, 0, 1.0))
        a, b = [objects[n].matrix_world @ Vector((0, 0, 0.012)) for n in ("ToolArray", "Target")]
        span(objects["Between"], a, b, 0, ramp(t, 0.3, 1.2))
        right = cam.matrix_world.to_3x3() @ Vector((1, 0, 0))
        for name, p in (("NameTool", a), ("NameTarget", b)):
            objects[name].location = p - right * 0.135
            face(objects[name], cam)

    def backdrop(t):
        show()
        bench()
        look((1.05, -1.75, 1.55), (0, 0, 0), (-0.05, 0.35, 0.98), (0, 0, 0), 0, 31, 4.0, STAGE + Vector((0, 0, 0.2)))

    def finale(t):
        show()
        bench(0.08 * math.sin(t * 0.7), 18 + 10 * t)
        look((-0.55, -1.35, 1.35), (-0.95, -2.15, 1.72), (0.20, 0.10, 0.96), (0.25, 0.35, 0.98), ease(t / 6), 30, 4.0, STAGE + Vector((0, 0, 0.2)))

    return {"01-bench": (0, 4.9, lab, 4.0), "02-apps": (4.9, 9.4, apps, 3.6), "03-states": (9.4, 13.9, lambda t: apps(t, True), 3.6),
            "04-recognise": (13.9, 18.6, recognise, 3.4), "05-define": (18.6, 23.3, define, 2.6), "06-pose": (23.3, 28.0, pose6, 3.0),
            "07-branch": (28.0, 32.7, branch, 3.2), "08-medical": (32.7, 37.4, medical, 2.0), "09-industrial": (37.4, 41.9, industrial, 3.2),
            "11-backdrop": (41.9, 41.9 + 1 / 30, backdrop, 0), "12-finale": (54.0, 60.0, finale, 5.0)}


run(WORK, build, film_shots)
