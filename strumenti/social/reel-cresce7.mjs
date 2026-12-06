// Reel MAPPA "La mappa cresce con te" — lunedì 7/12/2026. Uso: node reel-cresce7.mjs [video]
// Dati: /api/mobilitazioni letto il 06/12/2026 14:54 UTC (32 eventi, aggiornato 5/12 16:11). Contati: `verificato` con fonte dall'8/12 in poi,
// esclusi tipo "altro", assemblee "Clown Army" (prudenza), taxi 15/12 (revocato il 4/12, v-news) → 20 iniziative, 14 comuni, 10 regioni.
// Nessuna crescita da mostrare (ultima modifica ai dati il 5/12): il reel dice cosa c'è e dove la mappa è vuota. Vedi bozze/2026-12-07-1915.md.
import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, COL, xy } from './motore.mjs';
const EV = [['2026-12-12', 'corteo', 41.9028, 12.4964], ['2026-12-14', 'sciopero_categoria', 41.8003, 12.2389], ['2026-12-14', 'sciopero_categoria', 39.0808, 17.127], ['2026-12-14', 'sciopero_categoria', 39.3313, 16.183],
  ['2026-12-15', 'sciopero_categoria', 44.5354, 11.2887], ['2026-12-15', 'sciopero_categoria', 45.1335, 8.4527], ['2026-12-16', 'sciopero_categoria', 44.4072, 8.9339], ['2026-12-16', 'sciopero_categoria', 40.3515, 18.175],
  ['2026-12-16', 'sciopero_categoria', 41.8931, 12.4828], ['2026-12-16', 'sciopero_categoria', 44.5354, 11.2887], ['2026-12-17', 'sciopero_categoria', 41.8931, 12.4828], ['2026-12-18', 'sciopero_categoria', 41.8931, 12.4828],
  ['2026-12-18', 'sciopero_categoria', 40.88, 14.341], ['2027-01-10', 'sciopero_categoria', 38.1157, 13.3615], ['2027-01-12', 'sciopero_categoria', 41.8931, 12.4828], ['2027-01-15', 'sciopero_categoria', 40.8518, 14.2681],
  ['2027-01-15', 'sciopero_categoria', 41.8931, 12.4828], ['2027-01-15', 'sciopero_categoria', 41.1389, 16.7606], ['2027-01-15', 'sciopero_categoria', 45.4451, 9.2767], ['2027-01-15', 'sciopero_categoria', 45.4064, 11.8768]];
