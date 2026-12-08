"""Build a shorter voice-over by splicing whole sentences out of an (edited) VO, shifting word timestamps.

usage: python3 scripts/splice_vo.py data/vo/voz_edit.json data/vo/voz_edit.wav data/vo/voz_short 0,1,7,8,...
The list is sentence indices (sentences = words up to . ? !). Writes OUT.wav + OUT.json.
"""
import json
import subprocess
import sys

import numpy as np

src_json, src_audio, out, idx = sys.argv[1], sys.argv[2], sys.argv[3], [int(x) for x in sys.argv[4].split(',')]
PRE, POST, GAP, SR = 0.06, 0.2, 0.22, 44100
words = json.load(open(src_json))['words']
sents, cur = [], []
for w in words:
    cur.append(w)
    if w[2].strip().endswith(('.', '?', '!')):
        sents.append(cur); cur = []
if cur: sents.append(cur)
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', src_audio, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
pieces, new_words, t = [np.zeros(int(0.25 * SR), np.float32)], [], 0.25
fade = int(0.02 * SR)
for i in idx:
    s = sents[i]; a = max(0, s[0][0] - PRE); b = min(len(audio) / SR, s[-1][1] + POST)
    seg = audio[int(a * SR):int(b * SR)].copy(); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    for ws, we, w in s: new_words.append([round(ws - a + t, 2), round(we - a + t, 2), w])
    pieces += [seg, np.zeros(int(GAP * SR), np.float32)]; t += len(seg) / SR + GAP
    print(f'{i:3d} -> {t:6.2f}  {" ".join(x[2].strip() for x in s)[:80]}')
pieces.append(np.zeros(int(0.8 * SR), np.float32))
edited = np.concatenate(pieces)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-', out + '.wav'],
               input=(np.clip(edited, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
json.dump({'words': new_words, 'segments': [], 'duration': round(len(edited) / SR, 2)}, open(out + '.json', 'w'))
print('duration', round(len(edited) / SR, 2))
