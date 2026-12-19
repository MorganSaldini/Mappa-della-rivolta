// Proposte di stile per il reel del 23/12 sul Servizio sanitario nazionale: 3 stili x 2 scene (hook e "prima c'erano le mutue")
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const P = '#0d4a5c', G = '#ffc857', R = '#c8322a', K = '#1c1b1f';
const CARTA = 'data:image/jpeg;base64,' + fs.readFileSync('foto-v16/carta.jpg').toString('base64');
const tessera = (rot, timbro) => `<div style="position:absolute;left:120px;top:900px;width:840px;height:420px;background:#efe3c8;color:${K};transform:rotate(${rot}deg);border-radius:10px;box-shadow:0 30px 60px #0006;padding:34px 46px">
<p style="font:800 54px T;text-transform:uppercase;border-bottom:4px solid ${K};padding-bottom:10px">Tessera della mutua</p>
${[['Mestiere', 'impiegata'], ['A carico', 'due figli'], ['Cure', 'quelle previste dalla tua cassa']].map(([a, b]) => `<div style="display:grid;grid-template-columns:230px 1fr;border-bottom:2px solid #1c1b1f33;padding:18px 0"><span style="font:700 30px T;letter-spacing:.08em;text-transform:uppercase;color:#6b6770">${a}</span><span style="font:600 38px C">${b}</span></div>`).join('')}
${timbro ? `<div style="position:absolute;right:30px;top:170px;transform:rotate(-14deg);border:8px solid ${R};color:${R};font:800 64px/1 T;padding:12px 22px;opacity:.85">${timbro}</div>` : ''}</div>`;
const S = {
  A: [`background:${P};color:#fff`, `<p style="position:absolute;left:80px;top:300px;font:700 40px T;letter-spacing:.14em;text-transform:uppercase;color:${G}">Lo sapevi?</p>
<p style="position:absolute;left:80px;right:80px;top:370px;font:800 150px/.86 T;text-transform:uppercase">Puoi andare<br>dal medico<br><span style="color:${G}">senza dire<br>che lavoro fai.</span></p>
<div style="position:absolute;left:80px;bottom:330px;background:${G};color:${K};font:800 50px T;padding:14px 28px;text-transform:uppercase">Non è sempre stato così</div>`,
   `<p style="position:absolute;left:80px;top:300px;font:700 40px T;letter-spacing:.14em;text-transform:uppercase;color:${G}">Prima del 1978</p>
<p style="position:absolute;left:80px;right:80px;top:370px;font:800 130px/.88 T;text-transform:uppercase">A ogni mestiere<br>la sua cassa</p>${tessera(-3, 'Cambi lavoro?')}`],
  B: [`background:#ece4d2;color:${K}`, `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0000 0 58px,#1c1b1f14 58px 60px)"></div>
<p style="position:absolute;left:90px;top:300px;font:400 34px/1.4 'Courier New',monospace;color:#6b6770">PRATICA N. 833 · ARCHIVIO</p>
<p style="position:absolute;left:90px;right:90px;top:380px;font:700 92px/1.08 'Courier New',monospace">Puoi andare dal medico senza dire che lavoro fai.</p>
<div style="position:absolute;left:110px;top:1080px;transform:rotate(-8deg);border:10px solid ${R};color:${R};font:800 110px/1 T;padding:16px 34px;opacity:.88;mix-blend-mode:multiply">23 DIC 1978</div>
<p style="position:absolute;left:90px;top:1360px;font:700 46px 'Courier New',monospace;background:${K};color:#ece4d2;padding:10px 20px">Non è sempre stato così.</p>`,
   `<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0000 0 58px,#1c1b1f14 58px 60px)"></div>
<p style="position:absolute;left:90px;top:300px;font:400 34px/1.4 'Courier New',monospace;color:#6b6770">PRIMA DEL 1978</p>
<p style="position:absolute;left:90px;right:90px;top:380px;font:700 84px/1.1 'Courier New',monospace">A ogni mestiere la sua cassa.</p>${tessera(2, 'Respinta')}`],
  C: [`background:url(${CARTA}) center/cover;color:${K}`, `<div style="position:absolute;left:70px;top:330px;background:${K};color:#fff;font:800 56px T;padding:12px 26px;text-transform:uppercase;transform:rotate(-3deg);box-shadow:0 10px 18px #0004">Lo sapevi?</div>
<p style="position:absolute;left:70px;right:70px;top:450px;font:800 150px/.86 T;text-transform:uppercase">Puoi andare<br>dal medico<br><span style="background:${R};color:#fff;padding:6px 18px 0;display:inline-block;margin-top:14px">senza dire</span><br><span style="background:${R};color:#fff;padding:6px 18px 0;display:inline-block;margin-top:14px">che lavoro fai.</span></p>
<div style="position:absolute;left:560px;top:1330px;background:#f6f3ee;border:5px solid ${K};font:800 50px T;padding:12px 26px;text-transform:uppercase;transform:rotate(4deg);box-shadow:0 10px 18px #0004">Non è sempre<br>stato così</div>`,
   `<div style="position:absolute;left:70px;top:330px;background:${K};color:#fff;font:800 56px T;padding:12px 26px;text-transform:uppercase;transform:rotate(-3deg)">Prima del 1978</div>
<p style="position:absolute;left:70px;right:70px;top:450px;font:800 130px/.88 T;text-transform:uppercase">A ogni mestiere<br><span style="background:${R};color:#fff;padding:6px 18px 0;display:inline-block;margin-top:14px">la sua cassa</span></p>
<div style="filter:drop-shadow(8px 0 0 #fff) drop-shadow(-8px 0 0 #fff) drop-shadow(0 8px 0 #fff) drop-shadow(0 -8px 0 #fff)">${tessera(-4, 'Cambi lavoro?')}</div>`]};
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [k, [st, a, c]] of Object.entries(S)) for (const [i, body] of [[1, a], [2, c]]) {
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${cssBase}</style></head><body style="${st}">${body}<div class="m" style="color:${k === 'A' ? '#fff' : K}"><i></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `out/ssn-${k}${i}.png` }); }
await b.close(); console.log('ok');
