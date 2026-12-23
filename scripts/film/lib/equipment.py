"""Generic lab and theatre equipment. No customer CAD, logos or product markings."""
import math

import bpy
import bmesh
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree

from .core import (area, bevel, box, cylinder, empty, from_bmesh, glow, link, material, plane, rod, sphere, tube)


def palette():
    return {
        "white": material("PaintWhite", (0.82, 0.84, 0.85), 0.38, coat=0.25, rough_noise=0.06),
        "grey": material("PaintGrey", (0.36, 0.39, 0.41), 0.45, rough_noise=0.06),
        "black": material("PlasticBlack", (0.022, 0.024, 0.027), 0.42, rough_noise=0.08),
        "steel": material("Steel", (0.62, 0.64, 0.66), 0.27, metal=1.0, rough_noise=0.08),
        "blue": material("AnodisedBlue", (0.035, 0.12, 0.42), 0.34, metal=0.55),
        "rubber": material("Rubber", (0.03, 0.03, 0.032), 0.8),
        "glass": material("LensGlass", (0.01, 0.01, 0.02), 0.05, coat=1.0),
        "marker": material("MarkerSphere", (0.74, 0.76, 0.78), 0.62, sheen=0.4, bump=(900, 0.2)),
    }


def tracker(loc, target, height=None):
    """Two-camera optical tracker on a photographic tripod, aimed at `target`."""
    mats = palette()
    root = empty("Tracker", loc)
    head = empty("TrackerHead", parent=root)
    direction = Vector(target) - Vector(loc)
    head.rotation_euler = direction.to_track_quat("-Y", "Z").to_euler()
    bar = box("TrackerBar", (0.56, 0.070, 0.082), mat=mats["white"], parent=head, round_=0.030)
    bar.modifiers["Bevel"].segments = 8
    box("TrackerCore", (0.15, 0.092, 0.110), (0, 0.004, 0), mats["white"], parent=head, round_=0.022)
    infrared = glow("IrLed", (1.0, 0.05, 0.03), 3.0)
    for x in (-0.225, 0.225):
        toe = math.radians(6 if x < 0 else -6)
        cylinder("Hood", 0.041, 0.026, (x, -0.037, 0), mats["black"], (math.pi / 2, 0, toe), head)
        cylinder("LensRing", 0.027, 0.034, (x, -0.037, 0), mats["grey"], (math.pi / 2, 0, toe), head)
        lens = sphere("Lens", 0.022, (x, -0.046, 0), mats["glass"], head)
        lens.scale = (1, 0.45, 1)
        for i in range(14):
            a = i / 14 * math.tau
            sphere("Led", 0.0021, (x + 0.034 * math.cos(a), -0.0515, 0.034 * math.sin(a)), infrared, head, 12)
    sphere("Status", 0.0035, (0.0, -0.044, 0.030), glow("StatusGreen", (0.1, 1.0, 0.35), 4), head, 16)
    cylinder("Neck", 0.018, 0.09, (0, 0, -0.095), mats["black"], parent=root)
    box("BallHead", (0.055, 0.055, 0.05), (0, 0, -0.15), mats["black"], parent=root, round_=0.012)
    drop = loc[2]
    cylinder("Column", 0.013, 0.50, (0, 0, -0.40), mats["black"], parent=root)
    cylinder("Collar", 0.032, 0.05, (0, 0, -0.30), mats["black"], parent=root)
    for i in range(3):
        a = i / 3 * math.tau + 0.5
        out = Vector((math.cos(a), math.sin(a), 0))
        top, knee, foot = out * 0.03 + Vector((0, 0, -0.30)), out * 0.26 + Vector((0, 0, -0.30 - (drop - 0.30) * 0.52)), out * 0.47 + Vector((0, 0, -drop + 0.012))
        rod("LegUpper", top, knee, 0.015, mats["black"], root)
        rod("LegLower", knee, foot, 0.010, mats["steel"], root)
        sphere("Foot", 0.016, foot, mats["rubber"], root, 16)
        cylinder("Clamp", 0.019, 0.035, knee, mats["black"], (knee - top).to_track_quat("Z", "Y").to_euler(), root)
    tube("TrackerCable", [(0, 0.05, -0.03), (0.02, 0.16, -0.35), (0.10, 0.30, -0.95), (0.35, 0.45, -drop + 0.012), (1.1, 0.4, -drop + 0.008)], 0.0035, mats["rubber"], root)
    return root, head


