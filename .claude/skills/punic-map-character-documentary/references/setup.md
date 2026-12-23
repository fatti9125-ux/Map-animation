# Setup, reusable film folder and editor choices
This package uses the same *organization* as the supplied Ink Puppet skill but does not use its art, 3D engine, recipes, paper cut-out rigs or automatic execution gates. The optional starter is a local 2D browser/SVG scene player with deterministic time. It uses only Python 3, a browser, and optional Node for checking. No API key, image generator or service is needed for the demonstration. For actual production choose the existing timeline/approved tools (After Effects, Adobe Animate, Remotion or browser) that preserve the separate art/map/VO layers. This is not a mandatory renderer lock.
 
Copy the starter to a fresh folder:
```sh
python scripts/new_film.py my-film --title "My film" --project "My history channel"
cd my-film
python tools/check.py
python -m http.server 8000
```
Open http://localhost:8000 in Chrome or Edge. The example has two basic shots demonstrating a registered map and a restrained character reaction, not finished reference-quality art. Replace the placeholder art with approved original drawings. A sample physical map is included; it is not historical political geography.
 
Use `--blank` for a clean project (a blank cue, cast and shot file), and read references/shots.md and references/maps.md before authoring. No network or credits are used by the copy script; existing directories are refused. The browser exposes renderOut(t) for deterministic single-frame inspection; it does not produce a final MP4 automatically. For final rendering use your normal editor pipeline or screenshot/FFmpeg export after confirming renderer and sound. Do not mark a film complete just because the preview plays.
 
Project layout:
- film.json: title, channel, resolution, FPS, duration, stage.
- script.txt / sources.md: approved words and facts/asset licenses.
- cue_sheet.csv: voice cue and word times; verify against approved VO.
- cast.js: asset identifiers and independent model pose IDs.
- map_data.js: real geography SVG, map-space anchors.
- shots.js: shot start/end, map/camera or scene/actor schedule.
- sets/: reusable scene declarations; art/: separate approved assets.
- engine/player.js: demo renderOut(t); index.html: preview player.
- tools/check.py: manifest integrity, overlaps/gaps, cue and file existence checks.
- sound.json: cue-to-stem timing plan (not a sound mix).
 
Never include voice API keys or secrets in the package or film folder. Use existing authorized assets and only spend paid generation credits on the requested scope. On long films checkpoint each validated chapter before extending instead of starting over.

Edit canonical JSON manifests (`film.json`, `cast.json`, `map_data.json`, `shots.json`), then run `python tools/sync.py` and `python tools/check.py`. This keeps browser globals and source manifest consistent.

`node tools/check-render.js` tests deterministic draw commands in the original sample without opening a browser. It is a sample regression check, not a universal film validator. See template-validation.md for tested scope.
