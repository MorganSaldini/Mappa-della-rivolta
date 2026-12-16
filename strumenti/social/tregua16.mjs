// Carosello 16/12/2026: la tregua di Natale sugli scioperi dei trasporti, vista sulla mappa
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const PASS = /AMT|trasporto pubblico|bus|ferrov|Italo|tranvia|ENAV|Mobilità di Marca|RFI|AMAT|Trenitalia|Sud Est|Taxi|taxi/;
const NO = /merci|Cargo|Rail Traction|Security|autostrade|pulizie/i;
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi.filter((e) => e.stato === 'verificato' && e.data >= '2026-12-16' && e.data <= '2027-01-31' && PASS.test(e.titolo) && !NO.test(e.titolo));
const giorni = []; for (let d = new Date('2026-12-16T12:00Z'); d <= new Date('2027-01-31T12:00Z'); d.setUTCDate(d.getUTCDate() + 1)) giorni.push(d.toISOString().slice(0, 10));
const conta = Object.fromEntries(giorni.map((g) => [g, ev.filter((e) => e.data === g).length]));
console.log(Object.entries(conta).filter(([, n]) => n).map(([g, n]) => g.slice(5) + ':' + n).join(' '));
const img = (f) => 'data:image/' + (f.endsWith('png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync('foto-d15/' + f).toString('base64');
const ico = (d, st) => `<svg viewBox="0 0 100 100" style="position:absolute;${st}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const BUS = '<rect x="18" y="14" width="64" height="62" rx="10"/><path d="M18 46h64M30 26h40"/><circle cx="32" cy="62" r="4"/><circle cx="68" cy="62" r="4"/><path d="M28 76v10M72 76v10"/>';
const TRENO = '<rect x="24" y="12" width="52" height="62" rx="12"/><path d="M24 44h52M36 26h28"/><circle cx="37" cy="59" r="4"/><circle cx="63" cy="59" r="4"/><path d="M34 74l-10 14M66 74l10 14M30 84h40"/>';
const AEREO = '<path d="M50 10c4 0 6 6 6 12v20l30 16v8l-30-8v18l8 6v6l-14-4-14 4v-6l8-6V58l-30 8v-8l30-16V22c0-6 2-12 6-12z"/>';
// striscia del tempo: x per giorno, pallini impilati
const tl = (w, h, scuro) => { const dx = w / giorni.length, ink = scuro ? '#fff' : '#1c1b1f';
  const i0 = giorni.indexOf('2026-12-17'), i1 = giorni.indexOf('2027-01-07');
  let s = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="overflow:visible">`;
  s += `<rect x="${i0 * dx}" y="0" width="${(i1 - i0 + 1) * dx}" height="${h - 40}" fill="${scuro ? '#ffffff14' : '#2e8b5722'}" rx="10"/>`;
  s += `<text x="${(i0 + (i1 - i0 + 1) / 2) * dx}" y="${(h - 40) / 2 + 12}" text-anchor="middle" font-family="T" font-weight="800" font-size="34" fill="${scuro ? '#9fe0b5' : '#2e8b57'}" letter-spacing="2">TREGUA DI NATALE</text>`;
  s += `<line x1="0" x2="${w}" y1="${h - 40}" y2="${h - 40}" stroke="${ink}" stroke-opacity=".35" stroke-width="3"/>`;
  giorni.forEach((g, i) => { const n = conta[g]; for (let k = 0; k < n; k++) s += `<circle cx="${(i + .5) * dx}" cy="${h - 58 - k * 22}" r="9" fill="#c8322a" stroke="${scuro ? '#1c1b1f' : '#f6f3ee'}" stroke-width="3"/>`;
    if (['2026-12-16', '2027-01-01', '2027-01-15', '2027-01-31'].includes(g) || g.endsWith('-25')&&g.startsWith('2026')) { const lab = { '2026-12-16': '16 dic', '2026-12-25': 'Natale', '2027-01-01': '1 gen', '2027-01-15': '15 gen', '2027-01-31': '31 gen' }[g];
      s += `<line x1="${(i + .5) * dx}" x2="${(i + .5) * dx}" y1="${h - 40}" y2="${h - 30}" stroke="${ink}" stroke-width="3"/><text x="${(i + .5) * dx}" y="${h - 2}" text-anchor="middle" font-family="C" font-weight="700" font-size="24" fill="${ink}" fill-opacity=".75">${lab}</text>`; } });
  return s + '</svg>'; };
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#c8322a}.h{font:800 100px/.88 T;text-transform:uppercase;margin-top:12px}
.pg{position:absolute;inset:0;padding:170px 80px 0}.src{position:absolute;left:80px;right:80px;bottom:46px;font:600 22px/1.4 C;color:#6b6770}
.t{font:600 38px/1.35 C;margin-top:26px}.r{display:grid;grid-template-columns:160px 1fr;gap:24px;border-top:3px solid #1c1b1f1f;padding:18px 0}.d{font:800 60px/.9 T;color:#c8322a}.d small{display:block;font:700 24px T;letter-spacing:.1em;color:#6b6770;margin-top:4px}
.r b{display:block;font:800 40px/1 T;text-transform:uppercase}.r span{display:block;font:600 28px/1.3 C;margin-top:6px}
.box{border-radius:28px;padding:30px 36px;margin-top:22px}.box b{display:block;font:800 52px/1 T;text-transform:uppercase}.box span{display:block;font:600 30px/1.3 C;margin-top:8px}`;
const riga = (g, w, b, s) => `<div class="r"><p class="d">${g}<small>${w}</small></p><div><b>${b}</b><span>${s}</span></div></div>`;
const S = [
`<div class="pg" style="background:#1c1b1f;color:#fff"><p class="k" style="color:#ff8f86">Tornare a casa per le feste</p>
<p style="font:800 300px/.8 T;margin-top:20px;color:#ff5a4e">+48%</p>
<p style="font:600 40px/1.3 C;margin-top:26px;width:900px;color:#e8e4dd">In media quanto costano in più i voli nazionali per Natale, secondo Federconsumatori.</p>
<div style="position:absolute;left:80px;right:80px;top:700px;display:flex;gap:30px;align-items:center">
<div style="flex:1;background:#f6f3ee;color:#1c1b1f;border-radius:18px;padding:26px 30px;transform:rotate(-2deg);border-left:14px dashed #1c1b1f"><p style="font:700 26px T;letter-spacing:.1em;text-transform:uppercase;color:#6b6770">Milano → Sud · A/R · parti il 16/12</p><p style="font:800 100px/1 T;margin-top:8px">144 €</p></div>
<p style="font:800 80px T;color:#ff5a4e">→</p>
<div style="flex:1;background:#ff5a4e;color:#fff;border-radius:18px;padding:26px 30px;transform:rotate(2deg);border-left:14px dashed #1c1b1f"><p style="font:700 26px T;letter-spacing:.1em;text-transform:uppercase;color:#ffe1de">Stessa tratta · parti il 23/12</p><p style="font:800 100px/1 T;margin-top:8px">282 €</p></div></div>
<p style="position:absolute;left:80px;top:940px;font:600 24px C;color:#a8a3ad">Medie Facile.it e Consumerismo, rientro il 6 gennaio.</p>
<div style="position:absolute;left:80px;right:80px;bottom:120px;background:#9fe0b5;color:#1c1b1f;border-radius:24px;padding:30px 36px"><p style="font:800 64px/.95 T;text-transform:uppercase">E da domani scatta la tregua.</p><p style="font:600 32px/1.3 C;margin-top:10px">Niente scioperi dei trasporti fino al 7 gennaio. Scorri →</p></div></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k" style="color:#2e8b57">Cos'è</p><p class="h">La tregua<br>di Natale</p>
<p class="t">Nei giorni di viaggio più intenso la legge sugli scioperi nei servizi pubblici essenziali vieta di scioperare nei trasporti. Si chiama "franchigia".</p>
<div class="box" style="background:#fff"><b>Bus, metro, tram, taxi</b><span>Niente scioperi dal 17 dicembre al 7 gennaio</span></div>
<div class="box" style="background:#fff"><b>Treni e aerei</b><span>Niente scioperi dal 18 dicembre al 7 gennaio</span></div>
<p class="t" style="font-size:32px;color:#3a383e">Oggi e domani invece ci sono ancora scioperi: controlla prima di partire.</p><div style="position:absolute;left:80px;bottom:36px"><p style="font:700 24px T;letter-spacing:.1em;text-transform:uppercase;color:#6b6770;margin-bottom:14px">Scioperi dei trasporti sulla mappa, giorno per giorno</p>${tl(920, 190, false)}</div></div>`,
`<div class="pg" style="background:#2c5eb0;color:#fff"><div style="position:absolute;inset:0;background:url(${img('s-strada1.jpg')}) center/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,#2c5eb0f4 0%,#2c5eb0e6 58%,#2c5eb088 80%,#2c5eb055 100%)"></div><p class="k" style="position:relative;color:#cfe0ff">Attenzione</p><p class="h" style="position:relative">Non vale<br>per tutti</p>
<p class="t" style="position:relative">La tregua riguarda i trasporti. Gli altri settori possono scioperare anche sotto le feste. Sulla mappa ci sono già:</p><div style="position:relative;margin-top:20px">
${riga('18', 'ven', 'Scuola · nazionale', 'Sciopero del personale scolastico')}
${riga('19', 'sab', 'Vigili del fuoco · nazionale', 'Sciopero di CONAPO, FNS CISL, CONFSAL')}
${riga('25-26', 'Natale', 'Commercio · Calabria', 'Sciopero nei giorni di festa (Filcams, Uiltucs)')}</div></div>`,
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k">Possibili disagi</p><p class="h">Quando<br>si riparte</p><div style="margin-top:26px">
${riga('8', 'gen', 'Firenze · Treviso', 'Tranvia di Firenze; straordinari Mobilità di Marca')}
${riga('10', 'gen', 'Ferrovie · nazionale', 'Manutenzione dell\'infrastruttura RFI. A Palermo bus AMAT')}
${riga('15', 'gen', 'Voli · nazionale', 'Controllo del traffico aereo ENAV e Techno Sky. A Napoli anche la metro ANM')}
${riga('21', 'gen', 'Treni e bus · nazionale', 'Sciopero ferroviario e del trasporto pubblico locale')}</div>
<p style="font:600 28px/1.3 C;margin-top:20px;color:#3a383e">Orari e fasce garantite: li trovi nella scheda di ogni sciopero.</p>${ico(TRENO,"right:-60px;bottom:-60px;width:480px;height:480px;color:#1c1b1f;opacity:.08")}</div>`,
`<div class="pg" style="background:#c8322a;color:#fff;padding-top:190px">
<svg class="bg" viewBox="0 0 1080 1350" style="position:absolute;inset:0"><circle cx="860" cy="760" r="420" fill="#d8443b"/><circle cx="860" cy="760" r="300" fill="#e0544a" opacity=".6"/></svg>
<p style="position:relative;font:800 108px/.88 T;text-transform:uppercase">Non farti<br>sorprendere.</p>
<div style="position:relative;width:520px;margin-top:34px"><p style="font:600 36px/1.35 C;color:#ffe9e6">Sulla mappa premi "Iscriviti al calendario": gli scioperi verificati compaiono da soli nel calendario del telefono.</p>
<p style="font:800 56px/.95 T;text-transform:uppercase;margin-top:40px">Mandalo a chi parte per le feste.</p>
<div style="display:inline-flex;align-items:center;gap:16px;margin-top:32px;background:#fff;color:#1c1b1f;padding:16px 26px;border-radius:60px;font:800 38px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 18px;font-size:30px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 27px/1.35 C;margin-top:24px">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p></div>
<div style="position:absolute;right:56px;top:370px;width:390px;height:800px;border-radius:62px;background:#1c1b1f;padding:14px;box-shadow:0 40px 80px #0000004d;transform:rotate(4deg)">
<div style="width:100%;height:100%;border-radius:50px;overflow:hidden;background:#1c1b1f;padding-top:50px"><img src="${img('sito-elenco.png')}" style="width:100%;display:block"></div>
<div style="position:absolute;top:26px;left:50%;transform:translateX(-50%);width:110px;height:30px;border-radius:20px;background:#1c1b1f"></div></div>
<p class="src" style="color:#ffe1de">Fonti: Legge 146/1990 e regolamentazioni della Commissione di garanzia; schede della mappa. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const lt = [1, 3].includes(i);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}${i === 2 ? '.d{color:#ffd166}.d small{color:#cfe0ff}.r{border-color:#ffffff40}' : ''}</style></head><body>${S[i]}<div class="m" style="color:${lt ? '#1c1b1f' : '#fff'}"><i style="${[2, 4].includes(i) ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const bot = await p.evaluate(() => Math.max(...[...document.querySelectorAll('.pg > p, .pg > div, .r')].filter((e) => !e.classList.contains('src') && getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom)));
  if (bot > 1290) console.log('LUNGO', i + 1, Math.round(bot));
  await p.screenshot({ path: `out/t16-0${i + 1}.png` }); }
await b.close(); console.log('ok');
