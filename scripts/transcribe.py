"""Transcribe a voice-over with word-level timestamps (faster-whisper, CPU).

usage: python3 scripts/transcribe.py VO.mp3 data/vo/NAME.json [model]
writes {"words": [[start, end, "word"], ...], "segments": [[start, end, "text"], ...]}
Model weights download from huggingface.co (must be allowed in the environment).
"""
import json
import subprocess
import sys

import numpy as np

from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
name = sys.argv[3] if len(sys.argv) > 3 else "small.en"
model = WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=4)
# decode with ffmpeg (avoids PyAV version issues) -> 16 kHz mono float32
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
segs, info = model.transcribe(audio, word_timestamps=True, vad_filter=False, beam_size=5)
words, segments = [], []
for s in segs:
    segments.append([round(s.start, 2), round(s.end, 2), s.text.strip()])
    for w in s.words or []:
        words.append([round(w.start, 2), round(w.end, 2), w.word.strip()])
    print(f"[{s.start:7.2f} -> {s.end:7.2f}] {s.text.strip()}", flush=True)
json.dump({"words": words, "segments": segments, "duration": info.duration}, open(out, "w"))
print("words:", len(words))
