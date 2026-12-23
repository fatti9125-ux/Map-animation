"""Voice + sound.json -> audio/mix.wav (48 kHz stereo, -14 LUFS, true peak under -1.5 dB), with every sound ducked under the voice.

  python3 tools/mix.py            build the mix
  python3 tools/mix.py sounds     list the built-in sounds (all made from numbers here, so they need no licence)
  python3 tools/mix.py hear wind  write one built-in sound to audio/hear_wind.wav, to listen to it

sound.json:  "beds":  [["wind", from, to, level], ...]            a sound that lies under a stretch
             "hits":  [["drum", when, level], ...]                one sound on one moment
             "music": [{"file": "audio/src/x.mp3", "from": .., "to": .., "level": -27, "skip": 0}]
Times: seconds, or words from the script ("a rider comes"), or "#Shot name". Add > for the end ("#Shot name>"), and +0.4 or -0.2 to shift.
Levels are dB: beds about -34 to -27, hits -28 to -21, music -30 to -25. A name that is not built in is a file: "door" = audio/src/door.mp3 (or wav, m4a, ogg)."""
import json, math, os, re, subprocess, sys, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from film import P, SR, audio, load, save, script_sha, tool
import numpy as np

RNG, db = np.random.default_rng(52), lambda x: 10 ** (x / 20)


def band(x, lo=0, hi=0, o=2):   # a smooth band-pass without phase shift
    n = 1 << int(np.ceil(np.log2(len(x)))); f = np.fft.rfftfreq(n, 1 / SR); g = np.ones(len(f))
    with np.errstate(divide="ignore", over="ignore"):
        if lo: g /= np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** (2 * o))
        if hi: g /= np.sqrt(1 + (f / hi) ** (2 * o))
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (g if x.ndim == 1 else g[:, None]), n, axis=0)[:len(x)]


def conv(a, b): n = 1 << int(np.ceil(np.log2(len(a) + len(b)))); return np.fft.irfft(np.fft.rfft(a, n) * np.fft.rfft(b, n), n)[:len(a)]


tm = lambda s: np.arange(int(s * SR)) / SR
noise = lambda s, ch=2: RNG.standard_normal((int(s * SR), ch) if ch > 1 else int(s * SR))
slow = lambda s, hz: np.interp(tm(s), np.arange(int(s * hz) + 3) / hz, RNG.standard_normal(int(s * hz) + 3))   # a slowly wandering line
two = lambda x, w=.3: np.stack([x, np.roll(x, int(.011 * SR)) * (1 - w) + x * w], 1)
REV = noise(1.6) * np.exp(-tm(1.6) / .38)[:, None]; REV /= np.sqrt((REV ** 2).sum(0))
far = lambda x, dry=.25: np.stack([dry * x + conv(x, REV[:, c]) for c in (0, 1)], 1)


def grains(sec, rate, make):   # many small sounds scattered in time and across the stereo picture
    M = int(sec * SR); o = np.zeros((M, 2))
    for _ in range(int(sec * rate)):
        q = make(); s = int(RNG.uniform(0, max(1, M - len(q)))); q = q[:M - s]; p = RNG.uniform(.15, .85); o[s:s + len(q), 0] += q * (1 - p); o[s:s + len(q), 1] += q * p
    return o


def voices(sec, n, together):   # a far crowd: rough voices on open vowels, heard across open ground
    def one():
        L = int(RNG.uniform(.7, 1.6) * SR * (1.4 if together else 1)); q = np.linspace(0, 1, L); f = RNG.uniform(120, 250) * (1 + .22 * np.sin(np.pi * np.minimum(1, q * 1.5)) - .18 * q); g = 2 * ((np.cumsum(f) / SR) % 1) - 1 + .35 * RNG.standard_normal(L); a, b, c = RNG.uniform(560, 820), RNG.uniform(980, 1350), RNG.uniform(2200, 2700)
        return (band(g, a * .85, a * 1.15) + .55 * band(g, b * .9, b * 1.1) + .16 * band(g, c * .92, c * 1.08)) * np.sin(np.pi * q ** .6) ** 1.2 * RNG.uniform(.3, 1)
    if not together: o = grains(sec, n / sec, one)
    else:
        o = np.zeros((int(sec * SR), 2))
        for _ in range(n):
            q = one(); s = int(max(0, RNG.normal(.32, .22)) * SR); q = q[:len(o) - s]; p = RNG.uniform(.15, .85); o[s:s + len(q), 0] += q * (1 - p); o[s:s + len(q), 1] += q * p
    return band(.25 * o + np.stack([conv(o[:, c], REV[:, c]) for c in (0, 1)], 1), 140, 2600)


