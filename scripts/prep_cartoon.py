"""Build a cartoon-atlas map plate + vector layers for a region.

usage: python3 -I scripts/prep_cartoon.py <outdir> <lon0> <lat0> <lon1> <lat1> <zoom> <factions.json>

- Downloads NASA GIBS Blue Marble shaded-relief tiles (public domain, Web Mercator) for the box.
- Paints every sea pixel flat navy #0a082d using Natural Earth 10 m land (data/raw/admin0.geojson),
  so the plate is: satellite land on a flat navy sea.
- Writes <outdir>/plate.jpg and <outdir>/map.json with plate size, bounds, and smoothed polygons
  (plate pixel coordinates) for the coastline and each faction.

factions.json: {"name": {"parts": [{"c": ["FRA", ...], "clip": [lon0,lat0,lon1,lat1] (optional), "cut": [[...], ...] (optional)}]}}
"""
import io, json, math, pathlib, sys, urllib.request
import concurrent.futures as cf
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from shapely.geometry import shape, box, mapping, Polygon, MultiPolygon
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
URL = ("https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief/default/2004-08-01/"
       "GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg")
NAVY = (10, 8, 45)


def merc(lon, lat, z):
    n = 256 * 2 ** z
    x = (lon + 180) / 360 * n
    r = math.radians(lat)
    y = (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * n
    return x, y


def fetch(z, x, y, cache):
    p = cache / f'{z}_{x}_{y}.jpg'
    if not p.exists():
        with urllib.request.urlopen(URL.format(z=z, x=x, y=y), timeout=60) as r:
            p.write_bytes(r.read())
    return Image.open(p).convert('RGB')


def chaikin(pts, n=2):
    for _ in range(n):
        q = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            q.append((0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]))
            q.append((0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]))
        pts = q
    return pts


