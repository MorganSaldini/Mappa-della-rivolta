// Carosello sabato 19/12/2026 12:15 — CURIOSITÀ, storia e dati: "Prima il medico dipendeva dal lavoro". Uso: node sanita19.mjs
// Testi e fonti verificati il 18/12 (vedi bozze/2026-12-19-1215.md). Le due schede citate vengono controllate in public/dati/eventi.json.
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi;
for (const id of ['2026-12-19-bari-corteo-01', '2026-12-19-poggibonsi-corteo-01']) { const e = ev.find((x) => x.id === id); if (!e || e.stato !== 'verificato' || !e.fonte || e.data !== '2026-12-19') throw new Error('scheda da controllare: ' + id); }
fs.mkdirSync('out', { recursive: true });
const P = '#0d4a5c', G = '#ffc857', R = '#c8322a', K = '#1c1b1f', C = '#f6f3ee';
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.pg{position:absolute;inset:0;padding:165px 80px 0}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase}.h{font:800 116px/.88 T;text-transform:uppercase;margin-top:12px}.t{font:600 40px/1.35 C;margin-top:28px}
.src{position:absolute;left:80px;right:80px;bottom:46px;font:600 24px/1.4 C}`;
const riga = (a, b) => `<div style="display:grid;grid-template-columns:230px 1fr;border-top:3px solid #1c1b1f22;padding:20px 0"><span style="font:700 32px T;letter-spacing:.06em;text-transform:uppercase;color:#6b6770">${a}</span><span style="font:700 38px/1.15 C">${b}</span></div>`;
const S = [
[`background:${P};color:#fff`, '#fff', `<p class="k" style="color:${G}">Lo sapevi?</p>
<p style="font:800 146px/.86 T;text-transform:uppercase;margin-top:14px">Una volta<br>il medico<br>dipendeva<br>dal lavoro</p>
<div style="position:absolute;left:130px;top:782px;width:820px;height:392px;background:#efe3c8;color:${K};transform:rotate(-3deg);border-radius:10px;box-shadow:0 30px 60px #0006;padding:30px 44px">
<p style="font:800 58px/1 T;text-transform:uppercase;border-bottom:5px solid ${K};padding-bottom:14px;margin-bottom:6px">Tessera della mutua</p>
${riga('Mestiere', 'impiegata')}${riga('A carico', 'due figli')}${riga('Cure', 'quelle previste dalla tua cassa')}
</div><p style="position:absolute;left:80px;bottom:62px;font:600 38px/1.3 C;width:920px">Mercoledì la sanità pubblica compie 48 anni. <b style="color:${G}">Scorri →</b></p>`],
[`background:${C}`, K, `<p class="k" style="color:${R}">Prima del 1978</p><p class="h">A ogni mestiere<br>la sua cassa</p>
<p class="t">C'erano le mutue. Versavi i contributi con il lavoro e la cassa della tua categoria pagava le cure a te e ai familiari a carico.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:44px">
<div style="background:${P};color:#fff;padding:36px 34px;border-radius:18px"><p style="font:800 62px/.92 T;text-transform:uppercase">Cambiavi cassa</p><p style="font:600 36px/1.32 C;margin-top:16px">e cambiavano anche le cure a cui avevi diritto.</p></div>
<div style="background:${R};color:#fff;padding:36px 34px;border-radius:18px"><p style="font:800 62px/.92 T;text-transform:uppercase">Restavi fuori</p><p style="font:600 36px/1.32 C;margin-top:16px">e ti toccava pagare, o l'assistenza per i poveri del Comune.</p></div></div>
<p style="font:800 78px/.95 T;text-transform:uppercase;margin-top:44px;color:${P}">Il diritto alle cure seguiva il lavoro, non la persona.</p>
<p class="src" style="color:#6b6770">Fonte: «La sanità in Italia dalle sue origini ad oggi», Fp Cgil. La tessera in copertina è un disegno.</p>`],
[`background:${G}`, K, `<p class="k">La legge</p><p style="font:800 330px/.8 T;margin-top:24px;letter-spacing:-.01em">23 dic</p><p style="font:800 330px/.8 T;margin-top:16px;letter-spacing:-.01em">1978</p>
<p style="font:800 68px/.98 T;text-transform:uppercase;margin-top:44px">Nasce il Servizio sanitario nazionale</p>
<p class="t" style="font-size:42px">Le cure sono per tutta la popolazione, «senza distinzione di condizioni individuali o sociali». Le mutue spariscono poco alla volta, negli anni subito dopo.</p>
<p class="src">Fonte: legge 23 dicembre 1978 n. 833, articolo 1.</p>`],
[`background:${C}`, K, `<p class="k" style="color:${R}">Oggi · il medico di famiglia</p><p style="font:800 290px/.8 T;margin-top:28px;color:${P};letter-spacing:-.01em">5.716</p><p style="font:800 74px/.95 T;text-transform:uppercase;margin-top:18px">medici di famiglia in meno<br>di quelli che servono</p>
<p class="t">È la stima della Fondazione Gimbe, che calcola un medico ogni 1.200 assistiti.</p>
<div style="margin-top:40px;font:700 38px/1 C">${[['Riferimento', 1200, '#8a8590'], ['Puglia', 1331, R], ['Italia', 1383, P]].map(([a, n, c]) => `<div style="display:grid;grid-template-columns:240px 1fr;align-items:center;margin-top:16px"><span>${a}</span><span style="background:${c};color:#fff;width:${Math.round(n / 1383 * 100)}%;padding:16px 22px;font:800 44px/1 T;border-radius:8px">${n.toLocaleString('it-IT', { useGrouping: 'always' })}</span></div>`).join('')}</div>
<p style="font:600 32px C;margin-top:18px;color:#3a383e">Assistiti per ogni medico, in media. In Puglia ne mancano 279.</p>
<p class="src" style="color:#6b6770">Fonte: Fondazione Gimbe, marzo 2026, su dati Sisac al 1° gennaio 2025.</p>`],
[`background:${P};color:#fff`, '#fff', `<p class="k" style="color:${G}">Oggi · dove si nasce</p><p class="h" style="line-height:1.02">Sotto i 500 parti<br>si può chiudere</p>
<p class="t">La soglia è del 2010. L'idea: dove nascono pochi bambini chi assiste ha meno esperienza con le emergenze. Serve una deroga per restare aperti.</p>
<div style="margin-top:44px;background:#ffffff14;border-radius:20px;padding:34px 38px"><p style="font:800 54px/1 T;text-transform:uppercase;color:${G}">Campostaggia, Poggibonsi</p>
<div style="position:relative;height:84px;background:#ffffff26;border-radius:10px;margin-top:26px"><div style="width:80%;height:100%;background:${G};border-radius:10px;color:${K};font:800 46px/84px T;padding-left:24px">Poco più di 400 parti</div><span style="position:absolute;right:20px;top:0;font:800 40px/84px T">500</span></div>
<p style="font:600 34px/1.35 C;margin-top:24px">È la previsione per il 2026. Il ministero ha detto no alla deroga e la Regione ha avviato la chiusura, che non è immediata.</p></div>
<p class="t">«Il diritto a nascere qui non si tocca», risponde l'appello del corteo.</p>
<p class="src" style="color:#cfe0e6">Fonti: Accordo Stato-Regioni 16/12/2010; Siena News, 17 e 29 novembre; Gazzettino del Chianti, 17/12.</p>`],
[`background:${R};color:#fff`, '#fff', `<p class="k" style="color:#ffd5d1">Oggi, sabato 19 dicembre</p><p class="h">Due cortei<br>per la salute</p>
${[['Ore 10', 'Bari', 'Medici di famiglia della Puglia. Da Pane e Pomodoro a piazza Libertà.'], ['Ore 11', 'Poggibonsi', 'Per il punto nascita di Campostaggia. Da piazza Nagy.']].map(([o, c, t]) => `<div style="display:grid;grid-template-columns:230px 1fr;gap:20px;border-top:4px solid #ffffff55;padding:30px 0;margin-top:${o === 'Ore 10' ? 40 : 0}px"><p style="font:800 84px/.9 T">${o}</p><div><p style="font:800 84px/.9 T;text-transform:uppercase">${c}</p><p style="font:600 38px/1.3 C;margin-top:12px">${t}</p></div></div>`).join('')}
<p style="font:800 66px/.96 T;text-transform:uppercase;margin-top:36px">Mandalo a chi sta cercando un medico di famiglia.</p>
<div style="display:inline-flex;align-items:center;gap:18px;margin-top:36px;background:#fff;color:${K};padding:18px 30px;border-radius:60px;font:800 44px T"><span style="background:${R};color:#fff;border-radius:40px;padding:4px 20px;font-size:34px">+ Segui</span>@mappadellarivolta</div>
<p class="src" style="color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p>`]];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const [bg, ink, h] = S[i];
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="pg" style="${bg}">${h}</div><div class="m" style="color:${ink}"><i style="${bg.includes(R) ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const bot = await p.evaluate(() => { const s = document.querySelector('.src'); return [s ? s.getBoundingClientRect().top : 1300, Math.max(...[...document.querySelectorAll('.pg > *')].filter((e) => getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom))]; });
  if (bot[1] > bot[0] - 8) console.log('LUNGO', i + 1, bot);
  await p.screenshot({ path: `out/sa19-0${i + 1}.png` }); }
await b.close(); console.log('ok');
