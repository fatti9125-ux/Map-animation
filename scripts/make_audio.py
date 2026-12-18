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


def sweep_noise(dur, f0, f1, amp, a=1.6, b=2.6):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    u = np.linspace(1e-4, 1 - 1e-4, n)
    shape = u ** a * (1 - u) ** b
    shape /= shape.max()
    cut = f0 + (f1 - f0) * shape
    y = lowpass(x, cut) - lowpass(x, cut * 0.3)
    return amp * y * shape / (np.abs(y).max() + 1e-9)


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
    'whoosh': lambda dur=0.9, amp=0.5: sweep_noise(max(0.5, dur), 500, 5500, 0.16 * amp),
    'wipe': lambda: sweep_noise(0.7, 200, 2500, 0.2),
    'slide': lambda: sweep_noise(0.45, 700, 5000, 0.09),
    'pop': lambda: tone(0.07, 520, 900, 0.09, r=0.025),
    'drop': lambda: tone(0.25, 900, 300, 0.25, r=0.08),
    'draw': lambda: 0.06 * lowpass(rng.standard_normal(int(0.35 * SR)), 5000) * (0.5 + 0.5 * np.sin(np.linspace(0, 40, int(0.35 * SR)))),
    'scratch': lambda: 0.12 * lowpass(rng.standard_normal(int(0.18 * SR)), 6000) * env(int(0.18 * SR), 0.01, 0.08),
    'type': lambda: ticks(7, 0.35, 0.06, 3200),
    'tick': lambda: ticks(12, 0.7, 0.07, 2600),
    'patter': lambda: ticks(16, 1.2, 0.05, 900),
    'rise': lambda: tone(0.4, 220, 520, 0.18, r=0.2, a=0.05),
    'bonk': lambda: tone(0.18, 190, 85, 0.3, r=0.06) + np.pad(click(0.15), (0, int(0.18 * SR) - int(0.012 * SR))),
    'rumble': lambda: 0.2 * lowpass(rng.standard_normal(int(1.4 * SR)), 180) * np.sin(np.linspace(0, np.pi, int(1.4 * SR))),
    'ding': lambda: bell(),
    'stamp': lambda: tone(0.25, 75, 55, 0.55, r=0.08) + np.pad(0.35 * lowpass(rng.standard_normal(int(0.08 * SR)), 2500) * env(int(0.08 * SR), 0.001, 0.02), (0, int(0.25 * SR) - int(0.08 * SR))),
}


def pad(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for f, a, lfo in [(55, 0.5, 0.05), (110, 0.4, 0.07), (164.8, 0.25, 0.09), (220, 0.18, 0.11), (261.6, 0.1, 0.13), (329.6, 0.07, 0.06)]:
        y += a * np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * 0.2 * t) * 0.3) * (0.6 + 0.4 * np.sin(2 * np.pi * lfo * t))
    y = lowpass(y, 900)
    y *= np.minimum(1, t / 2.0) * np.minimum(1, (dur - t) / 1.5)
    return 0.035 * y / np.abs(y).max()


def music(dur, bpm=92):
    """Soft procedural bed (long-form reference has continuous music): Am-F-C-G plucked arpeggio + bass."""
    n = int(dur * SR)
    out = np.zeros(n)
    beat = 60 / bpm
    chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 52, 55, 60], [55, 59, 62, 67]]
    midi = lambda m: 440 * 2 ** ((m - 69) / 12)
    step = beat / 2
    i = 0
    t = 0.0
    while t < dur:
        ch = chords[int(t / (beat * 4)) % 4]
        note = ch[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]] + 12
        f = midi(note)
        m = int(0.9 * SR)
        tt = np.arange(m) / SR
        pl = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) + 0.12 * np.sin(6 * np.pi * f * tt)) * np.exp(-tt * 5.5)
        s0 = int(t * SR)
        e = min(n, s0 + m)
        out[s0:e] += 0.05 * pl[: e - s0]
        if i % 8 == 0:
            fb = midi(ch[0] - 12)
            mb = int(beat * 4 * SR)
            tb = np.arange(mb) / SR
            bass = np.sin(2 * np.pi * fb * tb) * np.minimum(1, tb / 0.02) * np.exp(-tb * 0.9)
            eb = min(n, s0 + mb)
            out[s0:eb] += 0.07 * bass[: eb - s0]
        t += step
        i += 1
    tt = np.arange(n) / SR
    return out * np.minimum(1, tt / 1.5) * np.minimum(1, (dur - tt) / 2.0)


_WAV = {}


def wav_sfx(path, amp=0.5, dur=None):
    """a pack sound file (path relative to the repo), resampled to SR, scaled to amp, optionally cut to dur s"""
    if path not in _WAV:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
        _WAV[path] = x / (np.abs(x).max() + 1e-9)
    x = _WAV[path]
    if dur:
        n = int(dur * SR)
        x = np.resize(x, n) if n > len(x) else x[:n].copy()
        f = min(int(0.4 * SR), n // 3)
        x[-f:] *= np.linspace(1, 0, f); x[:f] *= np.linspace(0, 1, f)
    return amp * 0.35 * x


def main():
    base = sys.argv[1]
    meta = json.load(open(base + '.sfx.json'))
    dur = meta['duration']
    mix = pad(dur)
    if meta.get('music'):
        mix += music(dur)
    # deliberate silence right before the first time-jump wipe (genre trick)
    t = np.arange(len(mix)) / SR
    gap = meta.get('silence', 12.0)
    mix *= np.clip(np.abs(t - gap) / 0.25, 0, 1) ** 2 * 0.85 + 0.15 * (np.abs(t - gap) > 0.25)
    for ev in meta['sfx']:
        when, kind, *extra = ev
        s = wav_sfx(kind, *extra) if kind.endswith('.wav') else SFX[kind](*extra)
        i = int(when * SR)
        j = min(len(mix), i + len(s))
        mix[i:j] += s[: j - i]
    mix = np.tanh(mix * 1.4) / 1.4
    if meta.get('vo'):
        # voice-over dominates: bed + SFX sit well under it (long-form reference: VO -14 LUFS, bed ~20 dB under)
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', meta['vo'], '-t', str(dur), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                             capture_output=True, check=True).stdout
        vo = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
        vo = np.pad(vo, (0, max(0, len(mix) - len(vo))))[: len(mix)]
        fade = int(0.5 * SR)
        vo[-fade:] *= np.linspace(1, 0, fade)
        vo = vo / (np.abs(vo).max() + 1e-9)
        bed = mix / (np.abs(mix).max() + 1e-9)
        mix = vo * 0.9 + bed * 0.16
    st = np.stack([mix, mix * 0.98], axis=1)
    pcm = (np.clip(st / np.abs(st).max() * 0.8, -1, 1) * 32767).astype(np.int16)
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', base + '.silent.mp4', '-i', base + '.wav',
                    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7' if meta.get('vo') else 'loudnorm=I=-18:TP=-1.5:LRA=7', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k',
                    '-shortest', '-movflags', '+faststart', base + '.mp4'], check=True)
    print('wrote', base + '.mp4')


if __name__ == '__main__':
    main()
