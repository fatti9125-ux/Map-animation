"""Boundaries for the Panama Canal sample (Natural Earth, public domain) -> data/geo/panama.json"""
import json, pathlib
from shapely.geometry import shape, mapping
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
admin0 = json.loads((ROOT / "data/raw/admin0.geojson").read_text())

def country(iso):
    for f in admin0["features"]:
        if f["properties"].get("ADM0_A3") == iso:
            return shape(f["geometry"])
    raise KeyError(iso)

americas = [shape(f["geometry"]) for f in admin0["features"]
            if f["properties"].get("CONTINENT") in ("North America", "South America")]
from shapely.geometry import box
land = unary_union(americas)
shapes = {"land": land, "land_hi": land.intersection(box(-92, -2, -68, 20)), "panama": country("PAN"),
          "colombia": country("COL")}

def to_polys(geom, tol):
    gj = mapping(geom.simplify(tol, preserve_topology=True))
    polys = gj["coordinates"] if gj["type"] == "MultiPolygon" else [gj["coordinates"]]
    out = []
    for poly in polys:
        rings = [[[round(x, 4), round(y, 4)] for x, y in ring] for ring in poly]
        if len(rings[0]) >= 4:
            out.append(rings)
    return out

data = {k: to_polys(v, {"land": 0.12, "land_hi": 0.006}.get(k, 0.003)) for k, v in shapes.items()}
# drop tiny islands to keep the paths light
data["land"] = [p for p in data["land"] if len(p[0]) > 10]
data["land_hi"] = [p for p in data["land_hi"] if len(p[0]) > 6]
out = ROOT / "data/geo/panama.json"
out.write_text(json.dumps(data, separators=(",", ":")))
print({k: sum(len(r) for p in v for r in p) for k, v in data.items()}, out.stat().st_size)
