"""Country shapes for a political-map look (every country filled, like a history atlas).

usage: python3 -I scripts/prep_countries.py data/raw/admin0.geojson data/soviet/countries.json [w s e n] [tol]
Writes {ISO3: {name, polys: [[[lon, lat], ...], ...]}} for every Natural Earth admin-0 country touching the box,
clipped to it and simplified (tol in degrees). Holes are dropped (lakes are handled by the plates' water masks).
"""
import json
import sys

from shapely.geometry import box, shape

src, dst = sys.argv[1], sys.argv[2]
bb = [float(v) for v in sys.argv[3:7]] if len(sys.argv) >= 7 else [-30, 20, 150, 82]
tol = float(sys.argv[7]) if len(sys.argv) >= 8 else 0.025
B = box(*bb)
out = {}
for f in json.load(open(src))['features']:
    p = f['properties']
    g = shape(f['geometry'])
    if not g.intersects(B): continue
    g = g.intersection(B).simplify(tol, preserve_topology=True)
    polys = []
    for part in getattr(g, 'geoms', [g]):
        if part.geom_type != 'Polygon' or part.area < tol * tol * 4: continue
        polys.append([[round(x, 3), round(y, 3)] for x, y in part.exterior.coords])
    if not polys: continue
    key = p.get('ADM0_A3') or p.get('ISO_A3')
    out.setdefault(key, {'name': p.get('NAME'), 'polys': []})['polys'].extend(polys)
json.dump(out, open(dst, 'w'), separators=(',', ':'))
print(len(out), 'countries', sum(len(v['polys']) for v in out.values()), 'polys')
