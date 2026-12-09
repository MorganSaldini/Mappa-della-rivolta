# Effetti di transizione morbidi (whoosh, fruscio di carta, riser) sintetizzati da zero, senza bling.
# Uso: python3 transizioni.py uscita.wav durata "whoosh:t1,t2" "carta:t1,t2" "riser:t" 
import sys, wave, numpy as np
SR = 44100; rng = np.random.default_rng(11)
def lp(x, a):  # passa-basso a un polo con coefficiente variabile nel tempo
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a[i] * (x[i] - s); y[i] = s
    return y
def whoosh(d=0.75):
    n = int(SR * d); t = np.linspace(0, 1, n); x = rng.standard_normal(n)
    cut = 0.02 + 0.22 * np.sin(np.pi * t) ** 2          # il filtro si apre e si richiude
    y = lp(x, cut) - lp(x, cut * 0.25)                   # banda: toglie il rombo basso
    env = np.sin(np.pi * t) ** 2.2
    y = y * env; y /= np.abs(y).max() + 1e-9
    pan = np.clip(0.5 + 0.45 * np.sin(np.pi * (t - 0.5)), 0, 1)  # passa da sinistra a destra
    return np.stack([y * np.sqrt(1 - pan), y * np.sqrt(pan)], 1) * 0.55
def carta(d=0.22):
    n = int(SR * d); t = np.arange(n) / SR; x = rng.standard_normal(n)
    y = x - lp(x, np.full(n, 0.08))                      # passa-alto: fruscio secco
    crk = (rng.random(n) < 0.004) * rng.standard_normal(n) * 3
    y = (y + crk) * np.exp(-t * 22) * (1 - np.exp(-t * 900)); y /= np.abs(y).max() + 1e-9
    return np.stack([y, y], 1) * 0.22
def riser(d=1.6):
    n = int(SR * d); t = np.linspace(0, 1, n); x = rng.standard_normal(n)
    y = lp(x, 0.01 + 0.3 * t ** 2) - lp(x, 0.004 + 0.05 * t ** 2); env = t ** 2.5 * (1 - np.clip((t - 0.93) / 0.07, 0, 1))
    y = y * env; y /= np.abs(y).max() + 1e-9
    return np.stack([y, y], 1) * 0.4
out, dur = sys.argv[1], float(sys.argv[2]); mix = np.zeros((int(SR * dur) + SR, 2))
gen = {'whoosh': (whoosh, 0.4), 'carta': (carta, 0.0), 'riser': (riser, 1.5)}  # anticipo: il picco cade sul taglio
for arg in sys.argv[3:]:
    k, ts = arg.split(':')
    f, pre = gen[k]
    for tt in [float(v) for v in ts.split(',') if v]:
        s = f(); i = max(0, int((tt - pre) * SR)); mix[i:i + len(s)] += s[: len(mix) - i]
mix = mix[: int(SR * dur)]; mix /= max(1.0, np.abs(mix).max() / 0.85)
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
