"""Sharper satellite plate for close-ups: NASA/USGS Landsat WELD true-colour annual composite (public domain, via GIBS
EPSG:4326 WMTS, ~30 m) for the land, the existing Blue Marble plate (plate_XX_sat.jpg) for the sea, so its colours
match the wider plates it fades into.

usage: python3 -I scripts/weld_plate.py <img_dir> <meta.json> <plate_key> [zoom=10] [year=2000-12-01]
writes <img_dir>/plate_<key>_sat.jpg (the previous file is kept as plate_<key>_sat_bm.jpg)."""
import io, json, os, sys, urllib.request
import numpy as np
from PIL import Image, ImageFilter

Image.MAX_IMAGE_PIXELS = None
URL = 'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/Landsat_WELD_CorrectedReflectance_TrueColor_Global_Annual/default/{d}/31.25m/{z}/{y}/{x}.jpeg'


def tile(cache, z, y, x, d):
    p = os.path.join(cache, f'{d}_{z}_{y}_{x}.jpg')
    if not os.path.exists(p):
        with urllib.request.urlopen(URL.format(d=d, z=z, y=y, x=x), timeout=60) as r:
            data = r.read()
        Image.open(io.BytesIO(data)).verify()
        open(p, 'wb').write(data)
    return Image.open(p).convert('RGB')


def main():
    img_dir, meta_p, key = sys.argv[1:4]
    z = int(sys.argv[4]) if len(sys.argv) > 4 else 10
    d = sys.argv[5] if len(sys.argv) > 5 else '2000-12-01'
    w, s, e, n = json.load(open(meta_p))['plates'][key]
    deg = 288.0 / 2 ** z  # degrees per 512 px tile (GIBS EPSG:4326 grid)
    x0, x1 = int((w + 180) // deg), int((e + 180) // deg)
    y0, y1 = int((90 - n) // deg), int((90 - s) // deg)
    cache = os.path.join(img_dir, '..', 'weld'); os.makedirs(cache, exist_ok=True)
    M = Image.new('RGB', ((x1 - x0 + 1) * 512, (y1 - y0 + 1) * 512))
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            M.paste(tile(cache, z, y, x, d), ((x - x0) * 512, (y - y0) * 512))
    ppd = 512 / deg
    box = ((w + 180 - x0 * deg) * ppd, (90 - n - y0 * deg) * ppd, (e + 180 - x0 * deg) * ppd, (90 - s - y0 * deg) * ppd)
    bm_p = os.path.join(img_dir, f'plate_{key}_sat.jpg')
    keep = os.path.join(img_dir, f'plate_{key}_sat_bm.jpg')
    if not os.path.exists(keep):
        os.rename(bm_p, keep)
    BM = Image.open(keep).convert('RGB')
    W, H = BM.size
    L = M.crop(tuple(int(round(v)) for v in box)).resize((W, H), Image.LANCZOS)
    a = np.asarray(L, np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    water = ((b >= g - 4) & (b > r + 6) & (lum < 95)) | (lum < 26)
    wm = Image.fromarray((water * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.6))
    wa = np.asarray(wm, np.float32)[..., None] / 255
    # sea colour from the Blue Marble plate, extended under the land (normalised blur fill) so every pixel has one
    bm = np.asarray(BM, np.float32)
    bml = bm @ np.array([0.3, 0.59, 0.11], np.float32)
    sea_bm = ((bm[..., 2] > bm[..., 0] + 20) & (bml < 140)).astype(np.float32)
    acc_c, acc_w = np.zeros_like(bm), np.zeros(bm.shape[:2], np.float32)
    for rad, k in ((6, 1.0), (40, 0.05), (160, 0.003)):
        pre = Image.fromarray(np.clip(bm * sea_bm[..., None], 0, 255).astype(np.uint8))
        acc_c += k * np.asarray(pre.filter(ImageFilter.GaussianBlur(rad)), np.float32)
        acc_w += k * np.asarray(Image.fromarray((sea_bm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(rad)), np.float32) / 255
    sea = np.where(sea_bm[..., None] > 0.5, bm, acc_c / np.maximum(acc_w, 1e-4)[..., None])
    # land: Landsat, lifted a little and warmed towards the Blue Marble palette
    land = np.clip((a / 255) ** 0.88 * 255 * 1.08, 0, 255)
    grey = land.mean(-1, keepdims=True); land = np.clip(grey + (land - grey) * 1.22, 0, 255)
    out = sea * wa + land * (1 - wa)
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(bm_p, quality=92)
    print('wrote', bm_p, (W, H), 'tiles', (x1 - x0 + 1) * (y1 - y0 + 1))


if __name__ == '__main__':
    main()
