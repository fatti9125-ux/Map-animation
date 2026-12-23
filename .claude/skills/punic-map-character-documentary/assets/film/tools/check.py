#!/usr/bin/env python3
"""Structural checks only. Does not validate visual quality, historical borders or sound sync."""
import json,csv,sys,math
from pathlib import Path
p=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1]
errors=[]
def check(x,msg):
 if not x:errors.append(msg)
def load(n):return json.loads((p/n).read_text())
f=load('film.json');s=load('shots.json');cs=load('cast.json');m=load('map_data.json')
for n,glob,d in [('film_config.js','FILM',f),('cast.js','CAST',cs),('shots.js','SHOTS',s),('map_data.js','MAP_DATA',m)]:
 try:
  raw=(p/n).read_text().strip()
  check(raw.startswith('window.'+glob+' = '),n+' missing global')
  actual=json.loads(raw.split('=',1)[1].rstrip(';').strip())
  check(actual==d,n+' and JSON differ')
 except Exception as e:errors.append(str(e))
check(f['fps']>0 and f['width']>0 and f['height']>0,'Invalid dimensions or fps')
def asset(value):
 check(isinstance(value,str) and not value.startswith('/') and '..' not in Path(value).parts and (p/value).is_file(),'Missing or unsafe local asset: '+str(value))
asset(m['base']);check(m['width']>0 and m['height']>0,'Invalid map extent')
for n,xy in m['pins'].items():
 check(len(xy)==2 and 0<=xy[0]<=m['width'] and 0<=xy[1]<=m['height'],f'Pin {n} outside asset')
with (p/'cue_sheet.csv').open(newline='') as q:
 cuelist=list(csv.DictReader(q))
cues={a['cue_id']:a for a in cuelist}
check(len(cues)==len(cuelist),'Duplicate cue ID')
script=(p/'script.txt').read_text().lower()
for a in cuelist:
 check(bool(a['phrase']) and a['phrase'].lower() in script,'Phrase absent from script: '+a['cue_id'])
 check(float(a['start'])<=float(a['end']),'Cue time reversed: '+a['cue_id'])
for n,c in cs.items():
 asset(c['neutral'])
 if c.get('reaction'):asset(c['reaction'])
last=0.;ids=set()
for sh in s:
 id=sh['id']; check(id not in ids,'Duplicate shot ID '+id);ids.add(id)
 check(abs(float(sh['start'])-last)<1e-6,'Gap/overlap before '+id)
 check(sh['end']>sh['start'],'Non-positive shot duration '+id);last=sh['end']
 check(sh['cue'] in cues,'Cue absent: '+id)
 if sh['type']=='map':
  v=sh['view'];check(v['focus'] in m['pins'],'Unknown map focus '+id)
  check(v['scale_start']>0 and v['scale_end']>0,'Nonpositive map scale')
  for n in sh['pins']:check(n in m['pins'],'Unknown pin '+n)
 elif sh['type']=='actors':
  asset(sh['set'])
  for a in sh['actors']:
   check(a['id'] in cs,'Unknown actor '+a['id'])
   check(a['scale']>0,'Nonpositive actor scale')
   if 'reaction_at' in a:check(sh['start']<=a['reaction_at']<sh['end'],'Reaction outside shot '+id)
 else:errors.append('Unsupported shot type: '+str(sh['type']))
check(abs(last-f['duration'])<1e-6,'Film duration differs from shots')
if errors:
 print('\n'.join('ERROR: '+x for x in errors));raise SystemExit(1)
print(f'PASS: {len(s)} shots, {len(cs)} actors, {len(cues)} cues. Visual, geography and audio QA still required.')
