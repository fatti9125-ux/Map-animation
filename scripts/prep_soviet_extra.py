"""Prepare the 'Script audit and missing assets' supplement + the pack's text cards for the Soviet episode.

usage: python3 -I scripts/prep_soviet_extra.py <pack_dir> <pack06_dir> <out_dir>
- plate 16 (Volga & Caucasus 1942): plate_16.jpg, its two advance arrows and labels -> <out>/extra.json
- Lend-Lease globes: globe_<name>.png (4K) + route arrow (canvas px / 7680) and labels
- cutouts (2K PNG) and graphics (PNG) of the supplement -> <out>/img/
- every text card of the pack (dates, counters, labels, Q&A, supplement labels) -> <out>/cards.json as
  {name: {w, h, bar, texts: [{x, y, size, fill, anchor, text}]}} so the engine can redraw them crisply.
"""
import glob
import html
import json
import os
import re
import shutil
import sys

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
X, X6, OUT = sys.argv[1:4]
os.makedirs(f'{OUT}/img', exist_ok=True)
extra = {'plates': {}, 'routes': {}, 'labels': {}, 'globes': {}}


def pts(d):
    return [[float(a), float(b)] for a, b in re.findall(r'(-?\d+\.?\d*),(-?\d+\.?\d*)', d)]


# plate 16
d16 = glob.glob(f'{X6}/01_Maps/16_*')[0]
bb = json.load(open(f'{d16}/Map_Extent.json'))['bbox_west_south_east_north']
extra['plates']['16'] = bb
if not os.path.exists(f'{OUT}/img/plate_16.jpg'): shutil.copy(f'{d16}/Relief_Basemap_8K.jpg', f'{OUT}/img/plate_16.jpg')
ll = lambda x, y: [round(bb[0] + x / 7680 * (bb[2] - bb[0]), 4), round(bb[3] - y / 4320 * (bb[3] - bb[1]), 4)]
for f in glob.glob(f'{d16}/German_Advance_*.svg'):
    s = open(f).read(); dd = [m for m in re.findall(r'<path\b[^>]*?\sd="([^"]+)"', s) if len(m) > 200]
    best = max(dd, key=len)
    extra['routes']['16_' + os.path.basename(f)[:-4]] = [ll(*p) for p in pts(best)]
for x, y, t in re.findall(r'<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)', open(f'{d16}/Labels_and_Pins.svg').read()):
    extra['labels']['16_' + t.strip()] = ll(float(x), float(y))

# globes
for g in sorted(glob.glob(f'{X6}/02_Lend_Lease_Globe/*/')):
    name = os.path.basename(g.rstrip('/'))[3:]
    al = json.load(open(f'{g}/Alignment.json'))
    im = Image.open(f'{g}/Globe_Plate_4K.png'); im.save(f'{OUT}/img/globe_{name}.png', optimize=True)
    s = open(f'{g}/Route_Arrow_Editable.svg').read()
    dd = [m for m in re.findall(r'<path\b[^>]*?\sd="([^"]+)"', s) if len(m) > 200]
    route = [[round(x / 7680, 5), round(y / 4320, 5)] for x, y in pts(max(dd, key=len))]
    labs = [{'x': round(float(x) / 7680, 5), 'y': round(float(y) / 4320, 5), 'text': t.strip()}
            for x, y, t in re.findall(r'<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)', open(f'{g}/Route_Labels_Editable.svg').read())]
    extra['globes'][name] = {'route': route, 'labels': labs, 'center_px': al['center_px'], 'radius_px': al['radius_px'], 'size': im.size}


def put(src, dst, mx=1400):
    im = Image.open(src).convert('RGBA'); im.thumbnail((mx, mx), Image.LANCZOS)
    bbx = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbx: im = im.crop(bbx)
    im.save(f'{OUT}/img/{dst}.png', optimize=True)


for f in glob.glob(f'{X6}/03_Transparent_Characters_and_Props/Transparent_PNG_2K/*.png'): put(f, 'x_' + os.path.basename(f)[:-4])
for f in glob.glob(f'{X6}/04_Editable_Graphics/PNG/*.png'):
    n = os.path.basename(f)[:-4]
    if n.startswith('Snow_Overlay'):  # full-frame overlays: keep the canvas (no crop)
        im = Image.open(f).convert('RGBA'); im.thumbnail((3840, 3840), Image.LANCZOS); im.save(f'{OUT}/img/x_{n}.png', optimize=True)
    else: put(f, 'x_' + n, 1200)

# text cards
cards = {}
files = [f for sub in ('Dates', 'Counters', 'Place_and_Operation_Labels', 'Questions_and_Answers') for f in glob.glob(f'{X}/01_maps/02_Graphics/{sub}/*.svg')]
files += glob.glob(f'{X6}/04_Editable_Graphics/*.svg')
for f in files:
    s = open(f, encoding='utf-8').read()
    texts = [{'x': float(x), 'y': float(y), 'anchor': (re.search(r'text-anchor="(\w+)"', a) or [0, 'start'])[1],
              'size': float((re.search(r'font-size="([\d.]+)"', a) or [0, 40])[1]), 'fill': (re.search(r'fill="(#\w+)"', a) or [0, '#f0e7d7'])[1],
              'text': html.unescape(t).strip()}
             for a, x, y, t in re.findall(r'<text ((?=[^>]*x="([\d.]+)")(?=[^>]*y="([\d.]+)")[^>]*)>([^<]*)</text>', s)]
    texts = [t for t in texts if t['text']]
    if not texts: continue
    w, h = re.search(r'width="([\d.]+)" height="([\d.]+)"', s).groups()
    cards[os.path.basename(f)[:-4]] = {'w': float(w), 'h': float(h), 'bar': ('#e0bd83' in s), 'texts': texts}
json.dump(cards, open(f'{OUT}/cards.json', 'w'), ensure_ascii=False, indent=0)
json.dump(extra, open(f'{OUT}/extra.json', 'w'))
print('cards', len(cards), 'routes', list(extra['routes']), 'labels', list(extra['labels']), 'globes', list(extra['globes']))

# merge plate 16 into soviet.json so the engine treats it like the pack's own plates
meta = json.load(open(f'{OUT}/soviet.json'))
meta['plates']['16'] = extra['plates']['16']
for k, p in extra['routes'].items(): meta['routes'][k] = {'pts': [p], 'color': '#b3bac2', 'tip': True, 'dash': False}
for k, p in extra['labels'].items(): meta['pins'].setdefault(k[3:].title(), p)
json.dump(meta, open(f'{OUT}/soviet.json', 'w'), ensure_ascii=False)
