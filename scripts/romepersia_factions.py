"""Areas for the Rome and Persia film: Rome before and after 64 BC, the empire at its height, Parthia/Persia, Armenia, the lands that change hands, Arabia.
Hand-drawn, simplified frontiers on Natural Earth coasts; the Roman-Persian frontier follows the real course of the Euphrates.
usage: python3 scripts/romepersia_factions.py OUT.json"""
import json, sys, pathlib
from shapely.geometry import shape, box, LineString, MultiLineString, Point
from shapely.ops import linemerge, unary_union
R = json.load(open(pathlib.Path(__file__).resolve().parents[1] / 'data/raw/ne_10m_rivers_lake_centerlines.geojson'))['features']

def river(names, bb):
    g = [shape(f['geometry']).intersection(box(*bb)) for f in R if f['geometry'] and f['properties']['name'] in names]
    seg = []
    for x in g: seg += [x] if isinstance(x, LineString) else [q for q in getattr(x, 'geoms', []) if isinstance(q, LineString)]
    seg = [list(s.coords) for s in seg if s.length > .02]
    cur = max(seg, key=lambda s: max(p[1] for p in s)); seg.remove(cur)          # start with the northernmost piece and chain the nearest ends
    if cur[0][1] < cur[-1][1]: cur = cur[::-1]
    while seg:
        d = lambda s: min((Point(cur[-1]).distance(Point(s[0])), 0), (Point(cur[-1]).distance(Point(s[-1])), 1))
        s = min(seg, key=lambda s: d(s)[0]); k = d(s); seg.remove(s)
        if k[0] > .7: continue
        cur = cur + (s[::-1] if k[1] else s)
    return [(round(x, 4), round(y, 4)) for x, y in LineString(cur).simplify(.012).coords]

