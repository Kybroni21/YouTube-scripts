"""Procedural UI sound effects for the ingida film (free, deterministic, no samples).
Writes edit/sound/sfx_track.wav (48 kHz stereo, 60 s) from the cue list below,
which follows the animation times in edit/storyboard/anim.js."""
import json, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR


def env(n, a=0.004, r=0.08):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def tone(f, d, a=0.004, r=0.08, f2=None):
    t = T(d)
    fr = f if f2 is None else np.linspace(f, f2, len(t))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    return np.sin(ph) * env(len(t), a, r)


def noise_band(d, lo, hi):
    n = int(d * SR)
    x = rng.standard_normal(n)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, n)


def add(*xs):
    n = max(len(x) for x in xs); out = np.zeros(n)
    for x in xs: out[:len(x)] += x
    return out


def pop():          # incoming message
    return add(0.5 * tone(820, .09, r=.03, f2=1250), 0.2 * tone(1640, .06, r=.02))


def send():         # outgoing message
    return 0.45 * tone(600, .12, r=.04, f2=1500)


def tap():
    x = noise_band(.03, 1500, 6000) * env(int(.03 * SR), .001, .006)
    return 0.6 * x / np.abs(x).max()


def tick():
    return add(0.35 * tone(2200, .04, .001, .01), 0.3 * tap())


def chime():        # notification
    a = 0.35 * tone(1318.5, .35, r=.12)
    b = np.zeros(int(.4 * SR)); b[int(.09 * SR):int(.09 * SR) + len(tone(1975.5, .3))] = 0.3 * tone(1975.5, .3, r=.12)
    out = np.zeros(int(.45 * SR)); out[:len(a)] += a; out[:len(b)] += b
    return out


def success():      # payment / redeem confirmed
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([1046.5, 1318.5, 1568.0]):
        s = 0.28 * tone(f, .45, r=.18); o = int(i * .08 * SR); out[o:o + len(s)] += s
    return out


def shimmer():      # points
    out = np.zeros(int(.6 * SR))
    for i in range(7):
        s = 0.12 * tone(2600 + i * 310, .25, r=.08); o = int(i * .04 * SR); out[o:o + len(s)] += s
    return out


def whoosh(d=.55, peak=.75):
    n = int(d * SR)
    x = noise_band(d, 300, 5000)
    e = np.exp(-((np.arange(n) / n - peak) ** 2) / 0.02)
    x = x * e
    return 0.5 * x / np.abs(x).max()


def thump():
    s = tone(110, .25, .002, .07, f2=55) * 0.8
    p = noise_band(.15, 800, 4000) * env(int(.15 * SR), .002, .03)
    return add(s, 0.25 * p / np.abs(p).max())


def counter(d):     # rolling counter: little ticks slowing down
    out = np.zeros(int(d * SR) + SR // 10)
    t = 0.0
    while t < d:
        s = 0.12 * tone(2800, .015, .001, .004); o = int(t * SR); out[o:o + len(s)] += s
        t += 0.03 + 0.09 * (t / d) ** 2
    return out


def hit():          # montage accent
    return 0.6 * thump()


CUES = [
    # (time s, sound, gain)  -- times match anim.js
    (0.8, 'pop', 1), (1.8, 'send', 1), (2.8, 'pop', 1), (3.8, 'pop', 1), (5.0, 'pop', .8), (6.62, 'whoosh', .8),
    (6.9, 'chime', .9), (7.9, 'tick', .8), (8.4, 'counter:0.8', 1), (9.6, 'counter:0.7', 1), (10.3, 'shimmer', 1), (13.55, 'whoosh', .6),
    (14.1, 'send', 1), (15.3, 'pop', 1), (15.9, 'tick', .7), (16.3, 'chime', 1), (18.3, 'tap', 1), (18.55, 'whoosh', .8),
    (20.6, 'tick', 1), (21.2, 'tick', 1), (21.8, 'tick', 1), (22.3, 'whoosh:0.35', .4), (23.0, 'success', .9), (25.45, 'whoosh', .6),
    (26.4, 'counter:1.0', 1), (27.2, 'tick', .4), (27.32, 'tick', .4), (27.44, 'tick', .4), (27.56, 'tick', .4), (31.45, 'whoosh', .8),
    (31.8, 'send', 1), (33.0, 'pop', .7), (34.0, 'tap', 1), (34.25, 'success', .6), (35.0, 'whoosh:0.7', .4), (38.45, 'whoosh', .6),
    (39.0, 'whoosh:0.5', .5), (39.5, 'thump', 1), (40.9, 'whoosh:0.4', .4), (42.0, 'success', 1), (42.4, 'counter:1.0', 1), (43.4, 'shimmer', 1),
    (43.8, 'tick', .6), (43.98, 'tick', .6), (44.16, 'tick', .6), (46.45, 'whoosh', .6),
    (46.8, 'pop', .5), (47.0, 'pop', .5), (47.1, 'pop', .7), (51.45, 'whoosh', .9),
    (52.0, 'hit', 1), (52.7, 'hit', .8), (53.5, 'hit', .9), (53.95, 'hit', .9), (54.4, 'hit', .9), (55.0, 'hit', 1), (55.6, 'shimmer', .9),
]
FX = dict(pop=pop, send=send, tap=tap, tick=tick, chime=chime, success=success, shimmer=shimmer, thump=thump, hit=hit)

out = np.zeros((SR * 60, 2))
for t, name, g in CUES:
    if ':' in name:
        base, arg = name.split(':'); s = (counter if base == 'counter' else whoosh)(float(arg))
    elif name == 'whoosh':
        s = whoosh()
    else:
        s = FX[name]()
    o = int(t * SR); e = min(len(out), o + len(s))
    out[o:e, 0] += g * s[:e - o]; out[o:e, 1] += g * s[:e - o]
out = np.clip(out * 0.9, -1, 1)
w = wave.open('edit/sound/sfx_track.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
json.dump([{'t': t, 'sound': n, 'gain': g} for t, n, g in CUES], open('edit/sound/cues.json', 'w'), indent=1)
print(len(CUES), 'cues')
