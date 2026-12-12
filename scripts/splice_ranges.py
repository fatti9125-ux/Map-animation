"""Cut a short voice-over out of an episode VO by time ranges (episode seconds), keeping a map back to episode time.

usage: python3 scripts/splice_ranges.py VO.json VO.wav OUT 263.2-275.2,279.2-307.3 [hold]
VO.json is a transcribe.py output ({"words": [[start, end, word], ...]}). Each range is snapped to the words inside it
(start of its first word - PRE, end of its last word + POST); ranges are joined with GAP seconds of silence and the
file ends with `hold` seconds (default 1.2) of silence. Writes OUT.wav and OUT.json:
  {"words": [[t0, t1, word]...] (short time), "pieces": [[shortStart, epStart, epEnd], ...], "duration": d}
A scene file maps short time t in piece i to episode time epStart + (t - shortStart).
"""
import json
import subprocess
import sys

import numpy as np

src_json, src_audio, out = sys.argv[1], sys.argv[2], sys.argv[3]
ranges = [tuple(float(x) for x in r.split('-')) for r in sys.argv[4].split(',')]
hold = float(sys.argv[5]) if len(sys.argv) > 5 else 1.2
PRE, POST, GAP, LEAD, SR = 0.06, 0.22, 0.3, 0.15, 44100
words = json.load(open(src_json))['words']
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', src_audio, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
fade = int(0.02 * SR)
pieces, out_words, parts, t = [], [], [np.zeros(int(LEAD * SR), np.float32)], LEAD
for i, (r0, r1) in enumerate(ranges):
    ws = [w for w in words if w[0] >= r0 - 0.05 and w[1] <= r1 + 0.05]
    if not ws:
        sys.exit(f'no words in range {r0}-{r1}')
    a, b = max(0.0, ws[0][0] - PRE), min(len(audio) / SR, ws[-1][1] + POST)
    seg = audio[int(a * SR):int(b * SR)].copy()
    seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    pieces.append([round(t, 3), round(a, 3), round(b, 3)])
    out_words += [[round(w0 - a + t, 3), round(w1 - a + t, 3), w] for w0, w1, w in ws]
    parts.append(seg); t += len(seg) / SR
    print(f'{a:7.2f}-{b:7.2f} -> {pieces[-1][0]:6.2f}  {" ".join(w[2] for w in ws)[:90]}')
    if i < len(ranges) - 1:
        parts.append(np.zeros(int(GAP * SR), np.float32)); t += GAP
parts.append(np.zeros(int(hold * SR), np.float32)); t += hold
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-i', '-', out + '.wav'],
               input=(np.clip(np.concatenate(parts), -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
json.dump({'words': out_words, 'pieces': pieces, 'duration': round(t, 2)}, open(out + '.json', 'w'))
print('duration', round(t, 2))
