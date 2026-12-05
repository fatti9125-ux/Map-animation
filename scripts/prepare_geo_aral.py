"""Boundaries for the Vozrozhdeniya (Aral Sea) episode -> data/geo/aral.json (Natural Earth, public domain)."""
import json, pathlib
from shapely.geometry import shape, mapping, box, Polygon
from shapely.ops import unary_union

ROOT = pathlib.Path(__file__).resolve().parents[1]
RAW = ROOT / "data/raw"
admin0 = json.loads((RAW / "admin0.geojson").read_text())
hist = json.loads((RAW / "ne_10m_lakes_historic.geojson").read_text())
lakes = json.loads((RAW / "ne_10m_lakes.geojson").read_text())
rivers = json.loads((RAW / "ne_10m_rivers_lake_centerlines.geojson").read_text())
WIN = box(15, 25, 110, 75)

def country(iso):
    for f in admin0["features"]:
        if f["properties"].get("ADM0_A3") == iso:
            return shape(f["geometry"]).intersection(WIN)
    raise KeyError(iso)

USSR = ["RUS", "UKR", "BLR", "KAZ", "UZB", "TKM", "KGZ", "TJK", "GEO", "ARM", "AZE", "MDA", "LTU", "LVA", "EST"]
aral_hist = [shape(f["geometry"]) for f in hist["features"] if f["properties"].get("name") == "Aral Sea"][0]
aral_now = unary_union([shape(f["geometry"]) for f in lakes["features"] if "Aral" in (f["properties"].get("name") or "")])
# Vozrozhdeniya island c.1960 (~200 km2), hand-traced approximation
island = Polygon([(59.17, 45.27), (59.26, 45.30), (59.36, 45.26), (59.41, 45.18), (59.40, 45.09), (59.34, 45.01),
                  (59.27, 44.98), (59.20, 45.02), (59.16, 45.10), (59.15, 45.19)])
all_land = unary_union([shape(f["geometry"]).intersection(WIN) for f in admin0["features"]
                        if shape(f["geometry"]).intersects(WIN)])
shapes = {
    "land": all_land.difference(aral_hist).union(island),
    "ussr": unary_union([country(c) for c in USSR]),
    "kazakhstan": country("KAZ"), "uzbekistan": country("UZB"), "russia": country("RUS"),
    "aral_hist": aral_hist.difference(island), "aral_now": aral_now, "island": island,
}
rv = {}
for f in rivers["features"]:
    n = (f["properties"].get("name") or "").replace("  ", " ")
    if n in ("Amu Darya", "Syr Darya"):
        g = shape(f["geometry"])
        lines = [g] if g.geom_type == "LineString" else list(g.geoms)
        rv.setdefault(n, []).extend([[[round(x, 3), round(y, 3)] for x, y in l.simplify(0.01).coords] for l in lines])

def to_polys(geom, tol):
    gj = mapping(geom.simplify(tol, preserve_topology=True))
    polys = gj["coordinates"] if gj["type"] == "MultiPolygon" else [gj["coordinates"]] if gj["type"] == "Polygon" else []
    out = []
    for poly in polys:
        rings = [[[round(x, 4), round(y, 4)] for x, y in ring] for ring in poly]
        if len(rings[0]) >= 4:
            out.append(rings)
    return out

tol = {"land": 0.03, "ussr": 0.05, "russia": 0.05}
data = {k: to_polys(v, tol.get(k, 0.006)) for k, v in shapes.items()}
data["land"] = [p for p in data["land"] if len(p[0]) > 8 or True]
data["rivers"] = rv
out = ROOT / "data/geo/aral.json"
out.write_text(json.dumps(data, separators=(",", ":")))
print({k: (sum(len(r) for p in v for r in p) if k != "rivers" else {n: len(l) for n, l in v.items()}) for k, v in data.items()}, out.stat().st_size)
print("aral_hist area km2 ~", round(aral_hist.area * 111 * 111 * 0.7))
