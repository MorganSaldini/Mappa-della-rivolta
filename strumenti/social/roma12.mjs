// Carosello appello manifestazione nazionale Roma, sabato 12 dicembre 2026
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const COP = img('foto12/cop.jpg'), BRE = img('foto12/bre.jpg');
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:64px}.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase}
.f{position:absolute;left:80px;right:80px;bottom:46px;font:600 22px/1.4 C}`;
const S = [
// 1 copertina
`<div style="position:absolute;inset:0;background:url(${COP}) center 40%/cover;filter:grayscale(.35) contrast(1.1)"></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,18,22,.55),rgba(20,18,22,.05) 28%,rgba(20,18,22,.1) 55%,rgba(20,18,22,.95) 82%)"></div>
<div style="position:absolute;left:80px;right:80px;bottom:80px;color:#fff">
<p class="k" style="color:#ff8f86">Sabato 12 dicembre · Roma</p>
<p style="font:800 124px/.84 T;text-transform:uppercase;margin-top:18px">Non ci hanno<br>ascoltato.</p>
<p style="font:800 124px/.84 T;text-transform:uppercase;color:#ff5a4e">Continuiamo.</p>
<p style="font:600 40px/1.3 C;margin-top:28px">Dall'ultimo sciopero le piazze non si sono mai fermate. Sabato tocca a Roma. Scorri e capisci perché.</p></div>`,
// 2 salari
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:190px 80px 0">
<p class="k" style="color:#c8322a">Il primo motivo</p>
<p style="font:800 380px/.85 T;color:#c8322a;margin-top:40px;letter-spacing:-.02em">−8,7%</p>
<p style="font:800 88px/.95 T;text-transform:uppercase;margin-top:30px">I nostri stipendi<br>valgono meno<br>che nel 2008.</p>
<p style="font:600 44px/1.35 C;margin-top:38px">Al netto dei prezzi, oggi guadagniamo meno di 17 anni fa. È il dato peggiore del G20.</p>
<p class="f" style="color:#6b6770">Fonte: OIL, Rapporto mondiale sui salari 2024-25 (marzo 2025).</p></div>`,
// 3 spesa militare
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:190px 80px 0">
<p class="k" style="color:#ff8f86">Il secondo motivo</p>
<p style="font:800 300px/.85 T;margin-top:40px">40<span style="font-size:140px"> miliardi</span></p>
<p style="font:800 88px/.95 T;text-transform:uppercase;margin-top:26px">di spesa militare<br>previsti nel 2027.</p>
<p style="font:600 44px/1.35 C;margin-top:38px">Mai così tanti: 6 miliardi in più in un solo anno. Intanto gli stipendi restano indietro.</p>
<div style="margin-top:50px;display:inline-block;background:#c8322a;padding:18px 34px;border-radius:14px;font:800 62px T;text-transform:uppercase">Più salari, meno armi.</div>
<p class="f" style="color:#a9a5ad">Fonte: Osservatorio Milex sulle tabelle della Legge di Bilancio 2027 (Sky TG24, 6/11/2026).</p></div>`,
// 4 perché sabato
`<div style="position:absolute;inset:0;background:url(${BRE}) center 0/cover;filter:grayscale(1) contrast(1.05)"></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(200,50,42,.35),rgba(20,18,22,.2) 30%,rgba(20,18,22,.93) 58%)"></div>
<div style="position:absolute;left:80px;right:80px;bottom:120px;color:#fff">
<p class="k" style="color:#ff8f86">Perché sabato</p>
<p style="font:800 70px/1 T;text-transform:uppercase;margin-top:20px">«Contro il carovita, il riarmo e l'impoverimento di salari e pensioni. Per i diritti, il lavoro e la giustizia sociale.»</p>
<p style="font:600 34px/1.35 C;margin-top:26px;color:#e8e4dd">Così l'USB, insieme ad altre realtà sociali e studentesche, chiama la manifestazione nazionale.</p></div>
<p class="f" style="color:#cfcad2">Foto della community, Brescia.</p>`,
// 5 appello
`<div style="position:absolute;inset:0;background:#c8322a;color:#fff;padding:180px 80px 0">
<p style="font:800 160px/.86 T;text-transform:uppercase">In tanti.<br>Decisi.<br><span style="color:#1c1b1f">Pacifici.</span></p>
<p style="font:600 42px/1.35 C;margin-top:34px">Una piazza piena non si può ignorare. Porta con te chi ogni mese fa i conti con la spesa.</p>
<div style="margin-top:50px;background:#f6f3ee;color:#1c1b1f;border-radius:26px;padding:34px 40px">
<p style="font:800 64px/1 T;text-transform:uppercase">Sabato 12 dicembre · ore 14</p>
<p style="font:600 44px/1.25 C;margin-top:12px">Piazza della Repubblica, Roma</p></div></div>`,
// 6 chiusura
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:200px 80px 0">
<p style="font:800 130px/.88 T;text-transform:uppercase">Condividi<br>con chi vuole<br><span style="color:#ff5a4e">esserci.</span></p>
<p style="font:600 40px/1.35 C;margin-top:34px">Su mappadellarivolta.org trovi tutte le piazze, ognuna con la sua fonte. Link in bio.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:44px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 30px C;margin-top:34px;color:#e8e4dd">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p class="f" style="color:#a9a5ad">Fonti: USB, RomaToday, OIL, Osservatorio Milex. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const lt = i === 1;
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${lt ? '#1c1b1f' : '#fff'}"><i style="${i === 4 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => Math.max(...[...document.querySelectorAll('p,div')].filter((e) => !e.classList.contains('f') && getComputedStyle(e).position !== 'absolute').map((e) => e.getBoundingClientRect().bottom)));
  if (f > 1290) console.log('FUORI', i + 1, Math.round(f));
  await p.screenshot({ path: `out12/r12-0${i + 1}.png` }); }
await b.close(); console.log('ok');