def marker_array(name, points, mat, parent=None, ball=0.0064):
    """Rigid body with reflective spheres. `points` are local positions; the first is the hub side."""
    mats = palette()
    root = empty(name, parent=parent)
    hub = sum((Vector(p) for p in points), Vector()) / len(points)
    cylinder(name + "Hub", 0.0085, 0.007, hub, mat, parent=root)
    for p in points:
        p = Vector(p)
        rod(name + "Arm", hub, p - Vector((0, 0, 0.004)), 0.0032, mat, root)
        cylinder(name + "Post", 0.0032, 0.009, p - Vector((0, 0, 0.005)), mats["steel"], parent=root)
        sphere(name + "Ball", ball, p, mats["marker"], root)
    return root


def pointer(parent=None):
    """Tracked pointer. Origin is the tip, the shaft runs along +Z, the array faces +Y."""
    mats = palette()
    root = empty("Pointer", parent=parent)
    rod("Needle", (0, 0, 0), (0, 0, 0.020), 0.0004, mats["steel"], root, top=0.0016)
    rod("Shaft", (0, 0, 0.020), (0, 0, 0.115), 0.0016, mats["steel"], root)
    cylinder("Handle", 0.0068, 0.140, (0, 0, 0.182), mats["black"], parent=root, top=0.0076)
    for i in range(6):
        cylinder("Grip", 0.0079, 0.003, (0, 0, 0.126 + i * 0.008), mats["rubber"], parent=root)
    rod("Mast", (0, 0, 0.249), (0, 0.030, 0.290), 0.0042, mats["black"], root)
    array = empty("PointerArray", (0, 0.030, 0.290), (math.radians(-90), 0, 0), root)
    marker_array("PointerBody", [(-0.045, 0.014, 0.008), (0.040, 0.032, 0.008), (0.018, -0.050, 0.008), (-0.018, -0.078, 0.008)], mats["black"], array)
    return root


def reference(parent=None):
    """Blue patient reference with four spheres on a short post; origin at the post base."""
    mats = palette()
    root = empty("Reference", parent=parent)
    rod("RefPost", (0, 0, 0), (0, 0, 0.092), 0.0042, mats["blue"], root)
    cylinder("RefFoot", 0.012, 0.010, (0, 0, 0.003), mats["blue"], parent=root)
    body = empty("RefBodyRoot", (0, 0, 0.088), parent=root)
    marker_array("RefBody", [(-0.050, -0.018, 0.006), (0.044, -0.036, 0.006), (0.030, 0.046, 0.006), (-0.024, 0.052, 0.006)], mats["blue"], body)
    return root


