"""CT-like section images computed from the public skull model. No patient images are used."""
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree


_trees = {}


def _tree(obj):
    mesh = obj.data
    if mesh.name not in _trees:
        _trees[mesh.name] = BVHTree.FromPolygons([v.co for v in mesh.vertices], [tuple(p.vertices) for p in mesh.polygons])
    return _trees[mesh.name]


def _fill(tree, origin, across, up, width, height, cols, rows):
    """Even-odd fill of a section: one ray per row, toggling at every surface crossing."""
    out = np.zeros((rows, cols), bool)
    for r in range(rows):
        start = origin + up * ((r + 0.5) / rows - 0.5) * height - across * width / 2
        travelled, hits = 0.0, []
        while travelled < width:
            loc, _, _, dist = tree.ray_cast(start + across * travelled, across, width - travelled)
            if loc is None:
                break
            travelled += dist + 1e-5
            hits.append(travelled)
        for a, b in zip(hits[::2], hits[1::2]):
            out[r, int(a / width * cols):max(int(a / width * cols) + 1, int(b / width * cols))] = True
    return out


def _blur(a, n=1):
    for _ in range(n):
        p = np.pad(a, 1, mode="edge")
        a = (p[1:-1, 1:-1] * 4 + p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 8
    return a


def _disk(mask, radius):
    """Dilate a mask by a disk using the Fourier transform."""
    n = mask.shape[0]
    y, x = np.ogrid[:n, :n]
    disk = ((np.minimum(x, n - x) ** 2 + np.minimum(y, n - y) ** 2) <= radius ** 2).astype(float)
    return np.fft.irfft2(np.fft.rfft2(mask.astype(float)) * np.fft.rfft2(disk), mask.shape) > 0.5


def _head(bone, skin=9, bridge=34):
    """Head outline around the bone: close gaps up to `bridge` pixels, fill the inside, add a skin margin."""
    pad = bridge + skin + 4
    wide = _disk(np.pad(bone, pad), bridge)
    outside = np.zeros_like(wide)
    outside[0], outside[-1], outside[:, 0], outside[:, -1] = True, True, True, True
    while True:
        grown = outside.copy()
        for axis in (0, 1):
            for step in (1, -1):
                grown |= np.roll(grown, step, axis) & ~wide
        if (grown == outside).all():
            break
        outside = grown
    return ~_disk(outside, bridge - skin)[pad:-pad, pad:-pad]


def sections(objects, point, size=0.26, pixels=360, seed=3):
    """Return grey images (rows bottom-up) for the axial, coronal and sagittal planes through `point`."""
    trees = [_tree(o) for o in objects]
    x, y, z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
    mid = Vector((0, 0, -0.018))
    planes = {
        "axial": (Vector((mid.x, mid.y, point.z)), x, -y),
        "coronal": (Vector((mid.x, point.y, mid.z)), x, z),
        "sagittal": (Vector((point.x, mid.y, mid.z)), -y, z),
    }
    rng = np.random.default_rng(seed)
    images = {}
    for name, (origin, across, up) in planes.items():
        bone = np.zeros((pixels, pixels), bool)
        for tree in trees:
            bone |= _fill(tree, origin, across, up, size, size, pixels, pixels)
        head = _head(bone)
        speckle = _blur(rng.normal(0, 1, bone.shape), 6)
        tissue = _blur(head.astype(float), 2) * (0.27 + 0.10 * speckle)
        solid = _blur(bone.astype(float), 1)
        grey = tissue * (1 - solid) + 0.93 * solid
        grey = np.clip(grey + 0.02 + rng.normal(0, 0.010, grey.shape), 0, 1)
        images[name] = grey
    return images


def save(name, rgb, path):
    """Write an sRGB float array (rows bottom-up) as PNG."""
    rows, cols = rgb.shape[:2]
    image = bpy.data.images.new(name, cols, rows)
    rgba = np.ones((rows, cols, 4), np.float32)
    rgba[..., :3] = rgb
    image.pixels.foreach_set(rgba.ravel())
    image.filepath_raw = path
    image.file_format = "PNG"
    image.save()
    return path


def tint(grey, crosshair=None, line=(0.25, 0.95, 0.35)):
    """Grey to RGB, with an optional crosshair at fractional (u, v)."""
    rgb = np.repeat(grey[..., None], 3, axis=2)
    if crosshair:
        rows, cols = grey.shape
        r, c = int(crosshair[1] * rows), int(crosshair[0] * cols)
        rgb[max(0, r - 1):r + 1, :] = rgb[max(0, r - 1):r + 1, :] * 0.3 + np.array(line) * 0.7
        rgb[:, max(0, c - 1):c + 1] = rgb[:, max(0, c - 1):c + 1] * 0.3 + np.array(line) * 0.7
    return rgb
