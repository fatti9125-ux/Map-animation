#!/usr/bin/env python3
"""Satellite-style plates for the North Pole pack (azimuthal equidistant polar basemaps).

Usage: python3 -I scripts/np_plates.py <data_dir> [01 02 ...]
  <data_dir>/np_proj.json     per map: [a.re, a.im, b.re, b.im]; pixel(1920 frame) = a*w + b,
                              w = (90-lat) * (sin lon + i cos lon)
  <data_dir>/gibs/bm_*.jpg    Blue Marble shaded relief + bathymetry, EPSG:4326, 0.01 deg, lat 0..90
  <data_dir>/masks/XX_land.png, XX_ice.png   masks rasterized from the pack's SVGs (8K), or reprojected (W, np_master.py)
Writes <data_dir>/img/np_XX_sat.jpg (7680x4320) and np_XX_sat_small.jpg (1920x1080).

Colour comes from Blue Marble (public domain). Sea ice is painted over the ocean inside the pack's ice
outline with a texture sampled in world coordinates, so every map shows the same floes and leads.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
D = sys.argv[1]
MAPS = sys.argv[2:] or ['01', '02', '03', '04', '05', '06', '07']
PROJ = json.load(open(os.path.join(D, 'np_proj.json')))
Image.MAX_IMAGE_PIXELS = None
RES = 0.01

# ---- Blue Marble mosaic: rows lat 90 -> 20, cols lon -180 -> 180 ----
def mosaic():
    bands = [(70, 90, 2000), (45, 70, 2500), (20, 45, 2500), (0, 20, 2000)]
    rows = []
    for lo_lat, hi_lat, h in bands:
        rows.append(np.concatenate([np.asarray(Image.open(os.path.join(D, 'gibs', f'bm_{lo_lat}_{lo}.jpg')).convert('RGB'))
                                    for lo in (-180, -120, -60, 0, 60, 120)], axis=1))
    return np.concatenate(rows, axis=0)

def tile_noise(cells, size, seed):
    rng = np.random.default_rng(seed)
    g = rng.random((cells, cells)).astype(np.float32)
    pad = np.pad(g, 3, mode='wrap')
    step = size // cells
    im = Image.fromarray(pad, 'F').resize(((cells + 6) * step,) * 2, Image.BICUBIC)
    a = np.asarray(im)[3 * step:3 * step + size, 3 * step:3 * step + size]
    return a

def fbm(size, seed, octs=(4, 8, 16, 32, 64, 128)):
    acc = np.zeros((size, size), np.float32); wsum = 0
    for i, c in enumerate(octs):
        w = 0.55 ** i; acc += w * tile_noise(c, size, seed + i); wsum += w
    return acc / wsum

def look(tex, u, v):
    n = tex.shape[0]
    x = (u % 1.0) * n; y = (v % 1.0) * n
    x0 = np.floor(x).astype(np.int32); y0 = np.floor(y).astype(np.int32)
    fx = x - x0; fy = y - y0; x0 %= n; y0 %= n; x1 = (x0 + 1) % n; y1 = (y0 + 1) % n
    return (tex[y0, x0] * (1 - fx) * (1 - fy) + tex[y0, x1] * fx * (1 - fy)
            + tex[y1, x0] * (1 - fx) * fy + tex[y1, x1] * fx * fy)

def main():
    BM = mosaic()
    BH, BW = BM.shape[:2]
    NB = fbm(2048, 11)                       # brightness / floe tone, period 7 deg
    NF = fbm(2048, 37, (8, 16, 32, 64))      # fine tone, period 1.2 deg
    NC = tile_noise(28, 2048, 91)            # leads (crack network), period 5 deg
    NC2 = tile_noise(40, 2048, 57)           # finer leads, period 1.6 deg
    os.makedirs(os.path.join(D, 'img'), exist_ok=True)
    for k in MAPS:
        a = complex(PROJ[k][0], PROJ[k][1]); b = complex(PROJ[k][2], PROJ[k][3])
        land = Image.open(os.path.join(D, 'masks', f'{k}_land.png')).convert('L')
        CRACK = 0.28 if k == 'W' else 0.8   # the master map is seen wide: keep the big floe cracks faint
        W8, H8 = land.size; F = W8 / 1920; STEP = 360 if W8 > 7680 else 432
        px_per_deg = abs(a) * F  # plate pixels per degree
        ice = Image.open(os.path.join(D, 'masks', f'{k}_ice.png')).convert('L')
        landA = np.asarray(land, np.float32) / 255
        coast = (np.asarray(land.filter(ImageFilter.MaxFilter(5)), np.float32) - np.asarray(land.filter(ImageFilter.MinFilter(5)), np.float32)) / 255
        iceS = np.asarray(ice.filter(ImageFilter.GaussianBlur(10)), np.float32) / 255
        iceB = np.asarray(ice.filter(ImageFilter.GaussianBlur(60)), np.float32) / 255
        out = np.zeros((H8, W8, 3), np.uint8)
        xs = (np.arange(W8, dtype=np.float64) + 0.5) / F
        for y0 in range(0, H8, STEP):
            ys = (np.arange(y0, min(H8, y0 + STEP), dtype=np.float64) + 0.5) / F
            P = xs[None, :] + 1j * ys[:, None]
            w = (P - b) / a
            r = np.abs(w); lon = np.degrees(np.arctan2(w.real, w.imag))
            lat = 90 - r
            fy = np.clip((90 - lat) / RES, 0, BH - 1.001); fx = ((lon + 180) / RES) % BW
            iy = fy.astype(np.int32); ix = fx.astype(np.int32); ty = (fy - iy)[..., None]; tx = (fx - ix)[..., None]
            ix1 = (ix + 1) % BW
            c = (BM[iy, ix] * (1 - tx) * (1 - ty) + BM[iy, ix1] * tx * (1 - ty)
                 + BM[iy + 1, ix] * (1 - tx) * ty + BM[iy + 1, ix1] * tx * ty).astype(np.float32)
            sl = slice(y0, y0 + len(ys))
            L = landA[sl][..., None]
            # land where Blue Marble still shows sea (coast misfit): tundra tone
            sea_like = ((c[..., 2] > c[..., 0] + 18) & (c[..., 0] < 90))[..., None]
            tundra = np.array([118, 112, 96], np.float32)
            landc = np.where(sea_like, tundra, c)
            # ocean: deepen slightly, keep shelves
            sea = c * np.array([0.92, 0.97, 1.02], np.float32)
            # sea ice texture in world coords (degrees)
            wx, wy = w.real, w.imag
            nb = look(NB, wx / 7.0, wy / 7.0); nf = look(NF, wx / 1.2, wy / 1.2)
            tone = 0.6 * nb + 0.4 * nf
            base = np.array([232, 240, 246], np.float32) + (tone[..., None] - 0.5) * np.array([46, 36, 28], np.float32)
            # floes: Voronoi cells in world degrees; cracks where the two nearest cell points are equally far
            def floes(cell, seed, wx, wy):
                gx, gy = wx / cell, wy / cell
                ix0, iy0 = np.floor(gx).astype(np.int64), np.floor(gy).astype(np.int64)
                d1 = np.full(gx.shape, 9.0); d2 = np.full(gx.shape, 9.0); idn = np.zeros(gx.shape, np.int64)
                for ox in (-1, 0, 1):
                    for oy in (-1, 0, 1):
                        cx, cy = ix0 + ox, iy0 + oy
                        h = (cx * 73856093) ^ (cy * 19349663) ^ seed
                        h = (h * 2654435761) & 0xffffffff
                        px = cx + 0.15 + 0.7 * ((h & 0xffff) / 65535.0); py = cy + 0.15 + 0.7 * (((h >> 16) & 0xffff) / 65535.0)
                        d = np.hypot(gx - px, gy - py)
                        closer = d < d1
                        d2 = np.where(closer, d1, np.minimum(d2, d)); idn = np.where(closer, h, idn); d1 = np.where(closer, d, d1)
                return (d2 - d1) * cell, idn          # edge distance in degrees, cell id
            # crack width ~1.4 plate px, in degrees
            wdeg = 1.4 / px_per_deg
            wpx = wx + (look(NF, wx / 0.35, wy / 0.35) - 0.5) * 0.12; wpy = wy + (look(NF, wx / 0.35 + 0.5, wy / 0.35 + 0.3) - 0.5) * 0.12
            e1, id1 = floes(0.55, 1234567, wpx, wpy); e2, id2 = floes(2.2, 7654321, wpx * 0.9 + wx * 0.1, wpy * 0.9 + wy * 0.1)
            vis1 = np.clip((0.55 * px_per_deg / F - 14) / 30, 0, 1)    # small floes only when they are big enough on screen
            ld = np.maximum(np.clip(1 - e1 / wdeg, 0, 1) * 0.55 * vis1, np.clip(1 - e2 / (wdeg * 1.6), 0, 1) * CRACK)
            tint = ((id1 % 97) / 97.0 - 0.5) * 10 * vis1 + ((id2 % 89) / 89.0 - 0.5) * 8
            base = base + tint[..., None]
            leadc = np.array([96, 128, 150], np.float32)
            icec = base * (1 - ld[..., None] * 0.6) + leadc * ld[..., None] * 0.6
            # ice edge breaks into floes
            edge_n = look(NF, wx / 0.9, wy / 0.9)
            ia = np.clip((iceS[sl] - 0.5) * 3 + 0.5 + (edge_n - 0.5) * 1.6 * (1 - np.clip((iceB[sl] - 0.5) * 2.2, 0, 1)), 0, 1)
            ia = np.where(iceB[sl] > 0.97, np.maximum(ia, 1.0), ia)
            ia = ia[..., None]
            seaice = sea * (1 - ia) + icec * ia
            col = seaice * (1 - L) + landc * L
            col = col * (1 - coast[sl][..., None] * 0.35)
            out[sl] = np.clip(col, 0, 255).astype(np.uint8)
            print(k, y0, flush=True)
        im = Image.fromarray(out)
        im.save(os.path.join(D, 'img', f'np_{k}_sat.jpg'), quality=90)
        im.resize((1920, 1080), Image.LANCZOS).save(os.path.join(D, 'img', f'np_{k}_sat_small.jpg'), quality=90)

if __name__ == '__main__':
    main()
