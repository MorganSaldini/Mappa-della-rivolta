// Carosello 17/12/2026 12:15 — EVENTI, focus su una data: venerdì 18 sciopero della scuola. Uso: node scuola17.mjs
// Testi verificati il 16/12 (vedi bozze/2026-12-17-1215.md). Le schede citate vengono controllate in public/dati/eventi.json.
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi;
for (const id of ['2026-12-18-roma-sciopero_categoria-01', '2026-12-19-roma-sciopero_categoria-01']) { const e = ev.find((x) => x.id === id); if (!e || e.stato !== 'verificato' || !e.fonte) throw new Error('scheda da controllare: ' + id); }
fs.mkdirSync('out', { recursive: true });
const V = '#1f4a3d', G = '#ffd166', R = '#c8322a';
const quad = 'background-color:#fbf9f4;background-image:linear-gradient(#b9cfe055 2px,transparent 2px),linear-gradient(90deg,#b9cfe055 2px,transparent 2px);background-size:45px 45px';
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.pg{position:absolute;inset:0;padding:165px 80px 0}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase}.h{font:800 112px/.88 T;text-transform:uppercase;margin-top:12px}.t{font:600 38px/1.35 C;margin-top:26px}
.src{position:absolute;left:80px;right:80px;bottom:46px;font:600 24px/1.4 C}
.f{background:#fff;border-radius:10px;padding:26px 34px;margin-top:24px;box-shadow:0 8px 22px #1c1b1f1c;border-left:14px solid ${V}}.f b{display:block;font:800 46px/1 T;text-transform:uppercase}.f span{display:block;font:600 33px/1.32 C;margin-top:10px;color:#3a383e}`;
const f = (b, s, c = V) => `<div class="f" style="border-color:${c}"><b>${b}</b><span>${s}</span></div>`;
const S = [
[`background:${V};color:#fff`, '#fff', `<p class="k" style="color:${G}">Venerdì 18 dicembre · sciopero della scuola</p>
<p style="font:800 205px/.82 T;text-transform:uppercase;margin-top:26px">Domani<br>si entra?</p>
<div style="position:absolute;left:150px;top:690px;width:780px;height:410px;${quad};color:#1c1b1f;transform:rotate(-3deg);border-radius:12px;box-shadow:0 30px 60px #0006;padding:36px 44px">
<div style="display:flex;align-items:center;gap:28px"><p style="font:800 150px/.8 T;color:${R}">18</p><p style="font:800 50px/1 T;text-transform:uppercase">Venerdì<br>dicembre</p></div>
<p style="font:600 42px/1.35 C;margin-top:34px"><span style="display:inline-block;width:34px;height:34px;border:4px solid #1c1b1f;margin-right:18px;vertical-align:-4px"></span>controllare l'avviso della scuola</p>
<p style="font:600 42px/1.35 C;margin-top:12px"><span style="display:inline-block;width:34px;height:34px;border:4px solid #1c1b1f;margin-right:18px;vertical-align:-4px"></span>chiedere di mensa e scuolabus</p></div>
<p style="position:absolute;left:80px;bottom:80px;font:600 38px/1.3 C;width:900px">Dipende dalla tua scuola. Dentro trovi come saperlo e perché si sciopera. <b style="color:${G}">Scorri →</b></p>`],
[quad + ';color:#1c1b1f', '#1c1b1f', `<p class="k" style="color:${R}">Chi</p><p class="h">Può scioperare<br>tutta la scuola</p><div style="margin-top:34px">
${f('Docenti, educatori e ATA', 'Di ruolo e precari, supplenti compresi. Nelle scuole statali di tutta Italia.')}
${f('Tutta la giornata', 'Non solo qualche ora: venerdì 18 dall\'inizio alla fine.')}
${f('Chi l\'ha proclamato', 'L\'associazione sindacale La Voce dei Giusti. Per aderire non serve essere iscritti.')}</div>
<p class="t">Proclamato non vuol dire scuole chiuse: conta quante persone aderiscono nella tua.</p>`],
[`background:${V};color:#fff`, '#fff', `<p class="k" style="color:${G}">Perché</p><p class="h">Lavorare a scuola<br>e pagarsi il corso</p>
<p class="t">Chi sciopera dice: per restare a scuola un precario deve abilitarsi, ma i corsi si sommano all'orario di lavoro e se li paga da solo.</p>
<p class="k" style="color:${G};margin-top:46px">Cosa chiedono</p>
${['Ore libere dal servizio o permessi pagati per seguire i corsi', 'Costi a carico dell\'amministrazione', 'Che gli anni già lavorati contino davvero'].map((x, i) => `<div style="display:flex;gap:30px;align-items:center;border-top:3px dashed #ffffff50;padding:24px 0;margin-top:${i ? 0 : 20}px"><p style="font:800 84px/.8 T;color:${G};width:54px">${i + 1}</p><p style="font:700 42px/1.2 C">${x}</p></div>`).join('')}
<p class="src" style="color:#cfe3da">Fonti: A Scuola Oggi, 11/12; scheda dello sciopero riportata da Orizzonte Insegnanti.</p>`],
[quad + ';color:#1c1b1f', '#1c1b1f', `<p class="k" style="color:${R}">Se hai figli a scuola</p><p class="h">Come sapere<br>se si entra</p><div style="margin-top:30px">
${f('Leggi l\'avviso', 'Registro elettronico, email o circolari sul sito della scuola. È la scuola che deve informarti.', R)}
${f('Guarda il tuo plesso', 'Due sedi dello stesso istituto possono avere orari diversi.', R)}
${f('Mensa e scuolabus a parte', 'Chiedi al Comune o a chi gestisce il servizio.', R)}</div>
<p class="t">Chi lavora a scuola non è obbligato a dire prima se sciopera. Per questo, a volte, si sa solo la mattina.</p>`],
[`background:#1c1b1f;color:#fff`, '#fff', `<p class="k" style="color:#ff8f86">Intanto sulla mappa</p><p class="h">Musei no,<br>pompieri sì</p>
<div style="background:#f6f3ee;color:#1c1b1f;border-radius:22px;padding:34px 40px;margin-top:40px"><p class="k" style="color:${R};font-size:30px">Revocato · ven 18</p><p style="font:800 62px/.95 T;text-transform:uppercase;margin-top:8px"><s style="text-decoration-thickness:5px;text-decoration-color:${R}">Sciopero nei musei</s></p><p style="font:600 34px/1.32 C;margin-top:14px">I lavoratori Ales non scioperano più. Dopo l'incontro al ministero i sindacati hanno revocato; resta lo stato di agitazione.</p></div>
<div style="background:#2a5db0;border-radius:22px;padding:34px 40px;margin-top:28px"><p class="k" style="color:#cfe0ff;font-size:30px">Sab 19 · nazionale</p><p style="font:800 62px/.95 T;text-transform:uppercase;margin-top:8px">Vigili del fuoco</p><p style="font:600 34px/1.32 C;margin-top:14px">Dalle 10 alle 14 chi fa i turni, tutto il giorno gli altri. Il soccorso urgente è garantito.</p></div>
<p class="src" style="color:#b9b4bd">Fonti: Cgil e Il Diario del Lavoro (14/12); Conapo, con Fns Cisl e Confsal.</p>`],
[`background:${R};color:#fff`, '#fff', `<p style="font:800 150px/.86 T;text-transform:uppercase;margin-top:70px">Mandalo<br>nella chat<br>di classe.</p>
<p style="font:600 42px/1.35 C;margin-top:46px;width:860px;color:#ffe9e6">La scheda dello sciopero, con la fonte, è su mappadellarivolta.org. Link in bio.</p>
<p style="font:600 42px/1.35 C;margin-top:24px;width:860px;color:#ffe9e6">Nella tua città c'è un presidio? Aggiungilo con il link al comunicato, senza account.</p>
<div style="display:inline-flex;align-items:center;gap:18px;margin-top:56px;background:#fff;color:#1c1b1f;padding:20px 32px;border-radius:60px;font:800 46px T"><span style="background:${R};color:#fff;border-radius:40px;padding:4px 20px;font-size:36px">+ Segui</span>@mappadellarivolta</div>
<p class="src" style="color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p>`]];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const [bg, ink, h] = S[i];
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="pg" style='${bg}'>${h}</div><div class="m" style="color:${ink}"><i style="${bg.includes(R) ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const bot = await p.evaluate(() => { const s = document.querySelector('.src'); return [s ? s.getBoundingClientRect().top : 1300, Math.max(...[...document.querySelectorAll('.pg > *')].filter((e) => getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom))]; });
  if (bot[1] > bot[0] - 8) console.log('LUNGO', i + 1, bot);
  await p.screenshot({ path: `out/s17-0${i + 1}.png` }); }
await b.close(); console.log('ok');
