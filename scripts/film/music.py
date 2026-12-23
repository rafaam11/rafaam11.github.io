"""Original score for the project films, synthesised from scratch (no samples, no third-party audio).

python music.py <slug> <out.wav> [seconds]
"""
import sys
import wave

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

RATE = 48000
# slug: (root MIDI note, beats per minute, seed)
VARIANTS = {
    "surgical-navigation": (50, 84, 1),
    "mandibular-fracture": (48, 80, 2),
    "digital-occlusion-workflow": (53, 88, 3),
    "life-careverse": (55, 86, 4),
    "rtms-navigation": (52, 82, 5),
    "respiratory-surface-guidance": (50, 72, 6),
    "skadi-tracking-software": (52, 92, 7),
    "unmanned-forklift": (48, 94, 8),
    "ai-build-lab": (55, 96, 9),
}
# Chords as semitones above the root; one shared progression ties the films together.
CHORDS = [(0, 7, 14, 16), (-3, 4, 12, 16), (-7, 5, 9, 16), (-5, 7, 11, 14)]


def hz(note):
    return 440 * 2 ** ((note - 69) / 12)


def lowpass(x, cutoff, order=2):
    return sosfilt(butter(order, cutoff, fs=RATE, output="sos"), x)


def add(track, start, sound, gain, pan=0.0):
    i = int(start * RATE)
    n = min(len(sound), track.shape[1] - i)
    if i < 0 or n <= 0:
        return
    track[0, i:i + n] += sound[:n] * gain * np.cos((pan + 1) * np.pi / 4)
    track[1, i:i + n] += sound[:n] * gain * np.sin((pan + 1) * np.pi / 4)


def pad(note, length, rng):
    t = np.arange(int(length * RATE)) / RATE
    out = np.zeros_like(t)
    for detune in (-0.06, 0.0, 0.07):
        base = hz(note + detune)
        phase = rng.uniform(0, 2 * np.pi)
        for k in range(1, 6):
            out += np.sin(2 * np.pi * base * k * t + phase * k) / k ** 1.8
    fade = np.minimum(1, np.minimum(t / 1.4, (length - t) / 1.8))
    return lowpass(out, 1500) * np.sin(np.clip(fade, 0, 1) * np.pi / 2) ** 2 / 4


def pluck(note, rng):
    t = np.arange(int(2.2 * RATE)) / RATE
    f = hz(note)
    out = sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (2.2 + 2.4 * k)) / k ** 1.3 for k in range(1, 7))
    return out * np.minimum(1, t / 0.004) * rng.uniform(0.8, 1.0)


def bass(note, length):
    t = np.arange(int(length * RATE)) / RATE
    out = np.sin(2 * np.pi * hz(note) * t) + 0.25 * np.sin(4 * np.pi * hz(note) * t)
    return out * np.minimum(1, t / 0.03) * np.clip((length - t) / 0.25, 0, 1)


def thump():
    t = np.arange(int(0.35 * RATE)) / RATE
    return np.sin(2 * np.pi * (46 * t + 5 * (1 - np.exp(-t * 28)))) * np.exp(-t * 11)


def tick(rng):
    t = np.arange(int(0.05 * RATE)) / RATE
    noise = rng.normal(0, 1, len(t))
    return (noise - lowpass(noise, 5000)) * np.exp(-t * 120)


def room(track, rng):
    t = np.arange(int(2.6 * RATE)) / RATE
    wet = []
    for channel in track:
        impulse = lowpass(rng.normal(0, 1, len(t)) * np.exp(-t * 2.6), 4200)
        impulse /= np.sqrt((impulse ** 2).sum())
        wet.append(fftconvolve(channel, impulse)[:track.shape[1]])
    return track + 0.30 * np.array(wet)


def compose(slug, seconds=60.0):
    root, bpm, seed = VARIANTS[slug]
    rng = np.random.default_rng(seed)
    beat = 60 / bpm
    bar = beat * 4
    track = np.zeros((2, int(seconds * RATE)))
    pattern = rng.permutation([0, 1, 2, 3, 2, 1, 3, 2])
    kick = thump()
    for index in range(int(np.ceil(seconds / bar))):
        start = index * bar
        chord = CHORDS[index % 4]
        for j, step in enumerate(chord):
            add(track, start, pad(root + step, bar + 1.6, rng), 0.11, (j - 1.5) * 0.35)
        # Arrangement follows the film: opening, problem, solution (14-42 s), real footage, close.
        if start >= 4:
            for n in range(8):
                if start < 14 and n % 2:
                    continue
                note = root + 12 + chord[pattern[n]]
                add(track, start + n * beat / 2, pluck(note, rng), 0.10, 0.5 * np.sin(n * 1.7 + index))
        if 13 <= start < seconds - 6:
            add(track, start, bass(root - 12 + chord[0], bar), 0.17)
            for n in (0, 2):
                add(track, start + n * beat, kick, 0.20)
            for n in range(1, 8, 2):
                add(track, start + n * beat / 2, tick(rng), 0.018, 0.2)
    track = room(track, rng)
    t = np.arange(track.shape[1]) / RATE
    track *= np.clip(t / 0.8, 0, 1) * np.clip((seconds - t) / 3.5, 0, 1) ** 1.5
    return track / np.abs(track).max() * 0.7


def save(track, path):
    with wave.open(path, "wb") as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes((np.clip(track.T, -1, 1) * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    save(compose(sys.argv[1], float(sys.argv[3]) if len(sys.argv) > 3 else 60.0), sys.argv[2])
