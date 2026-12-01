"""Synthesize the sound bed + SFX for a rendered sample and mux it onto the silent video.

usage: python3 scripts/make_audio.py out/lesotho
  reads  out/lesotho.sfx.json  (written by render.mjs: {duration, sfx: [[t, kind], ...]})
         out/lesotho.silent.mp4
  writes out/lesotho.wav, out/lesotho.mp4

Genre rules: a barely-there ambient pad (no beat), sparse subtle SFX on camera moves / pops,
a deliberate short silence before a big transition. A voice-over track can be added later
with --vo path.wav (it is ducked over the bed automatically).
"""
import json
import subprocess
import sys
import wave

import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def env(n, a=0.01, r=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / max(r, 1e-4))
    return e


def lowpass(x, cutoff):
    """one-pole low-pass; cutoff may be an array (Hz)."""
    cutoff = np.broadcast_to(np.asarray(cutoff, dtype=float), x.shape)
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a[i]) * x[i] + a[i] * acc
        y[i] = acc
    return y


def sweep_noise(dur, f0, f1, amp):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    u = np.linspace(0, 1, n)
    cut = f0 + (f1 - f0) * np.sin(np.pi * u) ** 1.5
    y = lowpass(x, cut) - lowpass(x, cut * 0.25)
    return amp * y * np.sin(np.pi * u) ** 2 / (np.abs(y).max() + 1e-9)


def tone(dur, f0, f1, amp, r=0.08, a=0.002):
    n = int(dur * SR)
    f = np.linspace(f0, f1, n)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return amp * np.sin(ph) * env(n, a, r)


def click(amp=0.2, dur=0.012):
    n = int(dur * SR)
    return amp * rng.standard_normal(n) * env(n, 0.0005, 0.003)


def ticks(count, span, amp, f=2400):
    out = np.zeros(int((span + 0.05) * SR))
    for i in range(count):
        s = int(i * span / count * SR)
        k = tone(0.03, f, f * 0.8, amp, r=0.008)
        out[s:s + len(k)] += k
    return out


def bell(amp=0.18):
    return tone(1.0, 1320, 1320, amp, r=0.35) + tone(1.0, 1980, 1980, amp * 0.5, r=0.25) + tone(1.0, 2640, 2640, amp * 0.25, r=0.15)


SFX = {
    'whoosh': lambda: sweep_noise(0.45, 300, 3500, 0.22),
    'wipe': lambda: sweep_noise(0.6, 120, 1500, 0.3),
    'slide': lambda: sweep_noise(0.3, 600, 4000, 0.14),
    'pop': lambda: tone(0.09, 420, 980, 0.3, r=0.03) + np.pad(click(0.05), (0, int(0.09 * SR) - int(0.012 * SR))),
    'drop': lambda: tone(0.25, 900, 300, 0.25, r=0.08),
    'draw': lambda: 0.06 * lowpass(rng.standard_normal(int(0.35 * SR)), 5000) * (0.5 + 0.5 * np.sin(np.linspace(0, 40, int(0.35 * SR)))),
    'scratch': lambda: 0.12 * lowpass(rng.standard_normal(int(0.18 * SR)), 6000) * env(int(0.18 * SR), 0.01, 0.08),
    'type': lambda: ticks(7, 0.35, 0.06, 3200),
    'tick': lambda: ticks(12, 0.7, 0.07, 2600),
    'patter': lambda: ticks(16, 1.2, 0.05, 900),
    'rise': lambda: tone(0.4, 220, 520, 0.18, r=0.2, a=0.05),
    'bonk': lambda: tone(0.18, 190, 85, 0.5, r=0.06) + np.pad(click(0.15), (0, int(0.18 * SR) - int(0.012 * SR))),
    'rumble': lambda: 0.2 * lowpass(rng.standard_normal(int(1.4 * SR)), 180) * np.sin(np.linspace(0, np.pi, int(1.4 * SR))),
    'ding': lambda: bell(),
    'stamp': lambda: tone(0.25, 75, 55, 0.8, r=0.08) + np.pad(0.35 * lowpass(rng.standard_normal(int(0.08 * SR)), 2500) * env(int(0.08 * SR), 0.001, 0.02), (0, int(0.25 * SR) - int(0.08 * SR))),
}


def pad(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for f, a, lfo in [(55, 0.5, 0.05), (110, 0.4, 0.07), (164.8, 0.25, 0.09), (220, 0.18, 0.11), (261.6, 0.1, 0.13), (329.6, 0.07, 0.06)]:
        y += a * np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * 0.2 * t) * 0.3) * (0.6 + 0.4 * np.sin(2 * np.pi * lfo * t))
    y = lowpass(y, 900)
    y *= np.minimum(1, t / 2.0) * np.minimum(1, (dur - t) / 1.5)
    return 0.05 * y / np.abs(y).max()


def main():
    base = sys.argv[1]
    meta = json.load(open(base + '.sfx.json'))
    dur = meta['duration']
    mix = pad(dur)
    # deliberate silence right before the first time-jump wipe (genre trick)
    t = np.arange(len(mix)) / SR
    mix *= np.clip(np.abs(t - 12.0) / 0.25, 0, 1) ** 2 * 0.85 + 0.15 * (np.abs(t - 12.0) > 0.25)
    for when, kind in meta['sfx']:
        s = SFX[kind]()
        i = int(when * SR)
        j = min(len(mix), i + len(s))
        mix[i:j] += s[: j - i]
    mix = np.tanh(mix * 1.4) / 1.4
    st = np.stack([mix, mix * 0.98], axis=1)
    pcm = (np.clip(st / np.abs(st).max() * 0.8, -1, 1) * 32767).astype(np.int16)
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', base + '.silent.mp4', '-i', base + '.wav',
                    '-af', 'loudnorm=I=-18:TP=-1.5:LRA=7', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k',
                    '-shortest', '-movflags', '+faststart', base + '.mp4'], check=True)
    print('wrote', base + '.mp4')


if __name__ == '__main__':
    main()
