#!/usr/bin/env python3
"""Start a new film: copies the film template into a folder of its own.

  python3 new_film.py <folder> --title "The man on the bridge" --project "My Channel" [--blank]

<folder>   where the film goes, e.g. ~/films/Bridge1066. It must not exist yet. Films kept side by side can be compared with each other.
--project  the channel or client. Only films of the same project are compared by the originality check.
--blank    leave the sample film's script, shots and sound out. (Without it you get the sample to look at and replace.)"""
import argparse, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument("folder"); a.add_argument("--title", required=True); a.add_argument("--project", required=True); a.add_argument("--blank", action="store_true")
o = a.parse_args(); dst = os.path.abspath(os.path.expanduser(o.folder))
if os.path.exists(dst) and os.listdir(dst):
    sys.exit(f"{dst} already exists and is not empty. Choose another folder; nothing was changed.")
shutil.copytree(os.path.join(HERE, "assets", "film"), dst, dirs_exist_ok=True, ignore=shutil.ignore_patterns("node_modules", "__pycache__", ".DS_Store"))
for d in ("audio/src", "voice", "data", "check"):
    os.makedirs(os.path.join(dst, d), exist_ok=True)
f = os.path.join(dst, "film.json")
with open(f, encoding="utf-8") as h:
    film = json.load(h)
film.update(name=re.sub(r"[^A-Za-z0-9_-]+", "_", os.path.basename(dst)), title=o.title, project=o.project)
w = lambda name, text: open(os.path.join(dst, name), "w", encoding="utf-8").write(text)
if o.blank:
    film["voices"] = {"NARRATOR": film["voices"]["NARRATOR"]}
    w("script.txt", f"# {o.title}\n# One paragraph = one recording.  NARRATOR: text   |   NAME [tone]: spoken line   |   [pause 1.0]\n\nNARRATOR: \n")
    w("sources.md", "# Where every fact comes from\n\nOne line per claim: what the script says -> source (author, title, page or address) -> how sure we are.\n\n")
    w("sound.json", '{\n "beds": [\n  ["wind", "start", "end", -33]\n ],\n "hits": [],\n "music": []\n}\n')
    w("shots.js", """// THE FILM, shot by shot. Each shot starts on a spoken word (at) and runs until the next one starts.
// Order inside a shot: stage (set + light) -> camera -> people -> air -> draw -> lettering.   t = film time, u = seconds into the shot, k = 0..1 through it
(() => {
const { T, PI, clamp, lerp, ss, io, hash } = E, { pose } = PUP, { at, after, since, stage, draw, camera, crowd, actor, hide, talk, speaking, st, scatter, rows, ring, shift, trail, burst, smokeFrom, missiles, arrow, torches, tag, label, who, measure, circle, route, split, insert, veil, shake, shot } = FX;
const ease = k => ss(-.15, 1.15, k);   // a camera move that is already going when the shot begins

shot('Opening', 0, (t, u, k) => { stage('field', 'late'); camera([-24, 5, 26, 6, 3, -20], [-18, 4.6, 24, 8, 3, -20], 42, ease(k)); draw(); });
})();
""")
with open(f, "w", encoding="utf-8") as h:
    json.dump(film, h, ensure_ascii=False, indent=1); h.write("\n")
print(f"""film folder: {dst}
next, inside it:
  npm install                       once per film (a small helper that drives the browser)
  python3 tools/doctor.py           is everything there?""")
