// Copertine alternative per il carosello 12/12 (foto di folla della community, volti sfocati)
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}`;
const testo = (pos) => `<div style="position:absolute;left:70px;right:70px;${pos};color:#fff">
<p style="font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#ffd166">Oggi, sabato 12 dicembre</p>
<p style="font:800 150px/.84 T;text-transform:uppercase;margin-top:16px">Due piazze,<br><span style="color:#ffd166">i numeri<br>dietro.</span></p>
<div style="display:flex;gap:16px;margin-top:30px"><span style="background:#c8322a;padding:10px 22px;font:800 44px T;text-transform:uppercase">Roma · carovita</span><span style="background:#d96b00;padding:10px 22px;font:800 44px T;text-transform:uppercase">Cosenza · Sud</span></div>
<p style="font:700 32px T;letter-spacing:.1em;text-transform:uppercase;margin-top:34px;color:#e8e4dd">Scorri →</p></div>`;
const testoTop = `<div style="position:absolute;left:70px;right:70px;top:150px;color:#fff;text-shadow:0 3px 18px rgba(0,0,0,.35)">
<p style="font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#fff">Oggi, sabato 12 dicembre</p>
<p style="font:800 150px/.84 T;text-transform:uppercase;margin-top:16px">Due piazze,<br><span style="color:#ffd166">i numeri dietro.</span></p>
<div style="display:flex;gap:16px;margin-top:28px;text-shadow:none"><span style="background:#c8322a;padding:10px 22px;font:800 44px T;text-transform:uppercase">Roma · carovita</span><span style="background:#d96b00;padding:10px 22px;font:800 44px T;text-transform:uppercase">Cosenza · Sud</span></div></div>
<p style="position:absolute;left:70px;bottom:56px;font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.6)">Scorri →</p><p style="position:absolute;right:70px;bottom:60px;font:600 26px C;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.7)">Foto della community, Brescia</p>`;
const V = {
  C: `<div style="position:absolute;inset:0;background:url(${img('/home/claude/lav/foto12/piazza6.jpg')}) center 35%/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,40,90,.45),rgba(10,40,90,0) 45%,rgba(20,18,22,0) 75%,rgba(20,18,22,.55))"></div>${testoTop}`,
  D: `<div style="position:absolute;inset:0;background:url(${img('/home/claude/lav/foto12/strada1.jpg')}) center 65%/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,40,90,.45),rgba(10,40,90,0) 45%,rgba(20,18,22,0) 75%,rgba(20,18,22,.55))"></div>${testoTop}`,
  A: `<div style="position:absolute;inset:0;background:url(${img('/home/claude/lav/foto12/cop.jpg')}) center 35%/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,22,.5),rgba(20,18,22,0) 25%,rgba(20,18,22,.15) 45%,rgba(20,18,22,.95) 78%)"></div>${testo('bottom:60px')}`,
  B: `<div style="position:absolute;inset:0;background:url(${img('/home/claude/lav/foto12/folla-full.jpg')}) center 20%/cover"></div><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,22,.55),rgba(20,18,22,.05) 25%,rgba(20,18,22,.2) 45%,rgba(20,18,22,.95) 78%)"></div>${testo('bottom:60px')}`};
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [k, h] of Object.entries(V)) { await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${h}<div class="m" style="color:#fff"><i></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `out/n12-01${k}.png` }); }
await b.close(); console.log('ok');
