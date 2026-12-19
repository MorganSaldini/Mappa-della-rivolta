# Effetti sonori del reel 23/12, sintetizzati da zero. Uso: python3 sfx23.py uscita.wav durata eventi.json
# eventi.json: [[tipo, tempo, durata?], ...]  tipi: riser, bling, entrata, carta, timbro, battito, swish, carica, strappo, contatore, impatto, tap, aereo
import sys, json, wave, numpy as np
from scipy.signal import butter, sosfilt
SR = 44100; rng = np.random.default_rng(23)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def lpf(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def T(d): return np.arange(int(SR * d)) / SR
def norm(y, g): return y / (np.abs(y).max() + 1e-9) * g
def sweep_noise(d, f0, f1, env):  # rumore filtrato con frequenza che sale
    t = T(d); x = rng.standard_normal(len(t)); y = np.zeros_like(x); k = 16; L = len(x) // k + 1
    for i in range(k):
        f = f0 * (f1 / f0) ** (i / (k - 1)); s = slice(i * L, (i + 1) * L); seg = bp(x, f * .6, min(f * 1.6, 18000))[s]; y[s] = seg
    return y * env(t / d)
S = {}
S['riser'] = lambda d=1.4: norm(sweep_noise(d, 300, 5000, lambda u: u ** 2.2 * (1 - np.clip((u - .96) / .04, 0, 1))), .32)
def bling(d=.9):
    t = T(d); y = sum(a * np.sin(2 * np.pi * f * t) for f, a in [(1568, 1), (2352, .45), (3136, .2)]) * np.exp(-t * 6) * (1 - np.exp(-t * 400)); return norm(y, .16)
S['bling'] = bling
def entrata(d=.28):
    t = T(d); y = bp(rng.standard_normal(len(t)), 600, 4000) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2 * np.exp(-t * 4)
    y += .6 * np.sin(2 * np.pi * (180 - 120 * t / d) * t) * np.exp(-t * 18); return norm(y, .22)
S['entrata'] = entrata
def carta(d=.55):
    t = T(d); x = hp(rng.standard_normal(len(t)), 1800); crk = (rng.random(len(t)) < .006) * rng.standard_normal(len(t)) * 4
    env = np.sin(np.pi * t / d) ** 1.5; return norm((x * .5 + crk) * env, .2)
S['carta'] = carta
def timbro(d=.35):
    t = T(d); y = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 25) * 1.2 + lpf(rng.standard_normal(len(t)), 2500) * np.exp(-t * 60)
    y[:int(.004 * SR)] += rng.standard_normal(int(.004 * SR)) * 2; return norm(y, .5)
S['timbro'] = timbro
def battito(d=.5):
    t = T(d); one = lambda s: np.where(t >= s, np.sin(2 * np.pi * 52 * (t - s)) * np.exp(-(t - s) * 22), 0)
    return norm(one(0) + .7 * one(.16), .55)
S['battito'] = battito
S['swish'] = lambda d=.35: norm(sweep_noise(d, 1500, 7000, lambda u: np.sin(np.pi * u) ** 2), .16)
S['carica'] = lambda d=2.2: norm(sweep_noise(d, 200, 2500, lambda u: (.15 + .85 * u ** 1.6) * (1 + .25 * np.sin(2 * np.pi * 9 * u * d))), .2)
def strappo(d=.6):
    t = T(d); x = rng.standard_normal(len(t)); crk = (rng.random(len(t)) < .03) * rng.standard_normal(len(t)) * 3
    y = bp(x + crk, 900, 9000) * (np.exp(-t * 5) * (1 - np.exp(-t * 200))) * (1 + .6 * np.sin(2 * np.pi * 37 * t)); return norm(y, .32)
S['strappo'] = strappo
def contatore(d=1.4):
    t = T(d); y = sweep_noise(d, 400, 3000, lambda u: .15 + .5 * u ** 2) * .5
    ticks = np.cumsum(1 / (14 + 40 * (np.linspace(0, 1, 60)) ** 1.5)); ticks = ticks[ticks < d]
    for s in ticks:
        i = int(s * SR); n = int(.012 * SR); y[i:i + n] += np.sin(2 * np.pi * 2200 * np.arange(len(y[i:i + n])) / SR) * np.exp(-np.arange(len(y[i:i + n])) / SR * 300) * .8
    return norm(y, .2)
S['contatore'] = contatore
def impatto(d=.6):
    t = T(d); y = np.sin(2 * np.pi * (90 - 40 * t) * t) * np.exp(-t * 9) + .4 * lpf(rng.standard_normal(len(t)), 1200) * np.exp(-t * 20); return norm(y, .45)
S['impatto'] = impatto
def tap(d=.08):
    t = T(d); y = np.sin(2 * np.pi * 1300 * t) * np.exp(-t * 120) + .5 * hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 200); return norm(y, .22)
S['tap'] = tap
def tastiera(d=3.6):
    t = T(d); y = np.zeros(len(t)); s = 0.05
    while s < d - .05:
        i = int(s * SR); n = int(.03 * SR); k = np.arange(n) / SR
        y[i:i + n] += (np.sin(2 * np.pi * (1800 + rng.random() * 900) * k) * .4 + hp(rng.standard_normal(n), 2500)) * np.exp(-k * 160)
        s += .07 + rng.random() * .09
    return norm(y, .16)
S['tastiera'] = tastiera
S['aereo'] = lambda d=.5: norm(sweep_noise(d, 800, 9000, lambda u: np.sin(np.pi * u) ** 1.5), .2)
out, dur, ev = sys.argv[1], float(sys.argv[2]), json.load(open(sys.argv[3]))
mix = np.zeros(int(SR * dur) + SR)
for e in ev:
    tipo, t0 = e[0], e[1]; y = S[tipo](*e[2:]) if len(e) > 2 else S[tipo]()
    i = int(t0 * SR); mix[i:i + len(y)] += y[:len(mix) - i]
mix = mix[:int(SR * dur)]; mix = np.clip(mix, -1, 1)
with wave.open(out, 'w') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('ok', len(ev))
