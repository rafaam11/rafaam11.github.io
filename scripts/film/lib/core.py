"""Shared Blender helpers for the project films: materials, primitives, camera, render."""
import math
import os

import bpy
import bmesh
from mathutils import Matrix, Vector


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    return scene


# ---------------------------------------------------------------- materials

def _socket(node, *names):
    for name in names:
        if name in node.inputs:
            return node.inputs[name]
    raise KeyError(names)


def material(name, color=(0.8, 0.8, 0.8), rough=0.5, metal=0.0, alpha=1.0, emit=None, emit_strength=1.0,
             transmission=0.0, coat=0.0, sheen=0.0, sss=0.0, bump=None, rough_noise=0.0):
    """Principled material. `bump` is (noise scale, strength); `rough_noise` varies the roughness."""
    found = bpy.data.materials.get(name)
    if found:
        return found
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    bsdf = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    _socket(bsdf, "Base Color").default_value = (*color, 1)
    _socket(bsdf, "Roughness").default_value = rough
    _socket(bsdf, "Metallic").default_value = metal
    _socket(bsdf, "Alpha").default_value = alpha
    _socket(bsdf, "Transmission Weight", "Transmission").default_value = transmission
    _socket(bsdf, "Coat Weight", "Clearcoat").default_value = coat
    _socket(bsdf, "Sheen Weight", "Sheen").default_value = sheen
    if sss:
        _socket(bsdf, "Subsurface Weight", "Subsurface").default_value = sss
        _socket(bsdf, "Subsurface Radius").default_value = (0.006, 0.003, 0.002)
    if emit:
        _socket(bsdf, "Emission Color", "Emission").default_value = (*emit, 1)
        _socket(bsdf, "Emission Strength").default_value = emit_strength
    if bump or rough_noise:
        coords = tree.nodes.new("ShaderNodeTexCoord")
        noise = tree.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = bump[0] if bump else 6
        noise.inputs["Detail"].default_value = 6
        tree.links.new(coords.outputs["Object"], noise.inputs["Vector"])
        value = noise.outputs[0]
        if bump:
            node = tree.nodes.new("ShaderNodeBump")
            node.inputs["Strength"].default_value = bump[1]
            node.inputs["Distance"].default_value = 0.002
            tree.links.new(value, node.inputs["Height"])
            tree.links.new(node.outputs[0], bsdf.inputs["Normal"])
        if rough_noise:
            remap = tree.nodes.new("ShaderNodeMapRange")
            remap.inputs["To Min"].default_value = max(0.02, rough - rough_noise)
            remap.inputs["To Max"].default_value = min(1, rough + rough_noise)
            tree.links.new(value, remap.inputs["Value"])
            tree.links.new(remap.outputs[0], _socket(bsdf, "Roughness"))
    if alpha < 1:
        mat.surface_render_method = "BLENDED"
    return mat


def glow(name, color, strength=2.0, alpha=1.0, rim=False):
    """Emissive overlay for beams, axes and holograms. `rim` fades the centre like a hologram."""
    found = bpy.data.materials.get(name)
    if found:
        return found
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    emission = tree.nodes.new("ShaderNodeEmission")
    emission.inputs[0].default_value = (*color, 1)
    emission.inputs[1].default_value = strength
    clear = tree.nodes.new("ShaderNodeBsdfTransparent")
    mix = tree.nodes.new("ShaderNodeMixShader")
    mix.name = "Mix"
    fade = tree.nodes.new("ShaderNodeValue")
    fade.name = "Fade"
    fade.outputs[0].default_value = alpha
    if rim:
        facing = tree.nodes.new("ShaderNodeLayerWeight")
        facing.inputs[0].default_value = 0.35
        remap = tree.nodes.new("ShaderNodeMapRange")
        remap.inputs["To Min"].default_value = 0.10
        remap.inputs["To Max"].default_value = 1.0
        times = tree.nodes.new("ShaderNodeMath")
        times.operation = "MULTIPLY"
        tree.links.new(facing.outputs["Facing"], remap.inputs["Value"])
        tree.links.new(remap.outputs[0], times.inputs[0])
        tree.links.new(fade.outputs[0], times.inputs[1])
        tree.links.new(times.outputs[0], mix.inputs[0])
    else:
        tree.links.new(fade.outputs[0], mix.inputs[0])
    tree.links.new(clear.outputs[0], mix.inputs[1])
    tree.links.new(emission.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], out.inputs[0])
    # Opaque lines go through the depth buffer: blended ones break up under depth of field.
    mat.surface_render_method = "BLENDED" if alpha < 1 or rim else "DITHERED"
    return mat