def main():
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    lon0, lat0, lon1, lat1, z = map(float, sys.argv[2:7]); z = int(z)
    fac = json.load(open(sys.argv[7]))
    cache = out / 'tiles'; cache.mkdir(exist_ok=True)
    X0, Y0 = merc(lon0, lat1, z); X1, Y1 = merc(lon1, lat0, z)
    tx0, ty0, tx1, ty1 = int(X0 // 256), int(Y0 // 256), int(X1 // 256), int(Y1 // 256)
    jobs = [(z, x, y) for x in range(tx0, tx1 + 1) for y in range(ty0, ty1 + 1)]
    with cf.ThreadPoolExecutor(8) as ex:
        tiles = dict(zip(jobs, ex.map(lambda j: fetch(*j, cache), jobs)))
    big = Image.new('RGB', ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    for (zz, x, y), im in tiles.items():
        big.paste(im, ((x - tx0) * 256, (y - ty0) * 256))
    ox, oy = X0 - tx0 * 256, Y0 - ty0 * 256
    W, H = int(X1 - X0), int(Y1 - Y0)
    plate = big.crop((int(ox), int(oy), int(ox) + W, int(oy) + H))

    def P(lon, lat):
        x, y = merc(lon, lat, z)
        return x - X0, y - Y0

    feats = json.load(open(ROOT / 'data/raw/admin0.geojson'))['features']
    bb = box(lon0 - 2, lat0 - 2, lon1 + 2, lat1 + 2)
    by = {}
    for f in feats:
        g = shape(f['geometry'])
        if not g.intersects(bb): continue
        by[f['properties']['ADM0_A3']] = g.intersection(bb).buffer(0)
    land = unary_union(list(by.values()))

    def to_px(geom, tol, smooth=2, minarea=0, holes=False):
        polys = [geom] if isinstance(geom, Polygon) else list(getattr(geom, 'geoms', []))
        res = []
        polys = [q for q in polys if isinstance(q, Polygon) and not q.is_empty]
        polys += [Polygon(r) for q in polys for r in q.interiors] if holes else []   # inland seas (the Caspian) are holes in the land
        for p in polys:
            ring = [P(*c) for c in p.exterior.segmentize(.5).coords]
            pp = Polygon(ring)
            if pp.area < minarea: continue
            pp = pp.simplify(tol)
            if pp.is_empty or not isinstance(pp, Polygon): continue
            pts = list(pp.exterior.segmentize(tol * 14).coords)[:-1]
            if len(pts) < 3: continue
            res.append([[round(x, 1), round(y, 1)] for x, y in chaikin(pts, smooth)])
        return res

    # sea mask -> navy (antialiased via 2x supersample)
    m = Image.new('L', (W * 2, H * 2), 0); d = ImageDraw.Draw(m)
    for poly in to_px(land, 0.6, 1):
        d.polygon([(x * 2, y * 2) for x, y in poly], fill=255)
    for q in (land.geoms if hasattr(land, 'geoms') else [land]):
        for r in q.interiors: d.polygon([(x * 2, y * 2) for x, y in (P(*c) for c in r.coords)], fill=0)
    m = m.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    a = np.asarray(plate).astype(np.float32)
    # gentle grade: a touch more saturation/contrast on land
    lum = a.mean(axis=2, keepdims=True)
    a = np.clip(lum + (a - lum) * 1.15, 0, 255)
    k = np.asarray(m).astype(np.float32)[..., None] / 255
    a = a * k + np.array(NAVY, np.float32) * (1 - k)
    Image.fromarray(a.astype(np.uint8)).save(out / 'plate.jpg', quality=90)

    tol = W * 0.0006
    layers = {'coast': to_px(land, tol, 2, minarea=(W * 0.0012) ** 2, holes=True)}
    A1 = None
    for name, spec in fac.items():
        if 'line' in spec or 'pts' in spec: continue
        pieces = []
        for part in spec['parts']:
            g = unary_union([by[c] for c in part.get('c', []) if c in by]) if 'c' in part or 'a1' in part else land
            if 'poly' in part: g = g.intersection(Polygon(part['poly']).buffer(0))   # a historical area drawn by hand, lon/lat
            for c in part.get('cutpoly', []): g = g.difference(Polygon(c).buffer(0))
            if 'a1' in part:   # admin-1 regions of one country, e.g. {"a1": "DEU", "names": [...], "minus": true}
                if A1 is None: A1 = json.load(open(ROOT / 'data/raw/admin1.geojson'))['features']
                sub = unary_union([shape(f['geometry']) for f in A1 if f['properties'].get('adm0_a3') == part['a1'] and f['properties'].get('name') in part['names']]).buffer(0)
                g = unary_union([g, by[part['a1']].difference(sub) if part.get('minus') else sub.intersection(bb)])
            if 'clip' in part: g = g.intersection(box(*part['clip']))
            for c in part.get('cut', []): g = g.difference(box(*c))
            pieces.append(g)
        spec['_g'] = unary_union(pieces).buffer(0)
    for name, spec in fac.items():
        if 'line' in spec or 'pts' in spec: continue
        layers[name] = to_px(spec['_g'], tol, 2, minarea=(W * 0.002) ** 2)
    from shapely.ops import linemerge
    from shapely.geometry import LineString, MultiLineString
    lines = {}
    for name, spec in fac.items():   # {"line": ["east", "west", "neutral"]}: the border between the first faction and the others
        if 'pts' in spec: lines[name] = [[[round(P(x, y)[0], 1), round(P(x, y)[1], 1), round(y, 3)] for x, y in L] for L in spec['pts']]   # rivers, frontiers, routes
        if 'line' not in spec: continue
        a0 = fac[spec['line'][0]]['_g'].boundary
        other = unary_union([fac[n]['_g'] for n in spec['line'][1:]]).buffer(0.06)
        inter = a0.intersection(other)
        seg = inter if isinstance(inter, LineString) else linemerge(inter)
        segs = [seg] if isinstance(seg, LineString) else list(getattr(seg, 'geoms', []))
        out_l = []
        for L in segs:
            if L.length < 0.3: continue
            L = L.simplify(0.02)
            out_l.append([[round(P(x, y)[0], 1), round(P(x, y)[1], 1), round(y, 3)] for x, y in L.coords])
        lines[name] = out_l
    meta = {'w': W, 'h': H, 'z': z, 'X0': X0, 'Y0': Y0, 'bounds': [lon0, lat0, lon1, lat1], 'layers': layers, 'lines': lines}
    json.dump(meta, open(out / 'map.json', 'w'))
    print('plate', W, H, {k: len(v) for k, v in layers.items()})


if __name__ == '__main__':
    main()
