#!/usr/bin/env python3
"""Voice-over + single, clean sound effects. No music, no pad, no crowd or wind bed: between two effects there is only the voice.

  python3 scripts/sfx_mix.py out/NAME          # needs out/NAME.silent.mp4 and out/NAME.sfx.json (scripts/render.mjs), writes out/NAME.mp4

Every effect is made here from sine waves and filtered noise, short and with a soft end. `sfx` rows are [time, kind, level 0..1, seconds?].
The voice is set to about -16 LUFS and is always on top: effects dip by 5 dB while it speaks."""
import json, subprocess, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
R = np.random.default_rng(7)
def T(d): return np.arange(int(SR * d)) / SR
def noise(d): return R.standard_normal(int(SR * d))
def bp(x, lo, hi, n=2): return sosfilt(butter(n, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, n=2): return sosfilt(butter(n, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, n=2): return sosfilt(butter(n, f, 'high', fs=SR, output='sos'), x)
def dec(d, k): return np.exp(-T(d) * k)
def norm(x, p=1.0): return x * p / (np.abs(x).max() + 1e-9)
def put(o, x, t, g=1.0):
    i = int(t * SR); n = min(len(x), len(o) - i)
    if n > 0: o[i:i + n] += x[:n] * g
def sine(f, d, k=0, bend=0): t = T(d); return np.sin(2 * np.pi * (f * t + bend * t * t / 2)) * np.exp(-t * k)
def swell(d, a=.35):  # smooth rise and fall
    t = np.linspace(0, 1, int(SR * d)); return np.where(t < a, np.sin(t / a * np.pi / 2) ** 2, np.cos((t - a) / (1 - a) * np.pi / 2) ** 2)
def sweep(d, f0, f1, q=.5):  # noise through a moving band
    n = noise(d); t = np.linspace(0, 1, len(n)); o = np.zeros(len(n)); K = 14
    for i in range(K):
        c = f0 * (f1 / f0) ** (i / (K - 1)); w = np.clip(1 - np.abs(t * (K - 1) - i), 0, 1); o += bp(n, c * (1 - q * .6), min(c * (1 + q), 20000)) * w
    return o
def ring(fs, d, k): return sum(sine(f, d, k * (1 + .25 * i)) / (1 + i * .5) for i, f in enumerate(fs))
def low(d, f=62, k=16): t = T(d); return np.sin(2 * np.pi * (f * t + f * .8 * (1 - np.exp(-t * 26)) / 26)) * np.exp(-t * k)

def step(hard=.5): d = .13; return norm(low(d, 88, 46) * .8 + lp(noise(d), 900 + 1700 * hard) * dec(d, 58) * .7)
def steps(d, rate=4.4, hard=.5, two=False):
    o = np.zeros(int(SR * (d + .2))); t = 0
    while t < d: put(o, step(hard), t, .7 + .3 * R.random()); t += 1 / rate * (.94 + .12 * R.random())
    return o * np.minimum(1, (d + .2 - T(d + .2)[:len(o)]) / .25)
def boots(d, rate=2.1):
    o = np.zeros(int(SR * (d + .3))); t = 0
    while t < d:
        for _ in range(7): put(o, step(.8), t + abs(R.normal(0, .014)), .45)
        t += 1 / rate
    return norm(o)
def whoosh(d=.5): return norm(sweep(d, 260, 1500, .7) * swell(d, .42))
def pop(): return norm(sine(420, .09, 42, 3600) + .2 * noise(.09) * dec(.09, 260))
def stamp(): d = .34; return norm(low(d, 78, 15) + .5 * lp(noise(d), 1900) * dec(d, 60) + .25 * bp(noise(d), 300, 900) * dec(d, 26))
def thud(): d = .3; return norm(low(d, 60, 17) + .25 * lp(noise(d), 600) * dec(d, 45))
def slide(): d = .3; return norm(sweep(d, 700, 2600, .5) * swell(d, .7))
def draw(d=.8): x = bp(noise(d), 1800, 5200) * (.55 + .45 * np.abs(np.sin(T(d) * 34))) * swell(d, .25); return norm(x)
def wire(): # a coil of wire shaken out: many tiny metal rings
    d = .85; o = np.zeros(int(SR * d))
    for _ in range(38): f = 1900 + 4200 * R.random(); put(o, ring([f, f * 1.47, f * 2.09], .12, 46), (R.random() ** 1.3) * .62, .2 + .8 * R.random())
    return norm(o + .5 * np.abs(o).max() * bp(noise(d), 2500, 7000) * swell(d, .2) * .25)
def gate(): d = .6; return norm(ring([310, 523, 811, 1290], d, 9) * .5 + .8 * low(d, 80, 15) + .4 * bp(noise(d), 900, 3600) * dec(d, 24))
def cell(): d = .75; o = np.zeros(int(SR * d)); put(o, norm(ring([190, 402, 677, 1120, 1830], d, 7.5) * .6 + low(d, 70, 13)), 0); put(o, norm(bp(noise(.06), 1500, 5000) * dec(.06, 60)), .11, .5); return norm(o)
def block(): d = .32; return norm(low(d, 96, 20) + .75 * bp(noise(d), 350, 1500) * dec(d, 34) + .25 * hp(noise(d), 2500) * dec(d, 70))
def shovel(): a = sweep(.28, 1300, 3400, .6) * swell(.28, .6); o = np.zeros(int(SR * .6)); put(o, norm(a), 0, .6); put(o, norm(lp(noise(.22), 900) * dec(.22, 24)), .28, .7); return norm(o)
def rake(): o = np.zeros(int(SR * 1.3)); [put(o, norm(sweep(.36, 900, 2300, .6) * swell(.36, .5)), i * .42, .8) for i in range(3)]; return norm(o)
def grass(d):
    o = np.zeros(int(SR * (d + .3))); t = 0
    while t < d: put(o, norm(bp(noise(.17), 1400, 5200) * swell(.17, .3)), t, .5 + .5 * R.random()); t += .27
    return norm(o)
def shutter(): o = np.zeros(int(SR * .5)); [put(o, norm(bp(noise(.035), 1500, 6500) * dec(.035, 130)), t, g) for t, g in ((0, 1), (.075, .8))]; put(o, norm(sweep(.3, 1200, 3600, .4) * swell(.3, .3)), .13, .12); return norm(o)
def paper(): o = np.zeros(int(SR * .55)); [put(o, norm(bp(noise(.09), 2200, 8000) * swell(.09, .3)), R.random() * .4, .3 + .7 * R.random()) for _ in range(8)]; return norm(o)
def clap(d):
    o = np.zeros(int(SR * (d + .2)))
    for _ in range(int(30 * d)): put(o, norm(bp(noise(.03), 800, 2600) * dec(.03, 150)), R.random() * d, .3 + .7 * R.random())
    return norm(o) * np.minimum(1, (d + .2 - T(d + .2)[:len(o)]) / .6)
def leap(): return norm(sweep(.75, 300, 1900, .8) * swell(.75, .55))
def land(): d = .4; o = low(d, 70, 14) + .5 * lp(noise(d), 1300) * dec(d, 34); return norm(o)
def tick(): return norm(bp(noise(.018), 2200, 6500) * dec(.018, 260))
def count(d):
    o = np.zeros(int(SR * (d + .25))); t = 0
    while t < d: put(o, tick(), t, .55); t += .045 + .09 * (t / d) ** 2
    put(o, norm(sine(988, .22, 16) + .4 * sine(1976, .22, 24)), d - .01, .5); return norm(o)
def tickroll(d): o = np.zeros(int(SR * (d + .05))); [put(o, tick(), t, .6) for t in np.arange(0, d, .075)]; return norm(o)
def patter(): o = np.zeros(int(SR * .75)); [put(o, pop(), i * .075, .5 + .4 * R.random()) for i in range(8)]; return norm(o)
def ding(): return norm(sine(1046, .7, 6) + .5 * sine(1568, .7, 7) + .2 * sine(3136, .7, 11))
def bell(): o = np.zeros(int(SR * .9)); [put(o, norm(ring([1760, 2637, 4186], .7, 7)), t, .8) for t in (0, .16)]; return norm(o)
def tink(): return norm(ring([1480, 2890, 4630], .28, 17))
def alarm():
    d = 1.5; t = T(d); f = np.where((t * 4).astype(int) % 2 == 0, 740, 587); x = np.sin(2 * np.pi * np.cumsum(f) / SR); x = lp(np.tanh(x * 2.2), 3200); return norm(x * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .3))
def engine(d):
    t = T(d); f = 46 + 9 * np.sin(np.pi * t / d); p = np.cumsum(f) / SR; x = lp(sum(np.sin(2 * np.pi * p * k + k) / k for k in (1, 2, 3, 4, 6)) * (1 + .35 * np.sin(2 * np.pi * p / 2)), 520) + .1 * lp(noise(d), 420); return norm(x * swell(d, .4))
def bark():
    d = .2; t = T(d); f = 430 * np.exp(-t * 5) + 130; p = np.cumsum(f) / SR; x = sum(np.sin(2 * np.pi * p * k) / k for k in range(1, 9)); x = bp(x + .5 * noise(d), 350, 2300) * np.minimum(1, t / .012) * np.exp(-t * 17); return norm(x)
def train(d):
    o = np.zeros(int(SR * (d + .2))); t = .05
    while t < d: put(o, norm(low(.14, 105, 34) + .5 * bp(noise(.14), 500, 2400) * dec(.14, 60)), t, .8); put(o, norm(low(.14, 98, 34) + .5 * bp(noise(.14), 500, 2400) * dec(.14, 60)), t + .13, .6); t += .52
    return norm(o) * np.minimum(1, (d + .2 - T(d + .2)[:len(o)]) / .5)
def blast(): d = 1.1; return norm(low(d, 54, 6.5) + .8 * lp(noise(d), 1500) * dec(d, 13) + .3 * lp(noise(d), 380) * dec(d, 4.5))
def crack(): o = np.zeros(int(SR * .6)); [put(o, norm(bp(noise(.05), 900, 5200) * dec(.05, 90)), t, g) for t, g in ((0, 1), (.05, .6), (.12, .45), (.2, .25))]; put(o, low(.3, 70, 16), 0, .7); return norm(o)
def rise(d=.6): return norm(sweep(d, 350, 2100, .5) * np.linspace(0, 1, int(SR * d)) ** 1.5 * np.minimum(1, (d - T(d)) / .05))
def splash(): d = .7; return norm(sweep(d, 2600, 500, .8) * dec(d, 6.5) * np.minimum(1, T(d) / .015) + .35 * low(d, 90, 14))
def burner(d): x = lp(noise(d), 900) + .35 * bp(noise(d), 900, 2600); return norm(x * (1 + .18 * np.sin(T(d) * 61)) * np.minimum(1, T(d) / .08) * np.minimum(1, (d - T(d)) / .3))
def jet(d): return norm((sweep(d, 420, 1500, .8) + .8 * lp(noise(d), 300)) * swell(d, .38))
def sew(d):
    o = np.zeros(int(SR * (d + .1)))
    for t in np.arange(0, d, .085): put(o, norm(bp(noise(.03), 1100, 4200) * dec(.03, 120) + .4 * low(.03, 170, 60)), t, .75 + .25 * R.random())
    return norm(o)
def cutter(): o = np.zeros(int(SR * .5)); put(o, norm(sweep(.12, 1800, 4200, .4) * swell(.12, .7)), 0, .35); put(o, norm(ring([1240, 2210, 3480], .3, 20) + .8 * bp(noise(.3), 1200, 6000) * dec(.3, 80)), .11); return norm(o)
def hammer(): d = .24; return norm(ring([980, 2140, 3310], d, 32) * .5 + .8 * bp(noise(d), 500, 3200) * dec(d, 48) + .5 * low(d, 120, 34))
def bikebell(): o = np.zeros(int(SR * .9)); [put(o, norm(ring([2350, 3520, 5270], .6, 8)), t, g) for t, g in ((0, 1), (.09, .7), (.3, .9), (.39, .6))]; return norm(o)
def hooves(d, rate=2.6):  # a gallop: groups of three beats
    o = np.zeros(int(SR * (d + .25))); t = 0
    while t < d:
        for a, g in ((0, .8), (.1, .65), (.2, 1)):
            u = t + a + R.random() * .012; put(o, norm(low(.13, 92 + 16 * R.random(), 40) + .45 * bp(noise(.13), 500, 1900) * dec(.13, 70)), u, g * min(1, .5 + u * 2, .35 + 1.3 * max(0, d - u)))
        t += 1 / rate
    return norm(o)
def arrows(): o = np.zeros(int(SR * 1.0)); [put(o, norm(sweep(.26, 3400, 1200, .45) * swell(.26, .2)), i * .055 + R.random() * .03, .35 + .4 * R.random()) for i in range(7)]; [put(o, norm(low(.09, 130, 55) + .5 * bp(noise(.09), 700, 2600) * dec(.09, 80)), .42 + i * .07 + R.random() * .03, .3 + .35 * R.random()) for i in range(6)]; return norm(o)
def bow(): o = np.zeros(int(SR * .42)); put(o, norm(sine(170, .16, 26, -300) + .4 * bp(noise(.16), 700, 2400) * dec(.16, 60)), 0, .8); put(o, norm(sweep(.28, 3200, 1500, .4) * swell(.28, .25)), .05, .6); return norm(o)
def horn(): d = 1.1; t = T(d); f = 196 * (1 + .012 * np.exp(-t * 14)); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(ph * k) / k ** 1.35 for k in range(1, 8)); return norm(lp(x, 1500) * np.minimum(1, t / .07) * np.minimum(1, (d - t) / .4))
def coins(): o = np.zeros(int(SR * .8)); [put(o, norm(ring([2300 + 900 * R.random(), 4100 + 900 * R.random(), 6100], .16, 26)), i * .05 + R.random() * .03, .3 + .5 * R.random()) for i in range(9)]; return norm(o)
def fire(d): x = lp(noise(d), 520) * .55; o = np.zeros(int(SR * d)) + norm(x) * .5; [put(o, norm(bp(noise(.03), 1200, 5200) * dec(.03, 150)), R.random() * (d - .05), .25 + .6 * R.random()) for _ in range(int(d * 15))]; return norm(o * np.minimum(1, T(d) / .2) * np.minimum(1, (d - T(d)) / .4))
def clang(): d = .45; return norm(ring([720, 1510, 2480, 3920], d, 13) * .6 + .6 * bp(noise(d), 900, 4200) * dec(d, 46) + .4 * low(d, 110, 30))
def shieldup(): o = np.zeros(int(SR * .7)); [put(o, norm(low(.16, 120, 34) + .6 * bp(noise(.16), 400, 1900) * dec(.16, 46)), i * .06 + R.random() * .02, .5 + .5 * R.random()) for i in range(7)]; return norm(o)
def wind(d): return norm(sweep(d, 300, 700, .8) * swell(d, .4))
LEN = {'hooves': 1.2, 'fire': 1.4, 'wind': 1.6, 'burner': 1, 'jet': 1.4, 'sew': 1, 'steps': 1, 'boots': .9, 'grass': 1, 'clap': 1, 'count': 1.2, 'tickroll': .8, 'engine': 1.6, 'train': 1.8}
GAIN = {'hooves': .42, 'arrows': .4, 'bow': .36, 'horn': .26, 'coins': .3, 'fire': .3, 'clang': .34, 'shieldup': .5, 'wind': .24, 'splash': .45, 'burner': .3, 'jet': .42, 'sew': .24, 'cutter': .45, 'hammer': .42, 'bikebell': .2, 'whoosh': .30, 'pop': .22, 'stamp': .62, 'thud': .6, 'slide': .24, 'draw': .2, 'wire': .42, 'gate': .5, 'cell': .6, 'block': .55, 'shovel': .4, 'rake': .3, 'grass': .24, 'shutter': .55, 'paper': .3, 'clap': .3, 'leap': .42, 'land': .7, 'count': .2, 'tickroll': .16, 'patter': .24, 'ding': .26, 'bell': .28, 'tink': .3, 'alarm': .28, 'engine': .42, 'bark': .42, 'train': .42, 'blast': .8, 'crack': .5, 'rise': .26, 'steps': .4, 'boots': .42}

