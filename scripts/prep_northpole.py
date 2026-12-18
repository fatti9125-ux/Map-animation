#!/usr/bin/env python3
"""Prepare the North Pole asset pack for engine/samples/np_full.js.

Usage: python3 -I scripts/prep_northpole.py <pack_dir> <data_dir>
  <pack_dir> holds the eight extracted archives as 01/ … 08/.
Writes <data_dir>/np.json and <data_dir>/img/*, <data_dir>/sfx/*.

  routes   name -> {map, pts: [[[x, y], …], …] (1920x1080 frame of that basemap), color, width, dash, tip}
  pins     map -> {NAME: [x, y]}
  cards    name -> text of the pack's label card (redrawn crisply by the engine)
  records  name -> {deg, label, color} for the Farthest North bar
  icons    name -> [x0, y0, x1, y1] where the trimmed overlay sat in the 1920x1080 frame
Images: i_* overlays (trimmed), f_* flags, s_* sprites (2K cutouts), c_* portrait cards, bg_* backgrounds (3840 wide),
np_08.jpg / np_09.jpg (the pack's own old-map and deep-water basemaps).
"""
import glob, json, os, re, shutil, sys
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
PK, D = sys.argv[1], sys.argv[2]
IMG = os.path.join(D, 'img'); os.makedirs(IMG, exist_ok=True)
SFX = os.path.join(D, 'sfx'); os.makedirs(SFX, exist_ok=True)
MR = os.path.join(PK, '01', '01_Maps_and_Routes')
meta = {'routes': {}, 'pins': {}, 'cards': {}, 'records': {}, 'icons': {}, 'sprites': {}}

def pts_of(d):
    out = []
    for sub in re.split(r'(?=M)', d):
        p = [[round(float(a), 2), round(float(b), 2)] for a, b in re.findall(r'(-?[\d.]+)[ ,](-?[\d.]+)', sub)]
        if len(p) > 1: out.append(p)
    return out

# ---- routes
for f in sorted(glob.glob(os.path.join(MR, 'Routes', '*', '*.svg'))):
    s = open(f).read(); name = os.path.basename(f)[:-4]; mp = os.path.basename(os.path.dirname(f))[:2]
    lines = [m for m in re.finditer(r'<path d="([^"]+)"([^>]*)>', s)]
    main = [m for m in lines if 'fill="none"' in m.group(2) and 'stroke="white"' not in m.group(2)]
    tips = [m for m in lines if 'Z' in m.group(1) and 'fill="none"' not in m.group(2)]
    if not main: print('no route line', name); continue
    m = main[0]; a = m.group(2)
    col = re.search(r'stroke="([^"]+)"', a).group(1); w = float(re.search(r'stroke-width="([\d.]+)"', a).group(1))
    dash = re.search(r'stroke-dasharray="([^"]+)"', a)
    meta['routes'][name] = {'map': mp, 'pts': [p for mm in main for p in pts_of(mm.group(1))], 'color': col, 'width': w,
                            'dash': [float(x) for x in re.split(r'[ ,]+', dash.group(1).strip())] if dash else None, 'tip': bool(tips)}

# ---- pins
for f in sorted(glob.glob(os.path.join(MR, 'Place_Pins', '*', '*.svg'))):
    s = open(f).read(); mp = os.path.basename(os.path.dirname(f))[:2]
    m = re.search(r'cx="([\d.]+)" cy="([\d.]+)"[^>]*/><text[^>]*>([^<]+)</text>', s)
    if m: meta['pins'].setdefault(mp, {})[m.group(3)] = [round(float(m.group(1)), 2), round(float(m.group(2)), 2)]

# ---- the pack's own basemaps used as they are (old map, deep water)
for k, n in (('08', '08_Open_Polar_Sea'), ('09', '09_Deep_Water_Polar')):
    shutil.copy(os.path.join(MR, 'Basemaps', n + '_8K.jpg'), os.path.join(IMG, f'np_{k}.jpg'))

