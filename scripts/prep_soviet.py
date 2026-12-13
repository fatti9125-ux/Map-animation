"""Prepare the 'Soviets to Berlin' asset pack for the atlas engine.

usage: python3 -I scripts/prep_soviet.py <pack_dir> <out_dir> [plate numbers, e.g. 01 02 03 04 05 06 07 09]
<pack_dir> holds the five unzipped pack folders (01_maps, 02_portraits, 03_units, 04_landmarks, 05_backgrounds).
Writes <out_dir>/soviet.json (plates, front snapshots, routes, rivers, pins in lon/lat) and <out_dir>/img/*
(plates, cutouts, graphics, portraits, backgrounds). Every pack map is linear lon/lat over its Map_Extent bbox.
"""
import glob
import json
import os
import re
import shutil
import sys

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
X, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
M = f'{X}/01_maps/01_Maps'
os.makedirs(f'{OUT}/img', exist_ok=True)
meta = {'plates': {}, 'fronts': {}, 'frontLines': {}, 'routes': {}, 'rivers': [], 'pins': {}}


def ll(bb, x, y, W=7680, H=4320):
    return [round(bb[0] + x / W * (bb[2] - bb[0]), 4), round(bb[3] - y / H * (bb[3] - bb[1]), 4)]


def path_pts(d, bb, step=10):
    """SVG path (M/L/C, absolute) -> list of polylines in lon/lat; cubic segments sampled"""
    out, cur, pos = [], [], None
    for cmd, args in re.findall(r'([MLCZmlcz])([^MLCZmlcz]*)', d):
        n = [float(v) for v in re.findall(r'-?\d+\.?\d*(?:e-?\d+)?', args)]
        if cmd == 'M':
            if len(cur) > 1: out.append(cur)
            pos = (n[0], n[1]); cur = [ll(bb, *pos)]
            for i in range(2, len(n) - 1, 2): pos = (n[i], n[i + 1]); cur.append(ll(bb, *pos))
        elif cmd == 'L':
            for i in range(0, len(n) - 1, 2): pos = (n[i], n[i + 1]); cur.append(ll(bb, *pos))
        elif cmd == 'C':
            for i in range(0, len(n) - 5, 6):
                p0, p1, p2, p3 = pos, (n[i], n[i + 1]), (n[i + 2], n[i + 3]), (n[i + 4], n[i + 5])
                for k in range(1, step + 1):
                    u = k / step; a = 1 - u
                    x = a ** 3 * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u ** 3 * p3[0]
                    y = a ** 3 * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u ** 3 * p3[1]
                    cur.append(ll(bb, x, y))
                pos = p3
        elif cmd in 'Zz':
            if len(cur) > 1: out.append(cur)
            cur = []
    if len(cur) > 1: out.append(cur)
    return out


folders = sorted(d for d in os.listdir(M) if re.match(r'\d\d_', d))
for d in folders:
    k = d[:2]
    if ONLY and k not in ONLY: continue
    bb = json.load(open(f'{M}/{d}/Map_Extent.json'))['bbox_west_south_east_north']
    meta['plates'][k] = bb
    dst = f'{OUT}/img/plate_{k}.jpg'
    if not os.path.exists(dst): shutil.copy(f'{M}/{d}/Relief_Basemap_8K.jpg', dst)
    # routes: the coloured stroke (not the dark outline) of each layer, its arrow tip and dash
    for f in sorted(glob.glob(f'{M}/{d}/Routes_and_Phases/*.svg')):
        s = open(f, encoding='utf-8').read(); name = os.path.basename(f)[:-4]
        best = None
        for tag in re.findall(r'<path [^>]*>', s):
            if 'marker' in tag and 'M2 6' in tag: continue
            dd = re.search(r'\sd="([^"]+)"', tag); col = re.search(r'stroke="(#\w+)"', tag)
            if not dd or not col or col.group(1).lower() in ('#151b21', '#1b242c', '#192028'): continue
            best = (dd.group(1), col.group(1), 'marker-end' in tag, 'dasharray' in tag)
        if best:
            meta['routes'][f'{k}_{name}'] = {'pts': path_pts(best[0], bb), 'color': best[1], 'tip': best[2], 'dash': best[3]}
    for f in sorted(glob.glob(f'{M}/{d}/Location_Pins/*.svg')):
        s = open(f, encoding='utf-8').read(); c = re.search(r'<circle cx="([\d.]+)" cy="([\d.]+)"', s)
        if c: meta['pins'].setdefault(os.path.basename(f)[:-4], ll(bb, float(c.group(1)), float(c.group(2))))

