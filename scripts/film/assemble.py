"""Join rendered frames, approved real-screen clips and the score into assets/films/<slug>.mp4 and .webp.

python assemble.py <slug>
Real screens are never enlarged; they sit as panels on a blurred, darkened 3D frame.
"""
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

REPO = Path(__file__).resolve().parents[2]
WORK = Path("D:/dev/portfolio-films/work")
FPS, SIZE, SECONDS = 30, (1920, 1080), 60
MAX_BYTES = 14 * 1024 * 1024
FADE = 10  # frames

SMC = "assets/projects/surgical-navigation/surgical-navigation-smcnavi-features-01.mp4"
HOLO = "assets/projects/surgical-navigation/surgical-navigation-hololens-demo-01.mp4"
MAND = "assets/projects/mandibular-fracture/mandibular-fracture-"
OCCL = "assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-demo-01.mp4"
RTMS = "assets/projects/rtms-navigation/rtms-navigation-"
RESP = "assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-"
# groups: (start s, end s, [(clip or picture, clip start s, (x, y, w, h) crop)])
FILMS = {
    "surgical-navigation": {
        "backdrop": 1257, "poster": 3.0,
        "groups": [
            (41.9, 45.0, [(SMC, 3, (370, 97, 560, 560)), (SMC, 13, (403, 127, 520, 522)), (SMC, 22, (378, 117, 545, 548))]),
            (45.0, 48.0, [(SMC, 33, (379, 115, 560, 560)), (SMC, 43, (374, 109, 560, 560)), (SMC, 54, (385, 116, 553, 560))]),
            (48.0, 54.0, [(HOLO, 2, (0, 0, 1280, 720))]),
        ],
    },
    "mandibular-fracture": {
        "backdrop": 1257, "poster": 4.0,
        "groups": [
            (41.9, 45.0, [(MAND + "gallery-01.png", 0, (0, 12, 1365, 538))]),
            (45.0, 48.0, [(MAND + "gallery-02.png", 0, (0, 0, 1365, 649))]),
            (48.0, 51.0, [(MAND + "lead-01.png", 0, (20, 100, 1012, 560))]),
            (51.0, 54.0, [(MAND + "gallery-03.png", 0, (0, 0, 1600, 456))]),
        ],
    },
    "digital-occlusion-workflow": {
        "backdrop": 1257, "poster": 4.0,
        "groups": [
            (41.9, 48.0, [(OCCL, 0.8, (0, 2, 958, 456)), (OCCL, 10, (308, 2, 650, 456))]),
            (48.0, 54.0, [(OCCL, 17.5, (0, 2, 958, 456)), (OCCL, 24.6, (308, 2, 650, 456))]),
        ],
    },
    "rtms-navigation": {
        "backdrop": 1257, "poster": 3.0,
        "groups": [
            (41.9, 45.0, [(RTMS + "lead-01.png", 0, (0, 0, 1471, 749))]),
            (45.0, 48.0, [(RTMS + "gallery-01.png", 0, (40, 0, 1326, 1100)), (RTMS + "gallery-03.png", 0, (950, 0, 1402, 1290))]),
            # The exhibition clip stops before the partner wall comes into view.
            (48.0, 54.0, [(RTMS + "clip-01.mp4", 0, (0, 300, 720, 880)), (RTMS + "gallery-02.png", 0, (670, 0, 1560, 1430))]),
        ],
    },
    "respiratory-surface-guidance": {
        "backdrop": 1257, "poster": 3.0,
        "groups": [
            (41.9, 48.0, [(RESP + "lead-01.png", 0, (0, 0, 1280, 720))]),
            (48.0, 50.4, [(RESP + "gallery-02.png", 0, (0, 60, 1600, 740))]),
            (50.4, 54.0, [(RESP + "gallery-03.png", 0, (0, 90, 1600, 880))]),
        ],
    },
}


def ffmpeg(*args, **kwargs):
    return subprocess.run(["ffmpeg", "-hide_banner", "-y", *map(str, args)], check=True, **kwargs)


def clip(source, start, crop, count, height):
    x, y, w, h = crop
    if source.endswith(".png"):
        picture = Image.open(REPO / source).convert("RGB").crop((x, y, x + w, y + h))
        picture = picture.resize((round(w * height / h / 2) * 2, height), Image.LANCZOS)
        return np.broadcast_to(np.asarray(picture), (count, height, picture.width, 3))
    width = round(w * height / h / 2) * 2
    raw = ffmpeg("-v", "error", "-ss", start, "-i", REPO / source, "-an",
                 "-vf", f"fps={FPS},crop={w}:{h}:{x}:{y}:exact=1,scale={width}:{height}:flags=lanczos", "-frames:v", count,
                 "-f", "rawvideo", "-pix_fmt", "rgb24", "-", stdout=subprocess.PIPE).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, height, width, 3)
    if len(frames) < count:
        raise SystemExit(f"{source}: only {len(frames)} of {count} frames from {start} s")
    return frames