def monitor_cart(loc, facing, screen_mat):
    """Wheeled workstation. The display faces -Y before `facing` is applied."""
    mats = palette()
    root = empty("Cart", loc, (0, 0, facing))
    for x in (-0.27, 0.27):
        box("BaseRail", (0.05, 0.56, 0.045), (x, 0, 0.10), mats["grey"], parent=root, round_=0.015)
        for y in (-0.25, 0.25):
            cylinder("Wheel", 0.045, 0.028, (x, y, 0.046), mats["rubber"], (0, math.pi / 2, 0), root)
            cylinder("WheelHub", 0.020, 0.032, (x, y, 0.046), mats["steel"], (0, math.pi / 2, 0), root)
    box("BaseBar", (0.56, 0.10, 0.045), (0, 0.10, 0.11), mats["grey"], parent=root, round_=0.012)
    box("Workstation", (0.19, 0.42, 0.40), (0.10, 0.02, 0.335), mats["black"], parent=root, round_=0.012)
    box("Mast", (0.075, 0.055, 1.28), (0, 0.13, 0.76), mats["white"], parent=root, round_=0.014)
    box("Shelf", (0.62, 0.42, 0.026), (0, -0.04, 0.93), mats["white"], parent=root, round_=0.012)
    box("Keyboard", (0.40, 0.13, 0.014), (-0.04, -0.12, 0.952), mats["black"], parent=root, round_=0.005)
    for row in range(4):
        for col in range(14):
            box("Key", (0.0235, 0.0225, 0.006), (-0.217 + col * 0.0272, -0.163 + row * 0.028, 0.962), mats["grey"], parent=root, round_=0.002)
    mouse = sphere("Mouse", 0.030, (0.235, -0.12, 0.948), mats["black"], root)
    mouse.scale = (0.95, 1.7, 0.75)
    box("VesaArm", (0.10, 0.10, 0.10), (0, 0.085, 1.37), mats["black"], parent=root, round_=0.012)
    box("Display", (0.72, 0.034, 0.43), (0, 0.030, 1.40), mats["black"], parent=root, round_=0.008)
    plane("Screen", 0.696, 0.3915, screen_mat, (0, 0.0118, 1.403), parent=root)
    return root


def theatre_light(loc, target, power=60):
    """Ceiling-mounted theatre light head with LED modules."""
    mats = palette()
    root = empty("TheatreLight", loc)
    direction = Vector(target) - Vector(loc)
    root.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    dish = cylinder("Dish", 0.31, 0.065, (0, 0, 0.02), mats["white"], parent=root, top=0.22, round_=0.018, seg=96)
    dish.modifiers["Bevel"].segments = 6
    cylinder("Diffuser", 0.285, 0.006, (0, 0, -0.014), mats["glass"], parent=root, seg=96)
    lamp = glow("LedWarm", (1.0, 0.93, 0.82), 9)
    for ring, count in ((0.075, 6), (0.150, 12), (0.225, 18)):
        for i in range(count):
            a = i / count * math.tau
            cylinder("Led", 0.021, 0.004, (ring * math.cos(a), ring * math.sin(a), -0.018), lamp, parent=root, seg=20)
    cylinder("Handle", 0.017, 0.10, (0, 0, -0.065), mats["white"], parent=root)
    area("TheatreKey", Vector(loc) + direction.normalized() * 0.05, target, 0.5, power, (1.0, 0.95, 0.88))
    return root


def light_arm(mount, light_loc):
    mats = palette()
    mount, end = Vector(mount), Vector(light_loc)
    elbow = Vector(((mount.x + end.x) / 2 - 0.25, (mount.y + end.y) / 2 + 0.25, mount.z - 0.42))
    cylinder("Mount", 0.11, 0.05, mount - Vector((0, 0, 0.02)), mats["white"])
    rod("Drop", mount, (mount.x, mount.y, elbow.z), 0.030, mats["white"])
    rod("ArmA", (mount.x, mount.y, elbow.z), elbow, 0.026, mats["white"])
    rod("ArmB", elbow, end + Vector((0, 0, 0.12)), 0.022, mats["white"])
    sphere("JointA", 0.042, elbow, mats["grey"])
    sphere("JointB", 0.035, end + Vector((0, 0, 0.12)), mats["grey"])
    rod("ArmC", end + Vector((0, 0, 0.12)), end, 0.018, mats["white"])


