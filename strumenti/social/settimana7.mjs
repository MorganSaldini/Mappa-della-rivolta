// Carosello EVENTI "La settimana in piazza" — lunedì 7/12/2026 (1080x1350, 6 slide). Uso: node settimana7.mjs
// Dati: /api/mobilitazioni letto il 06/12/2026 14:54 UTC (32 eventi, aggiornato 5/12 16:11). Solo `verificato` con fonte.
// Settimana 7-13/12 sulla mappa: lun 7 autotrasporto (USB), sab 12 Roma USB. Esclusi: tipo "altro" (Critical Mass 10/12, "L'Europa brucia?" 11/12),
// incontro "Clown Army" Torino 9/12 (prudenza, come il 6/12). Prossima settimana 14-18: 12 scioperi verificati (taxi 15/12 escluso: revocato il 4/12, v-news).
// Verifica web 6/12: autotrasporto 7/12 0-24 confermato (trans.info 4/12, TrasportoEuropa 18/11); USB 12/12 ore 14 piazza della Repubblica (trasporti.usb.it 4/12).
import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
const [RX, RY] = xy(41.9028, 12.4964);
const GIORNI = [['Lun', 7, [['sciopero_categoria', 'Autotrasporto merci', 'sciopero di 24 ore']]], ['Mar', 8, [], 'Immacolata'], ['Mer', 9, []], ['Gio', 10, []], ['Ven', 11, []],
  ['Sab', 12, [['corteo', 'Roma', 'manifestazione nazionale USB, ore 14']]], ['Dom', 13, []]];
