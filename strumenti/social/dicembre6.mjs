// Carosello MAPPA "Dicembre sulla mappa" — domenica 6/12/2026 (1080x1350, 6 slide). Uso: node dicembre6.mjs
// Dati: /api/mobilitazioni letto il 05/12/2026 15:11 UTC (34 eventi, aggiornato 5/12 16:11). Solo `verificato` dal 7 al 31/12,
// esclusi: tipo "altro", annullati, taxi 15/12 (revocato il 4/12, Adnkronos), incontri "Clown Army" a Torino. Vedi bozze/2026-12-06-1215.md.
import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
// [giorno, tipo, lat, lng, comune]
const EV = [[7, 'sciopero_categoria', 41.9028, 12.4964, 'Roma'], [12, 'corteo', 41.9028, 12.4964, 'Roma'], [14, 'sciopero_categoria', 41.8003, 12.2389, 'Fiumicino'], [14, 'sciopero_categoria', 39.0808, 17.127, 'Crotone'], [14, 'sciopero_categoria', 39.3313, 16.183, 'Rende'],
  [15, 'sciopero_categoria', 44.5354, 11.2887, 'Bologna'], [15, 'sciopero_categoria', 45.1335, 8.4527, 'Casale Monferrato'], [16, 'sciopero_categoria', 44.4072, 8.9339, 'Genova'], [16, 'sciopero_categoria', 40.3515, 18.175, 'Lecce'], [16, 'sciopero_categoria', 41.8931, 12.4828, 'Roma'],
  [16, 'sciopero_categoria', 44.5354, 11.2887, 'Bologna'], [17, 'sciopero_categoria', 41.8931, 12.4828, 'Roma'], [18, 'sciopero_categoria', 41.8931, 12.4828, 'Roma'], [18, 'sciopero_categoria', 40.88, 14.341, 'Volla']];
