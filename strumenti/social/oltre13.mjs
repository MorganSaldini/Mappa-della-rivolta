// Carosello MAPPA "Oltre le feste" — domenica 13/12/2026 (1080x1350, 6 slide). Uso: node oltre13.mjs [file-eventi.json]
// Dati: copia di /api/mobilitazioni (public/dati/eventi.json, copia del 12/12 09:22 UTC, aggiornato 12/12 08:30; 53 eventi).
// Punti e calendario: solo `verificato` con fonte, tipo sciopero_categoria, dal 19/12/2026 al 31/01/2027 (escluso taxi 15/12, revocato).
// Schede nuove nella settimana: confronto con la copia del 6/12 (27 nuove: 20 verificate, 7 da verificare). Da verificare dal 13/12: 8.
// Franchigia di Natale: studenti.it (26/11), Pixidia su testi CGSSE (6/12): bus/tram/metro e taxi dal 17/12, treni e aerei dal 18/12, fino al 7/1.
// Vedi bozze/2026-12-13-1215.md.
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
const FILE = process.argv[2] || '../../public/dati/eventi.json';
const D = JSON.parse(fs.readFileSync(new URL(FILE, import.meta.url)));
const EV = D.eventi.filter((e) => e.stato === 'verificato' && e.tipo === 'sciopero_categoria' && e.data >= '2026-12-19' && e.data <= '2027-01-31');
const DAVER = D.eventi.filter((e) => e.stato === 'da_verificare' && e.data >= '2026-12-13').length;
const NUOVE = 27, ULTIMO = EV.map((e) => e.data).sort().at(-1);
const GEN = EV.filter((e) => e.data >= '2027-01-01'); const perG = {}; GEN.forEach((e) => (perG[+e.data.slice(8)] ||= []).push(e));
const mappa = (w, h, fondo) => `<svg viewBox="0 0 ${W} ${H}" style="width:${w}px;height:${h}px"><path d="${pathItalia}" fill="${fondo}"/>${EV.map((e) => { const [x, y] = xy(e.lat, e.lng); return `<circle cx="${x}" cy="${y}" r="18" fill="${COL.sciopero_categoria}" stroke="#fff" stroke-width="5"/>`; }).join('')}</svg>`;
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.h{font:800 108px/.9 T;text-transform:uppercase}.tx{font:600 42px/1.32 C}
.tg{margin:40px 0 34px}.tg div{display:flex;justify-content:space-between;align-items:baseline;background:#1c1b1f;color:#fff;border-radius:18px;padding:22px 30px;margin-bottom:14px}.tg div:nth-child(2){background:#c8322a}.tg b{font:800 50px T;text-transform:uppercase}.tg span{font:700 36px T;text-transform:uppercase;color:#ffd166}.tg p{font:600 34px C;color:#4a474f;margin-top:6px}
.tl{position:relative;height:250px;margin-top:46px}.tl .bar{position:absolute;left:0;right:0;top:120px;height:16px;border-radius:8px;background:#e2dcd2}.tl .f{position:absolute;top:112px;height:32px;border-radius:16px;background:#1c1b1f}
.tl .t{position:absolute;font:700 30px/1.05 T;text-transform:uppercase;transform:translateX(-50%);text-align:center}.tl .t b{display:block;font:800 46px T}
.c{display:grid;grid-template-columns:150px 1fr;gap:20px;border-top:2px solid #d8d2c8;padding:24px 0}.c em{font:800 48px/1 T;font-style:normal;text-transform:uppercase}.c em small{display:block;font:700 25px T;letter-spacing:.1em;color:#c8322a}
.c p{font:600 37px/1.26 C}.c p span{color:#6a6670}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:10px;margin-top:34px}.cal b{font:700 28px T;letter-spacing:.1em;text-align:center;color:#8a8590}
.cal div{height:112px;border-radius:14px;background:#fff;border:2px solid #e2dcd2;padding:8px 10px;position:relative}.cal div span{font:800 40px T}.cal div.p{background:transparent;border-color:transparent}
.cal div.on{border-color:#1c1b1f}.cal div p{position:absolute;left:10px;right:8px;bottom:10px;display:flex;flex-wrap:wrap;gap:5px}.cal div p i{width:20px;height:20px;border-radius:50%;background:${COL.sciopero_categoria}}
.cal div.fr{background:#efe9df;border-color:#efe9df}
.n{border-top:2px solid #3a383e;padding:28px 0}.n b{display:block;font:800 56px/1 T;text-transform:uppercase;color:#ffd166}.n span{display:block;font:600 37px/1.3 C;color:#e8e4dd;margin-top:12px}`;
const riga = (g, nome, righe) => `<div class="c"><em><small>${nome}</small>${g}</em><div>${righe.map(([a, b]) => `<p><b>${a}</b> <span>${b}</span></p>`).join('')}</div></div>`;
// timeline 14/12 -> 8/1 (26 giorni)
const X = (d) => `${((d - 14) / 25) * 100}%`; // d = giorno con dicembre 14..31, gennaio 32..39
const S = [
// 1. copertina
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff"><div style="position:absolute;right:0;top:90px">${mappa(560, 651, '#34313a')}</div>
<div style="position:absolute;left:80px;right:80px;bottom:110px"><p class="k" style="color:#ff8f86">La mappa guarda avanti</p><p style="font:800 176px/.84 T;text-transform:uppercase;margin-top:16px">Oltre<br>le feste</p>
<p class="tx" style="margin-top:28px;color:#e8e4dd">In una settimana sono arrivate <b style="color:#ffd166">${NUOVE} schede nuove</b>. Ora sulla mappa ci sono scioperi fino al ${+ULTIMO.slice(8)} gennaio.</p></div></div>`,
// 2. tregua di Natale
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Prima di tutto</p><p class="h" style="margin-top:12px">La tregua<br>di Natale</p>
<p class="tx" style="margin-top:22px;color:#4a474f;font-size:38px">Nei trasporti, sotto le feste, la legge non permette scioperi. Le date le fissano le regole di ogni settore.</p>
<div class="tg"><div><b>Bus, tram, metro, taxi</b><span>dal 17 dicembre</span></div><div><b>Treni e aerei</b><span>dal 18 dicembre</span></div><p>Fino al 7 gennaio compreso.</p></div>
${riga('21 dic', 'Lun', [['Poste in Emilia-Romagna.', 'Non è un trasporto: la tregua non vale.']])}
${riga('25 · 1 · 6', 'Feste', [['Negozi in Calabria.', 'Sciopero del commercio a Natale, Capodanno ed Epifania. Filcams Cgil e Uiltucs.']])}</div>`,
// 3. gennaio, calendario (1/1/2027 = venerdì)
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 70px 0"><p class="k">Gennaio 2027</p><p class="h" style="margin-top:12px">Le prime<br>date</p>
<div class="cal">${['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((x) => `<b>${x}</b>`).join('')}
${Array.from({ length: 35 }, (_, i) => { const g = i - 3; if (g < 1 || g > 31) return '<div class="p"></div>'; const ev = perG[g];
  return `<div class="${ev ? 'on' : ''} ${g <= 7 ? 'fr' : ''}"><span>${g}</span>${ev ? `<p>${ev.map(() => '<i></i>').join('')}</p>` : ''}</div>`; }).join('')}</div>
<p style="font:600 30px/1.35 C;color:#4a474f;margin-top:24px"><i style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${COL.sciopero_categoria};vertical-align:-3px"></i> uno sciopero sulla mappa &nbsp; <i style="display:inline-block;width:22px;height:22px;border-radius:6px;background:#e2dcd2;vertical-align:-3px"></i> tregua nei trasporti</p></div>`,
// 4. gennaio, chi si ferma
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:150px 80px 0"><p class="k">Gennaio · chi si ferma</p><p class="h" style="font-size:92px;margin:12px 0 22px">Dopo la tregua</p>
${riga('8 gen', 'Ven', [['Bus a Treviso.', 'Sciopero degli straordinari, Mobilità di Marca.']])}
${riga('10 gen', 'Dom', [['Manutenzione della rete RFI.', 'Nazionale.'], ['Bus AMAT a Palermo.', '']])}
${riga('11 gen', 'Lun', [['Ferrovie del Sud Est a Bari.', ''], ['Personale di autostrade e ANAS.', 'Nazionale.']])}
${riga('12 gen', 'Mar', [['Treni merci SBB Cargo.', 'Nazionale.']])}
${riga('15 gen', 'Ven', [['Controllori di volo.', 'ENAV e Techno Sky, nazionale. A Napoli anche la metro.']])}
${riga('29 gen', 'Ven', [['Treni in Sicilia.', 'Trenitalia.']])}</div>`,
// 5. da verificare
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:150px 80px 0"><p class="k" style="color:#ff8f86">Ci manca un pezzo</p><p class="h" style="font-size:100px;margin:12px 0 24px">${DAVER} schede<br>aspettano<br>una fonte</p>
<div class="n"><b>Le vedi tratteggiate</b><span>Qualcuno le ha segnalate, ma manca ancora il comunicato. Finché non c'è, non le contiamo e non finiscono nei nostri post.</span></div>
<div class="n" style="border-bottom:2px solid #3a383e"><b>Hai il link?</b><span>Apri la scheda, tocca «Proponi una correzione» e incollalo in «Link alla fonte». Un moderatore lo controlla.</span></div></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:250px 80px 0"><p class="k" style="color:#ffd5d1">Grazie</p><p style="font:800 112px/.88 T;text-transform:uppercase;margin-top:16px">A chi segnala<br>e a chi<br>controlla</p>
<p class="tx" style="margin-top:30px;color:#ffe9e6">Manca uno sciopero della tua città? Aggiungilo con il link al comunicato. Niente account.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:44px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="position:absolute;left:80px;right:80px;bottom:52px;font:600 23px/1.4 C;color:#ffe1de">Fonti: schede della mappa; tregua di Natale: regole della Commissione di garanzia scioperi (via studenti.it e Pixidia). La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = i === 0 || i === 4 || i === 5; await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 5 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div.c,div.n,.cal div')].map((e) => e.getBoundingClientRect().bottom))); if (f > 1330) console.log('FUORI', i + 1, f);
  await p.screenshot({ path: `out/o13-0${i + 1}.png` }); }
await b.close(); console.log('ok', { punti: EV.length, gennaio: GEN.length, comuni: new Set(EV.map((e) => e.comune)).size, DAVER, ULTIMO });
