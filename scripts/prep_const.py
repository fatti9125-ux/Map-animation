"""Prepare the 'Constantinople' asset pack for the atlas engine.

usage: python3 -I scripts/prep_const.py <pack_dir> <out_dir> [plate numbers, e.g. 01 02 03 07]
<pack_dir> holds the eight unzipped archives (01 … 08, each with the pack's own folder tree).
Writes <out_dir>/const.json and <out_dir>/img/*:
  plates      plate_XX.jpg (the 8K relief basemaps), plate_01_small.jpg, matte_XX.png (land matte, 3840 wide)
  meta        plates {k: bbox}, routes {k_name: {pts (lon/lat polylines), color, tip}}, pins {name: [lon, lat]},
              terr {name: [plate, file]}, city {layer: [path elements in the 1920x1080 schematic frame]}
  images      g_<name>.png (pack graphics), card_<name>.png, p_<name>.png (portraits), <name>.png (figures, ships,
              props, landmarks), bg_<name>.jpg, city.jpg (the city schematic base), cut_<layer>.svg (wall cutaway)
Every pack map is linear lon/lat over its Map_Extent bbox (cos-lat corrected aspect).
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
M = f'{X}/01/01_Maps'
os.makedirs(f'{OUT}/img', exist_ok=True)
meta = {'plates': {}, 'routes': {}, 'pins': {}, 'terr': {}, 'city': {}}


def ll(bb, x, y, W=7680, H=4320):
    return [round(bb[0] + x / W * (bb[2] - bb[0]), 4), round(bb[3] - y / H * (bb[3] - bb[1]), 4)]


def path_pts(d, bb, step=10):
    """SVG path (M/L/C/Q, absolute) -> list of polylines in lon/lat; curves sampled"""
    out, cur, pos = [], [], None
    for cmd, args in re.findall(r'([MLCQZmlcqz])([^MLCQZmlcqz]*)', d):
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
                    cur.append(ll(bb, a ** 3 * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u ** 3 * p3[0],
                                  a ** 3 * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u ** 3 * p3[1]))
                pos = p3
        elif cmd == 'Q':
            for i in range(0, len(n) - 3, 4):
                p0, p1, p2 = pos, (n[i], n[i + 1]), (n[i + 2], n[i + 3])
                for k in range(1, step + 1):
                    u = k / step; a = 1 - u
                    cur.append(ll(bb, a * a * p0[0] + 2 * a * u * p1[0] + u * u * p2[0], a * a * p0[1] + 2 * a * u * p1[1] + u * u * p2[1]))
                pos = p2
        elif cmd in 'Zz':
            if len(cur) > 1: out.append(cur)
            cur = []
    if len(cur) > 1: out.append(cur)
    return out


def attr(tag, name):
    m = re.search(rf'\s{name}="([^"]*)"', tag)
    return m.group(1) if m else None


def arrow_layer(s):
    """the coloured stroke (not the dark under-stroke) of an arrow layer, with its tip colour"""
    best = None
    for tag in re.findall(r'<path [^>]*>', s):
        d, col = attr(tag, 'd'), attr(tag, 'stroke')
        if not d or not col or 'marker' in (attr(tag, 'id') or '') or col.lower() in ('#121c23', '#1c2730', '#172830', '#211e1c'): continue
        if len(d) < 12: continue
        best = {'d': d, 'color': col, 'tip': 'marker-end' in tag, 'w': float(attr(tag, 'stroke-width') or 10), 'dash': attr(tag, 'stroke-dasharray')}
    return best


# ------------------------------------------------------------------ geographic maps
folders = sorted(d for d in os.listdir(M) if re.match(r'\d\d_', d) and os.path.exists(f'{M}/{d}/Map_Extent.json'))
for d in folders:
    k = d[:2]
    if ONLY and k not in ONLY: continue
    bb = json.load(open(f'{M}/{d}/Map_Extent.json'))['bbox_west_south_east_north']
    meta['plates'][k] = bb
    dst = f'{OUT}/img/plate_{k}.jpg'
    if not os.path.exists(dst): shutil.copy(f'{M}/{d}/Relief_Basemap_8K.jpg', dst)
    mt = f'{OUT}/img/matte_{k}.png'
    if not os.path.exists(mt): Image.open(f'{M}/{d}/Land_Luma_Matte_8K.png').convert('L').resize((3840, 2160), Image.LANCZOS).save(mt, optimize=True)
    for f in sorted(glob.glob(f'{M}/{d}/Campaign_Arrows/*.svg')):
        a = arrow_layer(open(f, encoding='utf-8').read())
        if a: meta['routes'][f'{k}_{os.path.basename(f)[:-4]}'] = {'pts': path_pts(a['d'], bb), 'color': a['color'], 'tip': a['tip']}
    for f in sorted(glob.glob(f'{M}/{d}/Individual_Pins/*.svg')):
        s = open(f, encoding='utf-8').read(); c = re.search(r'<circle cx="([\d.]+)" cy="([\d.]+)"', s)
        if c: meta['pins'].setdefault(os.path.basename(f)[:-4], ll(bb, float(c.group(1)), float(c.group(2))))
    for f in sorted(glob.glob(f'{M}/{d}/Territory_Masks/*_Land_Clipped_4K.png')):
        name = os.path.basename(f).replace('_Land_Clipped_4K.png', '')
        shutil.copy(f, f'{OUT}/img/terr_{name}.png'); meta['terr'][name] = [k, f'terr_{name}.png']
    if k == '01':
        Image.open(f'{M}/{d}/Relief_Basemap_8K.jpg').resize((960, 540), Image.LANCZOS).save(f'{OUT}/img/plate_01_small.jpg', quality=90)

# ------------------------------------------------------------------ the city schematic (1920 x 1080 frame)
C = f'{M}/13_Constantinople_Peninsula_Schematic'
im = Image.open(f'{C}/City_Schematic_Base_8K.jpg').convert('RGB'); im.thumbnail((7680, 7680)); im.save(f'{OUT}/img/city.jpg', quality=92)
for f in sorted(glob.glob(f'{C}/Individual_Stage_Layers/*.svg') + glob.glob(f'{C}/City_Action_Arrows/*.svg')):
    s = open(f, encoding='utf-8').read(); els = []
    tips = {attr(m, 'id'): re.search(r'fill="(#\w+)"', m).group(1) for m in re.findall(r'<marker [^>]*>.*?</marker>', s, re.S) if re.search(r'fill="(#\w+)"', m)}
    for tag in re.findall(r'<(?:path|circle|rect|text)[^>]*>(?:[^<]*</text>)?', s):
        if tag.startswith('<path') and '<marker' in s and re.search(r'd="M5 7L121', tag): continue
        e = {'k': tag[1:tag.index(' ')]}
        for a_ in ('d', 'stroke', 'stroke-width', 'fill', 'fill-opacity', 'opacity', 'stroke-dasharray', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'font-size', 'text-anchor'):
            v = attr(tag, a_)
            if v is not None: e[a_] = v
        mk = re.search(r'marker-end="url\(#([^)]+)\)"', tag)
        if mk: e['tip'] = tips.get(mk.group(1), e.get('stroke'))
        if e['k'] == 'text': e['text'] = re.sub(r'<[^>]+>', '', tag[tag.index('>') + 1:]).strip()
        els.append(e)
    meta['city'][os.path.basename(f)[:-4]] = els

# ------------------------------------------------------------------ images


def put(src, dst, mx=1200):
    im = Image.open(src).convert('RGBA'); im.thumbnail((mx, mx), Image.LANCZOS)
    bbx = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbx: im = im.crop(bbx)
    im.save(f'{OUT}/img/{dst}.png', optimize=True)


for f in glob.glob(f'{X}/01/03_Graphics/*/PNG/*.png'):
    put(f, 'g_' + os.path.basename(f)[:-4], 1100)
for f in glob.glob(f'{X}/0[234]/04_Portraits/*/Portrait_Cards/*.png'):
    put(f, 'card_' + os.path.basename(f)[:-4].replace('_Card', ''), 900)
for f in glob.glob(f'{X}/0[234]/04_Portraits/*/Transparent_PNG_2K/*.png'):
    put(f, 'p_' + os.path.basename(f)[:-4], 900)
for f in glob.glob(f'{X}/0[567]/*/*/Transparent_PNG_2K/*.png'):
    put(f, os.path.basename(f)[:-4], 1100)
for f in glob.glob(f'{X}/08/08_Backgrounds/*_8K.jpg'):
    im = Image.open(f); im.thumbnail((3840, 3840), Image.LANCZOS); im.save(f'{OUT}/img/bg_' + os.path.basename(f).replace('_8K', ''), quality=92)
for f in glob.glob(f'{X}/01/02_Diagrams/01_Theodosian_Wall_Cutaway/*.svg'):
    shutil.copy(f, f'{OUT}/img/cut_' + os.path.basename(f))
json.dump(meta, open(f'{OUT}/const.json', 'w'), ensure_ascii=False)
print('plates', list(meta['plates']), 'routes', len(meta['routes']), 'pins', len(meta['pins']), 'terr', list(meta['terr']), 'city layers', len(meta['city']))
print('images', len(os.listdir(f'{OUT}/img')))
