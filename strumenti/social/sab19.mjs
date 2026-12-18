// Carosello 17/12/2026: focus su sabato 19 dicembre (salute, casa, diritti) con i dati della mappa
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME, pathItalia, xy, W, H, COL } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi.filter((e) => e.data === '2026-12-19' && e.stato === 'verificato' && e.fonte && e.lat);
const SCELTI = ['Bari', 'Poggibonsi', 'Firenze', 'Morbegno', 'Milano', 'Bologna', 'Udine', 'Brescia'];
const ETI = { Milano: [-150, 12], Bologna: [30, 14], Udine: [30, 12], Firenze: [-160, 4], Bari: [30, 12] };
const dots = ev.map((e) => { const [x, y] = xy(e.lat, e.lng); const on = SCELTI.includes(e.comune); return `<circle cx="${x}" cy="${y}" r="${on ? 20 : 12}" fill="${on ? '#ff5a4e' : '#8a8590'}" stroke="#1c1b1f" stroke-width="5"/>`; }).join('');
const lab = ev.filter((e) => ETI[e.comune]).map((e) => { const [x, y] = xy(e.lat, e.lng); return `<text x="${x + ETI[e.comune][0]}" y="${y + ETI[e.comune][1]}" font-family="T" font-weight="800" font-size="40" fill="#fff">${e.comune.toUpperCase()}</text>`; }).join('');
const img = (f) => 'data:image/' + (f.endsWith('png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync('foto-d15/' + f).toString('base64');
const bg = (f, ov, pos = 'center') => `<div class="bg" style="background-image:url(${img(f)});background-position:${pos}"></div><div class="bg" style="background:${ov}"></div>`;
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#c8322a}.h{font:800 104px/.88 T;text-transform:uppercase;margin-top:12px}
.pg{position:absolute;inset:0;padding:170px 80px 0}.src{position:absolute;left:80px;right:80px;bottom:46px;font:600 22px/1.4 C;color:#6b6770}
.bg{position:absolute;inset:0;background-size:cover}.pg>p:not(.src),.pg>div:not(.bg){position:relative}
.c{background:#fffdf8;border-radius:26px;padding:30px 34px;margin-top:26px;box-shadow:0 14px 26px #0000001a}.c i{display:block;font:700 26px T;letter-spacing:.12em;text-transform:uppercase;font-style:normal;color:#c8322a}
.c b{display:block;font:800 56px/.95 T;text-transform:uppercase;margin-top:6px}.c span{display:block;font:600 30px/1.3 C;margin-top:10px;color:#3a383e}`;
const card = (dove, tit, txt) => `<div class="c"><i>${dove}</i><b>${tit}</b><span>${txt}</span></div>`;
const S = [
`<div class="pg" style="background:#1c1b1f;color:#fff">${bg('s-strada1.jpg', 'linear-gradient(180deg,#1c1b1fd9 0%,#1c1b1f88 40%,#1c1b1f55 62%,#1c1b1fee 100%)')}
<p style="font:800 330px/.78 T;text-transform:uppercase;margin-top:10px;letter-spacing:-.01em">Sab<span style="color:#ff5a4e">19</span></p>
<p style="font:800 110px/.88 T;text-transform:uppercase;margin-top:14px">Si torna<br>in piazza.</p>
<div style="position:absolute;left:80px;right:60px;bottom:120px"><span style="display:inline-block;background:#c8322a;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(-3deg);box-shadow:0 8px 16px #0000004d">Milano</span><span style="display:inline-block;background:#c8322a;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(2deg);box-shadow:0 8px 16px #0000004d">Bologna</span><span style="display:inline-block;background:#c8322a;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(-2deg);box-shadow:0 8px 16px #0000004d">Udine</span><span style="display:inline-block;background:#c8322a;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(3deg);box-shadow:0 8px 16px #0000004d">Brescia</span><span style="display:inline-block;background:#2e8b57;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(-2deg);box-shadow:0 8px 16px #0000004d">Bari</span><span style="display:inline-block;background:#2e8b57;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(2deg);box-shadow:0 8px 16px #0000004d">Poggibonsi</span><span style="display:inline-block;background:#2c5eb0;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(-3deg);box-shadow:0 8px 16px #0000004d">Firenze</span><span style="display:inline-block;background:#2c5eb0;color:#fff;font:800 50px/1 T;text-transform:uppercase;padding:12px 22px 8px;margin:0 14px 16px 0;transform:rotate(2deg);box-shadow:0 8px 16px #0000004d">Morbegno</span></div>
<p style="position:absolute;left:80px;bottom:58px;font:700 28px T;letter-spacing:.1em;text-transform:uppercase;color:#e8e4dd"><span style="color:#ff8f86">■</span> Carovita &nbsp; <span style="color:#6fd39a">■</span> Salute &nbsp; <span style="color:#8fb3ff">■</span> Casa e diritti &nbsp;&nbsp; Scorri →</p></div>`,
`<div class="pg" style="background:#1c1b1f;color:#fff">${bg('aereo1.jpg', 'linear-gradient(180deg,#1c1b1ff2 0%,#1c1b1fe0 60%,#1c1b1f99 85%,#1c1b1f66 100%)')}<p class="k" style="color:#ff8f86">Quattro città</p><p class="h">Contro il<br>carovita</p>
<p style="font:600 34px/1.3 C;margin-top:20px;color:#e8e4dd">Orari e dettagli nella scheda di ogni piazza sulla mappa.</p>
<div style="color:#1c1b1f;display:grid;grid-template-columns:1fr 1fr;gap:0 24px">${card('Milano · ore 15', 'Arco della Pace', 'Manifestazione cittadina.')}
${card('Bologna', 'Piazza del Nettuno', 'Mobilitazione contro il carovita.')}
${card('Udine', 'Piazza Primo Maggio', 'Mobilitazione contro il carovita.')}
${card('Brescia', 'Largo Formentone', 'Mobilitazione cittadina.')}</div></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f">${bg('s-bre.jpg', 'linear-gradient(180deg,#f6f3eef2 0%,#f6f3eee8 66%,#f6f3ee99 84%,#f6f3ee55 100%)', 'center 30%')}<p class="k">Salute</p><p class="h">Chi ci cura<br>scende in piazza</p>
${card('Bari · Lungomare, zona Pane e Pomodoro', 'I medici di famiglia', 'Corteo della medicina generale della Puglia, per il futuro dei medici di base.')}
${card('Poggibonsi · Piazza Nagy', 'Il punto nascita', 'Corteo per tenere aperto il punto nascita dell\'ospedale di Campostaggia, a rischio chiusura.')}</div>`,
`<div class="pg" style="background:#2c5eb0;color:#fff">${bg('s-strada1.jpg', 'linear-gradient(180deg,#2c5eb0f4 0%,#2c5eb0e4 60%,#2c5eb088 82%,#2c5eb055 100%)')}<p class="k" style="color:#cfe0ff">Casa e diritti</p><p class="h">Vivere<br>sicuri</p>
<div style="color:#1c1b1f">${card('Firenze · arrivo a Palazzo Vecchio', 'La casa', 'Corteo cittadino sul diritto all\'abitare e contro il caro affitti.')}
${card('Morbegno (Sondrio) · Arengario', 'La violenza di genere', 'Corteo per dire no alla violenza contro le donne.')}</div></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k">Nello stesso weekend</p><p class="h">Chi si ferma</p>
${card('Venerdì 18 · nazionale', 'Scuola', 'Sciopero del personale scolastico. In Molise anche l\'università.')}
${card('Venerdì 18 · Roma, piazza Montecitorio', 'Legge di bilancio', 'Presidio della CGIL sulla manovra.')}
${card('Sabato 19 · nazionale', 'Vigili del fuoco', 'Sciopero di CONAPO, FNS CISL e CONFSAL.')}</div>`,
`<div class="pg" style="background:#c8322a;color:#fff;padding-top:190px">
<svg class="bg" viewBox="0 0 1080 1350"><circle cx="860" cy="760" r="420" fill="#d8443b"/><circle cx="860" cy="760" r="300" fill="#e0544a" opacity=".6"/></svg>
<p style="font:800 118px/.88 T;text-transform:uppercase">Manca la<br>tua piazza?</p>
<div style="width:520px;margin-top:34px"><p style="font:600 38px/1.35 C;color:#ffe9e6">Sabato sulla mappa ci sono ${ev.length} piazze. Se la tua non c'è, aggiungila con il link alla locandina. Senza account.</p>
<p style="font:800 58px/.95 T;text-transform:uppercase;margin-top:44px">Mandalo a chi sabato è in città.</p>
<div style="display:inline-flex;align-items:center;gap:16px;margin-top:34px;background:#fff;color:#1c1b1f;padding:16px 26px;border-radius:60px;font:800 38px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 18px;font-size:30px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 27px/1.35 C;margin-top:26px">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p></div>
<div style="position:absolute;right:56px;top:370px;width:390px;height:800px;border-radius:62px;background:#1c1b1f;padding:14px;box-shadow:0 40px 80px #0000004d;transform:rotate(4deg)">
<div style="width:100%;height:100%;border-radius:50px;overflow:hidden;background:#1c1b1f;padding-top:50px"><img src="${img('sito-telefono.png')}" style="width:100%;display:block"></div>
<div style="position:absolute;top:26px;left:50%;transform:translateX(-50%);width:110px;height:30px;border-radius:20px;background:#1c1b1f"></div></div>
<p class="src" style="color:#ffe1de">Fonti: schede della mappa con i comunicati e gli articoli locali. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const lt = [2, 4].includes(i);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${lt ? '#1c1b1f' : '#fff'}"><i style="${[3, 5].includes(i) ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const bot = await p.evaluate(() => Math.max(...[...document.querySelectorAll('.c, .pg > p:not(.src)')].filter((e) => getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom)));
  if (bot > 1290) console.log('LUNGO', i + 1, Math.round(bot));
  await p.screenshot({ path: `out/s19-0${i + 1}.png` }); }
await b.close(); console.log('ok', ev.length);
