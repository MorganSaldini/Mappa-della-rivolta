// Carosello EVENTI "Il weekend in piazza, ora per ora" — venerdì 11/12/2026 (1080x1350, 6 slide). Uso: node weekend11.mjs
// Dati: /api/mobilitazioni letto il 10/12/2026 15:46 UTC (58 eventi, aggiornato 10/12 11:00). Solo `verificato` con fonte, 11-13/12:
// ven 11 L'Aquila presidio Flai-Fai-Uila (Prefettura); sab 12 Cosenza corteo Cgil; sab 12 Roma corteo USB; dom 13 niente.
// Esclusi: tipo "altro" ("L'Europa brucia?" Genova 11/12, due schede); presidio Bologna 11/12 contro la partita Virtus-Maccabi (fonte solo Instagram
// degli organizzatori, titolo da sistemare, contesto delle tensioni del 2025: si chiede all'utente). Vedi bozze/2026-12-11-1215.md.
// Verifica web 10/12: Cosenza ritrovo ore 12 piazza Loreto → piazza dei Bruzi (Cosenza Channel 4/12, cgil.it 6/12); Roma ore 14 piazza della Repubblica
// (Contropiano 8/12, usb.it 4/12); L'Aquila ora non indicata (cgil.it 6/12, laquilablog); 7-13/12 nessuno sciopero di treni e aerei (Virgilio).
import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
const PT = { aq: xy(42.3506, 13.3995), cs: xy(39.2988, 16.254), rm: xy(41.9028, 12.4964) };
const pin = ([x, y], c, r = 22) => `<circle cx="${x}" cy="${y}" r="${r + 14}" fill="none" stroke="${c}" stroke-width="5" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="6"/>`;
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.h{font:800 112px/.9 T;text-transform:uppercase}.tx{font:600 42px/1.32 C}.sm{font:600 26px/1.4 C;color:#6a6670}
.tl{position:relative;margin-top:10px}.tl .r{display:grid;grid-template-columns:210px 1fr;gap:26px;padding:36px 0;border-top:2px solid #d8d2c8}
.tl .r em{font:800 58px/.95 T;font-style:normal;text-transform:uppercase}.tl .r em small{display:block;font:700 26px T;letter-spacing:.1em;color:#8a8590;margin-bottom:4px}
.tl .r p{font:600 40px/1.25 C}.tl .r p b{display:flex;align-items:center;gap:14px;font:800 46px/1.05 T;text-transform:uppercase;margin-bottom:4px}.tl .r p b i{flex:none;width:26px;height:26px;border-radius:50%}
.tl .r.v p{color:#b3ada4;font-style:italic}
.box{border-top:3px solid currentColor;padding:18px 0}.box small{display:block;font:700 30px T;letter-spacing:.1em;text-transform:uppercase}.box p{font:600 44px/1.28 C;margin-top:8px}.box{padding:26px 0}
.dd{display:flex;gap:16px}.dd div{flex:1;border-radius:18px;padding:18px 20px;border:2px solid #3a383e}.dd div small{display:block;font:700 28px T;letter-spacing:.1em;text-transform:uppercase;color:#8a8590}
.dd div b{display:block;font:800 64px/1 T;margin:4px 0 8px}.dd div p{font:600 28px/1.25 C;color:#e8e4dd}.dd div.on{background:#fff;border-color:#fff}.dd div.on b{color:#1c1b1f}.dd div.on p{color:#3a383e}`;
const S = [
// 1. copertina: tre giorni, tre punti
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:180px 70px 0"><p class="k" style="color:#ff8f86">11 – 13 dicembre</p>
<p style="font:800 168px/.84 T;text-transform:uppercase;margin:18px 0 0">Il weekend<br>in piazza</p>
<p style="font:700 54px T;text-transform:uppercase;color:#ffd166;margin-top:14px">ora per ora</p>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:20px;top:520px;width:500px;height:581px"><path d="${pathItalia}" fill="#34313a"/>${pin(PT.aq, COL.presidio, 18)}${pin(PT.rm, COL.corteo)}${pin(PT.cs, COL.corteo)}</svg>
<div style="position:absolute;left:70px;top:640px;width:470px"><p class="tx" style="color:#e8e4dd">Oggi un presidio all'Aquila.</p><p class="tx" style="color:#e8e4dd;margin-top:18px">Sabato <b style="color:#ffd166">due manifestazioni nazionali</b>: una a Roma, una a Cosenza.</p><p class="tx" style="color:#8a8590;margin-top:18px">Domenica, per ora, niente.</p></div></div>`,
// 2. linea del tempo
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:180px 80px 0"><p class="k">Ora per ora</p><p class="h" style="font-size:100px;margin:12px 0 22px">Dove e quando</p>
<div class="tl">
<div class="r"><em><small>Ven 11</small>In giornata</em><p><b><i style="background:${COL.presidio}"></i>L'Aquila</b>Presidio davanti alla Prefettura. Flai Cgil, Fai Cisl, Uila Uil.</p></div>
<div class="r"><em><small>Sab 12</small>Ore 12</em><p><b><i style="background:${COL.corteo}"></i>Cosenza</b>Ritrovo in piazza Loreto, corteo fino a piazza dei Bruzi. Cgil.</p></div>
<div class="r"><em><small>Sab 12</small>Ore 14</em><p><b><i style="background:${COL.corteo}"></i>Roma</b>Concentramento in piazza della Repubblica. USB.</p></div>
<div class="r v" style="border-bottom:2px solid #d8d2c8"><em><small>Dom 13</small>—</em><p>Ancora niente sulla mappa.</p></div></div>
<p class="sm" style="margin-top:30px;font-size:29px">Treni e aerei: nessuno sciopero in questi giorni. Ore e luoghi possono cambiare, controlla la scheda sulla mappa.</p></div>`,
// 3. L'Aquila
`<div style="position:absolute;inset:0;background:${COL.presidio};color:#fff;padding:190px 80px 0"><p class="k" style="color:#ffe2c2">Oggi · L'Aquila</p><p class="h" style="margin:14px 0 34px">Il lavoro<br>nei campi</p>
<div class="box"><small style="color:#ffe2c2">Cosa</small><p>Un presidio davanti alla Prefettura, promosso da Flai Cgil, Fai Cisl e Uila Uil.</p></div>
<div class="box"><small style="color:#ffe2c2">Perché, secondo i sindacati</small><p>Caporalato, intermediazione irregolare di manodopera, il trasporto dei braccianti.</p></div>
<div class="box" style="border-bottom:3px solid #fff"><small style="color:#ffe2c2">Cosa chiedono</small><p>Di essere ricevuti in Prefettura, dopo mesi di richieste rimaste senza risposta.</p></div>
<p style="font:600 26px/1.4 C;color:#ffe2c2;margin-top:22px">Fonti: cgil.it (6/12), laquilablog. L'ora non è indicata nei comunicati.</p></div>`,
// 4. Cosenza
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:170px 80px 0"><p class="k">Sabato 12 · Cosenza</p><p class="h" style="font-size:108px;margin:12px 0 14px">Manifestazione nazionale Cgil</p>
<p style="font:600 34px/1.3 C;color:#6a6670;font-style:italic">«Una e indivisibile. L'Italia riparte dal Mezzogiorno»</p>
<div style="display:flex;align-items:flex-end;gap:30px;margin:34px 0 26px"><p style="font:800 150px/.85 T;color:#c8322a">Ore 12</p><p style="font:700 48px/1.05 T;text-transform:uppercase;padding-bottom:6px">Piazza Loreto<br><span style="color:#8a8590">→ piazza dei Bruzi</span></p></div>
<div class="box" style="color:#1c1b1f;border-bottom:3px solid #1c1b1f"><small style="color:#c8322a">I temi, secondo la Cgil</small><p>Salari e pensioni, sanità e scuola pubbliche, lavoro al Sud, no all'autonomia differenziata. Chiude Maurizio Landini.</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:40px;bottom:40px;width:300px;height:349px"><path d="${pathItalia}" fill="#e6e0d6"/><circle cx="${PT.cs[0]}" cy="${PT.cs[1]}" r="34" fill="none" stroke="#c8322a" stroke-width="5" opacity=".5"/><circle cx="${PT.cs[0]}" cy="${PT.cs[1]}" r="18" fill="#c8322a"/></svg>
<p style="position:absolute;left:80px;width:560px;bottom:60px;font:600 26px/1.4 C;color:#6a6670">Fonti: cgil.it (6/12), Cosenza Channel (4/12). Ore e luoghi possono cambiare: controlla la scheda.</p></div>`,
// 5. Roma
`<div style="position:absolute;inset:0;background:${COL.corteo};color:#fff;padding:160px 80px 0"><p class="k" style="color:#ffd5d1">Sabato 12 · Roma</p><p class="h" style="margin:14px 0 40px">Manifestazione<br>nazionale USB</p>
<p style="font:800 150px/.9 T">Ore 14</p><p style="font:700 64px/1.05 T;text-transform:uppercase;margin-top:10px">Piazza della Repubblica</p>
<p class="tx" style="margin-top:44px;color:#ffe9e6;width:560px">Con sindacati di base, studenti e associazioni. Al centro il carovita, il riarmo, stipendi e pensioni.</p>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:40px;bottom:40px;width:344px;height:400px"><path d="${pathItalia}" fill="#b02a23"/><circle cx="${PT.rm[0]}" cy="${PT.rm[1]}" r="34" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><circle cx="${PT.rm[0]}" cy="${PT.rm[1]}" r="18" fill="#fff"/></svg>
<p style="position:absolute;left:80px;width:520px;bottom:60px;font:600 26px/1.4 C;color:#ffd5d1">Fonti: usb.it (4/12), Contropiano (8/12), Radio Onda d'Urto (10/12). Ore e luoghi possono cambiare: controlla la scheda.</p></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:180px 80px 0"><p class="k" style="color:#ff8f86">Domenica è vuota</p><p style="font:800 118px/.88 T;text-transform:uppercase;margin-top:16px">Davvero non<br>succede niente?</p>
<p class="tx" style="margin-top:30px;color:#e8e4dd">Se nella tua città c'è un presidio o un'assemblea, mettilo sulla mappa: «+ Aggiungi un luogo» e il link al comunicato. Niente account.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="position:absolute;left:80px;right:80px;bottom:52px;font:600 23px/1.4 C;color:#b3ada4">Fonti: schede della mappa, cgil.it, usb.it, Cosenza Channel, Contropiano, Radio Onda d'Urto, laquilablog, Virgilio. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = [0, 2, 4, 5].includes(i); await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 2 || i === 4 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div.box,div.r')].filter((e) => getComputedStyle(e).position !== 'absolute' && !e.closest('[style*="position:absolute;left"]')).map((e) => e.getBoundingClientRect().bottom))); if (f > 1300) console.log('FUORI', i + 1, f);
  await p.screenshot({ path: `out/w11-0${i + 1}.png` }); }
await b.close(); console.log('ok');
