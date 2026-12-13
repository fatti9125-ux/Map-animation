"""Build 'satellite' versions of the Ottoman plates: NASA Blue Marble shaded-relief + bathymetry colour
(public domain, GIBS), deep-blue ocean with lighter shelves, green/brown land — with the crisp coastline and
fine hill-shading of the pack's own 8K plates on top (Blue Marble alone is too soft when zoomed in).

usage: python3 scripts/sat_plates.py data/ottoman/img data/ottoman/ottoman.json [01 02 ... small base]
writes <img_dir>/plate_XX_sat.jpg, plate_01_small_sat.jpg; caches tiles in data/ottoman/sat/
'base' writes plate_base_sat.jpg (+ .json bounds): a wide, lower-resolution Blue Marble plate drawn under the pack's
plates, so tall 9:16 frames never run past the plates' edges.
"""
import concurrent.futures as cf
import io
import json
import math
import pathlib
import sys
import urllib.request

import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
GIBS = ("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/"
        "default/2004-08-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg")
Z = 7
DEEP = np.array([3, 44, 70], np.float32)
SHELF = np.array([58, 128, 146], np.float32)


def merc_y(lat, z):
    r = math.radians(lat)
    return (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * (2 ** z) * 256


def fetch(cache, x, y):
    p = cache / f'{Z}_{x}_{y}.jpg'
    if not p.exists():
        req = urllib.request.Request(GIBS.format(z=Z, x=x, y=y), headers={'User-Agent': 'map-animation/0.1'})
        for k in range(4):
            try:
                data = urllib.request.urlopen(req, timeout=30).read(); break
            except Exception:
                if k == 3: raise
        p.write_bytes(data)
    return p


def mosaic(bb, cache):
    n = 2 ** Z
    x0, x1 = int((bb[0] + 180) / 360 * n), int((bb[2] + 180) / 360 * n)
    y0, y1 = int(merc_y(bb[3], Z) // 256), int(merc_y(bb[1], Z) // 256)
    jobs = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    with cf.ThreadPoolExecutor(8) as ex:
        paths = list(ex.map(lambda j: fetch(cache, *j), jobs))
    M = Image.new('RGB', ((x1 - x0 + 1) * 256, (y1 - y0 + 1) * 256))
    for (x, y), p in zip(jobs, paths):
        M.paste(Image.open(p).convert('RGB'), ((x - x0) * 256, (y - y0) * 256))
    return M, x0 * 256, y0 * 256


def extend(M):
    """grade, then split into a land-colour field and a sea-colour field that both cover the whole mosaic
    (normalised blur fills each into the other's area), so the pack's coastline can choose between them."""
    a = np.asarray(M).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    water = np.clip((b - np.maximum(r, g) * 1.02 - 4) / 10, 0, 1)
    lum = (0.3 * r + 0.55 * g + 0.15 * b) / 255
    t = np.clip((lum - 0.06) / 0.32, 0, 1)[..., None]  # Blue Marble: deep ocean dark, shelves light
    sea = DEEP + (SHELF - DEEP) * t ** 0.8
    land = a * 1.0
    gray = land.mean(-1, keepdims=True)
    land = np.clip(gray + (land - gray) * 1.22, 0, 255) * 1.06  # a little more saturation & light
    out = {}
    lake = np.array([18, 78, 108], np.float32)
    land_avg = (land * (1 - water)[..., None]).sum((0, 1)) / max(1.0, (1 - water).sum())
    for name, col, w, dflt in (('land', land, 1 - water, land_avg), ('sea', sea, water, lake)):
        w8 = Image.fromarray((w * 255).astype(np.uint8))
        pre = Image.fromarray(np.clip(col * w[..., None], 0, 255).astype(np.uint8))
        acc_c = np.zeros_like(col); acc_w = np.zeros(w.shape, np.float32)
        for rad, k in ((6, 1.0), (30, 0.02), (120, 0.0004)):
            acc_c += k * np.asarray(pre.filter(ImageFilter.GaussianBlur(rad)), np.float32)
            acc_w += k * np.asarray(w8.filter(ImageFilter.GaussianBlur(rad)), np.float32)
        fill = acc_c / np.maximum(acc_w, 1e-3)[..., None] * 255  # both blurred in 0..255 units
        trust = np.clip(acc_w / 3.0, 0, 1)[..., None]  # far from any sample: a plain default colour
        fill = fill * trust + dflt * (1 - trust)
        sharp = np.clip(w * 1.6 - 0.3, 0, 1)[..., None]
        out[name] = Image.fromarray(np.clip(col * sharp + fill * (1 - sharp), 0, 255).astype(np.uint8))
    # water: always on the deep→shelf blue ramp (lakes and ice-covered tiles otherwise leave blocky green/teal patches), softened
    sa = np.asarray(out['sea'].filter(ImageFilter.GaussianBlur(5)), np.float32)
    sl = (0.3 * sa[..., 0] + 0.55 * sa[..., 1] + 0.15 * sa[..., 2]) / 255
    ramp = DEEP + (SHELF - DEEP) * (np.clip((sl - 0.06) / 0.32, 0, 1) ** 0.8)[..., None]
    out['sea'] = Image.fromarray(np.clip(ramp, 0, 255).astype(np.uint8))
    return out


def sample(field, ox, oy, bb, W, H, r0, r1):
    """equirectangular plate rows r0..r1 from the mercator mosaic (bilinear: columns by resize, rows by lerp)"""
    py = H / (bb[3] - bb[1])  # rows: latitude may have its own scale (cos-lat corrected plates)
    n256 = (2 ** Z) * 256
    xa, xb = (bb[0] + 180) / 360 * n256 - ox, (bb[2] + 180) / 360 * n256 - ox
    lat = bb[3] - (np.arange(r0, r1) + 0.5) / py
    ys = np.array([merc_y(l, Z) for l in lat]) - oy
    ya, yb = int(max(0, math.floor(ys.min()))), int(min(field.height - 1, math.ceil(ys.max()) + 1))
    band = field.crop((0, ya, field.width, yb + 1)).resize((W, yb - ya + 1), Image.BILINEAR, box=(xa, 0, xb, yb - ya + 1))
    B = np.asarray(band, np.float32)
    yy = ys - ya
    i0 = np.clip(np.floor(yy).astype(int), 0, B.shape[0] - 1); i1 = np.clip(i0 + 1, 0, B.shape[0] - 1); f = (yy - np.floor(yy))[:, None, None]
    return B[i0] * (1 - f) + B[i1] * f


def build(src, dst, bb, F, ox, oy):
    im = Image.open(src).convert('L')
    W, H = im.size
    s = W / 7680
    m_img = im.point(lambda v: int(max(0, min(255, (v - 55) * 255 / 45))))
    near = m_img.filter(ImageFilter.GaussianBlur(1.4 * s + 0.4))
    det = im.filter(ImageFilter.GaussianBlur(14 * s + 1))
    wide = m_img.filter(ImageFilter.GaussianBlur(30 * s + 2))  # mostly-land surroundings -> the water is a river / lake
    RIVER = np.array([38, 104, 136], np.float32)
    out = np.empty((H, W, 3), np.uint8)
    for r0 in range(0, H, 360):
        r1 = min(H, r0 + 360)
        land = sample(F['land'], ox, oy, bb, W, H, r0, r1)
        sea = sample(F['sea'], ox, oy, bb, W, H, r0, r1)
        m = np.asarray(m_img.crop((0, r0, W, r1)), np.float32)[..., None] / 255
        nr = np.asarray(near.crop((0, r0, W, r1)), np.float32)[..., None] / 255
        L = np.asarray(im.crop((0, r0, W, r1)), np.float32)[..., None]
        D = np.asarray(det.crop((0, r0, W, r1)), np.float32)[..., None]
        wk = np.clip((np.asarray(wide.crop((0, r0, W, r1)), np.float32)[..., None] / 255 - 0.55) / 0.25, 0, 1)
        sea = sea * (1 - wk) + np.maximum(sea, RIVER) * wk
        # fine relief from the pack plate: local ratio around 1 (Blue Marble keeps the broad shading)
        land = land * np.clip(1 + (L - D) / 150, 0.7, 1.3)
        edge = np.clip((1 - nr) * m * 2.2, 0, 1)
        land = land * (1 - 0.28 * edge)
        out[r0:r1] = np.clip(sea * (1 - m) + land * m, 0, 255).astype(np.uint8)
    Image.fromarray(out).save(dst, quality=92, subsampling=0)
    print('wrote', dst, W, H, flush=True)


BASE_BB, BASE_W, BASE_Z = [-40.0, -26.0, 110.0, 84.0], 6400, 6


def base(d, cache):
    global Z
    z0, Z = Z, BASE_Z
    M, ox, oy = mosaic(BASE_BB, cache)
    a = np.asarray(M).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    water = np.clip((b - np.maximum(r, g) * 1.02 - 4) / 10, 0, 1)[..., None]
    lum = ((0.3 * r + 0.55 * g + 0.15 * b) / 255)[..., None]
    sea = DEEP + (SHELF - DEEP) * np.clip((lum - 0.06) / 0.32, 0, 1) ** 0.8
    gray = a.mean(-1, keepdims=True)
    land = np.clip(gray + (a - gray) * 1.22, 0, 255) * 1.06
    G = Image.fromarray(np.clip(sea * water + land * (1 - water), 0, 255).astype(np.uint8))
    W = BASE_W; H = int(round(W * (BASE_BB[3] - BASE_BB[1]) / (BASE_BB[2] - BASE_BB[0])))
    out = np.concatenate([sample(G, ox, oy, BASE_BB, W, H, r0, min(H, r0 + 400)) for r0 in range(0, H, 400)])
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(d / 'plate_base_sat.jpg', quality=90)
    json.dump({'bb': BASE_BB}, open(d / 'plate_base_sat.json', 'w'))
    print('wrote', d / 'plate_base_sat.jpg', W, H, flush=True)
    Z = z0


def main():
    d, meta = pathlib.Path(sys.argv[1]), json.load(open(sys.argv[2]))
    only = sys.argv[3:]
    cache = d.parent / 'sat'; cache.mkdir(exist_ok=True)
    if 'water' in only:  # plate_XX_water.png: white, alpha = water (rivers & lakes), from the pack's own 8K plate
        for k in sorted(meta['plates']):
            src = d / f'plate_{k}.jpg'
            if not src.exists(): continue
            a = np.asarray(Image.open(src).convert('L'), np.float32)
            wa = Image.fromarray((np.clip(1 - (a - 55) / 45, 0, 1) * 255).astype(np.uint8)).resize((3840, 2160), Image.LANCZOS)
            out = Image.new('RGBA', wa.size, (255, 255, 255, 0)); out.putalpha(wa); out.save(d / f'plate_{k}_water.png'); print('wrote water', k, flush=True)
        only = [o for o in only if o != 'water']
        if not only: return
    if 'base' in only:
        base(d, cache); only = [o for o in only if o != 'base']
        if not only: return
    allbb = [min(b[0] for b in meta['plates'].values()) - 1, min(b[1] for b in meta['plates'].values()) - 1,
             max(b[2] for b in meta['plates'].values()) + 1, max(b[3] for b in meta['plates'].values()) + 1]
    M, ox, oy = mosaic(allbb, cache)
    print('mosaic', M.size, flush=True)
    F = extend(M)
    for k, bb in sorted(meta['plates'].items()):
        if not only or k in only:
            build(d / f'plate_{k}.jpg', d / f'plate_{k}_sat.jpg', bb, F, ox, oy)
    if not only or 'small' in only:
        build(d / 'plate_01_small.jpg', d / 'plate_01_small_sat.jpg', meta['plates']['01'], F, ox, oy)


if __name__ == '__main__':
    main()


def harbour(src, dst, plate_sat, bb, lonlat):
    """recolour a grey-land / dark-water schematic (e.g. the Golden Horn close-up) with the satellite plate's own
    land & water colours around lonlat, keeping the schematic's relief shading."""
    P = Image.open(plate_sat).convert('RGB'); px = P.width / (bb[2] - bb[0])
    cx, cy = int((lonlat[0] - bb[0]) * px), int((bb[3] - lonlat[1]) * px)
    patch = np.asarray(P.crop((cx - 400, cy - 400, cx + 400, cy + 400)), np.float32).reshape(-1, 3)
    wat = patch[:, 2] > np.maximum(patch[:, 0], patch[:, 1]) + 12
    land_c, sea_c = np.median(patch[~wat], 0), np.median(patch[wat], 0) if wat.any() else SHELF
    im = Image.open(src).convert('L'); a = np.asarray(im, np.float32)
    m = np.clip((a - 55) / 45, 0, 1)[..., None]
    a_land = np.where(m[..., 0] > 0.5, a, np.median(a[m[..., 0] > 0.5]))  # water must not darken the relief baseline
    rel = np.asarray(Image.fromarray(a_land.astype(np.uint8)).filter(ImageFilter.GaussianBlur(40)), np.float32)[..., None]
    H_, W_ = a.shape
    yy, xx = np.mgrid[0:H_, 0:W_].astype(np.float32) / max(H_, W_)
    mix = (0.5 + 0.28 * np.sin(xx * 9.1 + np.sin(yy * 5.3) * 1.7) * np.cos(yy * 7.7 - xx * 2.1) + 0.12 * np.sin(xx * 31 + yy * 23))[..., None]
    green, tan = land_c * np.array([1.05, 1.35, 1.2]) + 8, np.array([168, 146, 98], np.float32)  # forest & dry hills
    land = (green * (1 - mix) + tan * mix) * np.clip(1 + (a_land[..., None] - rel) / 70, 0.6, 1.4)
    far = np.asarray(Image.fromarray((m[..., 0] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(60)), np.float32)[..., None] / 255
    sea = np.array([22, 84, 122], np.float32) * (1 - far) + np.array([56, 128, 150], np.float32) * far  # lighter near the shores
    Image.fromarray(np.clip(sea * (1 - m) + land * m, 0, 255).astype(np.uint8)).save(dst, quality=92)
    print('wrote', dst, land_c, sea_c, flush=True)
