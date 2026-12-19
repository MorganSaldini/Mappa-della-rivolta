// Post 19/12/2026 mattina: promemoria degli appuntamenti di oggi (orari dalle bozze verificate il 18/12)
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync('foto-d15/' + f).toString('base64');
const R = [['10', 'Bari', 'Medici di famiglia della Puglia', '#2e8b57', 'Da Pane e Pomodoro a piazza Libertà'],
  ['11', 'Poggibonsi', 'Per il punto nascita', '#2e8b57', 'Da piazza Nagy'],
  ['14', 'Udine', 'Contro il carovita', '#c8322a', 'Piazza Primo Maggio'],
  ['14', 'Morbegno', 'Contro la violenza di genere', '#2c5eb0', 'Ritrovo alle 14, partenza 14:30'],
  ['15', 'Milano', 'Contro il carovita', '#c8322a', 'Arco della Pace'],
  ['15', 'Firenze', 'Per la casa', '#2c5eb0', 'Piazza San Marco']];
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.r{display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center;padding:10px 0;border-top:3px solid #ffffff26}
.o{font:800 78px/.9 T;color:#fff}.o small{font-size:40px;color:#ffffffaa}
.r b{display:block;font:800 52px/1 T;text-transform:uppercase}.r b i{font-style:normal;font-size:30px;padding:4px 14px 2px;margin-left:14px;vertical-align:8px;border-radius:6px}
.r span{display:block;font:600 26px/1.3 C;color:#d8d4dc;margin-top:4px}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body style="background:#1c1b1f;color:#fff">
<div class="bg" style="background-image:url(${img('s-strada1.jpg')})"></div><div class="bg" style="background:linear-gradient(180deg,#1c1b1ff0 0%,#1c1b1fe6 55%,#1c1b1fcc 100%)"></div>
<div style="position:absolute;inset:0;padding:160px 80px 0">
<p style="font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#ff8f86">Oggi, sabato 19 dicembre</p>
<p style="font:800 112px/.86 T;text-transform:uppercase;margin:10px 0 20px">Dove e<br><span style="color:#ff5a4e">a che ora</span></p>
${R.map(([o, c, t, col, d]) => `<div class="r"><p class="o">${o}<small>:00</small></p><div><b>${c}<i style="background:${col}">${t}</i></b><span>${d}</span></div></div>`).join('')}
<p style="font:600 26px/1.35 C;color:#d8d4dc;margin-top:18px;border-top:3px solid #ffffff26;padding-top:16px">Lo sciopero dei vigili del fuoco di oggi è stato revocato.</p></div>
<p style="position:absolute;left:80px;right:80px;bottom:40px;font:600 21px/1.4 C;color:#a8a3ad">Dettagli e fonti nella scheda di ogni piazza su mappadellarivolta.org · La mappa riporta informazioni pubbliche con la loro fonte.</p>
<div class="m" style="color:#fff"><i></i>Mappa della Rivolta</div></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
const bot = await p.evaluate(() => [...document.querySelectorAll('p')].slice(-2)[0].getBoundingClientRect().bottom); console.log('fondo', Math.round(bot));
await p.screenshot({ path: 'out/po19.png' }); await b.close();