def draped_cloth(name, size, loc, colliders, mat, cells=130, frames=60, hole=None, thickness=0.0012):
    """Drop a cloth on `colliders` with a real simulation and freeze it. `hole` is (centre, radii) in cloth space."""
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=cells, y_segments=int(cells * size[1] / size[0]), size=0.5)
    for vert in bm.verts:
        vert.co.x *= size[0]
        vert.co.y *= size[1]
    if hole:
        centre, radii = Vector((*hole[0], 0)), hole[1]

        def ring(co):
            return math.hypot((co.x - centre.x) / radii[0], (co.y - centre.y) / radii[1])

        bmesh.ops.delete(bm, geom=[v for v in bm.verts if ring(v.co) < 1], context="VERTS")
        for vert in bm.verts:
            if vert.is_boundary and ring(vert.co) < 1.4:
                vert.co = centre + (vert.co - centre) / ring(vert.co)
    for vert in bm.verts:
        vert.co.z += noise.noise(vert.co * 4) * 0.006
    obj = from_bmesh(name, bm, mat)
    obj.location = loc
    added = []
    for item in colliders:
        added.append((item, item.modifiers.new("Collision", "COLLISION")))
        item.collision.thickness_outer = 0.005
        item.collision.cloth_friction = 12
    cloth = obj.modifiers.new("Cloth", "CLOTH")
    settings = cloth.settings
    settings.quality = 6
    settings.mass = 0.25
    settings.tension_stiffness = settings.compression_stiffness = 18
    settings.shear_stiffness = 6
    settings.bending_stiffness = 0.25
    cloth.collision_settings.distance_min = 0.003
    cloth.collision_settings.use_self_collision = False
    cloth.point_cache.frame_end = frames
    scene = bpy.context.scene
    for frame in range(1, frames + 1):
        scene.frame_set(frame)
    baked = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    obj.data = baked
    for item, mod in added:
        item.modifiers.remove(mod)
    scene.frame_set(1)
    obj.data.shade_smooth()
    solid = obj.modifiers.new("Solid", "SOLIDIFY")
    solid.thickness = thickness
    sub = obj.modifiers.new("Subsurf", "SUBSURF")
    sub.levels = sub.render_levels = 1
    return obj


def room(width=7.2, depth=6.4, height=3.0, wall=(0.74, 0.82, 0.83), floor=(0.46, 0.53, 0.55)):
    """Clean clinical lab shell, open towards the camera side when a wall is hidden."""
    mats = palette()
    paint = material("Wall", wall, 0.62, bump=(140, 0.04))
    vinyl = material("Floor", floor, 0.24, coat=0.2, rough_noise=0.10)
    ceiling = material("Ceiling", (0.80, 0.82, 0.82), 0.9)
    w, d = width / 2, depth / 2
    walls = {
        "floor": box("FloorSlab", (width, depth, 0.05), (0, 0, -0.025), vinyl, round_=0),
        "ceiling": box("CeilingSlab", (width, depth, 0.05), (0, 0, height + 0.025), ceiling, round_=0),
        "north": box("WallN", (width, 0.10, height), (0, d + 0.05, height / 2), paint, round_=0),
        "south": box("WallS", (width, 0.10, height), (0, -d - 0.05, height / 2), paint, round_=0),
        "east": box("WallE", (0.10, depth, height), (w + 0.05, 0, height / 2), paint, round_=0),
        "west": box("WallW", (0.10, depth, height), (-w - 0.05, 0, height / 2), paint, round_=0),
    }
    seam = material("PanelSeam", (0.44, 0.52, 0.53), 0.6)
    for i in range(1, 6):
        x = -w + i * width / 6
        box("SeamN", (0.006, 0.004, height), (x, d - 0.001, height / 2), seam, round_=0)
    for i in range(1, 5):
        y = -d + i * depth / 5
        for x in (-w + 0.001, w - 0.001):
            box("SeamSide", (0.004, 0.006, height), (x, y, height / 2), seam, round_=0)
    for x, y, sx, sy in ((0, d - 0.01, width, 0.02), (w - 0.01, 0, 0.02, depth), (-w + 0.01, 0, 0.02, depth)):
        box("Skirting", (sx, sy, 0.10), (x, y, 0.05), mats["grey"], round_=0.004)
    panel = glow("CeilingPanel", (0.93, 0.97, 1.0), 6)
    for x in (-w * 0.55, w * 0.55):
        for y in (-d * 0.5, d * 0.35):
            box("PanelFrame", (0.66, 1.26, 0.02), (x, y, height - 0.006), mats["white"], round_=0.004)
            box("Panel", (0.60, 1.20, 0.012), (x, y, height - 0.014), panel, round_=0)
            area("PanelLight", (x, y, height - 0.04), (x, y, 0), 0.6, 60, (0.93, 0.97, 1.0), 1.2)
    # Broad fill standing in for the many bounces of a bright room.
    area("RoomFill", (0, 0, height - 0.05), (0, 0, 0), width * 0.8, 130, (0.95, 0.98, 1.0), depth * 0.8)
    return walls


