"""Office and lab furniture. Everything faces -Y before `facing` (radians) is applied, like lib.equipment."""
import math
import os

import bmesh
import bpy
from mathutils import Matrix, Vector

from .core import area, box, cylinder, empty, from_bmesh, glow, link, material, plane, rod, tube
from .equipment import palette

PH = os.environ.get("FILM_ROOT", "D:/dev/portfolio-films").replace("\\", "/") + "/assets/ph/"


def asset(name, loc, facing=0.0, scale=1.0, parent=None):
    """Poly Haven glTF prop standing on `loc`, centred on its footprint."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=PH + name + "/model.gltf")
    new = [o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update()
    corners = [o.matrix_world @ Vector(c) for o in new if o.type == "MESH" for c in o.bound_box]
    low = Vector([min(c[i] for c in corners) for i in range(3)])
    high = Vector([max(c[i] for c in corners) for i in range(3)])
    root = empty("Asset_" + name, loc, (0, 0, facing), parent)
    root.scale = (scale, scale, scale)
    shift = Matrix.Translation((-(low.x + high.x) / 2, -(low.y + high.y) / 2, -low.z))
    for o in new:
        if o.parent is None:
            o.matrix_world = shift @ o.matrix_world
            o.parent = root
    return root


def textured(name, source, size=1.0, tint=(1, 1, 1), rough=1.0, turn=0.0, bump=0.5):
    """Poly Haven surface projected from object space; one tile covers `size` metres."""
    found = bpy.data.materials.get(name)
    if found:
        return found
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    shader = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    coords = tree.nodes.new("ShaderNodeTexCoord")
    place = tree.nodes.new("ShaderNodeMapping")
    place.inputs["Scale"].default_value = (1 / size,) * 3
    place.inputs["Rotation"].default_value = (0, 0, turn)
    tree.links.new(coords.outputs["Object"], place.inputs[0])
    images = {}
    for kind in ("diff", "rough", "nor"):
        node = tree.nodes.new("ShaderNodeTexImage")
        node.image = bpy.data.images.load(PH + source + "/%s.jpg" % kind, check_existing=True)
        node.projection, node.projection_blend = "BOX", 0.2
        if kind != "diff":
            node.image.colorspace_settings.name = "Non-Color"
        tree.links.new(place.outputs[0], node.inputs[0])
        images[kind] = node.outputs[0]
    mix = tree.nodes.new("ShaderNodeMix")
    mix.data_type, mix.blend_type = "RGBA", "MULTIPLY"
    mix.inputs[0].default_value = 1
    tree.links.new(images["diff"], mix.inputs[6])
    mix.inputs[7].default_value = (*tint, 1)
    tree.links.new(mix.outputs[2], shader.inputs["Base Color"])
    scale = tree.nodes.new("ShaderNodeMath")
    scale.operation = "MULTIPLY"
    scale.inputs[1].default_value = rough
    tree.links.new(images["rough"], scale.inputs[0])
    tree.links.new(scale.outputs[0], shader.inputs["Roughness"])
    # Box projection has no tangents, so the relief comes from the brightness of the grain.
    relief = tree.nodes.new("ShaderNodeBump")
    relief.inputs["Strength"].default_value = bump * 0.2
    relief.inputs["Distance"].default_value = 0.001
    tree.links.new(images["diff"], relief.inputs["Height"])
    tree.links.new(relief.outputs[0], shader.inputs["Normal"])
    return mat


def desk(loc, facing=0.0, width=1.8, depth=0.8, height=0.74, top=None, legs=None):
    mats = palette()
    top = top or textured("DeskOak", "white_oak_veneer", 1.1)
    legs = legs or mats["white"]
    root = empty("Desk", loc, (0, 0, facing))
    box("DeskTop", (width, depth, 0.028), (0, 0, height - 0.014), top, parent=root, round_=0.003)
    for x in (-width / 2 + 0.07, width / 2 - 0.07):
        for y in (-depth / 2 + 0.06, depth / 2 - 0.06):
            box("DeskLeg", (0.05, 0.05, height - 0.028), (x, y, (height - 0.028) / 2), legs, parent=root, round_=0.003)
        box("DeskRail", (0.04, depth - 0.16, 0.05), (x, 0, height - 0.055), legs, parent=root, round_=0.003)
    box("DeskRailBack", (width - 0.18, 0.03, 0.06), (0, depth / 2 - 0.06, height - 0.06), legs, parent=root, round_=0.003)
    return root


def desk_monitor(loc, facing, image=None, width=0.60, strength=1.25, lift=0.13):
    """Slim display on a stand; `loc` is the foot on the desk. The picture is fitted inside the panel."""
    mats = palette()
    height = width * 9 / 16
    root = empty("Monitor", loc, (0, 0, facing))
    box("MonitorFoot", (0.24, 0.18, 0.010), (0, 0.03, 0.005), mats["grey"], parent=root)
    rod("MonitorNeck", (0, 0.06, 0.008), (0, 0.055, lift + height * 0.5), 0.016, mats["grey"], root)
    centre = (0, 0, lift + height / 2)
    box("MonitorShell", (width + 0.016, 0.022, height + 0.018), (0, 0.012, centre[2]), mats["black"], parent=root, round_=0.004)
    plane("MonitorBlack", width, height, glow("MonitorIdle", (0.020, 0.024, 0.030), 1.0), (0, -0.0004, centre[2]), parent=root)
    if image:
        from .core import screen
        mat = screen("Screen_" + os.path.basename(image), image, strength)
        picture = next(n.image for n in mat.node_tree.nodes if n.type == "TEX_IMAGE")
        fit = min(width / picture.size[0], height / picture.size[1]) * 0.985
        plane("MonitorPicture", picture.size[0] * fit, picture.size[1] * fit, mat, (0, -0.0010, centre[2]), parent=root)
    return root


def keyboard(loc, facing=0.0, parent=None):
    mats = palette()
    root = empty("Keyboard", loc, (0, 0, facing), parent)
    box("KeyboardBody", (0.43, 0.125, 0.012), (0, 0, 0.008), mats["white"], rot=(0.05, 0, 0), parent=root, round_=0.004)
    bm = bmesh.new()
    for row in range(5):
        columns = 22 if row else 21
        for column in range(columns):
            if row == 0 and 5 <= column <= 10:
                continue
            wide = 0.0162
            bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation((-0.196 + column * 0.0187, -0.045 + row * 0.0215, 0.0165 + row * 0.00108)) @ Matrix.Diagonal((wide, 0.0180, 0.006, 1)))
    bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation((-0.196 + 7.5 * 0.0187, -0.045, 0.0165)) @ Matrix.Diagonal((0.108, 0.0180, 0.006, 1)))
    keys = from_bmesh("KeyboardKeys", bm, material("KeyCap", (0.62, 0.64, 0.66), 0.5), root, False)
    trim = keys.modifiers.new("Bevel", "BEVEL")
    trim.width, trim.segments = 0.0012, 2
    return root


def mouse(loc, facing=0.0, parent=None):
    root = empty("Mouse", loc, (0, 0, facing), parent)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=1)
    for v in bm.verts:
        v.co = (v.co.x * 0.031, v.co.y * 0.055, max(0, v.co.z) * (0.034 - 0.006 * v.co.y))
    from_bmesh("MouseBody", bm, palette()["white"], root)
    cylinder("MouseWheel", 0.008, 0.006, (0, -0.030, 0.026), palette()["rubber"], (0, math.pi / 2, 0), root)
    return root


def office_chair(loc, facing=0.0, cloth=(0.045, 0.055, 0.068), height=0.47):
    """Task chair on casters. The sitter looks along -Y."""
    mats = palette()
    fabric = material("ChairFabric", cloth, 0.92, sheen=0.35, bump=(900, 0.25))
    root = empty("Chair", loc, (0, 0, facing))
    for i in range(5):
        a = i * math.tau / 5 + 0.3
        out = Vector((math.cos(a), math.sin(a), 0))
        rod("ChairLeg", (0, 0, 0.105), out * 0.29 + Vector((0, 0, 0.075)), 0.021, mats["grey"], root, top=0.013)
        for side in (-0.014, 0.014):
            wheel = out * 0.29 + Vector((-out.y, out.x, 0)) * side
            cylinder("ChairWheel", 0.028, 0.018, (wheel.x, wheel.y, 0.028), mats["rubber"], (math.pi / 2, 0, a), root)
    cylinder("ChairColumn", 0.026, height - 0.16, (0, 0, height / 2 + 0.01), mats["steel"], parent=root)
    box("ChairPlate", (0.22, 0.22, 0.03), (0, 0, height - 0.07), mats["black"], parent=root)
    box("ChairSeat", (0.49, 0.48, 0.075), (0, -0.01, height - 0.02), fabric, parent=root, round_=0.034)
    box("ChairBack", (0.45, 0.055, 0.56), (0, 0.255, height + 0.40), fabric, rot=(-0.14, 0, 0), parent=root, round_=0.026)
    tube("ChairSpine", [(0, 0.08, height - 0.07), (0, 0.24, height - 0.07), (0, 0.30, height + 0.05), (0, 0.29, height + 0.34)], 0.017, mats["black"], root)
    for x in (-0.275, 0.275):
        tube("ChairArm", [(x * 0.75, 0.05, height - 0.06), (x, 0.05, height - 0.03), (x, 0.05, height + 0.19)], 0.012, mats["black"], root)
        box("ChairPad", (0.065, 0.25, 0.028), (x, 0.0, height + 0.205), mats["black"], parent=root, round_=0.012)
    return root


def blind_window(loc, facing=0.0, width=1.9, height=1.35, power=90, tilt=0.45, color=(1.0, 0.96, 0.90)):
    """Daylight window behind a venetian blind. `loc` is the centre on the wall face."""
    mats = palette()
    root = empty("BlindWindow", loc, (0, 0, facing))
    plane("WindowSky", width, height, glow("DaySky", (0.80, 0.90, 1.0), 3.2), (0, -0.002, 0), parent=root)
    for z in (-height / 2, height / 2):
        box("WindowFrame", (width + 0.12, 0.09, 0.06), (0, -0.030, z), mats["white"], parent=root)
    for x in (-width / 2, 0, width / 2):
        box("WindowFrame", (0.055, 0.06, height), (x, -0.020, 0), mats["white"], parent=root)
    box("BlindHead", (width + 0.04, 0.05, 0.05), (0, -0.095, height / 2 + 0.01), mats["white"], parent=root)
    slat = material("BlindSlat", (0.80, 0.80, 0.77), 0.5)
    bm = bmesh.new()
    count = int(height / 0.036)
    for i in range(count):
        z = height / 2 - 0.035 - i * height / count
        bmesh.ops.create_cube(bm, size=1, matrix=Matrix.Translation((0, -0.095, z)) @ Matrix.Rotation(tilt, 4, "X") @ Matrix.Diagonal((width, 0.036, 0.0008, 1)))
    from_bmesh("BlindSlats", bm, slat, root, False)
    for x in (-width * 0.36, width * 0.36):
        rod("BlindCord", (x, -0.095, height / 2), (x, -0.095, -height / 2 + 0.02), 0.0008, slat, root)
    turn = Matrix.Rotation(facing, 3, "Z")
    start = Vector(loc) + turn @ Vector((0, -0.16, 0))
    area("DayLight", start, start + turn @ Vector((0, -1, -0.30)), width, power, color, height)
    return root


def wall_shelf(loc, facing=0.0, width=1.2, depth=0.24, mat=None):
    root = empty("WallShelf", loc, (0, 0, facing))
    box("ShelfBoard", (width, depth, 0.028), (0, -depth / 2, 0), mat or textured("DeskOak", "white_oak_veneer", 1.1), parent=root, round_=0.003)
    for x in (-width * 0.38, width * 0.38):
        box("ShelfBracket", (0.022, depth * 0.8, 0.014), (x, -depth * 0.4, -0.021), palette()["black"], parent=root)
        box("ShelfBracket", (0.022, 0.010, 0.14), (x, -0.005, -0.08), palette()["black"], parent=root)
    return root


def books(loc, facing=0.0, count=9, seed=1, parent=None):
    """Row of plain, untitled books and binders."""
    import random
    pick = random.Random(seed)
    root = empty("Books", loc, (0, 0, facing), parent)
    tones = [(0.10, 0.20, 0.30), (0.55, 0.56, 0.54), (0.05, 0.06, 0.07), (0.42, 0.10, 0.07), (0.16, 0.30, 0.27), (0.70, 0.66, 0.56)]
    x = 0
    for i in range(count):
        wide, tall, deep = pick.uniform(0.018, 0.045), pick.uniform(0.20, 0.29), pick.uniform(0.15, 0.19)
        k = pick.randrange(len(tones))
        box("Book", (wide, deep, tall), (x + wide / 2, -deep / 2, tall / 2), material("BookCover%d" % k, tones[k], 0.6), parent=root, round_=0.0022)
        x += wide + 0.001
    return root


__all__ = [name for name in dir() if not name.startswith("_")]
