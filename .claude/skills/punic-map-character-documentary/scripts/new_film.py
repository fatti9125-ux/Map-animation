#!/usr/bin/env python3
"""Copy the local 2D film template without overwriting existing work."""
import argparse, json, shutil, re, csv
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument('directory',type=Path)
p.add_argument('--title',required=True)
p.add_argument('--project',required=True)
p.add_argument('--blank',action='store_true')
a=p.parse_args()
dst=a.directory.resolve()
if dst.exists():p.error(f'Already exists; use a new folder: {dst}')
src=Path(__file__).resolve().parents[1]/'assets'/'film'
shutil.copytree(src,dst)
info=json.loads((dst/'film.json').read_text())
info.update(title=a.title,project=a.project,name=dst.name)
if a.blank:
 info.update(duration=0,status='blank project; author and validate scenes before preview')
 for name,js,value in [('cast','CAST',{}),('shots','SHOTS',[])]:
  (dst/(name+'.json')).write_text(json.dumps(value,indent=2)+'\n')
  (dst/(name+'.js')).write_text('window.'+js+' = '+json.dumps(value)+';\n')
 (dst/'script.txt').write_text('')
 (dst/'sources.md').write_text('# Source and rights ledger\n')
 (dst/'cue_sheet.csv').write_text('cue_id,phrase,speaker,start,end,status\n')
 (dst/'sound.json').write_text('{"voice":null,"effects":[],"music":null}\n')
(dst/'film.json').write_text(json.dumps(info,indent=2)+'\n')
(dst/'film_config.js').write_text('window.FILM = '+json.dumps(info)+';\n')
print(f'Created {dst}. Structural check: python tools/check.py <film directory> or run it inside the film.')
