// Carosello 15/12/2026: le piazze di dicembre sulla mappa (dati verificati con fonte)
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME, pathItalia, xy, W, H, COL } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi.filter((e) => e.data >= '2026-12-15' && e.data <= '2026-12-31' && e.stato === 'verificato' && e.fonte && e.lat);
const N = ev.length, NC = new Set(ev.map((e) => e.comune.trim().toLowerCase())).size;
const dots = ev.map((e) => { const [x, y] = xy(e.lat, e.lng); return `<circle cx="${x}" cy="${y}" r="16" fill="${COL[e.tipo] || COL.altro}" stroke="#1c1b1f" stroke-width="5"/>`; }).join('');
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync('foto-d15/' + f).toString('base64');
const bg = (f, ov, pos = 'center') => `<div class="bg" style="background-image:url(${img(f)});background-position:${pos}"></div><div class="bg" style="background:${ov}"></div>`;
const ico = (d, st = '') => `<svg class="ico" viewBox="0 0 100 100" style="${st}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const MEGA = '<path d="M14 42h14l38-20v56L28 58H14z"/><path d="M28 58l6 22h10l-4-22"/><path d="M76 38q8 12 0 24M84 30q14 20 0 40"/>';
const TRENO = '<rect x="24" y="12" width="52" height="62" rx="12"/><path d="M24 44h52M36 26h28"/><circle cx="37" cy="59" r="4"/><circle cx="63" cy="59" r="4"/><path d="M34 74l-10 14M66 74l10 14M30 84h40"/>';
const PUGNO = '<path d="M30 50V30a7 7 0 0 1 14 0v16M44 46V24a7 7 0 0 1 14 0v22M58 46V28a7 7 0 0 1 14 0v28c0 18-10 30-26 30S22 76 22 62V50a7 7 0 0 1 14 0v6"/>';
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#c8322a}.h{font:800 104px/.88 T;text-transform:uppercase;margin-top:12px}
.pg{position:absolute;inset:0;padding:170px 80px 0}.src{position:absolute;left:80px;right:80px;bottom:46px;font:600 22px/1.4 C;color:#6b6770}
.r{display:grid;grid-template-columns:150px 1fr;gap:24px;border-top:3px solid #1c1b1f1f;padding:18px 0}.d{font:800 64px/.9 T;color:#c8322a}.d small{display:block;font:700 24px T;letter-spacing:.1em;color:#6b6770;margin-top:4px}
.bg{position:absolute;inset:0;background-size:cover}.pg>p:not(.src),.pg>div:not(.bg){position:relative}.ico{position:absolute;width:520px;height:520px;right:-70px;bottom:-40px;opacity:.1}
.r b{display:block;font:800 42px/1 T;text-transform:uppercase}.r span{display:block;font:600 28px/1.3 C;margin-top:6px}`;
const riga = (g, w, b, s) => `<div class="r"><p class="d">${g}<small>${w}</small></p><div><b>${b}</b><span>${s}</span></div></div>`;
const S = [
`<div class="pg" style="background:#1c1b1f;color:#fff">${bg('aereo3.jpg', 'linear-gradient(180deg,#1c1b1fee 0%,#1c1b1fcc 45%,#1c1b1f99 75%,#1c1b1fee 100%)')}<p class="k" style="color:#ff8f86">Sulla mappa, per ora</p>
<p style="font:800 150px/.84 T;text-transform:uppercase;margin-top:14px">Dicembre<br>non si<br><span style="color:#ff5a4e">ferma.</span></p>
<p style="font:600 40px/1.3 C;margin-top:34px;width:470px;color:#e8e4dd">${N} mobilitazioni in ${NC} città, da oggi a Santo Stefano.</p>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:40px;top:600px;width:440px;height:512px"><path d="${pathItalia}" fill="#1c1b1fcc" stroke="#ffffff55" stroke-width="3"/>${dots}</svg>
<p style="position:absolute;left:80px;bottom:60px;font:700 32px T;letter-spacing:.1em;text-transform:uppercase;color:#ff8f86">Scorri →</p></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f">${bg('s-bre.jpg', 'linear-gradient(180deg,#f6f3eef0 0%,#f6f3eee8 68%,#f6f3ee99 84%,#f6f3ee55 100%)', 'center 30%')}${ico(MEGA,'color:#c8322a;opacity:.12')}<p class="k">In piazza</p><p class="h">Presidi e cortei</p><div style="margin-top:26px">
${riga('16', 'mer · 10:30', 'Roma · Piazza Capranica', 'Presidio della formazione professionale per il contratto (FLC CGIL, CISL Scuola, UIL Scuola)')}
${riga('16', 'mer · 12:00', 'Vasto · Municipio', 'Sciopero e presidio dei dipendenti comunali (FP CGIL, UIL FP)')}
${riga('17', 'gio · 12:00', 'Roma · Piazza Capranica', 'Presidio FLC CGIL per salari e precariato')}
${riga('19', 'sab', 'Firenze · verso Palazzo Vecchio', 'Corteo sul diritto all\'abitare e il caro affitti')}
${riga('19', 'sab', 'Brescia · Largo Formentone', 'Mobilitazione cittadina')}
${riga('23', 'mer · 20:30', 'Torino', 'Incontro sull\'azione nonviolenta di piazza')}</div>
<p class="src">Fonti: schede della mappa con i comunicati degli organizzatori.</p></div>`,
`<div class="pg" style="background:#2c5eb0;color:#fff">${bg('s-strada1.jpg', 'linear-gradient(180deg,#2c5eb0f2 0%,#2c5eb0e0 52%,#2c5eb088 78%,#2c5eb055 100%)')}<p class="k" style="color:#cfe0ff">Scioperi</p><p class="h">Chi si ferma</p><div style="margin-top:26px;--c:#fff">
${riga('18', 'ven', 'Scuola · nazionale', 'Sciopero del personale scolastico')}
${riga('18', 'ven', 'Musei · nazionale', 'Personale Ales nei musei (Filcams, Fisascat, UILTuCS)')}
${riga('19', 'sab', 'Vigili del fuoco · nazionale', 'Sciopero di CONAPO, FNS CISL, CONFSAL')}
${riga('21', 'lun', 'Poste · Emilia-Romagna', 'Sciopero del personale di Poste Italiane')}
${riga('25-26', 'Natale', 'Commercio · Calabria', 'Sciopero nei giorni di festa (Filcams, Uiltucs)')}</div>
<p class="src" style="color:#cfe0ff">Fonti: schede della mappa, sindacati promotori.</p></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><svg class="bg" viewBox="0 0 1080 1350" style="opacity:.16"><path d="M-20 1180 C 300 1000, 420 1260, 700 1080 S 1000 860, 1110 900" stroke="#c8322a" stroke-width="14" stroke-dasharray="2 34" stroke-linecap="round" fill="none"/><path d="M-20 260 C 260 380, 600 140, 1110 300" stroke="#1c1b1f" stroke-width="8" stroke-dasharray="40 24" fill="none"/></svg>${ico(TRENO,'color:#1c1b1f;opacity:.09')}<p class="k">Possibili disagi</p><p class="h">Trasporti</p><div style="margin-top:26px">
${riga('15', 'oggi', 'Taxi · nazionale · Roma', 'Sciopero dei taxi; a Roma anche il trasporto pubblico locale')}
${riga('15', 'oggi', 'Bologna · Fiumicino', 'Controllo voli ENAV a Bologna; bus a Fiumicino')}
${riga('16', 'mer', 'Treni Italo · nazionale', 'Dalle 9:01. Anche FS Sud Est nel Leccese')}
${riga('16', 'mer', 'Bus · Genova, Firenze, Alessandria', 'AMT, Autolinee Toscane e trasporto locale')}
${riga('17', 'gio', 'Appalti ferroviari · nazionale', 'Pulizie e servizi nelle stazioni e sui treni')}</div>
<p style="font:600 28px/1.3 C;margin-top:20px;color:#3a383e">Orari e fasce garantite cambiano da azienda ad azienda: controlla prima di partire.</p>
<p class="src">Fonti: schede della mappa, calendario scioperi del MIT.</p></div>`,
`<div class="pg" style="background:#c8322a;color:#fff;padding-top:190px">
<svg class="bg" viewBox="0 0 1080 1350"><circle cx="860" cy="760" r="420" fill="#d8443b"/><circle cx="860" cy="760" r="300" fill="#e0544a" opacity=".6"/></svg>
<p style="font:800 118px/.88 T;text-transform:uppercase">Manca la<br>tua piazza?</p>
<div style="width:520px;margin-top:34px"><p style="font:600 38px/1.35 C;color:#ffe9e6">Aggiungila su mappadellarivolta.org con il link alla locandina o al comunicato. Senza account.</p>
<p style="font:700 32px/1.3 C;margin-top:18px">Link in bio.</p>
<p style="font:800 58px/.95 T;text-transform:uppercase;margin-top:44px">Condividi con chi scende in piazza.</p>
<div style="display:inline-flex;align-items:center;gap:16px;margin-top:34px;background:#fff;color:#1c1b1f;padding:16px 26px;border-radius:60px;font:800 38px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 18px;font-size:30px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 27px/1.35 C;margin-top:26px">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p></div>
<div style="position:absolute;right:56px;top:400px;width:404px;height:860px;border-radius:62px;background:#1c1b1f;padding:14px;box-shadow:0 40px 80px #0000004d;transform:rotate(4deg)">
<div style="width:100%;height:100%;border-radius:50px;overflow:hidden;background:#1c1b1f;padding-top:50px"><img src="${img('sito-telefono.png').replace('jpeg','png')}" style="width:100%;display:block"></div>
<div style="position:absolute;top:26px;left:50%;transform:translateX(-50%);width:110px;height:30px;border-radius:20px;background:#1c1b1f"></div></div>
<p class="src" style="color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const lt = [1, 3].includes(i);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}${i === 2 ? '.d{color:#ffd166}.d small{color:#cfe0ff}.r{border-color:#ffffff40}' : ''}</style></head><body>${S[i]}<div class="m" style="color:${lt ? '#1c1b1f' : '#fff'}"><i style="${[2, 4].includes(i) ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => { const s = document.querySelector('.src'); const t = s ? s.getBoundingClientRect().top : 1300; return [t, Math.max(...[...document.querySelectorAll('.r, .pg > p:not(.src), .pg > div:not(.bg)')].map((e) => e.getBoundingClientRect().bottom))]; });
  if (f[1] > f[0] - 8) console.log('SOVRAPPOSTO', i + 1, f.map(Math.round));
  await p.screenshot({ path: `out/d15-0${i + 1}.png` }); }
await b.close(); console.log('ok', N, NC);
