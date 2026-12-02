// Reel MAPPA "Venerdì 4 in 3 tocchi" (filtro «Un giorno preciso»). Uso: node reel-4dic.mjs  (poi python3 componi-4dic.py)
// Rende copertina, didascalie (trasparenti) e chiusura in tpl4/. Catture del sito: node registra-4dic.mjs (cap4/).
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME, pathItalia, xy, W, H, COL } from './motore.mjs';
fs.mkdirSync('tpl4', { recursive: true });
const PUNTI = [[41.9093, 12.5014, 'presidio'], [44.4072, 8.934, 'sciopero_categoria'], [44.6983, 10.6312, 'sciopero_categoria'], [41.88, 12.47, 'sciopero_generale']];
const css = cssBase + `.cap{position:absolute;left:70px;right:70px;top:250px}.cap .n{display:inline-block;background:#fff;color:#c8322a;font:800 54px/1 T;border-radius:40px;padding:10px 26px;margin-bottom:14px}.cap p{font:800 70px/1 T;text-transform:uppercase;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.25)}`;
const DID = [['1', 'Apri «Data, regione<br>e altri filtri»'], ['2', 'Quando: «Un giorno<br>preciso»'], ['3', 'Scegli venerdì<br>4 dicembre'], ['', 'Restano solo<br>le iniziative del 4'], ['', "Sotto c'è l'elenco,<br>con gli orari"], ['', 'Tocca: luogo, ora<br>e link alla fonte']];
const pagine = {
  cover: `<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff">
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;left:300px;top:930px;width:640px;height:744px"><path d="${pathItalia}" fill="#2c2b31" stroke="#3a383e" stroke-width="2"/>${PUNTI.map(([la, ln, t]) => { const [x, y] = xy(la, ln); return `<circle cx="${x}" cy="${y}" r="20" fill="${COL[t]}" stroke="#fff" stroke-width="5"/>`; }).join('')}</svg>
<div style="position:absolute;left:80px;right:80px;top:300px"><p style="font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#ff8f86">La mappa, istruzioni per l'uso</p>
<p style="font:800 190px/.86 T;text-transform:uppercase;margin-top:20px">Venerdì 4<br><span style="color:#ffd166">in 3 tocchi</span></p></div>
<p style="position:absolute;left:80px;right:80px;top:760px;font:600 50px/1.28 C;color:#e8e4dd">Lo sciopero generale e tutto quello che c'è sulla mappa quel giorno, nella tua città.</p></div>`,
  fine: `<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:300px 80px 0">
<p style="font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#ffd5d1">Provala adesso</p><p style="font:800 120px/.9 T;text-transform:uppercase;margin-top:18px">mappadella<br>rivolta.org</p>
<p style="font:600 50px/1.3 C;margin-top:34px;color:#ffe9e6">Link in bio. Niente account, niente pubblicità.</p>
<p style="font:600 50px/1.3 C;margin-top:20px;color:#ffe9e6">Manca il presidio della tua città? Aggiungilo con il link al comunicato.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:60px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:42px">+ Segui</span>@mappadellarivolta</div>
<p style="position:absolute;left:80px;right:80px;top:1520px;font:600 32px/1.4 C;color:#ffe1de">Catture del sito con i dati del 2 dicembre. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`,
};
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const rendi1 = async (body, out, trasp = false) => { await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}${trasp ? 'html,body{background:transparent!important}' : ''}</style></head><body>${body}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: out, omitBackground: trasp }); };
for (const [k, v] of Object.entries(pagine)) await rendi1(v + `<div class="m" style="color:#fff"><i style="${k === 'fine' ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div>`, `tpl4/${k}.png`);
for (let i = 0; i < DID.length; i++) { const [n, t] = DID[i]; await rendi1(`<div class="cap">${n ? `<span class="n">${n}</span>` : ''}<p>${t}</p></div><div class="m" style="color:#fff"><i style="background:#fff"></i>Mappa della Rivolta</div>`, `tpl4/d${i}.png`, true); }
await b.close(); console.log('ok');
