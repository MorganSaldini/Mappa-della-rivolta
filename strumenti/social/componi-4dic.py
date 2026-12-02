# Monta il reel "Venerdì 4 in 3 tocchi": copertina (primo fotogramma), telefono con le catture su fondo rosso, didascalie, chiusura.
# Uso: python3 componi-4dic.py  -> fr4d/*.png, poi ffmpeg (vedi bozze/2026-12-03-1915.md)
import json, os
from PIL import Image, ImageDraw
log = json.load(open('cap4/log.json')); by = {x['nome']: x for x in log}
TPL = {k: Image.open(f'tpl4/{k}.png').convert('RGB') for k in ('cover', 'fine')}
D = [Image.open(f'tpl4/d{i}.png').convert('RGBA') for i in range(6)]
SX, SY, SW = 230, 520, 620; SH = int(2337 * SW / 1080); R = 44
bg = Image.new('RGB', (1080, 1920), '#c8322a'); d = ImageDraw.Draw(bg)
d.rounded_rectangle((SX - 14, SY - 14, SX + SW + 14, SY + SH + 14), R + 14, fill='#1c1b1f')
mask = Image.new('L', (SW, SH), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, SW - 1, SH - 1), R, fill=255)
cache = {}
def scr(f):
    if f not in cache: cache[f] = Image.open(f).convert('RGB').resize((SW, SH), Image.LANCZOS)
    return cache[f]
P = lambda xy: (SX + xy[0] * SW / 1080, SY + xy[1] * SW / 1080)
# (tipo, cattura, durata, didascalia, tocco?)
S = [('cover', None, 2.2, None, False),
     ('s', 'home', 0.8, 0, False), ('s', 'tap-filtri', 0.7, 0, True), ('s', 'filtri-aperti', 0.7, 0, False),
     ('s', 'tap-periodo', 0.7, 1, True), ('s', 'periodo-giorno', 0.9, 1, False),
     ('s', 'tap-giorno', 0.7, 2, True), ('s', 'giorno-4', 1.3, 2, False),
     ('s', 'mappa-4', 2.2, 3, False), ('s', 'elenco-4', 2.3, 4, False),
     ('s', 'tap-voce', 0.7, 5, True), ('s', 'scheda', 2.6, 5, False),
     ('fine', None, 3.6, None, False)]
os.makedirs('fr4d', exist_ok=True); [os.remove('fr4d/' + x) for x in os.listdir('fr4d')]
FPS = 30; n = 0; t = 0.0; tempi = []; prev_did = None
for tipo, nome, dur, did, tap in S:
    if tipo == 's' and did != prev_did: tempi.append(round(t, 2))
    prev_did = did if tipo == 's' else prev_did
    k = int(round(dur * FPS))
    for i in range(k):
        u = i / FPS
        if tipo != 's': im = TPL[tipo]
        else:
            im = bg.copy(); im.paste(scr(by[nome]['f']), (SX, SY), mask)
            if tap and by[nome]['tap']:
                dr = ImageDraw.Draw(im, 'RGBA'); x, y = P(by[nome]['tap']); r = 26 + 40 * min(1, u / 0.4); a = int(230 * (1 - min(1, max(0, u - 0.1) / 0.45)))
                dr.ellipse((x - 26, y - 26, x + 26, y + 26), fill=(255, 209, 102, 190)); dr.ellipse((x - r, y - r, x + r, y + r), outline=(255, 209, 102, a), width=7)
            im = im.convert('RGBA'); im.alpha_composite(D[did]); im = im.convert('RGB')
        im.save(f'fr4d/{n:04d}.png'); n += 1
    t += dur
print('fotogrammi', n, 'durata', round(t, 2), 'bling', ','.join(map(str, tempi)), 'fine', round(t - 3.6, 2))
