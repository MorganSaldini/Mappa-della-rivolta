// Carosello CURIOSITÀ "storia e dati" — sabato 12/12/2026: "Due piazze, i numeri dietro" (1080x1350, 6 slide). Uso: node numeri12.mjs
// Dati mappa: /api/mobilitazioni letto l'11/12/2026 (generato 11:40 UTC, 53 eventi). Sab 12: Roma corteo USB e Cosenza corteo Cgil, entrambi `verificato` con fonte.
// Dati economici (verificati 11/12): Istat prezzi al consumo provvisori novembre 2026 (30/11): NIC +5,5%, energetici +32,4%, carrello +2,6%.
// Istat retribuzioni contrattuali luglio-settembre 2026 (30/10): +2,5% su settembre 2025; privato circa 2 punti sotto l'IPCA; 2,5 milioni in attesa di rinnovo.
// Svimez Rapporto 2026 (10/11, via L'Espresso e Domani): saldo -154mila giovani 25-34 anni Sud verso Centro-Nord 2021-2025; occupazione femminile 20-64: Sud 40,7%, Italia 58%, UE 71,3%.
// Cosenza: ritrovo ore 12 piazza Loreto, comizio finale piazza dei Bruzi, fine verso le 17 (CalabriaNews24 / Polizia Municipale; cgil.it). Roma: ore 14 piazza della Repubblica (Vivere Ancona 10/12, usb.it).
import { chromium } from 'playwright-core'; import { cssBase, CHROME, COL, W, H, pathItalia, xy } from './motore.mjs';
const PT = { cs: xy(39.2988, 16.254), rm: xy(41.9028, 12.4964) };
const pin = ([x, y], c, r = 22) => `<circle cx="${x}" cy="${y}" r="${r + 14}" fill="none" stroke="${c}" stroke-width="5" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="6"/>`;
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}.k{font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.tx{font:600 44px/1.3 C}.src{position:absolute;left:80px;right:80px;bottom:56px;font:600 25px/1.4 C}
.big{font:800 300px/.8 T;letter-spacing:-.01em}.cap{font:700 60px/1 T;text-transform:uppercase;margin-top:44px}
.cell{flex:1;border-top:4px solid currentColor;padding-top:18px}.cell b{display:block;font:800 104px/.9 T}.cell span{display:block;font:600 34px/1.25 C;margin-top:8px}
.bar{display:grid;grid-template-columns:160px 1fr 150px;align-items:center;gap:20px;margin-top:22px;font:700 40px T;text-transform:uppercase}.bar i{display:block;height:46px;border-radius:6px}.bar em{font-style:normal;font:800 52px T;text-align:right}
.pl{display:grid;grid-template-columns:230px 1fr;gap:26px;padding:34px 0;border-top:2px solid #d8d2c8}.pl em{font:800 64px/.95 T;font-style:normal;text-transform:uppercase;color:#c8322a}.pl p{font:600 38px/1.28 C}.pl p b{display:block;font:800 52px/1.05 T;text-transform:uppercase;margin-bottom:6px}`;
const S = [
// 1. copertina
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff">
<div style="position:absolute;left:70px;right:70px;top:170px"><p class="k" style="color:#ff8f86">Oggi, sabato 12 dicembre</p>
<p style="font:800 132px/.86 T;text-transform:uppercase;margin-top:14px">Due piazze,<br><span style="color:#ffd166">i numeri dietro</span></p></div>
<div style="position:absolute;left:0;right:0;top:560px;height:330px;background:#c8322a;display:flex;align-items:center;padding:0 70px;gap:40px">
<p style="font:800 210px/.8 T;text-transform:uppercase;letter-spacing:-.01em">Roma</p><div><p style="font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#ffd5d1">Ore 14 · USB</p><p style="font:800 76px/.92 T;text-transform:uppercase;margin-top:8px">Il carovita</p></div></div>
<div style="position:absolute;left:0;right:0;top:890px;height:330px;background:#d96b00;display:flex;align-items:center;padding:0 70px;gap:40px">
<p style="font:800 170px/.8 T;text-transform:uppercase;letter-spacing:-.01em">Cosenza</p><div><p style="font:700 34px T;letter-spacing:.12em;text-transform:uppercase;color:#ffe2c2">Ore 12 · Cgil</p><p style="font:800 76px/.92 T;text-transform:uppercase;margin-top:8px">Il Sud</p></div></div>
<p style="position:absolute;left:70px;bottom:52px;font:700 36px T;letter-spacing:.1em;text-transform:uppercase;color:#ff8f86">Scorri: prezzi, stipendi, Sud →</p></div>`,
// 2. prezzi
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:190px 80px 0"><p class="k">I prezzi</p>
<p class="big" style="color:#c8322a;margin-top:30px">+5,5%</p><p class="cap">in un anno</p>
<p class="tx" style="margin-top:26px;color:#3a383e">È l'inflazione di novembre: quanto costano le cose rispetto a un anno fa.</p>
<div style="display:flex;gap:40px;margin-top:50px"><div class="cell"><b>+32,4%</b><span>luce, gas e carburanti</span></div><div class="cell"><b>+2,6%</b><span>il carrello della spesa</span></div></div>
<p class="src" style="color:#6a6670">Fonte: Istat, prezzi al consumo, novembre 2026 (dati provvisori, 30/11).</p></div>`,
// 3. stipendi
`<div style="position:absolute;inset:0;background:#2a5db0;color:#fff;padding:190px 80px 0"><p class="k" style="color:#cfe0ff">Gli stipendi</p>
<p class="big" style="margin-top:30px">+2,5%</p><p class="cap">in un anno</p>
<p class="tx" style="margin-top:26px;color:#e6eeff">È quanto sono cresciute le paghe dei contratti nazionali, a settembre.</p>
<div style="display:flex;gap:40px;margin-top:50px"><div class="cell"><b>−2 punti</b><span>nel privato, le paghe crescono circa due punti meno dei prezzi</span></div><div class="cell"><b>2,5 mln</b><span>dipendenti aspettano il rinnovo del contratto</span></div></div>
<p class="src" style="color:#cfe0ff">Fonte: Istat, retribuzioni contrattuali luglio-settembre 2026 (30/10).</p></div>`,
// 4. Sud
`<div style="position:absolute;inset:0;background:#d96c00;color:#fff;padding:190px 80px 0"><p class="k" style="color:#ffe2c2">Il Sud</p>
<p class="big" style="margin-top:30px">154mila</p><p class="cap">giovani in meno</p>
<p class="tx" style="margin-top:26px;color:#fff4e8">Tra 25 e 34 anni: è il saldo tra chi è partito dal Sud per il Centro-Nord e chi ha fatto il viaggio inverso, dal 2021 al 2025.</p>
<p style="font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#ffe2c2;margin-top:46px">Donne che lavorano (20-64 anni)</p>
<div class="bar"><span>Sud</span><i style="width:${40.7 * 7.4}px;background:#fff"></i><em>40,7%</em></div>
<div class="bar"><span>Italia</span><i style="width:${58 * 7.4}px;background:#ffd2a6"></i><em>58%</em></div>
<div class="bar"><span>UE</span><i style="width:${71.3 * 7.4}px;background:#ffb878"></i><em>71,3%</em></div>
<p class="src" style="color:#ffe2c2">Fonte: Rapporto Svimez 2026 (10/11), riportato da L'Espresso e Domani.</p></div>`,
// 5. oggi dove
`<div style="position:absolute;inset:0;background:#f6f3ee;padding:180px 80px 0"><p class="k">Oggi, sulla mappa</p><p style="font:800 108px/.9 T;text-transform:uppercase;margin:12px 0 30px">Dove e quando</p>
<div class="pl"><em>Ore 12<br><small style="font-size:40px;color:#1c1b1f">Cosenza</small></em><p><b>Manifestazione nazionale Cgil</b>Ritrovo in piazza Loreto, comizio in piazza dei Bruzi. Si chiude verso le 17.</p></div>
<div class="pl" style="border-bottom:2px solid #d8d2c8"><em>Ore 14<br><small style="font-size:40px;color:#1c1b1f">Roma</small></em><p><b>Manifestazione nazionale USB</b>Da piazza della Repubblica per via Cavour, via Labicana e via Merulana fino a piazza San Giovanni. Corteo giovanile dalla Sapienza alle 12:30.</p></div>
<p style="font:600 30px/1.4 C;color:#6a6670;margin-top:30px">A Cosenza il centro è chiuso al traffico dalle 11 alle 18 circa. Ore e luoghi possono cambiare: controlla la scheda sulla mappa.</p>
<p class="src" style="color:#6a6670">Fonti: schede della mappa, cgil.it, usb.it, Polizia Municipale di Cosenza (via CalabriaNews24), Contropiano.</p></div>`,
// 6. chiusura
`<div style="position:absolute;inset:0;background:#1c1b1f;color:#fff;padding:200px 80px 0"><p class="k" style="color:#ff8f86">In sintesi</p><p style="font:800 96px/.9 T;text-transform:uppercase;margin-top:16px">I numeri<br>parlano.<br><span style="color:#ffd166">Oggi parlano<br>le piazze.</span></p>
<p class="tx" style="margin-top:34px;color:#e8e4dd">Prezzi che corrono, stipendi che restano indietro, un Sud che si svuota.</p>
<p style="font:800 64px/.95 T;text-transform:uppercase;margin-top:40px">Condividi con chi<br><span style="color:#ff5a4e">oggi scende in piazza.</span></p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:44px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 30px C;margin-top:30px;color:#e8e4dd">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p class="src" style="color:#b3ada4;font-size:23px">Fonti: Istat (30/10 e 30/11/2026), Svimez (10/11/2026), schede della mappa, cgil.it, usb.it. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const dk = [0, 2, 3, 5].includes(i); await p.setContent(`<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${dk ? '#fff' : '#1c1b1f'}"><i style="${i === 2 || i === 3 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`); await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => { const src = document.querySelector('.src'); const top = src ? src.getBoundingClientRect().top : 1300; const m = Math.max(...[...document.querySelectorAll('p,div.cell,div.bar,div.pl')].filter((e) => getComputedStyle(e).position !== 'absolute' && !e.closest('.src')).map((e) => e.getBoundingClientRect().bottom)); return [m, top]; });
  if (f[0] > f[1] - 10) console.log('SOVRAPPOSTO', i + 1, f);
  await p.screenshot({ path: `out/n12-0${i + 1}.png` }); }
await b.close(); console.log('ok');