def steps(sec, bpm, n, body, spread):   # feet or hooves: soft thuds round a shared beat
    def thud(): L = int(.16 * SR); q = np.arange(L) / SR; return (np.sin(2 * np.pi * body * q * np.exp(-q * 6)) * np.exp(-q * 34) + .5 * band(RNG.standard_normal(L), 300, 2600) * np.exp(-q * 60)) * RNG.uniform(.4, 1)
    M = int(sec * SR); o = np.zeros((M, 2)); beat = 60 / bpm
    for i in range(int(sec / beat)):
        for _ in range(n):
            q = thud(); s = int((i * beat + max(0, RNG.normal(.02, spread))) * SR); q = q[:max(0, M - s)]; p = RNG.uniform(.2, .8); o[s:s + len(q), 0] += q * (1 - p); o[s:s + len(q), 1] += q * p
    return o


def ring(f, sec, parts, decay): q = tm(sec); return sum(np.sin(2 * np.pi * f * k * q + k) * a * np.exp(-q * decay * d) for k, a, d in parts)


def clink(): return ring(RNG.uniform(1500, 3300), .5, [(1, 1, 1), (1.51, .7, 1.3), (2.27, .6, 1.8), (3.13, .35, 2.4)], RNG.uniform(9, 16)) * RNG.uniform(.2, 1)
def horn():
    q = tm(2.6); f = 147 * (1 - .09 * np.exp(-q / .09)) * (1 + .5 * (q > 1.05) * (1 - np.exp(-(q - 1.05).clip(0) / .03))) * (1 + .006 * np.sin(2 * np.pi * 5.2 * q)); ph = 2 * np.pi * np.cumsum(f) / SR; e = np.clip(q / .12, 0, 1) * np.clip((2.6 - q) / .5, 0, 1); x = sum(np.sin(k * ph) * k ** -.7 * np.exp(-k * (1.25 - .85 * e) * .22) for k in range(1, 22)); return far(np.tanh(1.6 * x * e), .4)
def crackle(): L = int(RNG.uniform(.004, .03) * SR); return band(RNG.standard_normal(L + 64), 900, 7000)[:L] * np.exp(-np.arange(L) / L * 5) * RNG.uniform(.2, 1) ** 2 * 6
def cricket(): q = tm(.5); f = RNG.uniform(3900, 4700); return np.sin(2 * np.pi * f * q) * (np.sin(2 * np.pi * 26 * q) > .2) * np.sin(np.pi * q / .5) * RNG.uniform(.1, 1)
def bird(): d = RNG.uniform(.12, .4); q = tm(d); f = RNG.uniform(2300, 4300) * (1 + RNG.uniform(-.25, .25) * q / d + .06 * np.sin(2 * np.pi * RNG.uniform(9, 24) * q)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * q / d) ** 2 * RNG.uniform(.1, 1)
def drone(): q = tm(24); return far(sum(np.sin(2 * np.pi * f * q + k) * a * (1 + .5 * slow(24, .3)) for k, (f, a) in enumerate([(55, 1), (55.4, .8), (82.4, .5), (110.3, .4), (164.8, .16), (220.6, .1)])), .4)
def fall(sec, f0, f1, d, n=0): q = tm(sec); return np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-q * 22)) / SR) * np.exp(-q * d) + n * band(RNG.standard_normal(len(q)), 60, 900) * np.exp(-q * d * 1.6)
def whoosh(): q = tm(.8); e = np.sin(np.pi * np.clip(q / .8, 0, 1)) ** 3; return two(band(RNG.standard_normal(len(q)), 300, 1800) * e)
def creak():
    q = tm(1.8); f = 95 + 55 * np.sin(np.pi * q / 1.8) + 9 * slow(1.8, 14); g = (np.cumsum(f) / SR % 1) ** 9; return far(sum(band(g, a * .94, a * 1.06) * w for a, w in ((420, 1), (910, .8), (1730, .5))) * np.sin(np.pi * q / 1.8) ** .5, .5)


