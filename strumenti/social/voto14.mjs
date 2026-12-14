// Carosello 14/12/2026: numeri di Roma + come si vota (legge 180/2026) + voto fuori sede entro il 31/12
import { chromium } from 'playwright-core'; import { cssBase, CHROME } from './motore.mjs';
const css = cssBase.replace('height:1920px', 'height:1350px') + `.m{top:70px}
.k{font:700 34px T;letter-spacing:.14em;text-transform:uppercase;color:#c8322a}.h{font:800 112px/.88 T;text-transform:uppercase;margin-top:14px}
.tx{font:600 40px/1.35 C}.src{position:absolute;left:80px;right:80px;bottom:48px;font:600 22px/1.4 C;color:#6b6770}
.pg{position:absolute;inset:0;padding:170px 80px 0}.row{display:flex;gap:26px;align-items:flex-start;border-top:3px solid #1c1b1f22;padding:22px 0}
.n{flex:none;width:64px;height:64px;border-radius:50%;background:#c8322a;color:#fff;font:800 40px/64px T;text-align:center}.row b{display:block;font:800 46px/1 T;text-transform:uppercase}.row span{display:block;font:600 32px/1.3 C;margin-top:6px}`;
const S = [
// 1 copertina
`<div class="pg" style="background:#1c1b1f;color:#fff;padding-top:150px">
<p class="k" style="color:#ff8f86">Elezioni politiche 2027</p>
<p style="font:800 118px/.86 T;text-transform:uppercase;margin-top:12px">Sei sceso<br>in piazza?<br><span style="color:#ff5a4e">Ora vai a votare.</span></p>
<div style="position:absolute;left:470px;top:600px;width:520px;height:600px;background:#fbfaf6;color:#1c1b1f;transform:rotate(-5deg);box-shadow:0 24px 50px rgba(0,0,0,.5);padding:34px 36px">
<div style="position:absolute;top:-26px;left:400px;width:34px;height:90px;border:6px solid #9a9aa2;border-radius:18px"></div>
<p style="font:700 20px C;color:#6b6770;text-transform:uppercase;letter-spacing:.08em">Al Comune di domicilio</p>
<p style="font:800 38px/1 T;text-transform:uppercase;margin-top:10px">Domanda di voto<br>fuori sede</p>
${['Cognome e nome', 'Comune di iscrizione elettorale', 'Indirizzo del domicilio', 'Motivo: studio · lavoro · cure', 'Email o PEC'].map((l) => `<p style="font:600 19px C;color:#6b6770;margin-top:16px">${l}</p><div style="border-bottom:3px dotted #9a9aa2;height:22px"></div>`).join('')}
<p style="font:600 19px C;color:#6b6770;margin-top:22px">Allegati: documento · tessera elettorale · prova</p>
<div style="position:absolute;right:-30px;bottom:70px;transform:rotate(-12deg);border:7px solid #c8322a;color:#c8322a;border-radius:14px;padding:8px 18px;font:800 54px/1 T;text-transform:uppercase;background:rgba(251,250,246,.85)">Entro il 31/12</div></div>
<div style="position:absolute;left:80px;top:700px;width:360px">
<p style="font:600 36px/1.3 C;color:#e8e4dd">Vivi in un'altra regione per studio o lavoro?</p>
<p style="font:800 50px/1 T;text-transform:uppercase;margin-top:22px;color:#ffd166">Prima manda la domanda al tuo Comune di domicilio.</p>
<p style="font:600 28px/1.3 C;color:#a9a5ad;margin-top:26px">Il 31 dicembre è l'ultimo giorno per inviarla. Scorri: come si fa.</p></div>
<p style="position:absolute;left:80px;width:340px;bottom:40px;font:600 20px C;color:#6b6770">Illustrazione: il modulo vero lo trovi sul sito del tuo Comune.</p></div>`,
// 2 numeri di sabato
`<div class="pg" style="background:#1c1b1f;color:#fff"><p class="k" style="color:#ff8f86">Sabato 12 dicembre</p><p class="h">Le piazze<br>si sono contate</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:60px">
<div><p style="font:800 150px/.85 T;color:#ff5a4e">100mila</p><p style="font:800 48px T;text-transform:uppercase;margin-top:10px">Roma</p><p style="font:600 30px/1.3 C;color:#cfcad2;margin-top:8px">secondo gli organizzatori (USB). La Questura non ha dato una cifra.</p></div>
<div><p style="font:800 150px/.85 T;color:#ffd166">30mila</p><p style="font:800 48px T;text-transform:uppercase;margin-top:10px">Cosenza</p><p style="font:600 30px/1.3 C;color:#cfcad2;margin-top:8px">«oltre», secondo la Cgil.</p></div></div>
<p class="tx" style="margin-top:60px;color:#e8e4dd">In piazza si chiedono salari e servizi. Nel 2027 si vota anche per il Parlamento, con regole nuove. Ecco cosa cambia.</p>
<p class="src" style="color:#a9a5ad">Fonti: Avvenire e Il Politico Web (12/12) per Roma; cgil.it e ANSA (12/12) per Cosenza.</p></div>`,
// 3 la scheda
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k">Come si vota · legge 180/2026</p><p class="h">La scheda</p>
<div style="display:flex;gap:40px;margin-top:40px;align-items:flex-start">
<div style="flex:none;width:400px;background:#fff;border:4px solid #1c1b1f;border-radius:12px;padding:24px;box-shadow:0 14px 30px rgba(0,0,0,.12)">
<div style="display:flex;align-items:center;gap:16px"><div style="width:84px;height:84px;border-radius:50%;border:4px solid #1c1b1f;position:relative;background:#e8e2d8"><span style="position:absolute;left:-12px;top:-18px;font:800 110px/1 T;color:#c8322a">✕</span></div><b style="font:800 34px T">LISTA</b></div>
<div style="margin-top:18px;padding:12px 14px;background:#1c1b1f;color:#fff;font:700 28px T">1 · CAPOLISTA (bloccato)</div>
${[2, 3, 4, 5, 6, 7].map((i) => `<div style="display:flex;align-items:center;gap:12px;margin-top:10px;font:700 28px T"><span style="width:30px;height:30px;border:3px solid #1c1b1f;display:inline-block;text-align:center;line-height:24px;color:#c8322a">${[2, 4, 5].includes(i) ? '✕' : ''}</span>Candidato/a ${i}</div>`).join('')}</div>
<div>${[['Segni il simbolo', 'Basta il simbolo per votare la lista.'], ['Fino a 3 preferenze', 'Tra i sei nomi sotto il capolista, alternando uomo e donna.'], ['Il capolista è bloccato', 'Non si può votare con la preferenza: se la lista prende un seggio, va a lui o a lei.'], ['Attenzione', 'Un nome di un\'altra lista rende la scheda nulla.']].map(([b, s]) => `<p style="font:800 40px/1 T;text-transform:uppercase;margin-top:22px">${b}</p><p style="font:600 28px/1.3 C;margin-top:6px">${s}</p>`).join('')}</div></div>
<p class="src">Fonti: Quotidiano Nazionale, StrettoWeb, Il Post (ottobre 2026).</p></div>`,
// 4 i numeri della legge
`<div class="pg" style="background:#2c5eb0;color:#fff"><p class="k" style="color:#cfe0ff">Come si vota · i numeri</p><p class="h">Le soglie</p>
<p style="font:800 230px/.85 T;margin-top:40px">42%</p><p class="tx" style="margin-top:14px">Chi lo supera sia alla Camera che al Senato prende un premio: 70 deputati e 35 senatori in più. Se non succede, i seggi si dividono in modo proporzionale.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:50px;border-top:4px solid #fff;padding-top:24px">
<div><p style="font:800 110px/.85 T">3%</p><p style="font:600 32px/1.3 C;margin-top:8px">soglia minima per una lista</p></div>
<div><p style="font:800 110px/.85 T">10%</p><p style="font:600 32px/1.3 C;margin-top:8px">soglia minima per una coalizione</p></div></div>
<p class="src" style="color:#cfe0ff">La data del voto non è ancora fissata: al più tardi entro dicembre 2027. Fonti: Il Post, Juorno, Politicare.</p></div>`,
// 5 chi può votare fuori sede
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k">Voto fuori sede</p><p class="h">Chi può</p>
<p class="tx" style="margin-top:22px">Chi vive in una regione diversa da quella dove è iscritto per votare:</p>
<div style="margin-top:24px">
<div class="row"><div class="n">9</div><div><b>Studio o lavoro</b><span>per almeno 9 mesi</span></div></div>
<div class="row"><div class="n">3</div><div><b>Cure mediche</b><span>per almeno 3 mesi, in una struttura sanitaria</span></div></div>
<div class="row"><div class="n">3</div><div><b>Assistenza a un familiare</b><span>per almeno 3 mesi</span></div></div></div>
<div style="margin-top:26px;background:#1c1b1f;color:#fff;border-radius:20px;padding:26px 32px"><p style="font:800 40px T;text-transform:uppercase">Vale per politiche, europee e referendum.</p><p style="font:600 30px/1.3 C;margin-top:8px;color:#e8e4dd">Non per comunali e regionali.</p></div>
<p class="src">Fonti: Il Sole 24 Ore, Il Fatto Quotidiano, Comune di Milano (dicembre 2026).</p></div>`,
// 6 come si fa
`<div class="pg" style="background:#f6f3ee;color:#1c1b1f"><p class="k">Voto fuori sede</p><p class="h">Come si fa</p>
<div style="margin-top:30px">
${[['Al Comune dove vivi ora', 'Non a quello di residenza. Cerca "voto fuori sede" sul suo sito.'], ['Di persona o online', 'All\'ufficio elettorale, oppure via email o PEC.'], ['Allega 3 cose', 'Documento d\'identità, tessera elettorale e una prova: iscrizione all\'università, contratto o dichiarazione del datore di lavoro.'], ['Entro il 31 dicembre', 'L\'iscrizione vale un anno e non si rinnova da sola.'], ['Il giorno del voto', 'Al seggio porti documento, attestazione del Comune e tessera. Voti le liste del collegio dove vivi.']].map(([b, s], i) => `<div class="row"><div class="n">${i + 1}</div><div><b>${b}</b><span>${s}</span></div></div>`).join('')}</div>
<p class="src">Fonti: Il Sole 24 Ore, Sky TG24, Comune di Padova, Infoimmigrazione (dicembre 2026).</p></div>`,
// 7 chiusura
`<div class="pg" style="background:#c8322a;color:#fff;padding-top:220px"><p style="font:800 120px/.88 T;text-transform:uppercase">Mandalo<br>a chi studia<br><span style="color:#1c1b1f">o lavora fuori.</span></p>
<p class="tx" style="margin-top:34px;color:#ffe9e6">La domanda va mandata entro il 31 dicembre. Diciassette giorni passano in fretta, tra le feste ancora di più.</p>
<div style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:20px 34px;border-radius:60px;font:800 50px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 22px;font-size:38px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 30px C;margin-top:34px;color:#e8e4dd">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p class="src" style="color:#ffe1de">Testo della legge: Normattiva, legge 9 ottobre 2026 n. 180. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>`];
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (let i = 0; i < S.length; i++) { const lt = [2, 4, 5].includes(i);
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}<div class="m" style="color:${lt ? '#1c1b1f' : '#fff'}"><i style="${i === 6 || i === 3 ? 'background:#fff' : ''}"></i>Mappa della Rivolta</div></body></html>`);
  await p.evaluate(() => document.fonts.ready);
  const f = await p.evaluate(() => { const src = document.querySelector('.src'); const top = src ? src.getBoundingClientRect().top : 1300; return [top, Math.max(...[...document.querySelectorAll('.pg > *:not(.src), .row, .pg p:not(.src)')].map((e) => e.getBoundingClientRect().bottom))]; });
  if (f[1] > f[0] - 10) console.log('SOVRAPPOSTO', i + 1, f.map(Math.round));
  await p.screenshot({ path: `out/v14-0${i + 1}.png` }); }
await b.close(); console.log('ok');