const VUOTE = ['Valle d\'Aosta', 'Trentino-Alto Adige', 'Friuli Venezia Giulia', 'Toscana', 'Umbria', 'Marche', 'Abruzzo', 'Molise', 'Basilicata', 'Sardegna'];
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const lab = EV.map(([d]) => `${+d.slice(8)} ${MESI[+d.slice(5, 7) - 1]}`);
const T = [0, 3.0, 9.6, 14.2, 19.0], TOT = 23;
const pts = (cls) => EV.map((e, i) => [e, i]).sort((a, b) => (a[0][1] === 'corteo') - (b[0][1] === 'corteo')).map(([[, t, la, ln], i]) => { const [x, y] = xy(la, ln); return `<circle class="${cls}" data-i="${i}" cx="${x}" cy="${y}" r="19" fill="${COL[t]}" stroke="#fff" stroke-width="6"/>`; }).join('');
const css = cssBase + `.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.st{position:absolute;left:80px;right:80px;top:290px}.h{font:800 116px/.9 T;text-transform:uppercase;margin-top:18px}.tx{font:600 48px/1.3 C;margin-top:26px}
.ct{display:flex;align-items:baseline;gap:24px}.ct b{font:800 230px/.85 T;color:#c8322a}.ct span{font:700 56px/1 T;text-transform:uppercase}
.dl{display:inline-block;font:700 44px T;text-transform:uppercase;background:#1c1b1f;color:#fff;border-radius:40px;padding:6px 26px;margin-top:20px}
.ft{position:absolute;left:80px;right:80px;top:1480px;display:flex;gap:40px}.ft div{flex:1;border-top:3px solid #1c1b1f;padding-top:16px}.ft b{display:block;font:800 92px/1 T}.ft span{font:700 34px T;text-transform:uppercase;color:#6a6670}
.cl{display:flex;flex-wrap:wrap;gap:14px;margin-top:40px}.cl span{font:700 42px T;text-transform:uppercase;padding:10px 24px;border-radius:40px;background:#34313a;color:#fff;opacity:0}
.sp{display:grid;grid-template-columns:110px 1fr;gap:26px;border-top:3px solid #1c1b1f;padding:34px 0}.sp b{font:800 110px/.9 T;color:#c8322a}.sp p{font:600 46px/1.25 C}.sp p strong{font-weight:700}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0" style="background:#1c1b1f;color:#fff"><div class="st" style="top:300px"><p class="k" style="color:#ff8f86">Da qui a metà gennaio</p><p style="font:800 210px/.84 T;text-transform:uppercase;margin-top:18px">La mappa<br>cresce<br>con te</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:30px;top:1000px;width:560px;height:651px"><path d="${pathItalia}" fill="#34313a"/>${pts('c0')}</svg></div>
<div class="lay" id="s1"><div class="st" style="top:250px"><p class="k">Cosa c'è già</p><div class="ct" style="margin-top:14px"><b id="n">0</b><span>iniziative<br>verificate</span></div><span class="dl" id="dl">12 dic</span></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;left:240px;top:700px;width:640px;height:744px"><path d="${pathItalia}" fill="#e6e0d6"/>${pts('p')}</svg>
<div class="ft" id="ft"><div><b>14</b><span>comuni</span></div><div><b>10</b><span>regioni</span></div></div>
<p style="position:absolute;left:80px;right:80px;top:1660px;font:600 30px/1.35 C;color:#6a6670" id="nt">Scioperi e una manifestazione. Quelli nazionali sono segnati su Roma.</p></div>
<div class="lay" id="s2" style="background:#1c1b1f;color:#fff"><div class="st" style="top:520px"><p class="k" style="color:#ff8f86">E qui?</p><p class="h"><span style="color:#ffd166">10 regioni</span><br>senza un punto</p>
<div class="cl">${VUOTE.map((r) => `<span>${r}</span>`).join('')}</div><p class="tx" id="q" style="color:#e8e4dd;margin-top:56px">Davvero lì non succede niente? O nessuno l'ha ancora segnalato?</p></div></div>
<div class="lay" id="s3"><div class="st" style="top:440px"><p class="k">Aggiungere è facile</p><p class="h" style="margin-bottom:36px">Tre passi</p>
<div class="sp"><b>1</b><p>Sul sito tocca <strong>«+ Aggiungi un luogo»</strong>.</p></div>
<div class="sp"><b>2</b><p>Scrivi dove e quando, e incolla <strong>il link al comunicato</strong>.</p></div>
<div class="sp" style="border-bottom:3px solid #1c1b1f"><b>3</b><p>Un moderatore volontario <strong>controlla la fonte</strong>. Poi è sulla mappa.</p></div>
<p style="font:600 34px/1.35 C;color:#6a6670;margin-top:26px">Niente account, niente nome o email.</p></div></div>
<div class="lay" id="s4" style="background:#c8322a;color:#fff"><div class="st" style="top:560px"><p class="k" style="color:#ffd5d1">mappadellarivolta.org</p><p id="cd" style="font:800 130px/.9 T;text-transform:uppercase;margin-top:18px">Cresce<br>se la fai<br>crescere tu.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:56px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:40px;color:#ffe1de">Dati della mappa al 5 dicembre. La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)},LAB=${JSON.stringify(lab)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.45);e.style.opacity=a;e.style.transform='translateY('+(50*(1-a))+'px)';};
const P=[...document.querySelectorAll('#s1 .p')].sort((a,b)=>a.dataset.i-b.dataset.i),C=[...document.querySelectorAll('#s2 .cl span')];
window.render=(t)=>{let s=0;for(let i=0;i<T.length;i++)if(t>=T[i])s=i;for(let i=0;i<5;i++)$('s'+i).style.display=i===s?'block':'none';const u=t-T[s];
 const dk=s===0||s===2||s===4;$('mk').style.color=dk?'#fff':'#1c1b1f';$('mk').querySelector('i').style.background=s===4?'#fff':'#c8322a';$('mk').style.display=s===0?'none':'flex';
 up($('s'+s).querySelector('.st'),u);
 if(s===1){let k=0;P.forEach((g,i)=>{const a=ez((u-0.7-0.22*i)/0.25);g.style.opacity=a;g.setAttribute('r',19+10*(1-a)*(a>0?1:0));if(u-0.7-0.22*i>0)k=i+1;});
  $('n').textContent=k;$('dl').textContent=k?LAB[k-1]:LAB[0];up($('ft'),u,5.3);up($('nt'),u,5.6);}
 if(s===2){C.forEach((e,i)=>{e.style.opacity=ez((u-0.6-0.18*i)/0.25);});up($('q'),u,2.6);}
 if(s===3)[...$('s3').querySelectorAll('.sp')].forEach((e,i)=>up(e,u,0.5+0.9*i));
 if(s===4){$('cd').style.opacity=ez((u-0.3)/0.4);$('sg').style.opacity=ez((u-1.2)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1.2)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.6, 'cover'], [5.0, 'k1a'], [9.3, 'k1'], [13.8, 'k2'], [18.6, 'k3'], [22.6, 'k4']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/r7-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/r7-muto.mp4', cartella: 'out/f-r7' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-r7.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, 4)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T[4] + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/r7-cover.png -i out/r7-muto.mp4 -i out/bling-r7.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-cresce7.mp4`);
}
console.log('ok', EV.length);