HUD = os.path.join(PK, '01', '02_Flags_Flag_Drops_and_HUD')
# ---- cards: text only (the engine redraws them in the episode's own style)
for f in sorted(glob.glob(os.path.join(HUD, 'Cards', '*.svg'))):
    s = open(f).read(); txt = ' '.join(re.findall(r'<text[^>]*>([^<]*)</text>', s)).strip()
    meta['cards'][os.path.basename(f)[:-4]] = txt.replace('&amp;', '&')
# ---- record bar: rail y 263 (90°N) … 858 (79°N)
for f in sorted(glob.glob(os.path.join(HUD, 'Record_Bar', '*.svg'))):
    s = open(f).read(); name = os.path.basename(f)[:-4]
    fl = re.findall(r'<path d="M\d+ ([\d.]+)h47[^"]*" fill="([^"]+)"', s)
    tx = [t for t in re.findall(r'<text[^>]*>([^<]*)</text>', s) if t not in ('FARTHEST NORTH', '90°N · THE POLE', '79° N')]
    if fl:
        y = float(fl[0][0]) + 10; deg = 79 + (858 - y) / 595 * 11
        meta['records'][name] = {'deg': round(deg, 3), 'label': tx[0] if tx else '', 'color': fl[0][1], 'all': [[79 + (858 - float(a) - 10) / 595 * 11, c] for a, c in fl]}
# ---- flags
for f in sorted(glob.glob(os.path.join(HUD, 'Flags', '*.png'))):
    shutil.copy(f, os.path.join(IMG, 'f_' + os.path.basename(f)))

# ---- overlays/icons: trim the full-frame PNGs
ICO = os.path.join(PK, '01', '03_Icons_Overlays_and_Effects')
for f in sorted(glob.glob(os.path.join(ICO, '*.png'))) + sorted(glob.glob(os.path.join(ICO, 'Globe_Rotation', '*.png'))):
    im = Image.open(f).convert('RGBA'); bb = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox() or (0, 0, 1920, 1080)
    pad = 6; bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(im.width, bb[2] + pad), min(im.height, bb[3] + pad))
    n = os.path.basename(f)[:-4]; meta['icons'][n] = list(bb)
    im.crop(bb).save(os.path.join(IMG, 'i_' + n + '.png'))
for f in glob.glob(os.path.join(ICO, 'SFX', '*.wav')):
    shutil.copy(f, os.path.join(SFX, os.path.basename(f)))

# ---- sprites, portraits, portrait cards (archives 02–07), backgrounds (08)
for f in sorted(glob.glob(os.path.join(PK, '0[2-7]', '**', 'PNG_2K', '*.png'), recursive=True)):
    n = os.path.basename(f)[:-4]; im = Image.open(f); meta['sprites'][n] = list(im.size)
    shutil.copy(f, os.path.join(IMG, 's_' + n + '.png'))
for f in sorted(glob.glob(os.path.join(PK, '0[2-7]', '**', 'Portrait_Cards', '*.jpg'), recursive=True)):
    shutil.copy(f, os.path.join(IMG, 'c_' + os.path.basename(f)))
for f in sorted(glob.glob(os.path.join(PK, '08', '06_Backgrounds', '*_8K.jpg'))):
    im = Image.open(f).convert('RGB'); im = im.resize((3840, round(3840 * im.height / im.width)), Image.LANCZOS)
    im.save(os.path.join(IMG, 'bg_' + os.path.basename(f).replace('_8K', '')), quality=90)

json.dump(meta, open(os.path.join(D, 'np.json'), 'w'), separators=(',', ':'))
print('routes', len(meta['routes']), 'pins', sum(len(v) for v in meta['pins'].values()), 'cards', len(meta['cards']), 'records', len(meta['records']),
      'icons', len(meta['icons']), 'sprites', len(meta['sprites']))
