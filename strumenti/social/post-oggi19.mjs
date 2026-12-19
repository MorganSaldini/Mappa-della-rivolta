// Post 19/12/2026 mattina: promemoria degli appuntamenti di oggi (orari dalle bozze verificate il 18/12)
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const img = (f) => 'data:image/' + (f.endsWith('png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync('foto-d15/' + f).toString('base64');
const R = [['tutto', 'Decathlon', 'Sciopero nei negozi', '#e08a00', 'Presidi a Milano (largo Cairoli) e a Roma'],
  ['10', 'Bari', 'Medici di famiglia della Puglia', '#2e8b57', 'Da Pane e Pomodoro a piazza Libertà'],
  ['11', 'Poggibonsi', 'Per il punto nascita', '#2e8b57', 'Da piazza Nagy'],
  ['14', 'Udine', 'Contro il carovita', '#c8322a', 'Piazza Primo Maggio'],
  ['14', 'Morbegno', 'Contro la violenza di genere', '#2c5eb0', 'Ritrovo alle 14, partenza 14:30'],
  ['15', 'Milano', 'Contro il carovita', '#c8322a', 'Arco della Pace'],
  ['15', 'Firenze', 'Per la casa', '#2c5eb0', 'Piazza San Marco']];
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.r{display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center;padding:7px 0;border-top:3px solid #ffffff26}
.o{font:800 78px/.9 T;color:#fff}.o small{font-size:40px;color:#ffffffaa}
.r b{display:block;font:800 52px/1 T;text-transform:uppercase}.r b i{font-style:normal;font-size:30px;padding:4px 14px 2px;margin-left:14px;vertical-align:8px;border-radius:6px}
.r span{display:block;font:600 26px/1.3 C;color:#d8d4dc;margin-top:4px}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="background:#1c1b1f;color:#fff">
<div class="bg" style="background-image:url(${img('aereo3.jpg')})"></div><div class="bg" style="background:linear-gradient(180deg,#1c1b1fee 0%,#1c1b1fd0 50%,#1c1b1fa6 100%)"></div>
<div style="position:absolute;inset:0;padding:160px 80px 0">
<p style="font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#ff8f86">Oggi, sabato 19 dicembre</p>
<p style="font:800 104px/.86 T;text-transform:uppercase;margin:8px 0 16px">Dove e<br><span style="color:#ff5a4e">a che ora</span></p>
${R.map(([o, c, t, col, d]) => `<div class="r"><p class="o">${o === 'tutto' ? '<span style="font-size:34px;line-height:1">Tutto il<br>giorno</span>' : o + '<small>:00</small>'}</p><div><b>${c}<i style="background:${col}">${t}</i></b><span>${d}</span></div></div>`).join('')}
<p style="font:600 26px/1.35 C;color:#d8d4dc;margin-top:18px;border-top:3px solid #ffffff26;padding-top:16px">Lo sciopero dei vigili del fuoco di oggi è stato revocato.</p></div>
<p style="position:absolute;left:80px;right:80px;bottom:40px;font:600 21px/1.4 C;color:#a8a3ad">Dettagli e fonti nella scheda di ogni piazza su mappadellarivolta.org. Scorri →</p>
<div class="m" style="color:#fff"><i></i>Mappa della Rivolta</div></body></html>`;
const fine = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="background:#c8322a;color:#fff">
<svg viewBox="0 0 1080 1350" style="position:absolute;inset:0"><circle cx="860" cy="760" r="420" fill="#d8443b"/><circle cx="860" cy="760" r="300" fill="#e0544a" opacity=".6"/></svg>
<div style="position:absolute;inset:0;padding:190px 80px 0">
<p style="font:800 118px/.88 T;text-transform:uppercase">Manca la<br>tua piazza?</p>
<div style="width:520px;margin-top:34px"><p style="font:600 38px/1.35 C;color:#ffe9e6">Aggiungila su mappadellarivolta.org con il link alla locandina o al comunicato. Senza account. Link in bio.</p>
<p style="font:800 58px/.95 T;text-transform:uppercase;margin-top:44px">Mandalo a chi oggi è in città.</p>
<div style="display:inline-flex;align-items:center;gap:16px;margin-top:34px;background:#fff;color:#1c1b1f;padding:16px 26px;border-radius:60px;font:800 38px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 18px;font-size:30px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 27px/1.35 C;margin-top:26px">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p></div></div>
<div style="position:absolute;right:56px;top:370px;width:390px;height:800px;border-radius:62px;background:#1c1b1f;padding:14px;box-shadow:0 40px 80px #0000004d;transform:rotate(4deg)">
<div style="width:100%;height:100%;border-radius:50px;overflow:hidden;background:#1c1b1f;padding-top:50px"><img src="${img('sito-telefono.png')}" style="width:100%;display:block"></div>
<div style="position:absolute;top:26px;left:50%;transform:translateX(-50%);width:110px;height:30px;border-radius:20px;background:#1c1b1f"></div></div>
<p style="position:absolute;left:80px;right:80px;bottom:40px;font:600 22px/1.4 C;color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p>
<div class="m" style="color:#fff"><i style="background:#fff"></i>Mappa della Rivolta</div></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const bot = await p.evaluate(() => [...document.querySelectorAll('p')].slice(-2)[0].getBoundingClientRect().bottom); console.log('fondo', Math.round(bot));
await p.screenshot({ path: 'out/po19-1.png' });
await p.setContent(fine); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: 'out/po19-2.png' }); await b.close();
