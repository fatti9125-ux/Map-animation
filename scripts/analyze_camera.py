"""Measure frame-to-frame camera motion (zoom, pan, rotation) in a reference video.

usage: python3 scripts/analyze_camera.py video.mp4 out.json
For each frame pair it fits a similarity transform to tracked features (RANSAC) and
records zoom speed (log2 scale / s, i.e. map zoom levels per second), pan speed
(frame-heights / s) and rotation speed (deg / s). Overlays are rejected as outliers.
"""
import json
import math
import sys

import cv2
import numpy as np

path, out = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(path)
fps = cap.get(cv2.CAP_PROP_FPS) or 30
prev = None
rows = []
i = 0
while True:
    ok, frame = cap.read()
    if not ok:
        break
    h0, w0 = frame.shape[:2]
    rw, rh = (360, 640) if h0 > w0 else (640, 360)
    g = cv2.cvtColor(cv2.resize(frame, (rw, rh)), cv2.COLOR_BGR2GRAY)
    g = g[int(rh * 0.06):int(rh * 0.82)]  # skip edges / caption band
    if prev is not None:
        pts = cv2.goodFeaturesToTrack(prev, 400, 0.01, 6)
        rec = None
        if pts is not None and len(pts) > 20:
            nxt, st, _ = cv2.calcOpticalFlowPyrLK(prev, g, pts, None, winSize=(21, 21), maxLevel=4)
            good = st.ravel() == 1
            if good.sum() > 20:
                M, inl = cv2.estimateAffinePartial2D(pts[good], nxt[good], method=cv2.RANSAC, ransacReprojThreshold=1.5)
                if M is not None and inl is not None and inl.sum() > 15:
                    s = math.hypot(M[0, 0], M[1, 0])
                    rot = math.degrees(math.atan2(M[1, 0], M[0, 0]))
                    # translation of the frame centre
                    cx, cy = g.shape[1] / 2, g.shape[0] / 2
                    tx = M[0, 0] * cx + M[0, 1] * cy + M[0, 2] - cx
                    ty = M[1, 0] * cx + M[1, 1] * cy + M[1, 2] - cy
                    rec = {
                        't': round(i / fps, 3),
                        'zoom': round(math.log2(s) * fps, 4),           # zoom levels / s (+ = in)
                        'pan': round(math.hypot(tx, ty) / rh * fps, 4),  # frame heights / s
                        'rot': round(rot * fps, 3),                       # deg / s
                        'inliers': int(inl.sum()), 'n': int(good.sum()),
                    }
        rows.append(rec or {'t': round(i / fps, 3), 'cut': True})
    prev = g
    i += 1

json.dump(rows, open(out, 'w'))

valid = [r for r in rows if 'zoom' in r and r['inliers'] / max(1, r['n']) > 0.5]
z = np.array([abs(r['zoom']) for r in valid])
p = np.array([r['pan'] for r in valid])
still = np.mean((z < 0.01) & (p < 0.005))
print(f"{path.split('/')[-2]}: frames={len(rows)} valid={len(valid)} still={still:.0%}")
print("  |zoom| lvl/s  p50={:.3f} p75={:.3f} p90={:.3f} p95={:.3f} p99={:.3f} max={:.3f}".format(*np.percentile(z, [50, 75, 90, 95, 99]), z.max()))
print("  pan  H/s     p50={:.3f} p75={:.3f} p90={:.3f} p95={:.3f} p99={:.3f} max={:.3f}".format(*np.percentile(p, [50, 75, 90, 95, 99]), p.max()))
# segment "moves": consecutive frames with |zoom|>0.25 or pan>0.15
moves, cur = [], None
for r in valid:
    fast = abs(r['zoom']) > 0.25 or r['pan'] > 0.15
    if fast and cur is None:
        cur = {'t0': r['t'], 'peakZ': 0, 'peakP': 0, 'dz': 0}
    if cur is not None:
        if fast:
            cur['t1'] = r['t']; cur['peakZ'] = max(cur['peakZ'], abs(r['zoom'])); cur['peakP'] = max(cur['peakP'], r['pan']); cur['dz'] += r['zoom'] / 30
        else:
            moves.append(cur); cur = None
print("  moves (t0-t1 s, total zoom lvls, peak zoom lvl/s, peak pan H/s):")
for m in moves:
    if m['t1'] - m['t0'] >= 0.1:
        print(f"    {m['t0']:6.2f}-{m['t1']:6.2f}  dur={m['t1'] - m['t0']:.2f}  dz={m['dz']:+.2f}  peakZ={m['peakZ']:.2f}  peakP={m['peakP']:.2f}")
