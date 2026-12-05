"""Download and colour-grade the satellite tiles for the Lesotho sample.

Sources
- NASA GIBS "BlueMarble_ShadedRelief_Bathymetry" (public domain), zoom 2-8: wide views with sea-floor relief.
- EOX "Sentinel-2 cloudless 2018" (CC BY-NC-SA 4.0, attribution required), zoom 9-11: close-ups.

Output: data/tiles/{gibs,eox}/{z}/{x}_{y}.jpg (graded; git-ignored)
"""
import concurrent.futures as cf
import io
import math
import pathlib
import urllib.request

import numpy as np
from PIL import Image, ImageEnhance

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "tiles"

GIBS = ("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/"
        "default/2004-08-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg")
EOX = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2018_3857/default/g/{z}/{y}/{x}.jpg"
# NASA GIBS ASTER GDEM greyscale hillshade (public domain) -> historical relief map style
RELIEF = ("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/ASTER_GDEM_Greyscale_Shaded_Relief/"
          "default/GoogleMapsCompatible_Level12/{z}/{y}/{x}.jpg")


def tile_range(z, lon0, lat0, lon1, lat1):
    n = 2 ** z

    def tx(lon):
        return int((lon + 180) / 360 * n)

    def ty(lat):
        r = math.radians(lat)
        return int((1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * n)

    xs = range(max(0, tx(lon0)), min(n - 1, tx(lon1)) + 1)
    ys = range(max(0, ty(lat1)), min(n - 1, ty(lat0)) + 1)
    return [(x, y) for x in xs for y in ys]


def grade_gibs(img):
    """Push the navy Blue Marble ocean toward the teal used in the genre, keep the relief."""
    a = np.asarray(img.convert("RGB")).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lum = 0.3 * r + 0.55 * g + 0.15 * b
    water = np.clip((b - np.maximum(r, g) - 0.02) * 8, 0, 1)
    shade = np.clip(lum * 2.6 + 0.12, 0, 1.3)[..., None]
    deep = np.array([0.055, 0.25, 0.31])
    shelf = np.array([0.16, 0.45, 0.50])
    teal = deep + (shelf - deep) * np.clip(shade - 0.2, 0, 1)
    teal = teal * (0.75 + 0.45 * shade)
    out = a * (1 - water[..., None]) + teal * water[..., None]
    img = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
    img = ImageEnhance.Color(img).enhance(1.15)
    return ImageEnhance.Contrast(img).enhance(1.05)


def grade_eox(img):
    img = img.convert("RGB")
    img = ImageEnhance.Color(img).enhance(1.18)
    img = ImageEnhance.Contrast(img).enhance(1.08)
    img = ImageEnhance.Brightness(img).enhance(1.04)
    # make open water transparent so the bathymetric Blue Marble ocean shows through
    a = np.asarray(img).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    water = (b > r + 6) & (b >= g - 4) & ((r + g + b) < 260)
    alpha = np.where(water, 0, 255).astype(np.uint8)
    out = Image.fromarray(np.dstack([a.astype(np.uint8), alpha]), "RGBA")
    return out


def grade_relief(img):
    a = np.asarray(img.convert("L")).copy()
    a[a < 12] = 178  # no-data (lakes / voids) -> flat mid tone instead of black blotches
    return Image.fromarray(a)


def fetch(job):
    src, z, x, y = job
    ext = "png" if src == "eox" else "jpg"
    path = OUT / src / str(z) / f"{x}_{y}.{ext}"
    if path.exists():
        return 0
    url = {"gibs": GIBS, "eox": EOX, "relief": RELIEF}[src].format(z=z, x=x, y=y)
    req = urllib.request.Request(url, headers={"User-Agent": "map-animation-sample/0.1"})
    for attempt in range(4):
        try:
            data = urllib.request.urlopen(req, timeout=30).read()
            break
        except Exception:
            if attempt == 3:
                raise
    img = Image.open(io.BytesIO(data))
    img = {"gibs": grade_gibs, "eox": grade_eox, "relief": grade_relief}[src](img)
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, quality=92) if ext == "jpg" else img.save(path, optimize=True)
    return 1


jobs = []
for z in range(2, 6):
    jobs += [("gibs", z, x, y) for x, y in tile_range(z, -20, -55, 70, 15)]