BUILTIN = {   # beds: long, they repeat without a seam
    "wind": lambda: sum(band(noise(20), lo, hi) * (1 + .55 * np.stack([slow(20, r), slow(20, r)], 1)) * a for lo, hi, r, a in ((90, 420, .5, 1), (380, 1100, .9, .35))), "fire": lambda: grains(16, 34, crackle) + .5 * band(noise(16), 60, 380) * (1 + .4 * slow(16, 5))[:, None] / 3,
    "crowd": lambda: voices(16, 210, False), "battle": lambda: (lambda c, k, f: c / c.std() * .6 + k / k.std() * .4 + f / f.std() * .5)(voices(20, 260, False), np.stack([conv(x, REV[:, 0]) + .3 * x for x in grains(20, 7, clink).T], 1), steps(20, 150, 14, 80, .12)), "march": lambda: steps(16, 112, 26, 78, .035), "hooves": lambda: steps(12, 330, 5, 105, .05), "gallop": lambda: steps(12, 560, 5, 92, .035),
    "river": lambda: band(noise(16), 260, 2400) * (1 + .25 * slow(16, 6))[:, None], "rain": lambda: band(noise(16), 900, 7500) + grains(16, 90, crackle) * .3, "night": lambda: grains(16, 5, cricket) + .06 * band(noise(16), 90, 500), "birds": lambda: grains(18, 2.4, bird) + .012 * band(noise(18), 300, 3000), "drone": drone,
    # hits: short, one moment each
    "roar": lambda: voices(3.6, 130, True), "horn": horn, "drum": lambda: far(fall(1.6, 130, 48, 4.2, .25), .7), "thud": lambda: far(fall(.9, 90, 42, 8, .5), .9), "heartbeat": lambda: two(np.concatenate([fall(.24, 80, 44, 20), fall(.6, 70, 40, 16) * .7])), "clash": lambda: far(clink() + clink() + .5 * clink(), .8), "whoosh": whoosh, "gate": creak,
    "bell": lambda: far(ring(196, 4, [(1, 1, 1), (2, .7, 1.4), (2.4, .5, 1.6), (3, .4, 2), (4.5, .3, 3)], .9), .6), "thunder": lambda: far(band(RNG.standard_normal(4 * SR), 26, 190) * np.exp(-tm(4) * 1.1) * (1 + .8 * slow(4, 7)), .5), "arrows": lambda: grains(1.4, 30, lambda: band(RNG.standard_normal(int(.18 * SR)), 1200, 5200) * np.sin(np.pi * np.linspace(0, 1, int(.18 * SR))) ** 2 * RNG.uniform(.2, 1)), "paper": lambda: two(band(RNG.standard_normal(int(.5 * SR)), 1500, 8000) * np.clip(slow(.5, 40), 0, 3) * np.sin(np.pi * tm(.5) / .5))}
SRC = {}


def src(name):
    if name not in SRC:
        if name in BUILTIN: SRC[name] = np.asarray(BUILTIN[name](), np.float32)
        else:
            p = P(name) if os.path.exists(P(name)) and os.path.splitext(name)[1] else next((P("audio", "src", name + e) for e in (".wav", ".mp3", ".m4a", ".ogg", ".flac") if os.path.exists(P("audio", "src", name + e))), None)
            if not p: sys.exit(f'sound.json asks for "{name}", which is neither built in nor in audio/src/. Built in: {", ".join(BUILTIN)}')
            SRC[name] = audio(p, 2)
    return SRC[name]


def rms(a, w=.4):   # the loudest w seconds
    n = int(w * SR); m = (a ** 2).mean(1).astype(np.float64); c = np.cumsum(np.r_[0, m]); return math.sqrt(max(1e-12, ((c[n:] - c[:-n]) / n).max() if len(m) > n else m.mean()))