def screen(name, path, strength=1.6):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    emission = tree.nodes.new("ShaderNodeEmission")
    emission.inputs[1].default_value = strength
    image = tree.nodes.new("ShaderNodeTexImage")
    image.image = bpy.data.images.load(path)
    tree.links.new(image.outputs[0], emission.inputs[0])
    tree.links.new(emission.outputs[0], out.inputs[0])
    return mat


# --------------------------------------------------------------- primitives

def link(obj, parent=None, mat=None):
    if obj.name not in bpy.context.scene.collection.all_objects:
        bpy.context.scene.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    if mat:
        obj.data.materials.append(mat)
    return obj


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    obj.empty_display_size = 0.05
    obj.location = loc
    obj.rotation_euler = rot
    return link(obj, parent)


def from_bmesh(name, bm, mat=None, parent=None, smooth=True):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        mesh.shade_smooth()
    return link(bpy.data.objects.new(name, mesh), parent, mat)


def bevel(obj, width=0.004, segments=3):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.harden_normals = True
    return obj


def box(name, size, loc=(0, 0, 0), mat=None, rot=(0, 0, 0), parent=None, round_=0.004):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = from_bmesh(name, bm, mat, parent)
    obj.location = loc
    obj.rotation_euler = rot
    return bevel(obj, min(round_, min(size) * 0.45)) if round_ else obj


def cylinder(name, radius, depth, loc=(0, 0, 0), mat=None, rot=(0, 0, 0), parent=None, top=None, round_=0.002, seg=48):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=radius,
                          radius2=radius if top is None else top, depth=depth)
    obj = from_bmesh(name, bm, mat, parent)
    obj.location = loc
    obj.rotation_euler = rot
    return bevel(obj, min(round_, radius * 0.4, depth * 0.4)) if round_ else obj


def sphere(name, radius, loc=(0, 0, 0), mat=None, parent=None, seg=32):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=radius)
    obj = from_bmesh(name, bm, mat, parent)
    obj.location = loc
    return obj


def rod(name, a, b, radius, mat=None, parent=None, top=None, round_=0.0):
    a, b = Vector(a), Vector(b)
    obj = cylinder(name, radius, (b - a).length, (a + b) / 2, mat, parent=parent, top=top, round_=round_, seg=24)
    obj.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    return obj


def tube(name, points, radius, mat=None, parent=None):
    """Smooth cable or bent pipe through the given points."""
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = 6
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(len(points) - 1)
    for point, co in zip(spline.bezier_points, points):
        point.co = co
        point.handle_left_type = point.handle_right_type = "AUTO"
    return link(bpy.data.objects.new(name, curve), parent, mat)


def plane(name, width, height, mat=None, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    """Upright plane (local X right, local Z up, facing -Y) with a 0-1 UV map."""
    mesh = bpy.data.meshes.new(name)
    w, h = width / 2, height / 2
    mesh.from_pydata([(-w, 0, -h), (w, 0, -h), (w, 0, h), (-w, 0, h)], [], [(0, 1, 2, 3)])
    layer = mesh.uv_layers.new()
    for loop, uv in zip(layer.data, [(0, 0), (1, 0), (1, 1), (0, 1)]):
        loop.uv = uv
    obj = link(bpy.data.objects.new(name, mesh), parent, mat)
    obj.location = loc
    obj.rotation_euler = rot
    return obj


def axes(name, size=0.12, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), strength=2.2):
    """Coordinate triad with cone tips."""
    root = empty(name, loc, rot, parent)
    for axis, color in (((1, 0, 0), (1.0, 0.10, 0.08)), ((0, 1, 0), (0.10, 0.85, 0.22)), ((0, 0, 1), (0.08, 0.35, 1.0))):
        mat = glow("Axis%s" % (axis,), color, strength)
        direction = Vector(axis)
        rod(name + "Shaft", (0, 0, 0), direction * size, size * 0.022, mat, root)
        rod(name + "Tip", direction * size, direction * size * 1.22, size * 0.06, mat, root, top=0.0001)
    return root


