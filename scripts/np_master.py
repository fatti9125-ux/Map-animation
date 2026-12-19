"""North Pole master map 'W': one wide polar view in a single fixed orientation (Atlantic at the bottom,
Bering Strait / Siberia at the top), so every map scene shares the same camera angle.

Writes into <data_dir>:
  np_proj.json      adds "W": [a.re, a.im, b.re, b.im] (pixel(1920 frame) = a*w + b, w = (90-lat)(sin lon + i cos lon))
  masks/W_land.png  land mask, reprojected from the pack maps' own masks (finest map first);
                    outside every pack map it falls back to Blue Marble colour (non-sea = land)
  masks/W_ice.png   sea-ice outline, reprojected from map 01 (the whole Arctic, one consistent outline)
Then build the plate with:  python3 -I scripts/np_plates.py <data_dir> W

usage: python3 -I scripts/np_master.py data/northpole
"""
import json, os, sys
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
D = sys.argv[1]
SCALE, THETA, POLE = 15.0, -40.0, (960.0, 400.0)   # px/deg at 1920, rotation (lon THETA points down), pole position
F = 6                                              # plate pixels per frame pixel -> 11520 x 6480
WP, HP = 1920 * F, 1080 * F
RES = 0.01

def mosaic():
    bands = [(70, 90, 2000), (45, 70, 2500), (20, 45, 2500), (0, 20, 2000)]
    rows = [np.concatenate([np.asarray(Image.open(os.path.join(D, 'gibs', f'bm_{lo_lat}_{lo}.jpg')).convert('RGB'))
                            for lo in (-180, -120, -60, 0, 60, 120)], axis=1) for lo_lat, hi_lat, h in bands]
    return np.concatenate(rows, axis=0)

def main():
    proj = json.load(open(os.path.join(D, 'np_proj.json')))
    a = SCALE * np.exp(1j * np.radians(THETA)); b = complex(*POLE)
    proj['W'] = [a.real, a.imag, b.real, b.imag]
    json.dump(proj, open(os.path.join(D, 'np_proj.json'), 'w'), indent=1)
    # source masks, finest map first
    order = sorted([k for k in proj if k != 'W' and os.path.exists(os.path.join(D, 'masks', f'{k}_land.png'))], key=lambda k: -abs(complex(proj[k][0], proj[k][1])))
    land_src = {k: np.asarray(Image.open(os.path.join(D, 'masks', f'{k}_land.png')).convert('L')) for k in order}
    ice01 = np.asarray(Image.open(os.path.join(D, 'masks', '01_ice.png')).convert('L'))
    BM = mosaic(); BH, BW = BM.shape[:2]
    land = np.zeros((HP, WP), np.uint8); ice = np.zeros((HP, WP), np.uint8)
    xs = (np.arange(WP, dtype=np.float64) + 0.5) / F
    for y0 in range(0, HP, 360):
        ys = (np.arange(y0, min(HP, y0 + 360), dtype=np.float64) + 0.5) / F
        w = (xs[None, :] + 1j * ys[:, None] - b) / a
        got = np.zeros(w.shape, bool); L = np.zeros(w.shape, np.uint8)
        for k in order:
            ak = complex(proj[k][0], proj[k][1]); bk = complex(proj[k][2], proj[k][3]); m = land_src[k]; mh, mw = m.shape
            p = (ak * w + bk) * (mw / 1920)
            px, py = p.real, p.imag
            inside = (~got) & (px >= 0) & (px < mw - 1) & (py >= 0) & (py < mh - 1)
            if inside.any():
                L[inside] = m[py[inside].astype(np.int32), px[inside].astype(np.int32)]; got |= inside
        # fallback outside every pack map: Blue Marble colour
        if (~got).any():
            r = np.abs(w); lon = np.degrees(np.arctan2(w.real, w.imag)); lat = 90 - r
            fy = np.clip((90 - lat) / RES, 0, BH - 1).astype(np.int32); fx = (((lon + 180) / RES) % BW).astype(np.int32)
            c = BM[fy, fx].astype(np.int16)
            sea = (c[..., 2] > c[..., 0] + 18) & (c[..., 0] < 90)
            L[~got] = np.where(sea, 0, 255)[~got]
        land[y0:y0 + len(ys)] = L
        a1 = complex(proj['01'][0], proj['01'][1]); b1 = complex(proj['01'][2], proj['01'][3]); mh, mw = ice01.shape
        p = (a1 * w + b1) * (mw / 1920); px, py = p.real, p.imag
        ok = (px >= 0) & (px < mw - 1) & (py >= 0) & (py < mh - 1)
        I = np.zeros(w.shape, np.uint8); I[ok] = ice01[py[ok].astype(np.int32), px[ok].astype(np.int32)]
        ice[y0:y0 + len(ys)] = I
        print('W masks', y0, flush=True)
    Image.fromarray(land).save(os.path.join(D, 'masks', 'W_land.png'))
    Image.fromarray(ice).save(os.path.join(D, 'masks', 'W_ice.png'))

if __name__ == '__main__':
    main()
