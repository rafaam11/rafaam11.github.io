"""Dressed, posed characters from MPFB (CC0 body, skins and helper geometry)."""
import math
import os

import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

from .core import box, cylinder, empty, from_bmesh, link, material, tube

MPFB = "bl_ext.blender_org.mpfb"
DATA = os.path.join(os.environ["APPDATA"], "Blender Foundation", "Blender", "5.3", "extensions",
                    ".user", "blender_org", "mpfb", "data")


# ------------------------------------------------------------------- build

def _services():
    if MPFB not in bpy.context.preferences.addons:
        bpy.ops.preferences.addon_enable(module=MPFB)
    from bl_ext.blender_org.mpfb.services.humanservice import HumanService
    from bl_ext.blender_org.mpfb.services.targetservice import TargetService
    return HumanService, TargetService


def _group(obj, names, threshold=0.5):
    indices = {obj.vertex_groups[n].index for n in names if n in obj.vertex_groups}
    return {v.index for v in obj.data.vertices
            if sum(g.weight for g in v.groups if g.group in indices) >= threshold}


def _attach(root, rig, bone_name):
    """Parent an object built in rest-pose rig space to a bone."""
    bone = rig.data.bones[bone_name]
    root.parent = rig
    root.parent_type = "BONE"
    root.parent_bone = bone_name
    root.matrix_parent_inverse = (bone.matrix_local @ Matrix.Translation((0, bone.length, 0))).inverted()


def _bvh(body, verts):
    keep = [tuple(p.vertices) for p in body.data.polygons if all(i in verts for i in p.vertices)]
    return BVHTree.FromPolygons([v.co.copy() for v in body.data.vertices], keep)


