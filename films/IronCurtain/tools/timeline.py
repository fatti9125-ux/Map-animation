"""Takes in voice/ -> audio/voice.wav, data/timeline.js and data/timeline.json: when every line and every word is spoken, and how open each speaker's mouth is.

  python3 tools/timeline.py              build it. If faster-whisper is installed, words are timed by listening and every take is checked against the script
  python3 tools/timeline.py --no-listen  quicker: word times are estimated from their length
  python3 tools/timeline.py --words      also print every word with its time

Run it again after any change to script.txt or to a recording. Shots in shots.js follow by themselves, because they are pinned to words."""
import difflib, hashlib, json, os, re, subprocess, sys, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from film import P, SR, audio, film, load, save, script, script_sha, tool
import numpy as np

FILM, FPS, TAKES, LINES = film(), 30, load("voice/takes.json", {}), script()
T = {"lead": .8, "gap": .4, "turn": .5, "tail": 2.4, **FILM.get("timing", {})}   # seconds: before the first word, between paragraphs, when the speaker changes, after the last word
lost = [l["n"] for l in LINES if l["key"] not in TAKES or not os.path.exists(P("voice", TAKES[l["key"]]["file"]))]
if lost:
    sys.exit(f"No take for line(s) {', '.join(map(str, lost))}. Run: python3 tools/voice.py standin")
NUM = {w: str(n) for n, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split())} | {w: str(n * 10) for n, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split(), 2)}
bare = lambda w: re.sub(r"[^a-z0-9à-￿]", "", w.lower().replace("’", "").replace("'", ""))
norm = lambda w: NUM.get(bare(w), bare(w))   # speech recognition writes "40" for "forty"


def number(words):   # "ten sixty-six" -> 1066, "two thousand five hundred" -> 2500, "3,000" -> 3000; None if it is not a number
    out, big, cur, tens = [], 0, 0, False
    for w in re.findall(r"[a-z]+|[\d,]+", " ".join(words).lower()):
        if w in ("hundred", "thousand") and cur:
            big, cur = (big, cur * 100) if w == "hundred" else (big + cur * 1000, 0); tens = False
        elif w[0].isdigit() or w in NUM:
            v = int(NUM.get(w, w).replace(",", "") or 0)
            if cur and not (tens and v < 10 or cur % 100 == 0 and v < 100): out.append(big + cur); big = cur = 0   # a year is said in two halves
            cur += v; tens = v in range(20, 100, 10)
        elif w != "and": return None
    return "".join(map(str, out + [big + cur])) if big + cur else None


def same(a, b):   # heard right, only written in another way: "An arrow" / "a narrow", "ten sixty-six" / "1066"
    return "".join(map(bare, a)) == "".join(map(bare, b)) or (number(a) is not None and number(a) == number(b))