const DOPO = [[14, 3], [15, 2], [16, 4], [17, 1], [18, 2]], NDOPO = DOPO.reduce((s, [, n]) => s + n, 0);
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.h{font:800 112px/.9 T;text-transform:uppercase}.tx{font:600 42px/1.32 C}.sm{font:600 26px/1.4 C;color:#6a6670}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:12px}.wk div{height:150px;border-radius:16px;border:2px solid #3a383e;padding:12px;position:relative}
.wk div small{display:block;font:700 26px T;letter-spacing:.08em;text-transform:uppercase;color:#8a8590}.wk div b{font:800 52px/1 T}
.wk div.on{background:#fff;color:#1c1b1f;border-color:#fff}.wk div i{position:absolute;left:12px;bottom:12px;width:30px;height:30px;border-radius:50%}
.box{border-top:3px solid #1c1b1f;padding:18px 0}.box small{display:block;font:700 30px T;letter-spacing:.1em;text-transform:uppercase;color:#c8322a}.box p{font:600 37px/1.28 C;margin-top:6px}
.rg{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:center;border-top:2px solid #d8d2c8;height:118px}.rg em{font:800 46px/1 T;font-style:normal;text-transform:uppercase}.rg em small{display:block;font:700 24px T;letter-spacing:.1em;color:#8a8590}
.rg p{font:600 36px/1.2 C;display:flex;gap:14px;align-items:center}.rg p i{flex:none;width:26px;height:26px;border-radius:50%}.rg p.v{color:#b3ada4;font-style:italic}
.ch{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.ch span{font:700 36px T;text-transform:uppercase;padding:8px 20px;border-radius:40px;background:#e6e0d6}`;
const S = [
// 1. copertina: la settimana in sette caselle
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:200px 70px 0"><p class="k" style="color:#ff8f86">7 – 13 dicembre</p>
<p style="font:800 176px/.84 T;text-transform:uppercase;margin:18px 0 60px">La settimana<br>in piazza</p>
<div class="wk">${GIORNI.map(([n, g, ev]) => `<div class="${ev.length ? 'on' : ''}"><small>${n}</small><b>${g}</b>${ev.length ? `<i style="background:${COL[ev[0][0]]}"></i>` : ''}</div>`).join('')}</div>
<p class="tx" style="margin-top:56px;color:#e8e4dd">Due appuntamenti sulla mappa: <b style="color:#ffd166">uno sciopero nazionale</b> lunedì e <b style="color:#ffd166">una manifestazione a Roma</b> sabato.</p></div>`,
// 2. lunedì 7
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Lunedì 7 · tutta Italia</p><p class="h" style="margin:14px 0 26px">Si fermano<br>i camion</p>
<div class="box"><small>Chi</small><p>I dipendenti delle aziende di autotrasporto merci: supermercati, corrieri, e-commerce. Non chi lavora in proprio.</p></div>
<div class="box"><small>Quanto</small><p>24 ore, da mezzanotte a mezzanotte. Lo ha proclamato USB Lavoro Privato.</p></div>
<div class="box"><small>Perché, secondo il sindacato</small><p>Il lavoro di notte pagato poco, turni fino a 15 ore, la sicurezza a bordo.</p></div>
<div class="box" style="border-bottom:3px solid #1c1b1f"><small>E fino al 31 dicembre</small><p>Niente straordinari e niente turni di notte, dalle 22 alle 6.</p></div>
<p class="sm" style="margin-top:22px">Fonti: trans.info (4/12), TrasportoEuropa (18/11).</p></div>`,
// 3. sabato 12
`<div style="position:absolute;inset:0;background:${COL.corteo};color:#fff;padding:160px 80px 0"><p class="k" style="color:#ffd5d1">Sabato 12 · Roma</p><p class="h" style="margin:14px 0 40px">Manifestazione<br>nazionale</p>
<p style="font:800 150px/.9 T">Ore 14</p><p style="font:700 64px/1.05 T;text-transform:uppercase;margin-top:10px">Piazza della Repubblica</p>
<p class="tx" style="margin-top:44px;color:#ffe9e6">La promuove l'USB. Al centro il carovita, il riarmo, stipendi e pensioni che non bastano.</p>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:50px;bottom:40px;width:344px;height:400px"><path d="${pathItalia}" fill="#b02a23"/><circle cx="${RX}" cy="${RY}" r="34" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><circle cx="${RX}" cy="${RY}" r="18" fill="#fff"/></svg>
<p style="position:absolute;left:80px;width:500px;bottom:70px;font:600 26px/1.4 C;color:#ffd5d1">Fonte: usb.it, comunicato del 4/12. Ora e luogo possono cambiare: controlla la scheda sulla mappa.</p></div>`,
// 4. giorno per giorno
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Giorno per giorno</p><p class="h" style="font-size:96px;margin:12px 0 26px">Tanti giorni vuoti</p>
${GIORNI.map(([n, g, ev, nota]) => `<div class="rg"><em><small>${n}</small>${g} dic</em>${ev.length ? ev.map(([t, a, b]) => `<p><i style="background:${COL[t]}"></i><span><b>${a}</b>, ${b}</span></p>`).join('') : `<p class="v">${nota ? nota + '. ' : ''}Ancora niente sulla mappa.</p>`}</div>`).join('')}
<p class="tx" style="font-size:36px;border-top:2px solid #d8d2c8;padding-top:22px">Davvero non succede niente? Forse nessuno l'ha ancora segnalato.</p></div>`,
// 5. la settimana dopo
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:170px 80px 0"><p class="k" style="color:#ff8f86">E dopo?</p><p class="h" style="margin:12px 0 30px">Dal 14 al 18<br>si sciopera</p>
<p style="font:800 190px/.9 T;color:#ffd166">${NDOPO}</p><p class="tx" style="color:#e8e4dd">scioperi già sulla mappa, in cinque giorni.</p>
<div class="ch">${['Aeroporti', 'Bus', 'Treni Italo', 'Appalti ferroviari', 'Scuola'].map((x) => `<span style="background:#34313a;color:#fff">${x}</span>`).join('')}</div>
<p class="tx" style="font-size:36px;margin-top:40px;color:#e8e4dd"><b style="color:#fff">Taxi del 15: revocato.</b> Lo hanno annunciato i sindacati dei tassisti il 4 dicembre.</p></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:190px 80px 0"><p class="k" style="color:#ffd5d1">Nella tua città c'è qualcosa?</p><p style="font:800 118px/.88 T;text-transform:uppercase;margin-top:16px">Mettilo<br>sulla mappa</p>
<p class="tx" style="margin-top:30px;color:#ffe9e6">Un presidio, un'assemblea, uno sciopero in azienda. Tocca «+ Aggiungi un luogo» e incolla il link al comunicato. Niente account.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="position:absolute;left:80px;right:80px;bottom:52px;font:600 23px/1.4 C;color:#ffe1de">Fonti: schede della mappa, USB, trans.info, TrasportoEuropa, v-news. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = i === 0 || i === 2 || i === 4 || i === 5; await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 2 || i === 5 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div.box,div.rg,.wk div,.ch')].filter((e) => getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom))); if (f > 1300) console.log('FUORI', i + 1, f);
  await p.screenshot({ path: `out/s7-0${i + 1}.png` }); }
await b.close(); console.log('ok', { NDOPO });
