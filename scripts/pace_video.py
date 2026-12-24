#!/usr/bin/env python3
"""Pace of a finished video: python3 scripts/pace_video.py FILE.mp4 [max_still=3]
Lists stretches longer than max_still seconds in which nothing clearly new appears, and the cut rate. Compares each half second with the picture
at the last 'event' (128x72 thumbnails), so slow creeping cameras do not count as news until they add up to a new picture."""
import subprocess, sys
import numpy as np
f, mx = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 3.0; W, H, R = 128, 72, 10
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps={R},scale={W}:{H}:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.int16); n = len(a)
cuts = [i / R for i in range(1, n) if np.abs(a[i] - a[i - 1]).mean() > 18]
ev, last = [0], 0
for i in range(1, n):
    d = np.abs(a[i] - a[last]).max(2)              # news = a clear local change (a face, a tag, a badge) or a different picture
    if (d > 60).mean() > .004: ev.append(i); last = i
ev.append(n - 1); gaps = [(ev[k] / R, ev[k + 1] / R) for k in range(len(ev) - 1)]
print(f'{n / R:.1f} s, {len(cuts)} hard cuts, longest wait for something new {max(b - a for a, b in gaps):.1f} s')
for s, e in gaps:
    if e - s > mx: print(f'  still {s:.1f}-{e:.1f} ({e - s:.1f} s)')