# overview: dated front snapshots (west = German-held side) and rivers
bb1 = meta['plates'].get('01') or json.load(open(f'{M}/01_Eastern_Front_Overview/Map_Extent.json'))['bbox_west_south_east_north']
for f in sorted(glob.glob(f'{M}/01_Eastern_Front_Overview/Front_Snapshots/*_West_Editorial_Mask.svg')):
    name = os.path.basename(f).replace('_West_Editorial_Mask.svg', '')
    meta['fronts'][name] = [p for dd in re.findall(r'\sd="([^"]+)"', open(f).read()) for p in path_pts(dd, bb1)]
    lf = f.replace('_West_Editorial_Mask', '_Line')
    if os.path.exists(lf): meta['frontLines'][name] = path_pts(re.findall(r'\sd="([^"]+)"', open(lf).read())[0], bb1)
s = open(f'{M}/01_Eastern_Front_Overview/River_Lines.svg').read()
meta['rivers'] = [p for dd in re.findall(r'\sd="([^"]+)"', s) for p in path_pts(dd, bb1) if len(p) > 20]
# named rivers (path ids like Dnieper_3) from the overview and the close-up plates: {'01:Dnieper': [polylines], ...}
meta['riverNamed'] = {}
for d in folders:
    rf = f'{M}/{d}/River_Lines.svg'
    if not os.path.exists(rf): continue
    rbb = json.load(open(f'{M}/{d}/Map_Extent.json'))['bbox_west_south_east_north']
    for dd, rid in re.findall(r'\sd="([^"]+)"[^>]*\sid="([^"]+)"', open(rf).read()):
        meta['riverNamed'].setdefault(f"{d[:2]}:{rid.rsplit('_', 1)[0]}", []).extend(path_pts(dd, rbb))
json.dump(meta, open(f'{OUT}/soviet.json', 'w'), ensure_ascii=False)
print('plates', list(meta['plates']), 'routes', len(meta['routes']), 'fronts', list(meta['fronts']), 'pins', len(meta['pins']))

Image.open(f'{M}/01_Eastern_Front_Overview/Relief_Basemap_8K.jpg').resize((960, 540), Image.LANCZOS).save(f'{OUT}/img/plate_01_small.jpg', quality=90)


def put(src, dst, mx=1200):
    im = Image.open(src).convert('RGBA'); im.thumbnail((mx, mx), Image.LANCZOS)
    bbx = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbx: im = im.crop(bbx)
    im.save(f'{OUT}/img/{dst}.png', optimize=True)


for f in glob.glob(f'{X}/0[34]_*/*/*/Transparent_PNG_2K/*.png') + glob.glob(f'{X}/02_portraits/03_Portraits/Soviet_Commanders/Transparent_PNG_2K/*.png'):
    put(f, os.path.basename(f)[:-4])
for f in glob.glob(f'{X}/02_portraits/03_Portraits/*_Cards/*.png'):
    put(f, 'card_' + os.path.basename(f)[:-4].replace('_Card', ''), 900)
for f in glob.glob(f'{X}/02_portraits/03_Portraits/Archival_Source_Photographs/*.jpg'):
    im = Image.open(f).convert('RGB'); im.thumbnail((900, 900), Image.LANCZOS); im.save(f'{OUT}/img/photo_{os.path.basename(f)}', quality=92)
for f in glob.glob(f'{X}/01_maps/02_Graphics/*/PNG/*.png'):
    put(f, 'g_' + os.path.basename(f)[:-4], 900)
for f in glob.glob(f'{X}/05_backgrounds/06_Backgrounds/*.jpg'):
    im = Image.open(f); im.thumbnail((3840, 3840), Image.LANCZOS); im.save(f'{OUT}/img/bg_' + os.path.basename(f).replace('_8K', ''), quality=92)
print('images', len(os.listdir(f'{OUT}/img')))
