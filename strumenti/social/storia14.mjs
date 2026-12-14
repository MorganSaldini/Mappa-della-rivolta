// Storie 14/12: appello a condividere il post sul voto fuori sede (sfondi con spazi per gli sticker di Instagram)
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const freccia = (r) => `<svg width="150" height="150" viewBox="0 0 100 100" style="transform:rotate(${r}deg)"><path d="M15 20 Q60 20 70 70" fill="none" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/><path d="M52 62 L71 76 L82 54" fill="none" stroke="#ffd166" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const S = {
 'st14-1b': `<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff">
<div style="position:absolute;left:70px;right:70px;top:250px"><p style="font:700 36px T;letter-spacing:.14em;text-transform:uppercase;color:#ff8f86">Un like non basta</p>
<p style="font:800 118px/.88 T;text-transform:uppercase;margin-top:14px">Mandalo a<br><span style="display:inline-block;background:#c8322a;padding:6px 18px 0;margin:10px 0">3 amici</span><br>fuori sede.</p></div>
<img src="data:image/png;base64,${fs.readFileSync('out/v14-01.png').toString('base64')}" style="position:absolute;left:250px;top:770px;width:580px;border-radius:20px;transform:rotate(-3deg);box-shadow:0 0 0 8px #fff,0 30px 60px rgba(0,0,0,.6)">
<p style="position:absolute;left:70px;right:70px;top:1540px;font:600 40px/1.3 C;text-align:center">Hanno tempo fino al 31 dicembre per mandare la domanda.</p>
<div style="position:absolute;left:0;right:0;top:1640px;text-align:center;font:800 40px T;letter-spacing:.06em;text-transform:uppercase;color:#ffd166">Tocca il link qui sotto ↓</div></div>`,
 'st14-1': `<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff">
<div style="position:absolute;left:70px;right:70px;top:250px"><p style="font:700 36px T;letter-spacing:.14em;text-transform:uppercase;color:#ff8f86">Un like non basta</p>
<p style="font:800 118px/.88 T;text-transform:uppercase;margin-top:14px">Mandalo a<br><span style="display:inline-block;background:#c8322a;padding:6px 18px 0;margin:10px 0">3 amici</span><br>fuori sede.</p></div>
<div style="position:absolute;left:150px;right:150px;top:820px;height:640px;border:6px dashed #6b6770;border-radius:36px;display:flex;align-items:center;justify-content:center"><p style="font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#6b6770;text-align:center">Qui il post<br>(Aggiungi alla storia)</p></div>

<div style="position:absolute;left:70px;right:70px;top:1500px"><p style="font:600 42px/1.3 C">Hanno tempo fino al 31 dicembre per mandare la domanda. Se non lo sanno, il 2027 lo votano a casa.</p></div></div>`,
 'st14-2': `<div style="position:absolute;inset:0;background:#c8322a;color:#fff">
<div style="position:absolute;left:70px;right:70px;top:250px"><p style="font:700 36px T;letter-spacing:.14em;text-transform:uppercase;color:#ffd5d1">Voto fuori sede</p>
<p style="font:800 130px/.88 T;text-transform:uppercase;margin-top:14px">Il tempo<br>scorre.</p></div>
<div style="position:absolute;left:150px;right:150px;top:640px;height:300px;border:6px dashed #ffd5d1;border-radius:36px;display:flex;align-items:center;justify-content:center"><p style="font:700 32px T;letter-spacing:.1em;text-transform:uppercase;color:#ffd5d1;text-align:center">Qui lo sticker<br>Conto alla rovescia</p></div>
<p style="position:absolute;left:70px;right:70px;top:1010px;font:800 70px/.95 T;text-transform:uppercase">Tu sei fuori sede?</p>
<div style="position:absolute;left:150px;right:150px;top:1120px;height:300px;border:6px dashed #ffd5d1;border-radius:36px;display:flex;align-items:center;justify-content:center"><p style="font:700 32px T;letter-spacing:.1em;text-transform:uppercase;color:#ffd5d1;text-align:center">Qui lo sticker<br>Sondaggio</p></div>
<p style="position:absolute;left:70px;right:70px;top:1470px;font:600 40px/1.3 C;color:#ffe9e6">Se rispondi sì, nel post che abbiamo pubblicato oggi trovi tutti i passaggi.</p></div>`};
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [k, h] of Object.entries(S)) { await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${cssBase}</style></head><body>${h}<div class="m" style="color:#fff"><i style="${k === 'st14-2' ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `out/${k}.png` }); }
await b.close(); console.log('ok');