def main(stem):
    J = json.load(open(stem + '.sfx.json')); dur = J['duration']; n = int(dur * SR); fx = np.zeros(n)
    unknown = sorted({k for _, k, *_ in J['sfx']} - set(GAIN))
    if unknown: sys.exit('no sound for: ' + ', '.join(unknown))
    last = {}
    for t, kind, vol, *d in J['sfx']:
        if t - last.get(kind, -9) < .045: continue
        last[kind] = t; f = globals()[kind]; x = f(*(d or [LEN[kind]])) if kind in LEN else f()
        x = x[:]; m = min(len(x), int(.012 * SR)); x[-m:] *= np.linspace(1, 0, m); put(fx, x, t, GAIN[kind] * vol * 1.5)
    ir = noise(.35) * np.exp(-T(.35) * 16); ir = lp(ir, 3600); ir /= np.sqrt((ir ** 2).sum()); fx = fx + .09 * fftconvolve(fx, ir)[:n]           # a hint of room, no tail
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-t', str(dur), '-i', J['vo'], '-af', 'highpass=f=70,loudnorm=I=-16:TP=-2:LRA=9', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32).astype(float); lead = J['clean']['lead']; vo = np.zeros(n); put(vo, v, lead)
    end = J['clean'].get('voice_end', dur); e = int(end * SR); vo[e:] *= np.clip(1 - np.arange(max(0, n - e)) / (.12 * SR), 0, 1)
    env = np.sqrt(lp(vo ** 2, 6).clip(0)); duck = 1 - .44 * np.clip(env / .05, 0, 1); mix = vo + fx * duck * .8
    k = int(.8 * SR); mix[-k:] *= np.linspace(1, 0, k); fx[-k:] *= np.linspace(1, 0, k)
    import re
    m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ac', '2', '-af', 'ebur128', '-f', 'null', '-'], input=mix.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    mix *= 10 ** ((-15 - float(re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1])) / 20)                                                                       # whole mix to -15 LUFS
    pk = np.abs(mix).max(); mix = np.tanh(mix / .89) * .89 if pk > .89 else mix
    def save(x, p): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ac', '2', p], input=x.astype(np.float32).tobytes(), check=True)
    save(mix, stem + '.wav'); save(fx * duck * .8, stem + '.sfxonly.wav')
    q = np.abs(fx); w = SR // 2; quiet = np.mean([q[i:i + w].max() < 1e-3 for i in range(0, n - w, w)])
    print(f'{len(J["sfx"])} effects, peak {pk:.2f}, half-seconds with no effect at all: {quiet:.0%}')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', stem + '.silent.mp4', '-i', stem + '.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', stem + '.mp4'], check=True) if __import__('os').path.exists(stem + '.silent.mp4') else None

if __name__ == '__main__': main(sys.argv[1])
