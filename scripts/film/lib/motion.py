"""Frame-by-frame animation helpers: every frame is posed from its time, so any frame can be rendered alone."""
import math
import os
import time

import bpy
from mathutils import Matrix, Vector

from .core import aim, box, configure, ease, glow, link

FPS = 30


def ramp(t, start, end):
    """Eased 0-1 progress of `t` between two times."""
    return ease((t - start) / (end - start))


def mix(a, b, f):
    return Vector(a).lerp(Vector(b), f)


def span(obj, a, b, start=0.0, end=1.0, thick=1.0):
    """Stretch a Z-aligned rod so it covers the part `start`-`end` of the segment a-b."""
    if "depth" not in obj:
        obj["depth"] = max(v.co.z for v in obj.data.vertices) - min(v.co.z for v in obj.data.vertices)
    a, b = Vector(a), Vector(b)
    length = (b - a).length * (end - start)
    if length < 1e-5:
        obj.scale = (0, 0, 0)
        return
    obj.rotation_mode = "XYZ"
    obj.location = a.lerp(b, (start + end) / 2)
    obj.rotation_euler = (b - a).to_track_quat("Z", "Y").to_euler()
    obj.scale = (thick, thick, length / obj["depth"])


def fade(name, value):
    """Set the opacity of a glow material."""
    bpy.data.materials[name].node_tree.nodes["Fade"].outputs[0].default_value = value


def label(name, text, size, color=(0.93, 0.97, 1.0)):
    curve = bpy.data.curves.new(name, "FONT")
    curve.body = text
    curve.size = size
    curve.align_x = "CENTER"
    text = link(bpy.data.objects.new(name, curve), None, glow("LabelWhite", color, 1.8))
    bpy.context.view_layer.update()
    # A dark plate keeps the text readable in front of white walls.
    box(name + "Plate", (text.dimensions.x + size * 0.9, size * 1.5, 0.001), (0, size * 0.35, -0.004),
        glow("LabelPlate", (0.012, 0.022, 0.035), 1.0), parent=text)
    return text


def face(obj, cam):
    """Turn a label towards the camera."""
    obj.rotation_euler = cam.matrix_world.to_euler()


def by_name(prefix):
    return sorted((o for o in bpy.data.objects if o.name.split(".")[0] == prefix), key=lambda o: o.name)


def shoot(cam, loc, target, lens=None, fstop=None, focus=None):
    aim(cam, loc, target)
    if lens:
        cam.data.lens = lens
    if fstop:
        cam.data.dof.use_dof = True
        cam.data.dof.aperture_fstop = fstop
        cam.data.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    bpy.context.view_layer.update()  # labels turn towards this frame's camera


def render_frames(shots, folder, cam, only=(), percent=100, samples=48, step=1):
    """Render every missing frame. `shots` maps a name to (start s, end s, function(local time)).

    A frame is written under a temporary name first, so an interrupted run can simply be started again.
    """
    os.makedirs(folder, exist_ok=True)
    scene = configure("BLENDER_EEVEE", samples=samples)
    scene.render.resolution_percentage = percent
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.compression = 30
    scene.camera = cam
    for name, (start, end, pose) in shots.items():
        if only and name not in only:
            continue
        begin, done = time.time(), 0
        for frame in range(round(start * FPS), round(end * FPS), step):
            path = "%s/%05d.png" % (folder, frame)
            if os.path.exists(path):
                continue
            pose(frame / FPS - start)
            bpy.context.view_layer.update()
            part = "%s/part.png" % folder
            scene.render.filepath = part
            bpy.ops.render.render(write_still=True)
            os.replace(part, path)
            done += 1
        if done:
            print("SHOT %s %d frames, %.2f s each" % (name, done, (time.time() - begin) / done), flush=True)