jobs += [("gibs", 6, x, y) for x, y in tile_range(6, 0, -45, 50, -5)]
jobs += [("gibs", 7, x, y) for x, y in tile_range(7, 8, -40, 42, -12)]
jobs += [("gibs", 8, x, y) for x, y in tile_range(8, 15, -35.5, 35, -21)]
jobs += [("eox", 7, x, y) for x, y in tile_range(7, 14, -36, 35, -20)]
jobs += [("eox", 8, x, y) for x, y in tile_range(8, 16, -35, 33.5, -22)]
jobs += [("eox", 9, x, y) for x, y in tile_range(9, 25.5, -31.5, 30.5, -27.8)]
for z, box in [(4, (-20, -55, 70, 15)), (5, (0, -45, 50, -5)), (6, (8, -40, 42, -12)), (7, (12, -36, 37, -20)),
               (8, (19, -34.5, 33.5, -24)), (9, (25.2, -31.6, 30.8, -27.6)), (10, (26.4, -31, 29.8, -28.3))]:
    jobs += [("relief", z, x, y) for x, y in tile_range(z, *box)]
jobs += [("eox", 10, x, y) for x, y in tile_range(10, 26.2, -31, 29.8, -28.3)]
jobs += [("eox", 11, x, y) for x, y in tile_range(11, 27.2, -29.9, 28.6, -28.8)]
# --- Panama Canal sample ---
for z, box in [(2, (-180, -70, 0, 70)), (3, (-140, -62, -25, 55)), (4, (-130, -60, -30, 50)), (5, (-100, -10, -60, 25)),
               (6, (-90, 0, -70, 16)), (7, (-84, 5, -75, 12)), (8, (-81.6, 7.4, -77.5, 10.4))]:
    jobs += [("gibs", z, x, y) for x, y in tile_range(z, *box)]
for z, box in [(8, (-82, 7.2, -77, 10.5)), (9, (-81, 8.0, -78.5, 10.0)), (10, (-80.4, 8.6, -79.1, 9.6)), (11, (-80.1, 8.8, -79.4, 9.45))]:
    jobs += [("eox", z, x, y) for x, y in tile_range(z, *box)]
for z, box in [(3, (-140, -62, -25, 55)), (4, (-130, -60, -30, 50)), (5, (-100, -10, -60, 25)), (6, (-90, 0, -70, 16)),
               (7, (-84, 5, -75, 12)), (8, (-81.6, 7.4, -77.5, 10.4)), (9, (-80.8, 8.3, -78.8, 9.9)),
               (10, (-80.9, 8.5, -78.7, 9.8)), (11, (-80.7, 8.6, -78.8, 9.7))]:
    jobs += [("relief", z, x, y) for x, y in tile_range(z, *box)]
# --- Vozrozhdeniya / Aral Sea episode ---
for z, box in [(2, (0, 20, 140, 75)), (3, (10, 25, 120, 72)), (4, (20, 28, 100, 68)), (5, (30, 35, 90, 62)),
               (6, (44, 38, 76, 60)), (7, (52, 41, 67, 58)), (8, (55, 42.5, 64, 48.5))]:
    jobs += [("gibs", z, x, y) for x, y in tile_range(z, *box)]
for z, box in [(8, (55.5, 43, 63.5, 48)), (9, (57.5, 43.6, 62.3, 47.2)), (10, (58.3, 44.4, 60.6, 46.1)), (11, (58.85, 44.85, 59.8, 45.45))]:
    jobs += [("eox", z, x, y) for x, y in tile_range(z, *box)]
for z, box in [(4, (20, 28, 100, 68)), (5, (30, 35, 90, 62)), (6, (44, 38, 76, 60)), (7, (52, 41, 67, 58)),
               (8, (55, 42.5, 64, 48.5)), (9, (57.5, 43.6, 62.3, 47.2)), (10, (58.5, 44.6, 60.4, 45.8))]:
    jobs += [("relief", z, x, y) for x, y in tile_range(z, *box)]
print(len(jobs), "tiles")
with cf.ThreadPoolExecutor(6) as ex:
    done = sum(ex.map(fetch, jobs))
print("downloaded", done)