EU = river(['Firat', 'Al Furat', 'Euphrates', 'Shatt al Arab'], (36, 29, 49, 41)); TI = river(['Dicle', 'Tigris'], (38, 30, 48, 39.5)); NI = river(['Nile'], (28, 20, 34, 31))
print('euphrates', len(EU), EU[0], EU[-1], 'tigris', len(TI), TI[0], TI[-1], 'nile', len(NI))
up = [p for p in EU if p[1] > 35.0 and not (p[1] > 39.0 and p[0] > 39.4)]              # the frontier stretch: from Armenia down to Circesium
front = [(38.2, 41.6), (38.6, 40.4)] + up + [(40.3, 34.6), (38.6, 33.6), (37.6, 32.0), (36.4, 30.2), (35.0, 28.0)]
armenia = [(39.1, 39.9), (41.4, 41.1), (43.6, 41.4), (45.2, 41.3), (46.6, 41.0), (48.2, 40.2), (48.9, 39.4), (48.6, 38.6), (46.6, 38.4), (45.4, 37.6), (44.0, 37.4), (42.4, 37.8), (40.6, 38.0)] + [p for p in up if p[1] > 37.95][::-1]
pers = [p for p in up if p[1] < 38.0] + [(40.6, 34.4), (41.6, 33.2), (43.6, 31.4), (46.0, 30.0), (48.2, 29.3), (50, 28), (54, 25.8), (57.6, 25), (62, 24.6), (63, 26.8), (62.4, 29.4), (62.2, 32), (64.5, 34.5), (65.5, 36.6), (63.5, 38.4), (59, 39.3), (54.8, 38.8), (53, 37.6), (49.6, 38.4), (48.6, 38.6), (46.6, 38.4), (45.4, 37.6), (44.0, 37.4), (42.4, 37.8), (40.6, 38.0)]
iran = [(45.4, 37.6), (45.0, 36.4), (45.6, 35.2), (46.2, 33.6), (47.6, 32.0), (48.4, 30.6)] + pers[pers.index((48.2, 29.3)):pers.index((45.4, 37.6))]
north = [(33, 48)] + front[:1]
rome_e = [(25, 48), (29.8, 45.4), (31, 44), (38.0, 43)] + front + [(35.0, 27.6), (36.9, 24.0), (37.2, 21.9), (24.7, 21.9), (24.7, 34)]
core0 = [{'c': ['ITA', 'SVN', 'HRV', 'ALB', 'GRC', 'MKD', 'MNE', 'BIH', 'ESP', 'PRT', 'TUN', 'SMR', 'VAT', 'KOS', 'MLT']}, {'c': ['FRA'], 'clip': [-1, 42, 8, 45.2]}, {'c': ['LBY'], 'clip': [19.6, 30.2, 25, 34]}, {'c': ['DZA'], 'clip': [6.4, 35, 9, 38]}, {'c': ['TUR'], 'clip': [25, 36, 30.8, 41.6]}, {'c': ['TUR'], 'clip': [30.8, 36, 35.2, 37.3]}]
east64 = [{'c': ['TUR', 'SYR', 'LBN', 'ISR', 'PSX', 'CYP', 'CYN', 'JOR'], 'poly': rome_e}]
full = core0 + east64 + [{'c': ['FRA', 'BEL', 'LUX', 'CHE', 'AUT', 'BGR', 'SRB']}, {'c': ['EGY'], 'clip': [24, 23.8, 38, 33]}, {'c': ['MAR'], 'clip': [-10, 32.6, 0, 36]}, {'c': ['DZA'], 'clip': [-3, 35, 9, 38]}, {'c': ['LBY'], 'clip': [9, 31, 25.2, 34]}, {'c': ['HUN'], 'clip': [15, 45.5, 19, 48.5]}, {'c': ['DEU'], 'clip': [5, 47, 13, 48.8]}]
arab = [{'c': ['SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'KWT', 'BHR']}, {'c': ['IRQ', 'JOR', 'SYR'], 'cutpoly': [pers, rome_e]}]
levant = [{'c': ['SYR', 'LBN', 'ISR', 'PSX', 'JOR'], 'poly': rome_e}, {'c': ['TUR'], 'clip': [35.6, 35.7, 38.3, 37.2], 'poly': rome_e}]
import math
def rough(pts, a=.16, step=.45):   # a hand-drawn wobble, so invented desert frontiers are not ruler lines; river points stay
    out = []
    for i, p in enumerate(pts):
        q = pts[(i + 1) % len(pts)]; L = math.hypot(q[0] - p[0], q[1] - p[1]); n = int(L / step); out.append(p)
        for j in range(1, n): t = j / n; x = p[0] + (q[0] - p[0]) * t; y = p[1] + (q[1] - p[1]) * t; w = a * math.sin(math.pi * t) ** .5; out.append((x + w * math.sin(x * 5.1 + y * 3.7), y + w * math.sin(x * 4.3 - y * 6.1)))
    return out
pers, armenia, iran = rough(pers), rough(armenia), rough(iran); rome_e = rough(rome_e)
arab[1]['cutpoly'] = [pers, rome_e]
for x in full + east64 + levant:
    if 'poly' in x: x['poly'] = rome_e
P = [{'poly': pers}]; A = [{'poly': armenia}]; E = [{'c': ['EGY']}]
F = {'romeA': {'parts': core0}, 'romeB': {'parts': core0 + east64}, 'romeC': {'parts': full}, 'armenia': {'parts': A}, 'persia': {'parts': P}, 'iran': {'parts': [{'poly': iran}]},
     'levant': {'parts': levant}, 'egypt': {'parts': E}, 'arabia': {'parts': arab}, 'caliph': {'parts': arab + P + A + levant + E + [{'c': ['LBY'], 'clip': [19.6, 30.2, 25.2, 34]}]},
     'romeT': {'parts': full + A + [{'poly': pers, 'cutpoly': [iran]}]}, 'euphrates': {'pts': [EU]}, 'tigris': {'pts': [TI]}, 'nile': {'pts': [NI]}, 'front': {'pts': [front]}}
# the split empire: the east ruled from Constantinople, the lost west, the east without the lands Persia took by 620 (romeS), and the lost provinces together (occ)
balk = [{'c': ['GRC', 'ALB', 'MKD', 'BGR', 'KOS', 'MNE', 'CYP', 'CYN']}, {'c': ['SRB'], 'clip': [18, 41, 24, 44.9]}, {'c': ['TUR'], 'clip': [25, 35.7, 30.8, 42.4]}]
cil = [35.6, 35.7, 38.3, 37.2]
F['romeE'] = {'parts': balk + [{'c': ['TUR', 'SYR', 'LBN', 'ISR', 'PSX', 'JOR'], 'poly': rome_e}, {'c': ['EGY'], 'clip': [24, 23.8, 38, 33]}, {'c': ['LBY'], 'clip': [19.6, 30.2, 25.2, 34]}]}
F['romeS'] = {'parts': balk + [{'c': ['TUR'], 'poly': rome_e, 'cut': [cil]}]}
F['west'] = {'parts': [{'c': ['ITA', 'SVN', 'HRV', 'BIH', 'ESP', 'PRT', 'TUN', 'SMR', 'VAT', 'MLT', 'FRA', 'BEL', 'LUX', 'CHE', 'AUT']}, {'c': ['MAR'], 'clip': [-10, 32.6, 0, 36]}, {'c': ['DZA'], 'clip': [-3, 35, 9, 38]}, {'c': ['LBY'], 'clip': [9, 31, 19.6, 34]}, {'c': ['HUN'], 'clip': [15, 45.5, 19, 48.5]}, {'c': ['DEU'], 'clip': [5, 47, 13, 48.8]}]}
json.dump(F, open(sys.argv[1], 'w'))