def loop(a, n):   # repeat without a seam
    if len(a) >= n: return a[:n].copy()
    k = min(int(.8 * SR), len(a) // 4); o = np.zeros((n + len(a), 2), np.float32); f = np.sqrt(np.linspace(0, 1, k, dtype=np.float32))[:, None]; b = a.copy(); b[:k] *= f; b[-k:] *= f[::-1]; i = 0
    while i < n: o[i:i + len(b)] += b; i += len(b) - k
    o[:k] = a[:k]; return o[:n]


def measure(a):
    r = subprocess.run([tool("ffmpeg"), "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "ebur128=peak=true", "-f", "null", "-"], input=a.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+|-inf) dBFS", r)[-1])


def main():
    TL, cue = load("data/timeline.json"), load("sound.json", {})
    if not TL: sys.exit("Run python3 tools/timeline.py first")
    if TL["script_sha256"] != script_sha(): sys.exit("script.txt changed after the timeline was built. Run python3 tools/timeline.py first")
    shots = {s["name"].lower(): s for s in load("data/shots.json", [])}; dur = TL["dur"]; N = int(round(dur * SR)); norm = lambda w: re.sub(r"[^a-z0-9à-￿]", "", w.lower().replace("’", "").replace("'", "")); W = [norm(w["w"]) for w in TL["words"]]

    def when(x):
        if isinstance(x, (int, float)): return float(x)
        m = re.fullmatch(r"(.*?)(>)?\s*([+-]\s*\d+(?:\.\d+)?)?", x.strip()); what, end, off = m.group(1).strip(), bool(m.group(2)), float((m.group(3) or "0").replace(" ", ""))
        if what in ("start", "end"): return (0 if what == "start" else dur) + off
        if what.startswith("#"):
            s = shots.get(what[1:].strip().lower())
            if not s: sys.exit(f'sound.json: no shot called "{what[1:]}"' + (". Run node tools/check.js first: it writes the list of shots." if not shots else f". Shots: {', '.join(v['name'] for v in shots.values())}"))
            return s["t1" if end else "t0"] + off
        q = [w for w in map(norm, what.split()) if w]
        for i in range(len(W) - len(q) + 1):
            if q and W[i:i + len(q)] == q: return TL["words"][i + len(q) - 1 if end else i]["t1" if end else "t0"] + off
        sys.exit(f'sound.json: the words "{what}" are not in the script')

    sfx, mus = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32)
    for name, a, b, lv in cue.get("beds", []):
        t0, t1 = max(0, when(a)), min(dur, when(b)); n = int((t1 - t0) * SR)
        if n < SR // 4: print(f'bed "{name}" at {t0:.2f} is only {t1 - t0:.2f} s long: left out'); continue
        x = loop(src(name), n) * db(lv) / rms(src(name)[:20 * SR], 2); k = min(n // 3, int(.5 * SR)); e = np.ones(n, np.float32); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); i = int(t0 * SR); sfx[i:i + n] += (x * e[:, None])[:N - i]
    for name, a, lv in cue.get("hits", []):
        x = src(name)[:4 * SR] * db(lv) / rms(src(name)[:4 * SR]); i = int(max(0, when(a)) * SR); x = x[:max(0, N - i)].copy(); k = min(len(x) // 3, int(.25 * SR)); x[len(x) - k:] *= np.linspace(1, 0, k)[:, None]; sfx[i:i + len(x)] += x
    for m in cue.get("music", []):   # quiet passages of a piece are lifted, so it stays audible under speech
        t0, t1 = max(0, when(m.get("from", "start"))), min(dur, when(m.get("to", "end"))); a = audio(P(m["file"]), 2, m.get("skip", 0), t1 - t0); n = len(a); k = 3 * SR; q = (a ** 2).mean(1); b = np.sqrt(np.array([q[max(0, i - k):i + k].mean() for i in range(0, n, SR // 2)]) + 1e-9); ref = np.median(b); g = db(m.get("level", -27)) / ref * (ref / np.maximum(b, ref * .12)) ** .6
        a *= np.interp(np.arange(n), np.arange(len(g)) * (SR // 2), g)[:, None].astype(np.float32); f1, f2 = min(n // 3, int(1.2 * SR)), min(n // 3, int(2 * SR)); a[:f1] *= np.linspace(0, 1, f1)[:, None]; a[n - f2:] *= (np.linspace(1, 0, f2) ** 1.4)[:, None]; i = int(t0 * SR); mus[i:i + n] += a[:N - i]
        if n < (t1 - t0 - .5) * SR: print(f"music {m['file']} ends {t1 - t0 - n / SR:.1f} s before its stretch does")
    v = audio(P("audio", "voice.wav"), 1); v = np.pad(v, (0, max(0, N - len(v))))[:N]
    on = [(int(l["t0"] * SR), int(l["t1"] * SR)) for l in TL["lines"]]; nar = [r for r, l in zip(on, TL["lines"]) if l["who"] == "NARRATOR"] or on; body = np.concatenate([v[a:b] for a, b in nar]); f = body[:len(body) // 960 * 960].reshape(-1, 960); f = np.sqrt((f ** 2).mean(1)); v = v * db(-20) / max(1e-6, float(np.sqrt((f[f > f.max() * .12] ** 2).mean())))   # the voice level is set by the narrator alone, so a shout cannot push the narrator down
    st = 480; q = np.sqrt(np.convolve((v[:N // st * st].reshape(-1, st) ** 2).mean(1), np.ones(2) / 2, "same")); g = np.zeros(len(q)); s = 0.0
    for i, x in enumerate(q): t = 1.0 if x > .006 else 0.0; s += (t - s) * (.22 if t > s else .022); g[i] = s
    g = np.interp(np.arange(N), np.arange(len(q)) * st, g).astype(np.float32); mus *= (db(2) * (1 - g) + db(-9) * g)[:, None]; sfx *= (db(-.5) * (1 - g) + db(-9) * g)[:, None]; bed, low = mus + sfx, []
    for a, b in on:
        k = np.abs(v[a:b]) > .004
        if k.sum() > SR // 4: low.append((round(10 * math.log10(float((v[a:b][k] ** 2).mean()) / (float((bed[a:b][k] ** 2).mean()) + 1e-9)), 1), TL["lines"][on.index((a, b))]["n"]))
    if low:
        lv = [x for x, _ in low]; print(f"voice above the other sounds while speaking: usually {np.median(lv):.0f} dB, least {min(lv):.0f} dB (line {min(low)[1]}). Aim for 12 to 18, never under 9" + ("" if min(lv) >= 9 else "   <- TURN SOMETHING DOWN THERE"))
    mix, goal = v[:, None] + bed, -14.0; gain = goal - measure(mix)[0]
    for _ in range(4):
        r = subprocess.run([tool("ffmpeg"), "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", f"volume={gain:.3f}dB,aresample=192000,alimiter=limit=0.8:attack=4:release=70:level=disabled,aresample={SR}", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], input=mix.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
        out = np.frombuffer(r, np.float32).reshape(-1, 2); I, tp = measure(out)
        if abs(I - goal) < .25: break
        gain += goal - I
    out = np.pad(out, ((0, max(0, N - len(out))), (0, 0)))[:N]
    with wave.open(P("audio", "mix.wav"), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype("<i2").tobytes())
    save("data/mix.json", {"script_sha256": TL["script_sha256"], "dur": dur, "lufs": I, "true_peak": tp}); print(f"audio/mix.wav: {I:.1f} LUFS, true peak {tp:.1f} dB, {N / SR:.2f} s")


if __name__ == "__main__":
    if sys.argv[1:2] == ["sounds"]: print("built in: " + ", ".join(BUILTIN))
    elif sys.argv[1:2] == ["hear"]:
        x = src(sys.argv[2]); x = x / max(1e-9, np.abs(x).max()) * .5
        with wave.open(P("audio", f"hear_{sys.argv[2]}.wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
        print(f"audio/hear_{sys.argv[2]}.wav")
    else: main()
