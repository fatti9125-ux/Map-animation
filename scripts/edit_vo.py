"""Cut spoken passages out of a voice-over and shift the word timestamps to match.

usage: python3 scripts/edit_vo.py data/vo/NAME.json data/vo/NAME.mp3 data/vo/NAME_edit
Cuts are given as (first words of the passage to remove, first words of the passage that resumes).
Writes NAME_edit.wav and NAME_edit.json (same format as transcribe.py output).
"""
import json
import subprocess
import sys

import numpy as np

src_json, src_audio, out = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.load(open(src_json))
words = d["words"]
norm = lambda s: "".join(c for c in s.lower() if c.isalnum())

CUTS = [
    ("This is the night archive", "65 years ago"),
    ("Act 2", "Ships were banned"),
    ("Act 3", "Which brings us back"),
    ("Act 4", "But the sea had already"),
    ("Act five", "In October 2001"),
    ("That's the file", None),
]
GAP = 0.45  # pause kept at each cut (s)


def find(phrase, after=0.0):
    toks = [norm(x) for x in phrase.split()]
    for i, w in enumerate(words):
        if w[0] < after:
            continue
        if all(i + j < len(words) and norm(words[i + j][2]) == toks[j] for j in range(len(toks))):
            return i
    raise SystemExit(f"phrase not found: {phrase}")


SR = 44100
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src_audio, "-f", "s16le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
total = len(audio) / SR

ranges = []  # removed [a, b) in source seconds
for a_phrase, b_phrase in CUTS:
    i = find(a_phrase)
    prev_end = words[i - 1][1] if i > 0 else 0.0
    a = prev_end + 0.12
    if b_phrase is None:
        b = total
    else:
        j = find(b_phrase, words[i][0])
        b = max(a, words[j][0] - GAP + 0.12)
    ranges.append((a, b))
    print(f"cut {a:7.2f} -> {b:7.2f}  ({b - a:4.1f}s)  '{a_phrase}'")


def keep(t):
    return not any(a <= t < b for a, b in ranges)


def shift(t):
    return t - sum(min(b, t) - a for a, b in ranges if t > a)


pieces, last = [], 0.0
for a, b in ranges:
    pieces.append(audio[int(last * SR):int(a * SR)])
    last = b
pieces.append(audio[int(last * SR):])
fade = int(0.015 * SR)
for p in pieces:
    if len(p) > 2 * fade:
        p[:fade] *= np.linspace(0, 1, fade); p[-fade:] *= np.linspace(1, 0, fade)
edited = np.concatenate(pieces)
pcm16 = (np.clip(edited, -1, 1) * 32767).astype(np.int16)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ac", "1", "-ar", str(SR), "-i", "-", out + ".wav"], input=pcm16.tobytes(), check=True)

new_words = [[round(shift(s), 2), round(shift(e), 2), w] for s, e, w in words if keep(s)]
new_segs = [[round(shift(s), 2), round(shift(e), 2), x] for s, e, x in d["segments"] if keep(s)]
json.dump({"words": new_words, "segments": new_segs, "duration": len(edited) / SR, "cuts": ranges}, open(out + ".json", "w"))
print(f"edited duration {len(edited) / SR:.2f}s (was {total:.2f}s), words {len(new_words)}")