def frames(slug, film):
    folder = WORK / slug / "frames"

    def rendered(n):
        return np.asarray(Image.open(folder / f"{n:05d}.png").convert("RGB"))

    blur = Image.fromarray(rendered(film["backdrop"])).filter(ImageFilter.GaussianBlur(18))
    backdrop = (np.asarray(blur) * 0.45).astype(np.uint8)
    groups = [(round(a * FPS), round(b * FPS), items) for a, b, items in film["groups"]]
    first, last = groups[0][0], groups[-1][1]
    loaded, active = [], None
    for n in range(SECONDS * FPS):
        if not first <= n < last:
            yield rendered(n)
            continue
        group = next(g for g in groups if g[0] <= n < g[1])
        a, b, items = group
        if group is not active:
            # one height per row, shrinking only, inside the frame and above the caption line
            room = (SIZE[0] - 120 - 30 * (len(items) - 1)) / sum(c[2] / c[3] for _, _, c in items)
            height = int(min(880, room, *(c[3] for _, _, c in items))) // 2 * 2
            active, loaded = group, [clip(s, t, c, b - a, height) for s, t, c in items]
        image = backdrop.copy()
        gap = 30
        x = (SIZE[0] - sum(p.shape[2] for p in loaded) - gap * (len(loaded) - 1)) // 2
        for panel in loaded:
            h, w = panel.shape[1:3]
            y = (SIZE[1] - 120 - h) // 2  # leave the caption line free
            image[y - 2:y + h + 2, x - 2:x + w + 2] = (120, 140, 150)
            image[y:y + h, x:x + w] = panel[n - a]
            x += w + gap
        # panels fade over the backdrop; the film cuts dissolve at both ends of the block
        f = min(1, (n - a + 1) / FADE, (b - n) / FADE)
        other = rendered(first - 1) if a == first and n - a < FADE else rendered(last) if b == last and b - n <= FADE else backdrop
        yield (image * f + other * (1 - f)).astype(np.uint8)


def main(slug):
    film, work = FILMS[slug], WORK / slug
    missing = [n for n in range(SECONDS * FPS)
               if not any(round(a * FPS) <= n < round(b * FPS) for a, b, _ in film["groups"])
               and not (work / "frames" / f"{n:05d}.png").exists()]
    if missing:
        raise SystemExit(f"{len(missing)} frames missing, first {missing[0]}")
    out = REPO / "assets" / "films"
    out.mkdir(parents=True, exist_ok=True)
    master, music, target = work / "master.mp4", work / "music.wav", out / f"{slug}.mp4"
    pipe = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % SIZE, "-r", str(FPS), "-i", "-",
         "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "6", str(master)],
        stdin=subprocess.PIPE)
    for image in frames(slug, film):
        pipe.stdin.write(image.tobytes())
    pipe.stdin.close()
    if pipe.wait():
        raise SystemExit("master encode failed")

    log = ffmpeg("-nostats", "-i", music, "-af", "ebur128", "-f", "null", "-", stderr=subprocess.PIPE).stderr.decode("utf8", "replace")
    gain = -20 - float(re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1])
    video = ["-c:v", "libx264", "-preset", "slow", "-b:v", "1650k", "-pix_fmt", "yuv420p", "-colorspace", "bt709",
             "-color_primaries", "bt709", "-color_trc", "bt709", "-passlogfile", work / "pass"]
    ffmpeg("-v", "error", "-i", master, *video, "-pass", 1, "-an", "-f", "null", "-")
    ffmpeg("-v", "error", "-i", master, "-i", music, "-map", "0:v", "-map", "1:a", *video, "-pass", 2,
           "-af", f"volume={gain:.2f}dB", "-c:a", "aac", "-b:a", "160k", "-t", SECONDS, "-map_metadata", -1,
           "-fflags", "+bitexact", "-flags:v", "+bitexact", "-flags:a", "+bitexact", "-movflags", "+faststart", target)
    if target.stat().st_size > MAX_BYTES:
        raise SystemExit(f"{target}: {target.stat().st_size} bytes is over the limit")
    poster = Image.open(work / "frames" / f"{round(film['poster'] * FPS):05d}.png").convert("RGB")
    poster.resize((1600, 900), Image.LANCZOS).save(out / f"{slug}.webp", quality=84, method=6)
    print(target, target.stat().st_size, "bytes, gain %.2f dB" % gain)


if __name__ == "__main__":
    main(sys.argv[1])