def _membrane(radius, floor, steps, wrap=False):
    """Relax a height grid while keeping it outside the obstacle, like taut cloth."""
    for _ in range(steps):
        p = np.pad(radius, ((1, 1), (0, 0)), mode="edge")
        p = np.pad(p, ((0, 0), (1, 1)), mode="wrap" if wrap else "edge")
        radius = np.maximum((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4, floor)
    return radius


def _grid(name, points, mat, wrap=False, thickness=0.0012):
    rows, cols = len(points), len(points[0])
    bm = bmesh.new()
    verts = [[bm.verts.new(p) for p in row] for row in points]
    for r in range(rows - 1):
        for c in range(cols if wrap else cols - 1):
            n = (c + 1) % cols
            bm.faces.new((verts[r][c], verts[r][n], verts[r + 1][n], verts[r + 1][c]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = from_bmesh(name, bm, mat)
    solid = obj.modifiers.new("Solid", "SOLIDIFY")
    solid.thickness = thickness
    solid.offset = 0
    return obj


def _cap(name, tree, eyes, mat):
    centre = eyes + Vector((0, 0.095, 0.030))
    rows, cols = 26, 96
    hit = np.zeros((rows, cols))
    dirs = {}
    for c in range(cols):
        a = c / cols * math.tau
        front = math.cos(a)
        back = max(0, min(1, (-front - 0.40) / 0.35))
        rim = 0.012 + 0.004 * max(front, 0) - 0.082 * back * back * (3 - 2 * back)
        low = math.atan2(rim, 0.10)
        for r in range(rows):
            e = low + (math.radians(89.5) - low) * r / (rows - 1)
            d = Vector((math.sin(a) * math.cos(e), -front * math.cos(e), math.sin(e)))
            dirs[r, c] = d
            loc = tree.ray_cast(centre + d * 0.4, -d)[0]
            hit[r, c] = (loc - centre).length if loc else 0.09
    radius = _membrane(hit + 0.004, hit + 0.004, 40, wrap=True)
    points = []
    for r in range(rows):
        lift = 0.007 * math.sin(math.pi * r / 9) if r < 9 else 0
        row = []
        for c in range(cols):
            a = c / cols * math.tau
            gather = 0.0011 * math.sin(a * 31 + 1.3 * math.sin(a * 5)) * math.exp(-((r - 3) / 3) ** 2)
            row.append(centre + dirs[r, c] * (radius[r, c] + lift + gather))
        points.append(row)
    return _grid(name, points, mat, wrap=True)


def _mask(name, tree, eyes, mat):
    axis = eyes + Vector((0, 0.075, 0))
    rows, cols = 40, 60
    hit = np.zeros((rows, cols))
    where = {}
    for c in range(cols):
        u = c / (cols - 1) * 2 - 1
        a = math.radians(66) * u
        top = -0.024 - 0.022 * abs(u) ** 1.3
        low = -0.120 + 0.034 * abs(u) ** 2
        for r in range(rows):
            z = low + (top - low) * r / (rows - 1)
            d = Vector((math.sin(a), -math.cos(a), 0))
            base = Vector((axis.x, axis.y, axis.z + z))
            where[r, c] = (base, d)
            loc = tree.ray_cast(base + d * 0.4, -d)[0]
            hit[r, c] = (loc - base).length if loc else 0.05
    radius = _membrane(hit + 0.004, hit + 0.004, 500)
    points = []
    for r in range(rows):
        v = r / (rows - 1)
        pleat = 0.0016 * (1 - ((v * 4) % 1)) if 0.2 < v < 0.8 else 0
        points.append([where[r, c][0] + where[r, c][1] * (radius[r, c] + pleat) for c in range(cols)])
    obj = _grid(name, points, mat)
    loops = material("MaskLoop", (0.85, 0.88, 0.9), 0.8)
    for c, side in ((0, -1), (cols - 1, 1)):
        ear = eyes + Vector((side * 0.080, 0.104, 0.0))
        tube(name + "Loop", [points[rows - 2][c], ear + Vector((0, -0.010, 0.020)), ear + Vector((0, 0.012, 0.0)),
                             ear + Vector((-side * 0.006, 0.000, -0.034)), points[1][c]], 0.0012, loops, obj)
    return obj


def _garment(body, rig, name, mat, belt):
    """One-piece gown: tights helper plus skirt helper, fused, trimmed and skinned."""
    bones = rig.data.bones
    neck = bones["neck01"].head_local
    hips = (bones["upperleg01.L"].head_local.z + bones["upperleg01.R"].head_local.z) / 2
    bm = bmesh.new()

    def add(verts, offset):
        part = bmesh.new()
        part.from_mesh(body.data)
        bmesh.ops.delete(part, geom=[v for v in part.verts if v.index not in verts], context="VERTS")
        bmesh.ops.holes_fill(part, edges=[e for e in part.edges if e.is_boundary], sides=0)
        bmesh.ops.triangulate(part, faces=part.faces)
        bmesh.ops.recalc_face_normals(part, faces=part.faces)
        part.normal_update()
        for vert in part.verts:
            vert.co += vert.normal * offset
        mesh = bpy.data.meshes.new("Part")
        part.to_mesh(mesh)
        part.free()
        bm.from_mesh(mesh)

    skirt = _group(body, ["helper-skirt"])
    bottom = min(body.data.vertices[i].co.z for i in skirt)
    add({i for i in _group(body, ["helper-tights"]) if body.data.vertices[i].co.z > hips - 0.10}, 0.020)
    add(skirt, 0.018)
    obj = from_bmesh(name, bm, None)
    remesh = obj.modifiers.new("Remesh", "REMESH")
    remesh.mode = "VOXEL"
    remesh.voxel_size = 0.0115
    smooth = obj.modifiers.new("Smooth", "SMOOTH")
    smooth.factor = 0.5
    smooth.iterations = 14
    mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    obj.modifiers.clear()
    obj.data = mesh

    bm = bmesh.new()
    bm.from_mesh(obj.data)

    def trim(point, normal, near=None):
        """Cut with a plane and drop the front side, optionally only within a ball (centre, radius)."""
        faces = [f for f in bm.faces if near is None or (f.calc_center_median() - near[0]).length < near[1]]
        geom = set(faces)
        for f in faces:
            geom.update(f.edges)
            geom.update(f.verts)
        bmesh.ops.bisect_plane(bm, geom=list(geom), plane_co=point, plane_no=normal)
        doomed = [f for f in bm.faces if (f.calc_center_median() - point).dot(normal) > 0
                  and (near is None or (f.calc_center_median() - near[0]).length < near[1] + 0.1)]
        bmesh.ops.delete(bm, geom=doomed, context="FACES")

    trim(neck + Vector((0, 0, 0.030)), Vector((0, -0.35, 1)).normalized())
    trim(Vector((0, 0, bottom + 0.13)), Vector((0, 0, -1)))
    cuffs = []
    for vert in bm.verts:
        side = "L" if vert.co.x > 0 else "R"
        wrist, elbow = bones["wrist." + side].head_local, bones["lowerarm01." + side].head_local
        along = (wrist - elbow).normalized()
        s = (vert.co - wrist).dot(along)
        axis = wrist + along * s
        if -0.12 < s < 0.06 and (vert.co - axis).length < 0.10:
            t = max(0, min(1, (s + 0.12) / 0.07))
            t = t * t * (3 - 2 * t)
            vert.co = axis + (vert.co - axis).normalized() * ((vert.co - axis).length * (1 - t) + 0.037 * t)
    for side in "LR":
        wrist = bones["wrist." + side].head_local
        along = (wrist - bones["lowerarm01." + side].head_local).normalized()
        cuffs.append(wrist - along * 0.012)
        trim(cuffs[-1], along, (wrist, 0.13))
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    bm.to_mesh(obj.data)
    bm.free()

    skin = sorted(_group(body, ["body"]))
    tree = KDTree(len(skin))
    for i in skin:
        tree.insert(body.data.vertices[i].co, i)
    tree.balance()
    deform = {g.index: g.name for g in body.vertex_groups if g.name in bones}
    groups = {n: obj.vertex_groups.new(name=n) for n in deform.values()}
    pin = obj.vertex_groups.new(name="Pin")
    for vert in obj.data.vertices:
        near = tree.find_n(vert.co, 4)
        total = sum(1 / (d + 1e-4) for _, _, d in near)
        weights = {}
        for _, i, d in near:
            for g in body.data.vertices[i].groups:
                if g.group in deform:
                    key = deform[g.group]
                    weights[key] = weights.get(key, 0) + g.weight / (d + 1e-4) / total
        for key, value in weights.items():
            groups[key].add([vert.index], value, "REPLACE")
        hold = max(0, min(1, (vert.co.z - (neck.z - 0.045)) / 0.04)) if abs(vert.co.x) < 0.10 else 0
        for cuff in cuffs:
            hold = max(hold, min(1, max(0, (0.085 - (vert.co - cuff).length) / 0.03)))
        pin.add([vert.index], hold, "REPLACE")
    obj.data.materials.append(mat)
    # A tied belt: a shrinking band at the waist gathers the cloth into folds.
    waist = (bones["spine04"].head_local.z + bones["spine03"].head_local.z) / 2
    band = obj.vertex_groups.new(name="Waist")
    for vert in obj.data.vertices:
        if abs(vert.co.x) < 0.26:
            band.add([vert.index], max(0, 1 - abs(vert.co.z - waist) / 0.030), "REPLACE")
    obj.data.materials.append(belt)
    for poly in obj.data.polygons:
        if abs(poly.center.z - waist) < 0.017 and abs(poly.center.x) < 0.26:
            poly.material_index = 1
    obj.data.shade_smooth()
    obj.parent = rig
    skinning = obj.modifiers.new("Armature", "ARMATURE")
    skinning.object = rig
    return obj


def person(name, gender=1.0, age=0.5, height=0.6, weight=0.5, skin="young_asian_male", gown=(0.86, 0.89, 0.90),
           gloves=(0.10, 0.28, 0.55), cap=(0.20, 0.42, 0.46), mask=True, shoes="shoes04"):
    """Create a gowned character at the origin, facing -Y, in the rest pose."""
    human_service, target_service = _services()
    macro = target_service.get_default_macro_info_dict()
    macro.update(gender=gender, age=age, height=height, weight=weight, muscle=0.5)
    macro["race"] = {"asian": 1.0, "caucasian": 0.0, "african": 0.0}
    body = human_service.create_human(macro_detail_dict=macro)
    body.name = name + "Body"
    rig = human_service.add_builtin_rig(body, "default")
    rig.name = name + "Rig"
    human_service.set_character_skin(os.path.join(DATA, "skins", skin, skin + ".mhmat"), body, skin_type="ENHANCED_SSS")
    for kind, asset in (("Eyes", ("eyes", "high-poly")), ("Eyebrows", ("eyebrows", "eyebrow001")),
                        ("Eyelashes", ("eyelashes", "eyelashes01")), ("Clothes", ("clothes", shoes))):
        path = os.path.join(DATA, *asset, asset[1] + ".mhclo")
        human_service.add_mhclo_asset(path, body, asset_type=kind, subdiv_levels=0)
    # Freeze the body shape so the garments start from the final proportions.
    if body.data.shape_keys:
        body.shape_key_add(name="Final", from_mix=True)
        final = [k.co.copy() for k in body.data.shape_keys.key_blocks["Final"].data]
        body.shape_key_clear()
        for vert, co in zip(body.data.vertices, final):
            vert.co = co

    parts = {"rig": rig, "body": body}
    bones = rig.data.bones
    surface = _group(body, ["body"])
    eyes = (bones["eye.L"].head_local + bones["eye.R"].head_local) / 2
    tree = _bvh(body, surface)
    if cap:
        parts["cap"] = _cap(name + "Cap", tree, eyes, material(name + "CapCloth", cap, 0.92, sheen=0.3, bump=(700, 0.25)))
        _attach(parts["cap"], rig, "head")
    if mask:
        parts["mask"] = _mask(name + "Mask", tree, eyes, material("MaskCloth", (0.42, 0.66, 0.78), 0.92, sheen=0.2, bump=(900, 0.25)))
        _attach(parts["mask"], rig, "head")

    hand_bones = [b.name for b in bones if b.name.startswith(("finger", "metacarpal", "wrist"))]
    for label, color, names, rough in (("Glove", gloves, hand_bones, 0.40),):
        if color:
            body.data.materials.append(material(name + label, color, rough, coat=0.1, bump=(260, 0.12)))
            covered = _group(body, names, 0.35)
            if label == "Glove":
                for i in surface:
                    co = body.data.vertices[i].co
                    side = "L" if co.x > 0 else "R"
                    wrist = bones["wrist." + side].head_local
                    along = (wrist - bones["lowerarm01." + side].head_local).normalized()
                    if abs(co.x) > 0.25 and (co - wrist).dot(along) > -0.10:
                        covered.add(i)
            for poly in body.data.polygons:
                if all(i in covered for i in poly.vertices):
                    poly.material_index = len(body.data.materials) - 1

    if gown:
        parts["gown"] = _garment(body, rig, name + "Gown", material(name + "Cloth", gown, 0.88, sheen=0.35, bump=(900, 0.18)),
                                 material(name + "Belt", tuple(c * 0.72 for c in gown), 0.9, sheen=0.3, bump=(700, 0.3)))
        # Full body for the cloth to collide with; only head, hands and feet stay visible.
        collider = body.copy()
        collider.data = body.data.copy()
        collider.name = name + "Collider"
        link(collider)
        for mod in list(collider.modifiers):
            if mod.type != "ARMATURE":
                collider.modifiers.remove(mod)
        bm = bmesh.new()
        bm.from_mesh(collider.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.index not in surface], context="VERTS")
        bm.to_mesh(collider.data)
        bm.free()
        collider.hide_render = True
        parts["collider"] = collider
        shown = body.vertex_groups.new(name="Shown")
        neck = bones["neck01"].head_local.z
        hands = _group(body, hand_bones, 0.05)
        cut = {s: (bones["wrist." + s].head_local,
                   (bones["wrist." + s].head_local - bones["lowerarm01." + s].head_local).normalized()) for s in "LR"}
        for i in surface:
            co = body.data.vertices[i].co
            wrist, along = cut["L" if co.x > 0 else "R"]
            if co.z > neck - 0.02 or 0.09 < co.z < 0.40 or i in hands or (abs(co.x) > 0.25 and (co - wrist).dot(along) > -0.06):
                shown.add([i], 1, "REPLACE")
        # First-person shots switch the mask to this group.
        only = body.vertex_groups.new(name="HandsOnly")
        for i in surface:
            co = body.data.vertices[i].co
            wrist, along = cut["L" if co.x > 0 else "R"]
            if i in hands or (abs(co.x) > 0.25 and (co - wrist).dot(along) > -0.06):
                only.add([i], 1, "REPLACE")
        hide = body.modifiers.new("Shown", "MASK")
        hide.vertex_group = "Shown"
    bpy.context.view_layer.update()
    return parts


def settle(parts, frames, extra=()):
    """Simulate the gown from frame 1 to `frames`, then freeze the drape at the last frame."""
    scene = bpy.context.scene
    gown = parts["gown"]
    colliders = [parts["collider"], *extra]
    added = []
    for item in colliders:
        added.append((item, item.modifiers.new("Collision", "COLLISION")))
        item.collision.thickness_outer = 0.004
        item.collision.cloth_friction = 8
    cloth = gown.modifiers.new("Cloth", "CLOTH")
    s = cloth.settings
    s.quality = 6
    s.mass = 0.22
    s.tension_stiffness = s.compression_stiffness = 14
    s.shear_stiffness = 5
    s.bending_stiffness = 0.12
    s.vertex_group_mass = "Pin"
    s.vertex_group_shrink = "Waist"
    s.shrink_min, s.shrink_max = 0.0, 0.32
    cloth.collision_settings.distance_min = 0.004
    cloth.collision_settings.collision_quality = 3
    cloth.point_cache.frame_end = frames
    for frame in range(1, frames + 1):
        scene.frame_set(frame)
    mesh = bpy.data.meshes.new_from_object(gown.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    # Undo the skinning at this pose so small later movements still deform the frozen drape.
    rig = parts["rig"]
    delta = {g.index: np.array(rig.pose.bones[g.name].matrix @ rig.data.bones[g.name].matrix_local.inverted())
             for g in gown.vertex_groups if g.name in rig.pose.bones}
    for vert in mesh.vertices:
        blend, total = np.zeros((4, 4)), 0
        for g in vert.groups:
            if g.group in delta:
                blend += delta[g.group] * g.weight
                total += g.weight
        if total:
            vert.co = Matrix((blend / total).tolist()).inverted() @ vert.co
    gown.modifiers.clear()
    gown.data = mesh
    gown.modifiers.new("Armature", "ARMATURE").object = rig
    solid = gown.modifiers.new("Solid", "SOLIDIFY")
    solid.thickness = 0.0016
    sub = gown.modifiers.new("Subsurf", "SUBSURF")
    sub.levels = sub.render_levels = 1
    for item, mod in added:
        item.modifiers.remove(mod)
    return gown


# -------------------------------------------------------------------- pose

def _spin(rig, bone, rotation):
    """Rotate a pose bone about its head by an armature-space rotation matrix."""
    pose = rig.pose.bones[bone]
    head = pose.matrix.translation.copy()
    pose.matrix = Matrix.Translation(head) @ (rotation @ pose.matrix.to_3x3()).to_4x4()
    bpy.context.view_layer.update()


def turn(rig, bone, degrees, axis):
    _spin(rig, bone, Matrix.Rotation(math.radians(degrees), 3, Vector(axis)))


def _head(rig, bone):
    return rig.pose.bones[bone].matrix.translation.copy()


def arm(rig, side, target, elbow_hint):
    """Analytic two-bone reach. World-space wrist target; the elbow leans towards the hint direction."""
    inverse = rig.matrix_world.inverted()
    target = inverse @ Vector(target)
    hint = inverse.to_3x3() @ Vector(elbow_hint)
    shoulder, elbow, wrist = (_head(rig, b + "." + side) for b in ("upperarm01", "lowerarm01", "wrist"))
    upper, lower = (elbow - shoulder).length, (wrist - elbow).length
    axis = (target - shoulder).normalized()
    distance = min((target - shoulder).length, (upper + lower) * 0.995)
    along = (upper ** 2 - lower ** 2 + distance ** 2) / (2 * distance)
    out = (hint - axis * hint.dot(axis)).normalized()
    goal = shoulder + axis * along + out * math.sqrt(max(0, upper ** 2 - along ** 2))
    _spin(rig, "upperarm01." + side, (elbow - shoulder).rotation_difference(goal - shoulder).to_matrix())
    elbow, wrist = _head(rig, "lowerarm01." + side), _head(rig, "wrist." + side)
    end = shoulder + axis * distance
    _spin(rig, "lowerarm01." + side, (wrist - elbow).rotation_difference(end - elbow).to_matrix())


def palm_frame(rig, side):
    """Armature-space hand frame: columns are finger direction, index side and palm normal."""
    fingers = (_head(rig, "finger3-1." + side) - _head(rig, "wrist." + side)).normalized()
    across = _head(rig, "finger2-1." + side) - _head(rig, "finger5-1." + side)
    across = (across - fingers * across.dot(fingers)).normalized()
    palm = across.cross(fingers) if side == "R" else fingers.cross(across)
    return Matrix((fingers, across, palm)).transposed()


def hand(rig, side, fingers, palm):
    """Point the hand: world directions for the fingers and for the palm normal."""
    inverse = rig.matrix_world.inverted().to_3x3()
    fingers = (inverse @ Vector(fingers)).normalized()
    palm = inverse @ Vector(palm)
    palm = (palm - fingers * palm.dot(fingers)).normalized()
    across = fingers.cross(palm) if side == "R" else palm.cross(fingers)
    goal = Matrix((fingers, across, palm)).transposed()
    _spin(rig, "wrist." + side, goal @ palm_frame(rig, side).transposed())


def grip(rig, side, curls, thumb=(0, 0, 0), thumb_in=0):
    """Curl fingers 2-5 by (base, middle, tip) degrees; `thumb_in` swings the thumb across the palm."""
    frame = palm_frame(rig, side)
    fingers, across, palm = (frame.col[i].copy() for i in range(3))
    axis = fingers.cross(palm)
    for finger, values in zip((2, 3, 4, 5), curls):
        for joint, angle in enumerate(values, 1):
            turn(rig, "finger%d-%d.%s" % (finger, joint, side), angle, axis)
    if thumb_in:
        base = "finger1-1." + side
        direction = (_head(rig, "finger1-2." + side) - _head(rig, base)).normalized()
        turn(rig, base, thumb_in, direction.cross(palm).normalized())
    for joint, angle in enumerate(thumb, 1):
        name = "finger1-%d.%s" % (joint, side)
        direction = rig.pose.bones[name].matrix.to_3x3().col[1].normalized()
        turn(rig, name, angle, direction.cross(palm - across * 0.6).normalized())


def _solve(points, dofs, target):
    """Pattern search over hinge angles so the chain end meets the target. Returns angles in degrees."""
    def end(angles):
        chain, axes = [p.copy() for p in points], [d[1].copy() for d in dofs]
        for i, angle in enumerate(angles):
            joint = dofs[i][0]
            spin = Matrix.Rotation(math.radians(angle), 3, axes[i])
            for k in range(joint + 1, len(chain)):
                chain[k] = chain[joint] + spin @ (chain[k] - chain[joint])
            for k in range(i + 1, len(axes)):
                axes[k] = spin @ axes[k]
        return chain[-1]

    def cost(angles):
        stray = sum(((a - d[4]) / 90) ** 2 for a, d in zip(angles, dofs))
        return ((end(angles) - target).length * 1000) ** 2 + 0.6 * stray

    best = [d[4] for d in dofs]
    score, step = cost(best), 24.0
    while step > 0.2:
        improved = False
        for i, d in enumerate(dofs):
            for sign in (1, -1):
                trial = list(best)
                trial[i] = max(d[2], min(d[3], trial[i] + sign * step))
                value = cost(trial)
                if value < score:
                    best, score, improved = trial, value, True
        if not improved:
            step /= 2
    return best, (end(best) - target).length


def touch(rig, side, finger, target):
    """Bend one finger (1 = thumb) so its tip centre reaches a world-space target. Returns the miss in metres."""
    target = rig.matrix_world.inverted() @ Vector(target)
    names = ["finger%d-%d.%s" % (finger, j, side) for j in (1, 2, 3)]
    points = [_head(rig, n) for n in names] + [rig.pose.bones[names[2]].tail.copy()]
    fingers, across, palm = (palm_frame(rig, side).col[i].copy() for i in range(3))
    # Each entry: joint, axis, lowest and highest angle, preferred angle.
    if finger == 1:
        along = (points[1] - points[0]).normalized()
        flex = along.cross((palm - across * 0.5 + fingers * 0.2)).normalized()
        dofs = [(0, across, -45, 45, 0), (0, palm, -45, 45, 0), (0, fingers, -45, 45, 0), (1, flex, -10, 50, 15), (2, flex, -10, 60, 20)]
    else:
        flex = fingers.cross(palm)
        dofs = [(0, palm, -16, 16, 0), (0, flex, -10, 85, 40), (1, flex, 5, 100, 45), (2, flex, 5, 60, 25)]
    angles, miss = _solve(points, dofs, target)
    axes = [d[1].copy() for d in dofs]
    for i, angle in enumerate(angles):
        turn(rig, names[dofs[i][0]], angle, axes[i])
        spin = Matrix.Rotation(math.radians(angle), 3, axes[i])
        for k in range(i + 1, len(axes)):
            axes[k] = spin @ axes[k]
    return miss


def key_pose(rig, frame):
    for pose in rig.pose.bones:
        pose.rotation_mode = "QUATERNION"
        pose.keyframe_insert("rotation_quaternion", frame=frame)
        pose.keyframe_insert("location", frame=frame)


# ----------------------------------------------------------------- headset

def headset(parts, name="Headset"):
    """Generic see-through mixed-reality headset, attached to the head bone."""
    rig = parts["rig"]
    eyes = (rig.data.bones["eye.L"].head_local + rig.data.bones["eye.R"].head_local) / 2
    shell = material("HeadsetShell", (0.025, 0.027, 0.03), 0.38, coat=0.3)
    visor = material("HeadsetVisor", (0.03, 0.05, 0.07), 0.05, alpha=0.62, coat=1.0)
    root = empty(name, eyes + Vector((0, 0.085, 0.0)))

    def arc(label, radius_x, radius_y, low, high, start, end, mat, thick, bulge=0.0):
        rows, cols, points = 8, 56, []
        for r in range(rows + 1):
            v = r / rows
            swell = 1 + bulge * math.sin(math.pi * v)
            row = []
            for c in range(cols + 1):
                a = math.radians(start + (end - start) * c / cols)
                row.append((radius_x * swell * math.sin(a), -radius_y * swell * math.cos(a), low + (high - low) * v))
            points.append(row)
        obj = _grid(label, points, mat, thickness=thick)
        obj.parent = root
        edge = obj.modifiers.new("Bevel", "BEVEL")
        edge.width = thick * 0.35
        edge.segments = 3
        return obj

    arc("Visor", 0.094, 0.130, -0.036, 0.022, -68, 68, visor, 0.003, 0.05)
    arc("Brow", 0.097, 0.128, 0.018, 0.054, -78, 78, shell, 0.018, 0.03)
    arc("Band", 0.099, 0.126, 0.022, 0.044, 70, 290, shell, 0.009)
    box("RearPack", (0.085, 0.030, 0.050), (0, 0.133, 0.034), shell, parent=root, round_=0.012)
    cylinder("Dial", 0.017, 0.014, (0, 0.152, 0.034), shell, (math.pi / 2, 0, 0), root)
    lens = material("LensGlass", (0.01, 0.01, 0.02), 0.05, coat=1.0)
    for x in (-0.055, -0.034, 0.034, 0.055):
        a = math.asin(x / 0.107)
        cylinder("Sensor", 0.0055, 0.004, (x, -0.141 * math.cos(a), 0.037), lens, (math.pi / 2, 0, a), root, seg=24)
    bpy.context.view_layer.update()
    _attach(root, rig, "head")
    parts["headset"] = root
    return root
