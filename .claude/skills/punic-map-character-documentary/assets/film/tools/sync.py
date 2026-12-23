"""Refresh the browser globals after editing the canonical JSON files."""
from pathlib import Path
import json
p=Path(__file__).resolve().parents[1]
for fn,glob,out in [('film','FILM','film_config'),('cast','CAST','cast'),('shots','SHOTS','shots'),('map_data','MAP_DATA','map_data')]:
 data=json.loads((p/(fn+'.json')).read_text())
 (p/(out+'.js')).write_text('window.'+glob+' = '+json.dumps(data,indent=2)+';\n')
print('Synced browser data from JSON.')
