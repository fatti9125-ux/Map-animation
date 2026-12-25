#!/usr/bin/env python3
"""Print finish for a drawn thumbnail: split colour edges that grow away from the centre, a fine halftone in the darks, paper grain.
  python3 scripts/thumb_post.py IN.png OUT      # writes OUT_4k.png and OUT_1280.jpg (under 2 MB, YouTube's limit)"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32) / 255; H, W, _ = a.shape; k = W / 1920
y, x = np.mgrid[0:H, 0:W].astype(np.float32); dx, dy = (x - W * .44) / W, (y - H * .4) / W; r = np.hypot(dx, dy)
amt = np.clip((r - .12) / .45, 0, 1) * 5 * k   # face stays clean
o = np.empty_like(a); u = r + 1e-6
for c, s in ((0, 1), (1, 0), (2, -1)): o[..., c] = map_coordinates(a[..., c], [y + dy / u * amt * s, x + dx / u * amt * s], order=1, mode='nearest') if s else a[..., c]
l = o.mean(2); q = 7 * k; g = (np.sin((x + y) * np.pi / q) * np.sin((x - y) * np.pi / q)); dark = np.clip((.55 - gaussian_filter(l, 3 * k)) / .55, 0, 1)
o += (g * .055 * dark)[..., None] * np.array([1.2, .7, 1.1], np.float32)
n = gaussian_filter(np.random.default_rng(3).standard_normal((H, W)).astype(np.float32), .7 * k); o += (n / n.std() * .012)[..., None]
m = o.mean(2, keepdims=True); o = m + (o - m) * 1.12; o = np.clip((o - .5) * 1.06 + .505, 0, 1)
im = Image.fromarray((o * 255 + .5).astype(np.uint8)); im.save(sys.argv[2] + '_4k.png'); j = im.resize((1280, 720), Image.LANCZOS); j.save(sys.argv[2] + '_1280.jpg', quality=93, subsampling=0)
