"""Shared runner for the films: visibility layers and the build / stills / frames commands."""
import sys
import time

import bpy

from .core import configure, still
from .motion import render_frames

_START = time.time()


def tick(label):
    print("TICK %-12s %.1f" % (label, time.time() - _START), flush=True)


def tag(obj, layer):
    """Put an object and everything below it on an overlay layer."""
    for item in (obj, *obj.children_recursive):
        item["layer"] = layer
    return obj


def show(layers=(), hidden=()):
    """Overlay objects show only with their layer; set objects hide by a name prefix of themselves or a parent."""
    for obj in bpy.data.objects:
        if "layer" in obj:
            obj.hide_render = obj["layer"] not in layers
            continue
        if obj.name.endswith("Collider"):
            continue
        line, hide = obj, False
        while line and not hide:
            hide = any(line.name.startswith(h) for h in hidden)
            line = line.parent
        obj.hide_render = hide


def run(work, build, shots):
    """build | stills <percent> <samples> [shot[@seconds] ...] | frames <folder> <percent> <samples> <step> [shot ...]

    `shots(cam)` maps a name to (start, end, pose[, still time]). Stills use the same poses as the film.
    """
    args = sys.argv[sys.argv.index("--") + 1:]
    if args[0] == "build":
        return build()
    bpy.ops.wm.open_mainfile(filepath=work + "set.blend")
    data = bpy.data.cameras.new("FilmCam")
    cam = bpy.data.objects.new("FilmCam", data)
    bpy.context.scene.collection.objects.link(cam)
    table = shots(cam)
    tick("open")
    if args[0] == "frames":
        plain = {name: row[:3] for name, row in table.items()}
        return render_frames(plain, work + args[1], cam, args[5:], int(args[2]), int(args[3]), int(args[4]))
    scene = configure("BLENDER_EEVEE", samples=int(args[2]))
    scene.render.resolution_percentage = int(args[1])
    wanted = [a.partition("@") for a in args[3:]] or [(name, "", "") for name in table]
    for name, _, at in wanted:
        for full in (n for n in table if n.startswith(name)):
            start, end, pose = table[full][:3]
            pose(float(at) if at else table[full][3] if len(table[full]) > 3 else (end - start) * 0.6)
            bpy.context.view_layer.update()
            still(work + "stills/%s.png" % full, cam)
            tick(full)


__all__ = ["tick", "tag", "show", "run"]