def append(path, names):
    with bpy.data.libraries.load(path) as (_, target):
        target.objects = list(names)
    return [link(obj) for obj in target.objects]


# ------------------------------------------------------------ light, camera

def area(name, loc, target, size, power, color=(1, 1, 1), size_y=None):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = color
    data.size = size
    if size_y:
        data.shape = "RECTANGLE"
        data.size_y = size_y
    obj = link(bpy.data.objects.new(name, data))
    obj.location = loc
    obj.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return obj


def bake_light(loc, half, resolution=(16, 14, 8)):
    """Bake indirect light for EEVEE into a probe volume that fills the room. The cache is saved in the .blend."""
    data = bpy.data.lightprobes.new("Probe", "VOLUME")
    if os.environ.get("FILM_DRAFT"):  # quick look while a set is being built
        resolution = [max(4, r // 2) for r in resolution]
    data.resolution_x, data.resolution_y, data.resolution_z = resolution
    probe = link(bpy.data.objects.new("Probe", data))
    probe.location = loc
    probe.scale = half
    bpy.context.view_layer.update()
    bpy.context.view_layer.objects.active = probe
    probe.select_set(True)
    bpy.ops.object.lightprobe_cache_bake(subset="ALL")
    return probe


def world(path, strength=0.5, angle=0.0):
    env = bpy.data.worlds.new("World")
    bpy.context.scene.world = env
    env.use_nodes = True
    tree = env.node_tree
    background = next(n for n in tree.nodes if n.type == "BACKGROUND")
    background.inputs[1].default_value = strength
    image = tree.nodes.new("ShaderNodeTexEnvironment")
    image.image = bpy.data.images.load(path)
    mapping = tree.nodes.new("ShaderNodeMapping")
    mapping.inputs["Rotation"].default_value[2] = angle
    coords = tree.nodes.new("ShaderNodeTexCoord")
    tree.links.new(coords.outputs["Generated"], mapping.inputs["Vector"])
    tree.links.new(mapping.outputs[0], image.inputs[0])
    tree.links.new(image.outputs[0], background.inputs[0])


def camera(name, loc, target, lens=35, fstop=None):
    data = bpy.data.cameras.new(name)
    data.lens = lens
    data.clip_start = 0.02
    obj = link(bpy.data.objects.new(name, data))
    aim(obj, loc, target)
    if fstop:
        data.dof.use_dof = True
        data.dof.aperture_fstop = fstop
        data.dof.focus_distance = (Vector(target) - Vector(loc)).length
    return obj


def aim(obj, loc, target):
    obj.location = loc
    obj.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


# ------------------------------------------------------------------- render

def configure(engine="BLENDER_EEVEE", width=1920, height=1080, samples=48, exposure=0.0):
    scene = bpy.context.scene
    scene.render.engine = engine
    scene.render.resolution_x, scene.render.resolution_y = width, height
    scene.render.resolution_percentage = 100
    scene.render.fps = 30
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = exposure
    if engine == "CYCLES":
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "OPTIX"
        prefs.get_devices()
        for device in prefs.devices:
            device.use = device.type == "OPTIX"
        scene.cycles.device = "GPU"
        scene.cycles.samples = samples
        scene.cycles.use_adaptive_sampling = True
        scene.cycles.adaptive_threshold = 0.03
        scene.cycles.use_denoising = True
        scene.cycles.denoiser = "OPTIX"
        scene.cycles.max_bounces = 6
        scene.cycles.transparent_max_bounces = 12
        scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
        scene.render.use_persistent_data = True
    else:
        eevee = scene.eevee
        eevee.taa_render_samples = samples
        eevee.use_raytracing = True
        eevee.use_shadows = True
        eevee.shadow_pool_size = "1024"  # MB; wide room shots overflow the default 512 and lose shadows at random
        eevee.use_fast_gi = True
    return scene


def still(path, cam):
    scene = bpy.context.scene
    scene.camera = cam
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.render.render(write_still=True)


__all__ = [name for name in dir() if not name.startswith("_")]
