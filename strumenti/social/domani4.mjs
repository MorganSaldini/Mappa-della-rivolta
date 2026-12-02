// Carosello "Da stasera alle 21: lo sciopero generale ora per ora" (1080x1350, 6 slide). Uso: node domani4.mjs
// Dati: /api/mobilitazioni letto il 02/12/2026 16:45 UTC (eventi del 4/12) + verifica web del 2/12 (vedi bozze/2026-12-03-1215.md).
import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
const PUNTI = [[41.9093, 12.5014, 'presidio'], [44.4072, 8.934, 'sciopero_categoria'], [44.6983, 10.6312, 'sciopero_categoria'], [41.8931, 12.4828, 'sciopero_categoria']];
const mappa = (w, h, fondo, bordo) => `<svg viewBox="0 0 ${W} ${H}" style="width:${w}px;height:${h}px"><path d="${pathItalia}" fill="${fondo}" stroke="${bordo}" stroke-width="2"/>${PUNTI.map(([la, ln, t]) => { const [x, y] = xy(la, ln); return `<circle cx="${x}" cy="${y}" r="22" fill="${COL[t]}" stroke="#fff" stroke-width="6"/>`; }).join('')}</svg>`;
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.h{font:800 112px/.9 T;text-transform:uppercase}.tx{font:600 42px/1.32 C}
.tl{position:relative;margin-top:60px;padding-left:200px}.tl:before{content:'';position:absolute;left:168px;top:16px;bottom:16px;width:6px;background:#1c1b1f}
.tl div{position:relative;margin-bottom:44px}.tl div:before{content:'';position:absolute;left:-46px;top:12px;width:28px;height:28px;border-radius:50%;background:#c8322a;border:5px solid #f6f3ee}
.tl em{position:absolute;left:-200px;width:140px;text-align:right;font:800 54px/1.05 T;font-style:normal}.tl em small{display:block;font:700 24px T;letter-spacing:.08em;color:#8a8590;text-transform:uppercase}
.tl b{display:block;font:800 56px/1.05 T;text-transform:uppercase}.tl span{font:600 38px/1.25 C;color:#4a474f}
.g{border-top:2px solid #3a383e;padding:40px 0}.g b{display:block;font:800 52px T;text-transform:uppercase}.g p{font:800 96px/1 T;color:#ffd166;margin-top:6px}.g span{font:600 32px/1.3 C;color:#cfcad3}
.c{display:grid;grid-template-columns:250px 1fr;gap:24px;align-items:baseline;border-top:2px solid #d8d2c8;padding:11px 0}.c b{font:800 44px T;text-transform:uppercase}.c span{font:600 34px/1.22 C}.c small{display:block;font:600 24px C;color:#8a8590}
.e{display:grid;grid-template-columns:34px 1fr;gap:18px;border-top:2px solid #d8d2c8;padding:24px 0}.e i{width:30px;height:30px;border-radius:50%;margin-top:6px}.e b{display:block;font:800 48px/1 T;text-transform:uppercase}.e span{font:600 36px/1.25 C;color:#4a474f}`;
const S = [
// 1. copertina: orologio delle 21
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff">
<svg viewBox="0 0 400 400" style="position:absolute;right:50px;top:130px;width:520px;height:520px"><circle cx="200" cy="200" r="186" fill="#26252a" stroke="#c8322a" stroke-width="14"/>
${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${200 + 150 * Math.sin(a)}" y1="${200 - 150 * Math.cos(a)}" x2="${200 + 170 * Math.sin(a)}" y2="${200 - 170 * Math.cos(a)}" stroke="#fff" stroke-width="${i % 3 ? 4 : 9}"/>`; }).join('')}
<line x1="200" y1="200" x2="${200 + 95 * Math.sin(-Math.PI / 2)}" y2="${200 - 95 * Math.cos(-Math.PI / 2)}" stroke="#fff" stroke-width="16" stroke-linecap="round"/><line x1="200" y1="200" x2="200" y2="58" stroke="#c8322a" stroke-width="9" stroke-linecap="round"/><circle cx="200" cy="200" r="14" fill="#c8322a"/></svg>
<div style="position:absolute;left:80px;right:80px;bottom:120px"><p class="k" style="color:#ff8f86">Giovedì 3 dicembre</p><p style="font:800 150px/.86 T;text-transform:uppercase;margin-top:16px">Da stasera<br>alle 21</p>
<p style="font:800 64px/1 T;text-transform:uppercase;margin-top:22px;color:#ffd166">Lo sciopero generale, ora per ora</p>
<p class="tx" style="margin-top:26px;color:#d9d4dc">Treni, autostrade, voli, bus e metro: quando si fermano e quando sono garantiti. Salvalo per domani.</p></div></div>`,
// 2. linea del tempo
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:160px 80px 0"><p class="k">Gio 3 → ven 4 dicembre</p><p class="h" style="margin-top:12px">Ora per ora</p>
<div class="tl">${[['21:00', 'gio', 'Si fermano i treni', 'Trenitalia, Italo e Trenord'], ['22:00', 'gio', 'Autostrade', 'può fermarsi il personale dei caselli'], ['00:00', 'ven', 'Tutte le categorie', 'pubbliche e private, per tutta la giornata. Anche i voli'], ['9-13', 'ven', 'Vigili del fuoco', 'quattro ore di sciopero'], ['21:00', 'ven', 'Ripartono i treni', ''], ['22:00', 'ven', 'Fine in autostrada', '']].map(([o, g, t, s]) => `<div><em>${o}<small>${g}</small></em><b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>`).join('')}</div></div>`,
// 3. fasce garantite
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:160px 70px 0"><p class="k" style="color:#ff8f86">Se devi partire</p><p class="h" style="margin:12px 0 30px">Le fasce<br>garantite</p>
<div class="g"><b>Treni regionali</b><p>6 – 9 · 18 – 21</p><span>Frecce e Intercity: c'è l'elenco dei treni garantiti sui siti delle compagnie.</span></div>
<div class="g"><b>Voli in partenza</b><p>7 – 10 · 18 – 21</p><span>Garantiti anche i voli di Stato, sanitari e di soccorso.</span></div>
<div class="g" style="border-bottom:2px solid #3a383e"><b>Rimborsi</b><span style="display:block;margin-top:8px;font-size:36px;color:#fff">Frecce e Intercity: rimborso intero fino alla partenza. Regionali: chiedilo entro le 23:59 di giovedì.</span></div></div>`,
// 4. bus e metro
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:140px 80px 0"><p class="k">Bus, tram e metro · fasce garantite ven 4</p><p class="h" style="font-size:86px;margin:12px 0 22px">Quando passano<br>di sicuro</p>

${[['Roma', 'fino alle 8:29 · 17 – 19:59', 'Atac, Cotral'], ['Milano', 'fino alle 8:45 · 15 – 18', 'Atm'], ['Napoli', '5:30 – 8:30 · 17 – 20', 'Anm'], ['Genova', '6 – 9 · 17:30 – 20:30', 'Amt, urbano'], ['Bologna', 'fino alle 8:30 · 16:30 – 19:30', 'Tper, anche Ferrara'], ['Firenze', '6:30 – 9:30 · 17 – 20', 'tramvia'], ['Venezia', '6 – 8:59 · 16:30 – 19:29', 'Actv'], ['Bari', '5:30 – 8:29 · 12:30 – 15:29', 'Amtab']].map(([a, b, c]) => `<div class="c"><b>${a}</b><span>${b}<small>${c}</small></span></div>`).join('')}
<p style="font:600 27px/1.3 C;color:#8a8590;margin-top:16px">Torino, Palermo e altre città: guarda il sito della tua azienda.</p></div>`,
// 5. sulla mappa venerdì
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:160px 80px 0"><div style="position:absolute;right:40px;top:110px;opacity:.9">${mappa(360, 419, '#e6e0d6', '#e6e0d6')}</div>
<p class="k">Sulla mappa, venerdì 4</p><p class="h" style="font-size:100px;margin-top:12px">Dove e<br>chi</p>
<div style="margin-top:110px">${[[COL.sciopero_generale, 'Tutta Italia', 'Sciopero generale: CUB, SGB, ADL Varese, SI Cobas e altri sindacati di base'], [COL.presidio, 'Roma · ore 11', 'Presidio USB davanti al Ministero dei Trasporti, piazzale di Porta Pia'], [COL.sciopero_categoria, 'Liguria · 24 ore', 'Sciopero della sanità (Fp CGIL, Uil Fp)'], [COL.sciopero_categoria, 'Reggio Emilia', 'Sciopero nel gruppo Iren (sindacati di CGIL, CISL e UIL)']].map(([c, a, b]) => `<div class="e"><i style="background:${c}"></i><div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div>
<p style="font:700 34px/1.3 C;color:#c8322a;margin-top:22px">Il corteo della tua città non c'è? Aggiungilo con il link al comunicato.</p></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:190px 80px 0"><p class="k" style="color:#ffd5d1">Domattina, prima di uscire</p><p style="font:800 124px/.88 T;text-transform:uppercase;margin-top:16px">Ricontrolla<br>gli orari</p>
<p class="tx" style="margin-top:30px;color:#ffe9e6">Uno sciopero può cambiare fino all'ultimo. Fa fede l'avviso della tua azienda di trasporto.</p><p class="tx" style="margin-top:18px;color:#ffe9e6">Su mappadellarivolta.org trovi tutto il 4 dicembre con il filtro «Un giorno preciso».</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:44px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 30px C;margin-top:34px">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p style="position:absolute;left:80px;right:80px;bottom:52px;font:600 23px/1.4 C;color:#ffe1de">Fonti: schede della mappa, CUB, Sky TG24, RDS, Sbircia la notizia (1/12). La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = i === 0 || i === 2 || i === 5; await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 5 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div.c,div.e,div.g,.tl div')].map((e) => e.getBoundingClientRect().bottom))); if (f > 1330) console.log('FUORI', i + 1, f);
  await p.screenshot({ path: `out/d3-0${i + 1}.png` }); }
await b.close(); console.log('ok');
