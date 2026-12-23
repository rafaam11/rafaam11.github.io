"""Measurement overlays shared by the films: vertex color maps, spread-out samples, floating panels and gizmos."""
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

from .core import empty, glow, link, plane, rod, screen, tube

VIRIDIS = ((0, (0.267, 0.005, 0.329)), (0.25, (0.229, 0.322, 0.546)), (0.5, (0.128, 0.567, 0.551)), (0.75, (0.369, 0.789, 0.383)), (1, (0.993, 0.906, 0.144)))


def color_map(name, stops=VIRIDIS, glow_=0.35, rough=0.42):
    """Color of the "Before"/"After" vertex attributes (0-1); the "Blend" node moves between them."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    shader = next(n for n in tree.nodes if n.type == "BSDF_PRINCIPLED")
    shader.inputs["Roughness"].default_value = rough
    mix = tree.nodes.new("ShaderNodeMix")
    for slot, attribute in ((2, "Before"), (3, "After")):
        node = tree.nodes.new("ShaderNodeAttribute")
        node.attribute_name = attribute
        tree.links.new(node.outputs["Fac"], mix.inputs[slot])
    blend = tree.nodes.new("ShaderNodeValue")
    blend.name = "Blend"
    tree.links.new(blend.outputs[0], mix.inputs[0])
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    while len(ramp.color_ramp.elements) < len(stops):
        ramp.color_ramp.elements.new(0.5)
    for element, (at, color) in zip(ramp.color_ramp.elements, stops):
        element.position = at
        element.color = (*[c ** 2.2 for c in color], 1)
    tree.links.new(mix.outputs[0], ramp.inputs[0])
    tree.links.new(ramp.outputs[0], shader.inputs["Base Color"])
    tree.links.new(ramp.outputs[0], shader.inputs["Emission Color"])
    shader.inputs["Emission Strength"].default_value = glow_
    return mat


def map_blend(name, value):
    bpy.data.materials[name].node_tree.nodes["Blend"].outputs[0].default_value = value


def paint(obj, before, after=None):
    """Store per-vertex values for color_map."""
    for name, values in (("Before", before), ("After", before if after is None else after)):
        layer = obj.data.attributes.get(name) or obj.data.attributes.new(name, "FLOAT", "POINT")
        layer.data.foreach_set("value", np.clip(np.asarray(values), 0, 1).astype(np.float32))


def recolor(obj, mat):
    obj.data.materials.clear()
    obj.data.materials.append(mat)
    obj.data.polygons.foreach_set("material_index", np.zeros(len(obj.data.polygons), np.int32))
    return obj


def twin(obj, name, mat, parent=None, own=False):
    """A second object with the same shape and one material."""
    copy = link(bpy.data.objects.new(name, obj.data.copy()), parent)
    return recolor(copy, mat)


def spread(points, count, seed=0):
    """Farthest-point sample."""
    points = np.array(points)
    chosen = [seed]
    gap = np.linalg.norm(points - points[seed], axis=1)
    while len(chosen) < count:
        chosen.append(int(gap.argmax()))
        gap = np.minimum(gap, np.linalg.norm(points - points[chosen[-1]], axis=1))
    return [Vector(points[i]) for i in chosen]


def panel(name, picture, width, parent=None, strength=1.1):
    """Floating screen with a thin light edge; faces -Y at the origin."""
    root = empty(name, parent=parent)
    mat = screen("Panel_" + name, picture, strength)
    image = next(n.image for n in mat.node_tree.nodes if n.type == "TEX_IMAGE")
    height = width * image.size[1] / image.size[0]
    plane(name + "Picture", width, height, mat, parent=root)
    edge = glow("PanelEdge", (0.55, 0.80, 1.0), 1.4)
    w, h = width / 2, height / 2
    corners = [(-w, 0, -h), (w, 0, -h), (w, 0, h), (-w, 0, h)]
    for a, b in zip(corners, corners[1:] + corners[:1]):
        rod(name + "Edge", a, b, width * 0.0028, edge, root)
    return root


def gizmo(name, size, parent=None):
    """Six-degree-of-freedom handle: three arrows and three rings."""
    root = empty(name, parent=parent)
    colors = {"X": (1.0, 0.02, 0.01), "Y": (0.02, 0.62, 0.04), "Z": (0.01, 0.16, 1.0)}
    for axis, color in colors.items():
        mat = glow("Gizmo" + axis, color, 1.3)
        way = Vector([float(axis == a) for a in "XYZ"])
        rod(name + "Arrow" + axis, (0, 0, 0), way * size, size * 0.014, mat, root)
        rod(name + "Head" + axis, way * size, way * size * 1.16, size * 0.045, mat, root, top=0.0)
        side = Vector((way.y, way.z, way.x))
        ring = [Matrix.Rotation(i / 72 * math.tau, 3, way) @ side * size * 0.78 for i in range(73)]
        tube(name + "Ring" + axis, ring, size * 0.011, mat, root)
    return root


__all__ = ["VIRIDIS", "color_map", "map_blend", "paint", "recolor", "twin", "spread", "panel", "gizmo"]
