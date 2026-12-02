"""Extract the boundary shapes the Lesotho sample needs from Natural Earth (public domain).

Input : data/raw/ne_10m admin0 + admin1 GeoJSON (see README for download URLs)
Output: data/geo/lesotho.json  -> {name: [[ring, ...], ...]}  (list of polygons, each a list of rings)
"""
import json
import pathlib

from shapely.geometry import shape, mapping
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
RAW = ROOT / "data" / "raw"
OUT = ROOT / "data" / "geo" / "lesotho.json"

admin0 = json.loads((RAW / "admin0.geojson").read_text())
admin1 = json.loads((RAW / "admin1.geojson").read_text())


def country(iso):
    for f in admin0["features"]:
        p = f["properties"]
        if p.get("ADM0_A3") == iso or p.get("ISO_A3") == iso:
            return shape(f["geometry"])
    raise KeyError(iso)


def provinces(names):
    geoms = []
    for f in admin1["features"]:
        p = f["properties"]
        if p.get("adm0_a3") == "ZAF" and p.get("name") in names:
            geoms.append(shape(f["geometry"]))
    assert len(geoms) == len(names), (names, len(geoms))
    return unary_union(geoms)


shapes = {
    # land mask for the hand-drawn "relief" (historical) map style
    "land": unary_union([country(c) for c in ["ZAF", "LSO", "SWZ", "NAM", "BWA", "ZWE", "MOZ", "AGO", "ZMB", "MWI", "MDG", "TZA", "COD"]]),
    "south_africa": country("ZAF"),
    "lesotho": country("LSO"),
    # The four British colonies that merged into the Union of South Africa in 1910
    # (approximated with today's provinces).
    "cape": provinces(["Western Cape", "Eastern Cape", "Northern Cape"]),
    "natal": provinces(["KwaZulu-Natal"]),
    "transvaal": provinces(["Gauteng", "Limpopo", "Mpumalanga", "North West"]),
    "orange": provinces(["Free State"]),
}

# "Conquered Territory": the farmland west/north of the Caledon river lost to the
# Orange Free State in the 1860s. Approximated as a ~35 km band of the Free State
# along the Lesotho border.
band = shapes["lesotho"].buffer(0.38).difference(shapes["lesotho"])
shapes["conquered"] = band.intersection(shapes["orange"]).buffer(0)
# Basotho land before the losses = Lesotho + that band.
shapes["basotho_old"] = unary_union([shapes["lesotho"], shapes["conquered"]])


def to_polys(geom, tol):
    geom = geom.simplify(tol, preserve_topology=True)
    gj = mapping(geom)
    polys = gj["coordinates"] if gj["type"] == "MultiPolygon" else [gj["coordinates"]]
    out = []
    for poly in polys:
        rings = [[[round(x, 4), round(y, 4)] for x, y in ring] for ring in poly]
        if len(rings[0]) >= 4:
            out.append(rings)
    return out


data = {k: to_polys(v, 0.012 if k == "land" else 0.004) for k, v in shapes.items()}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(data, separators=(",", ":")))
for k, v in data.items():
    print(k, len(v), "polys", sum(len(r) for p in v for r in p), "pts")
print("wrote", OUT, OUT.stat().st_size, "bytes")