const N = EV.length, COMUNI = new Set(EV.map((e) => e[4])).size, SCIOPERI = EV.filter((e) => e[1] === 'sciopero_categoria').length;
const mappa = (w, h, fondo) => `<svg viewBox="0 0 ${W} ${H}" style="width:${w}px;height:${h}px"><path d="${pathItalia}" fill="${fondo}"/>${[...EV].sort((a, b) => (a[1] === 'corteo') - (b[1] === 'corteo')).map(([, t, la, ln]) => { const [x, y] = xy(la, ln); return `<circle cx="${x}" cy="${y}" r="17" fill="${COL[t]}" stroke="#fff" stroke-width="5"/>`; }).join('')}</svg>`;
const perGiorno = {}; EV.forEach(([g, t]) => (perGiorno[g] ||= []).push(t));
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.h{font:800 112px/.9 T;text-transform:uppercase}.tx{font:600 42px/1.32 C}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:10px;margin-top:40px}.cal b{font:700 28px T;letter-spacing:.1em;text-align:center;color:#8a8590}
.cal div{height:118px;border-radius:14px;background:#fff;border:2px solid #e2dcd2;padding:8px 10px;position:relative}.cal div span{font:800 40px T}.cal div.p{background:transparent;border-color:transparent;color:#c9c3ba}
.cal div.on{border-color:#1c1b1f}.cal div p{position:absolute;left:10px;right:8px;bottom:10px;display:flex;flex-wrap:wrap;gap:5px}.cal div p i{width:20px;height:20px;border-radius:50%}
.cal div.f{background:#efe9df;border-color:#efe9df}.cal div em{position:absolute;left:10px;bottom:8px;font:700 20px/1.05 T;font-style:normal;color:#8a8590;text-transform:uppercase}
.d{display:grid;grid-template-columns:170px 1fr;gap:20px;border-top:2px solid #d8d2c8;padding:26px 0}.d em{font:800 52px/1 T;font-style:normal;text-transform:uppercase}.d em small{display:block;font:700 26px T;letter-spacing:.1em;color:#c8322a}
.d div p{font:600 39px/1.25 C;margin-bottom:8px;display:flex;gap:14px}.d div p i{flex:none;width:22px;height:22px;border-radius:50%;margin-top:9px}.d div p b{font-weight:700}.d div p span{color:#6a6670}
.n{border-top:2px solid #3a383e;padding:28px 0}.n b{display:block;font:800 60px/1 T;text-transform:uppercase;color:#ffd166}.n span{display:block;font:600 38px/1.3 C;color:#e8e4dd;margin-top:12px}`;
const giorno = (g, nome, righe) => `<div class="d"><em><small>${nome}</small>${g} dic</em><div>${righe.map(([t, a, b]) => `<p><i style="background:${COL[t]}"></i><span><b style="color:#1c1b1f">${a}</b> ${b}</span></p>`).join('')}</div></div>`;
const S = [
// 1. copertina
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff"><div style="position:absolute;right:10px;top:110px">${mappa(560, 651, '#34313a')}</div>
<div style="position:absolute;left:80px;right:80px;bottom:110px"><p class="k" style="color:#ff8f86">Da qui a Natale</p><p style="font:800 170px/.84 T;text-transform:uppercase;margin-top:16px">Dicembre<br>sulla mappa</p>
<p class="tx" style="margin-top:28px;color:#e8e4dd"><b style="color:#ffd166">${SCIOPERI} scioperi e una manifestazione nazionale</b>, in ${COMUNI} comuni. Tutti con la fonte.</p></div></div>`,
// 2. calendario
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 70px 0"><p class="k">Dicembre 2026</p><p class="h" style="margin-top:12px">Le date<br>da segnare</p>
<div class="cal">${['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((x) => `<b>${x}</b>`).join('')}
${Array.from({ length: 35 }, (_, i) => { const g = i; if (g < 1 || g > 31) return '<div class="p"></div>'; const ev = perGiorno[g];
  if (g < 7) return `<div class="p"><span>${g}</span></div>`; if (g >= 19 && g <= 31 && !ev) return `<div class="f"><span>${g}</span>${g === 19 ? '<em>niente treni<br>e aerei</em>' : ''}</div>`;
  return `<div class="${ev ? 'on' : ''}"><span>${g}</span>${ev ? `<p>${ev.map((t) => `<i style="background:${COL[t]}"></i>`).join('')}</p>` : ''}</div>`; }).join('')}</div>
<p style="font:600 30px/1.35 C;color:#4a474f;margin-top:26px"><i style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${COL.sciopero_categoria};vertical-align:-3px"></i> sciopero &nbsp; <i style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${COL.corteo};vertical-align:-3px"></i> manifestazione &nbsp; Ogni punto è un'iniziativa sulla mappa.</p></div>`,
// 3. 7-15 dicembre
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Chi si ferma · 1</p><p class="h" style="font-size:96px;margin:12px 0 26px">Dal 7 al 15</p>
${giorno(7, 'Lun', [['sciopero_categoria', 'Autotrasporto merci.', 'Nazionale, 24 ore. USB Lavoro Privato.']])}
${giorno(12, 'Sab', [['corteo', 'Roma, manifestazione nazionale USB.', 'Contro carovita e riarmo. Ore 14, piazza della Repubblica.']])}
${giorno(14, 'Lun', [['sciopero_categoria', 'Aeroporti di Fiumicino e Ciampino.', 'Aviation Services, 24 ore.'], ['sciopero_categoria', 'Bus a Crotone e a Rende.', '']])}
${giorno(15, 'Mar', [['sciopero_categoria', 'Aeroporto di Bologna.', 'ENAV, 24 ore.'], ['sciopero_categoria', 'Bus a Casale Monferrato.', 'AMC.']])}</div>`,
// 4. 16-18 dicembre
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Chi si ferma · 2</p><p class="h" style="font-size:96px;margin:12px 0 26px">Dal 16 al 18</p>
${giorno(16, 'Mer', [['sciopero_categoria', 'Treni Italo.', 'Tutto il personale dalle 9:01 alle 16:59.'], ['sciopero_categoria', 'Bus AMT a Genova.', ''], ['sciopero_categoria', 'Ferrovie del Sud Est, Lecce.', 'Dalle 8:30.'], ['sciopero_categoria', 'Pulizie all\'aeroporto di Bologna.', '']])}
${giorno(17, 'Gio', [['sciopero_categoria', 'Appalti ferroviari.', 'Nazionale.']])}
${giorno(18, 'Ven', [['sciopero_categoria', 'Scuola.', 'Docenti, educatori e Ata, tutto il giorno.'], ['sciopero_categoria', 'Trasporto merci a Volla.', 'Dalle 7 alle 11.']])}</div>`,
// 5. cose da sapere
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:150px 80px 0"><p class="k" style="color:#ff8f86">Cose da sapere</p><p class="h" style="font-size:100px;margin:12px 0 24px">Prima di<br>segnarle</p>
<div class="n"><b>Taxi: revocato</b><span>Lo sciopero nazionale dei taxi del 15 dicembre non si fa più. Lo hanno annunciato i sindacati dei tassisti il 4 dicembre.</span></div>
<div class="n"><b>Dopo il 18, treni e aerei senza scioperi</b><span>Fino al 7 gennaio c'è la franchigia di Natale: in quei giorni non sono previsti scioperi di treni e aerei.</span></div>
<div class="n" style="border-bottom:2px solid #3a383e"><b>Uno sciopero cambia?</b><span>Revoche e rinvii arrivano anche all'ultimo. Se lo scopri prima di noi, scrivilo con «Segnala un problema» nella scheda.</span></div></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:190px 80px 0"><p class="k" style="color:#ffd5d1">Manca qualcosa?</p><p style="font:800 118px/.88 T;text-transform:uppercase;margin-top:16px">Aggiungilo<br>tu</p>
<p class="tx" style="margin-top:30px;color:#ffe9e6">Uno sciopero della tua città, un presidio, un'assemblea: basta il link al comunicato. Niente account.</p>
<p class="tx" style="margin-top:18px;color:#ffe9e6">Grazie a chi segnala e a chi controlla le fonti: la mappa la fate voi.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:44px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="position:absolute;left:80px;right:80px;bottom:52px;font:600 23px/1.4 C;color:#ffe1de">Fonti: schede della mappa, USB, Adnkronos (4/12), Sbircia la notizia (1/12). La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = i === 0 || i === 4 || i === 5; await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 5 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div.d,div.n,.cal div')].map((e) => e.getBoundingClientRect().bottom))); if (f > 1330) console.log('FUORI', i + 1, f);
  await p.screenshot({ path: `out/d6-0${i + 1}.png` }); }
await b.close(); console.log('ok', { N, COMUNI, SCIOPERI });
