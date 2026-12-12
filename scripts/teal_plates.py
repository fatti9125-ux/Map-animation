"""Recolour the grey-relief / near-black-sea plates into the 'teal atlas' look:
muted teal sea, sandy tan land with a soft mottled print texture, faint relief, a thin dark coastline.
Noise is evaluated in lon/lat so neighbouring plates (which cross-fade) carry the same mottling.

usage: python3 scripts/teal_plates.py data/ottoman/img data/ottoman/ottoman.json [01 02 ... small]
writes <img_dir>/plate_XX_teal.jpg and plate_01_small_teal.jpg
"""
import json
import sys

import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
SEA = np.array([88, 128, 134], np.float32)
SEA_DEEP = np.array([74, 112, 120], np.float32)
LAND = np.array([190, 171, 126], np.float32)
COAST = np.array([96, 86, 64], np.float32)


def hash2(ix, iy, seed):
    h = (ix * 374761393 + iy * 668265263 + seed * 2147483647) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((h ^ (h >> 16)) & 0xFFFF).astype(np.float32) / 65535.0


def vnoise(lon, lat, cell, seed):
    """value noise on a lon/lat grid; lon (W,), lat (H,) -> (H, W) in [-1, 1]"""
    x, y = lon / cell, lat / cell
    x0, y0 = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64)
    fx, fy = x - x0, y - y0
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    X0, Y0 = np.meshgrid(x0, y0)
    FX, FY = np.meshgrid(fx.astype(np.float32), fy.astype(np.float32))
    a, b = hash2(X0, Y0, seed), hash2(X0 + 1, Y0, seed)
    c, d = hash2(X0, Y0 + 1, seed), hash2(X0 + 1, Y0 + 1, seed)
    return ((a * (1 - FX) + b * FX) * (1 - FY) + (c * (1 - FX) + d * FX) * FY) * 2 - 1


def recolour(src, dst, bb, grain_seed):
    im = Image.open(src).convert('RGB')
    W, H = im.size
    L = im.convert('L')
    # soft land mask: sea ~ 25, land ~ 150+
    m_img = L.point(lambda v: int(max(0, min(255, (v - 55) * 255 / 45))))
    px = W / (bb[2] - bb[0])  # px per degree
    s = W / 7680  # blur radii scale with plate size
    near = m_img.filter(ImageFilter.GaussianBlur(1.6 * s + 0.4))
    halo = m_img.filter(ImageFilter.GaussianBlur(10 * s + 1))
    relief = L.filter(ImageFilter.GaussianBlur(1.2 * s + 0.3))
    out = np.empty((H, W, 3), np.uint8)
    lon_all = bb[0] + (np.arange(W) + 0.5) / px
    rng = np.random.default_rng(grain_seed)
    step = 360
    for r0 in range(0, H, step):
        r1 = min(H, r0 + step)
        lat = bb[3] - (np.arange(r0, r1) + 0.5) / px
        m = np.asarray(m_img.crop((0, r0, W, r1)), np.float32) / 255
        nr = np.asarray(near.crop((0, r0, W, r1)), np.float32) / 255
        hl = np.asarray(halo.crop((0, r0, W, r1)), np.float32) / 255
        rl = np.asarray(relief.crop((0, r0, W, r1)), np.float32)
        mot = 0.55 * vnoise(lon_all, lat, 2.7, 11) + 0.3 * vnoise(lon_all, lat, 0.9, 12) + 0.15 * vnoise(lon_all, lat, 0.3, 13)
        fine = vnoise(lon_all, lat, 0.08, 14)
        grain = rng.standard_normal((r1 - r0, W)).astype(np.float32)
        # sea: mottled teal, a touch deeper far from the coast, soft darker halo hugging the coast
        far = np.clip(1 - hl * 2.2, 0, 1)[..., None]
        sea = SEA * (1 - far * 0.35) + SEA_DEEP * (far * 0.35)
        sea = sea * (1 + 0.045 * mot[..., None] + 0.012 * grain[..., None]) * (1 - 0.10 * np.clip(hl * 3, 0, 1)[..., None] * (1 - m[..., None]))
        # land: tan print texture + faint relief from the plate's hill-shading
        rr = np.clip((rl - 168) / 38, -2.5, 2.5)[..., None]
        land = LAND * (1 + 0.075 * mot[..., None] + 0.035 * fine[..., None] + 0.02 * grain[..., None] + 0.07 * rr)
        # thin dark coastline on the land side of the edge
        edge = np.clip((1 - nr) * m * 2.4, 0, 1)[..., None]
        land = land * (1 - edge * 0.62) + COAST * (edge * 0.62)
        mm = m[..., None]
        out[r0:r1] = np.clip(sea * (1 - mm) + land * mm, 0, 255).astype(np.uint8)
    Image.fromarray(out).save(dst, quality=92, subsampling=0)
    print('wrote', dst, W, H, flush=True)


def main():
    d, meta = sys.argv[1], json.load(open(sys.argv[2]))
    only = sys.argv[3:]
    for i, (k, bb) in enumerate(sorted(meta['plates'].items())):
        if only and k not in only:
            continue
        recolour(f'{d}/plate_{k}.jpg', f'{d}/plate_{k}_teal.jpg', bb, 100 + i)
    if not only or 'small' in only:
        recolour(f'{d}/plate_01_small.jpg', f'{d}/plate_01_small_teal.jpg', meta['plates']['01'], 99)


if __name__ == '__main__':
    main()