def frames(x, w=.02):
    n = int(w * SR); m = max(1, len(x) // n); x = np.pad(x, (0, max(0, n - len(x))))
    return np.sqrt((x[:m * n].reshape(m, n) ** 2).mean(1) + 1e-12)


def loud(x):   # level of the voiced parts only
    r = frames(x); return float(np.sqrt((r[r > r.max() * .12] ** 2).mean()))


def even(x, ref):   # a shout is held near the narrator's level (3:1 above it, smoothed), and no peak is cut off square
    n = int(.01 * SR); y = np.pad(x, (0, (-len(x)) % n)); r = np.sqrt((y.reshape(-1, n) ** 2).mean(1) + 1e-12); r = np.sqrt(np.convolve(np.pad(r ** 2, 4, "edge"), np.ones(9) / 9, "valid"))
    g = np.minimum(1, (r / (ref * 1.2)) ** (1 / 3 - 1)); k = np.hanning(15)[1:-1]; g = np.convolve(np.pad(g, 6, "edge"), k / k.sum(), "valid")
    y = x * np.interp(np.arange(len(x)), (np.arange(len(g)) + .5) * n, g).astype(np.float32); y = y * ref / loud(y); m = np.abs(y)
    return np.where(m > .75, np.sign(y) * (.75 + .17 * np.tanh((m - .75) / .17)), y).astype(np.float32)


# ---------- listening: word times from speech recognition, remembered per recording
listen, heard, model, wrong = "--no-listen" not in sys.argv, load("voice/words.json", {}), None, []
if listen:
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        listen = False
        print("faster-whisper is not installed, so word times are estimated and the takes are not checked by ear (references/setup.md)")


def hear(path, text):
    global model
    with open(path, "rb") as f:
        k = hashlib.sha1(f.read() + text.encode()).hexdigest()[:16]
    if k not in heard:
        if model is None:
            en = FILM.get("language", "en") == "en"
            model = WhisperModel(os.environ.get("WHISPER_MODEL", "small.en" if en else "small"), device="cpu", compute_type="int8")
        raw = subprocess.run([tool("ffmpeg"), "-v", "error", "-i", path, "-af", "apad=pad_dur=0.3", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.float32); end = len(x) / 16000 - .3
        h = [(w.word.strip(), w.start, min(end, w.end)) for s in model.transcribe(x, language=FILM.get("language", "en"), beam_size=5, word_timestamps=True)[0] for w in s.words]
        W = text.split(); t, bad = [None] * len(W), []
        for tag, a, b, c, d in difflib.SequenceMatcher(None, [norm(w) for w in W], [norm(q[0]) for q in h], autojunk=False).get_opcodes():
            if tag == "equal":
                for i in range(b - a): t[a + i] = [h[c + i][1], h[c + i][2]]
                continue
            bad.append([" ".join(W[a:b]), " ".join(q[0] for q in h[c:d])])
            if b > a:
                s = h[c][1] if d > c else (h[c - 1][2] if c else 0); e = h[d - 1][2] if d > c else (h[c][1] if c < len(h) else end)
                for i in range(b - a): t[a + i] = [s + (e - s) * i / (b - a), s + (e - s) * (i + 1) / (b - a)]
        heard[k] = {"t": [[round(float(a), 3), round(float(b), 3)] for a, b in t], "bad": bad}
        save("voice/words.json", heard)
    return heard[k]


def guess(words, d):   # no listening: longer words take longer, and commas and full stops leave a breath
    w = [len(q) + 2 + (3 if q[-1] in ",;:" else 6 if q[-1] in ".!?…" else 0) for q in words]; w[-1] = len(words[-1]) + 2; c = np.cumsum([0] + w) * d / sum(w)
    return [[float(c[i]), float(c[i] + (len(q) + 2) * d / sum(w))] for i, q in enumerate(words)]


rng = np.random.default_rng(7); n = int(.3 * SR); room = rng.standard_normal(n).astype(np.float32) * np.exp(-np.arange(n) / (.055 * SR)); room[:int(.011 * SR)] = 0; room = np.convolve(room, np.ones(9) / 9, "same"); room /= np.sqrt((room ** 2).sum())
REF, pos, out, L, W, prev = 10 ** (-20 / 20), T["lead"], [], [], [], None
for l in LINES:
    tk = TAKES[l["key"]]; path = P("voice", tk["file"]); x = audio(path, af="highpass=f=70"); r = frames(x); silent = tk["source"] == "silence" or r.max() < 1e-4
    a, b = 0, len(x)
    if not silent:   # trim the silence, and if the take stops right on its last sound give it a longer fade
        on = np.where(r > r.max() * .035)[0]; a = max(0, int((on[0] * .02 - .04) * SR)); b = min(len(x), int((on[-1] * .02 + .14) * SR)); hard = r[-3:].max() > r.max() * .06 and b >= len(x) - SR // 50
        words = hear(path, l["text"]) if listen else None; x = x[a:b]; k, q = int(.015 * SR), int((.075 if hard else .03) * SR); x[:k] *= np.linspace(0, 1, k); x[-q:] *= np.cos(np.linspace(0, np.pi / 2, q)); x = x * REF / loud(x)
        if l["who"] != "NARRATOR": x = even(x, REF)
        odd = [x for x in (words or {}).get("bad", []) if not same(x[0].split(), x[1].split())]
        if odd: wrong.append((l["n"], l["who"], tk["source"], odd))
    else: words = None
    if L: pos += (T["turn"] if l["who"] != prev else T["gap"])
    pos += l["pause"]; prev = l["who"]; d = len(x) / SR; ws = l["text"].split(); wt = [[s - a / SR, e - a / SR] for s, e in words["t"]] if words else guess(ws, d); last = 0
    for q, (s, e) in zip(ws, wt):
        s = min(d, max(last, s, 0)); e = min(d, max(e, s + .03)); last = s; W.append({"w": q, "t0": round(pos + s, 3), "t1": round(pos + e, 3), "l": l["n"]})
    row = {"n": l["n"], "who": l["who"], "text": l["text"], "t0": round(pos, 3), "t1": round(pos + d, 3), "source": tk["source"]}
    if l["who"] != "NARRATOR":
        m = SR // FPS; e = np.sqrt((x[:len(x) // m * m].reshape(-1, m) ** 2).mean(1)); e = np.clip((e / (np.percentile(e, 95) + 1e-9) - .08) * 1.1, 0, 1) if not silent else .5 + .5 * np.sin(np.arange(len(x) // m) * .9); row["env"] = [round(float(v), 2) for v in np.convolve(e, [.2, .6, .2], "same")]
        y = np.pad(x, (0, n)); y[:len(x) + n - 1] += .16 * np.convolve(x, room).astype(np.float32) if len(x) < SR // 2 else .16 * np.fft.irfft(np.fft.rfft(x, len(x) + n) * np.fft.rfft(room, len(x) + n), len(x) + n)[:len(x) + n - 1].astype(np.float32); x = y
    L.append(row); out.append((pos, x)); pos += d
dur = round((pos + T["tail"]) * 60) / 60; v = np.zeros(int(dur * SR) + 2 * SR, np.float32)
for t, x in out:
    i = int(round(t * SR)); v[i:i + len(x)] += x
v = v[:int(round(dur * SR))]; os.makedirs(P("audio"), exist_ok=True)
with wave.open(P("audio", "voice.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v, -1, 1) * 32767).astype("<i2").tobytes())
stand = sum(q["source"] in ("standin", "silence") for q in L)
TL = {"dur": dur, "script_sha256": script_sha(), "standin": stand, "timed_by": "listening" if listen else "estimate", "lines": L, "words": W}
save("data/timeline.json", TL)
with open(P("data", "timeline.js"), "w", encoding="utf-8") as f:
    f.write("window.TIMING=" + json.dumps(TL, ensure_ascii=False) + ";\n")
print(f"film length {int(dur // 60)}:{dur % 60:04.1f} ({dur:.2f} s), {len(L)} lines, {len(W)} words timed by {TL['timed_by']}" + (f", {stand} line(s) still a stand-in voice" if stand else ""))
for q in L:
    print(f"  {q['t0']:7.2f} - {q['t1']:7.2f}  {q['who']:10} {q['text'][:84]}" + ("   <- long: plan a cut inside it" if q["t1"] - q["t0"] > 9 else ""))
if "--words" in sys.argv:
    print("\n".join(f"{q['t0']:8.2f}  {q['w']}" for q in W))
for n_, who, src, bad in wrong:
    print(f"LISTEN to line {n_} ({who}, {src}): " + "; ".join(f'script "{a}" heard as "{b}"' for a, b in bad))