def lay_over(cloth, under, gap=0.006, rounds=12):
    """Push a frozen cloth out of the cloth beneath it, relaxing the pushed area so no edge shows."""
    base = under.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = base.to_mesh()
    tree = BVHTree.FromPolygons([under.matrix_world @ v.co for v in mesh.vertices], [tuple(p.vertices) for p in mesh.polygons])
    base.to_mesh_clear()
    bm = bmesh.new()
    bm.from_mesh(cloth.data)
    world, back = cloth.matrix_world, cloth.matrix_world.inverted()
    centre = under.matrix_world @ (sum((Vector(c) for c in under.bound_box), Vector()) / 8)
    for step in range(rounds):
        moved = set()
        for vert in bm.verts:
            co = world @ vert.co
            spot, normal, _, _ = tree.find_nearest(co, 0.08)
            if spot is None:
                continue
            # The lower cloth is a thin shell, so take the side that faces away from the table.
            away = Vector((spot.x - centre.x, (spot.y - centre.y) * 0.4, 0.25))
            if normal.dot(away) < 0:
                normal = -normal
            depth = (co - spot).dot(normal)
            if depth < gap:
                vert.co = back @ (co + normal * (gap - depth))
                moved.add(vert)
        near = moved | {e.other_vert(v) for v in moved for e in v.link_edges}
        if step < rounds - 2 and near:
            bmesh.ops.smooth_vert(bm, verts=list(near), factor=0.35, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bm.to_mesh(cloth.data)
    bm.free()


def frosted_window(loc, facing=0.0, width=2.2, height=1.15):
    """Interior window to a lit corridor: frosted glass, frame and mullions, facing -Y."""
    mats = palette()
    root = empty("Window", loc, (0, 0, facing))
    plane("WindowGlow", width, height, glow("Corridor", (0.72, 0.90, 0.95), 1.15), (0, -0.004, 0), parent=root)
    for z in (-height / 2, height / 2):
        box("WindowRail", (width + 0.10, 0.05, 0.05), (0, -0.015, z), mats["white"], parent=root)
    for i in range(4):
        box("WindowPost", (0.045, 0.05, height), (-width / 2 + i * width / 3, -0.015, 0), mats["white"], parent=root)
    return root


def door(loc, facing=0.0):
    """Clinic sliding door with a narrow vision panel, facing -Y."""
    mats = palette()
    root = empty("Door", loc, (0, 0, facing))
    leaf = material("DoorLeaf", (0.16, 0.42, 0.47), 0.42, coat=0.15, rough_noise=0.05)
    box("DoorLeafPanel", (1.20, 0.05, 2.12), (0, -0.030, 1.06), leaf, parent=root, round_=0.006)
    for x in (-0.65, 0.65):
        box("DoorJamb", (0.08, 0.09, 2.22), (x, -0.02, 1.11), mats["grey"], parent=root)
    box("DoorHead", (1.50, 0.12, 0.14), (0, -0.04, 2.23), mats["grey"], parent=root, round_=0.010)
    plane("DoorPane", 0.16, 0.70, glow("Corridor", (0.72, 0.90, 0.95), 1.15), (0.30, -0.058, 1.50), parent=root)
    rod("DoorPull", (-0.46, -0.095, 0.85), (-0.46, -0.095, 1.35), 0.013, mats["steel"], root)
    for z in (0.88, 1.32):
        rod("DoorPullPost", (-0.46, -0.05, z), (-0.46, -0.095, z), 0.008, mats["steel"], root)
    return root


def cabinet(loc, facing=0.0, width=1.5, height=2.05):
    """Glass-front supply cabinet with trays, facing -Y."""
    mats = palette()
    root = empty("Cabinet", loc, (0, 0, facing))
    inner = material("CabinetInner", (0.62, 0.66, 0.67), 0.6)
    glass = material("PaneGlass", (0.75, 0.88, 0.90), 0.22, alpha=0.07)
    depth = 0.40
    box("Back", (width, 0.02, height), (0, depth / 2, height / 2), inner, parent=root)
    for x in (-width / 2, 0, width / 2):
        box("Side", (0.03, depth, height), (x, 0, height / 2), mats["white"], parent=root)
    box("Plinth", (width, depth, 0.70), (0, -0.01, 0.35), mats["white"], parent=root, round_=0.006)
    box("Top", (width + 0.03, depth + 0.01, 0.04), (0, 0, height), mats["white"], parent=root)
    colors = [(0.08, 0.28, 0.42), (0.55, 0.60, 0.62), (0.12, 0.42, 0.38), (0.78, 0.80, 0.80), (0.50, 0.24, 0.10)]
    for shelf in range(3):
        z = 0.76 + shelf * 0.43
        box("Shelf", (width - 0.03, depth - 0.04, 0.012), (0, 0, z), mats["steel"], parent=root, round_=0.002)
        for i in range(8):
            tone = colors[(i * 3 + shelf * 2) % len(colors)]
            h = 0.12 + ((i * 7 + shelf * 5) % 5) * 0.035
            x = -width / 2 + 0.12 + i * (width - 0.24) / 7
            if abs(x) > 0.07:
                box("Pack", (0.13, 0.22, h), (x, 0.02, z + 0.007 + h / 2), material("Pack%d" % colors.index(tone), tone, 0.6), parent=root, round_=0.006)
    for side in (-1, 1):
        box("Pane", (width / 2 - 0.05, 0.006, height - 0.76), (side * width / 4, -depth / 2 + 0.012, 0.72 + (height - 0.76) / 2), glass, parent=root, round_=0)
        rod("Pull", (side * 0.05, -depth / 2 - 0.022, 1.20), (side * 0.05, -depth / 2 - 0.022, 1.50), 0.006, mats["steel"], root)
        box("DoorLine", (width / 2 - 0.05, 0.012, 0.60), (side * width / 4, -depth / 2 - 0.014, 0.36), mats["white"], parent=root, round_=0.004)
        rod("PullLow", (side * 0.10, -depth / 2 - 0.040, 0.60), (side * 0.30, -depth / 2 - 0.040, 0.60), 0.005, mats["steel"], root)
    return root


def instrument_table(loc, facing=0.0):
    mats = palette()
    root = empty("InstrumentTable", loc, (0, 0, facing))
    for x in (-0.36, 0.36):
        for y in (-0.21, 0.21):
            rod("Leg", (x, y, 0.06), (x, y, 0.88), 0.012, mats["steel"], root)
            sphere("Castor", 0.030, (x, y, 0.031), mats["rubber"], root, 20)
    box("Lower", (0.76, 0.46, 0.012), (0, 0, 0.30), mats["steel"], parent=root)
    box("Tray", (0.80, 0.50, 0.020), (0, 0, 0.885), mats["steel"], parent=root, round_=0.006)
    cloth = material("TowelBlue", (0.07, 0.20, 0.42), 0.9, sheen=0.4, bump=(300, 0.2))
    box("Towel", (0.66, 0.40, 0.006), (0, 0, 0.899), cloth, parent=root, round_=0.002)
    for i in range(7):
        x = -0.26 + i * 0.075
        length = 0.16 + (i * 5 % 3) * 0.03
        rod("ToolShaft", (x, -length / 2, 0.908), (x, length / 2, 0.908), 0.0028, mats["steel"], root)
        rod("ToolGrip", (x, -length / 2 - 0.045, 0.909), (x, -length / 2 + 0.03, 0.909), 0.0055, mats["steel"] if i % 2 else mats["black"], root)
    return root
