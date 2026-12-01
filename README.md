# Map-animation

An engine for map-storytelling explainer videos (16:9 or 9:16): one endless camera over a satellite map, white-flash region highlights, googly-eyed countries, peg-doll characters, word-timed captions.

## Docs
- [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) — style rules: camera, stages, highlights, typography, transitions, narrative, pacing, audio.
- [`docs/CHARACTER_STYLE.md`](docs/CHARACTER_STYLE.md) — in-depth character analysis and our original cast.
- [`docs/analysis/`](docs/analysis/) — frame-by-frame breakdowns of 8 reference reels.

## Sample: "Why is Lesotho stuck inside South Africa?" (58 s, 1920×1080)

```bash
python3 scripts/prepare_geo.py          # needs data/raw/admin0.geojson + admin1.geojson (Natural Earth 10m, see script)
python3 scripts/fetch_tiles.py          # NASA GIBS + EOX Sentinel-2 tiles -> data/tiles (graded)
python3 -c "import pathlib,json;json.dump(sorted(str(p.relative_to('data/tiles'))[:-4] for p in pathlib.Path('data/tiles').rglob('*.jpg')),open('data/tiles/manifest.json','w'))"
(cd engine && npm install)              # fonts
node scripts/render.mjs --sample lesotho --out out/lesotho.mp4 --workers 4   # add --w 1080 --h 1920 for vertical
python3 scripts/make_audio.py out/lesotho
node scripts/render.mjs --sample lesotho --stills 5,20,46 --outdir out/stills  # quick previews
```

## Layout
- `engine/src/core.js` — camera (exponential zoom, shake), tile basemap, geo fills with white-flash recolour, type-on text, captions, draw-on strokes, zoom/directional motion blur, blob wipe, vignette, paper texture.
- `engine/src/characters.js` — SVG peg-doll characters + props, googly eyes, rubber-hose glove arms, pictogram people, flag cards, stamps, pointers.
- `engine/samples/lesotho.js` — the scene script (captions, SFX cues, camera keys, per-act overlays).
- `scripts/` — data prep, renderer (headless Chromium → ffmpeg), audio synthesis + mux.

Imagery credits: NASA GIBS Blue Marble (public domain); Sentinel-2 cloudless 2018 by EOX IT Services GmbH (CC BY-NC-SA 4.0 — non-commercial; swap the close-up source for commercial use); boundaries from Natural Earth (public domain).
