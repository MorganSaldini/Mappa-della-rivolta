// Reel CURIOSITÀ "Prima di partire" — venerdì 11/12/2026 (sabato 12 manifestazioni nazionali a Roma e Cosenza). Uso: node reel-partire11.mjs [video]
// Dati: /api/mobilitazioni letto il 10/12/2026 15:46 UTC. Roma ore 14 piazza della Repubblica (USB; usb.it 4/12, Contropiano 8/12);
// Cosenza ritrovo ore 12 piazza Loreto (Cgil; Cosenza Channel 4/12). Hub for Defenders +39 353 495 3606: verificato su hubfordefenders.org il 10/12.
// 7-13/12 nessuno sciopero di treni e aerei (Virgilio). Vedi bozze/2026-12-11-1915.md.
import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, COL, xy } from './motore.mjs';
const [RX, RY] = xy(41.9028, 12.4964), [CX, CY] = xy(39.2988, 16.254);
const T = [0, 3.0, 7.6, 11.8, 15.8, 19.2], TOT = 23;
const css = cssBase + `.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.st{position:absolute;left:80px;right:80px;top:420px}.h{font:800 124px/.9 T;text-transform:uppercase;margin-top:16px}.tx{font:600 54px/1.3 C;margin-top:34px}
.nb{font:800 340px/.8 T;color:#c8322a;position:absolute;right:70px;top:360px;opacity:.16}
.cd{display:flex;gap:24px;margin-top:50px}.cd div{flex:1;border-radius:24px;padding:28px 30px;background:#fff;border:3px solid #1c1b1f}.cd small{display:block;font:700 32px T;letter-spacing:.1em;text-transform:uppercase;color:#8a8590}
.cd b{display:block;font:800 92px/1 T;color:#c8322a;margin:6px 0}.cd p{font:700 40px/1.1 T;text-transform:uppercase}
.li{display:flex;gap:28px;align-items:center;border-top:3px solid currentColor;padding:30px 0}.li span{flex:none;width:28px;height:28px;border-radius:50%;background:#c8322a}.li p{font:600 56px/1.2 C}.li{padding:38px 0}
.nu{border-top:3px solid #fff;padding:34px 0}.nu small{display:block;font:700 36px T;letter-spacing:.1em;text-transform:uppercase;color:#ffd5d1}.nu b{display:block;font:800 150px/.95 T}.nu p{font:600 40px/1.3 C;color:#ffe9e6}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0" style="background:#1c1b1f;color:#fff"><div class="st" style="top:330px"><p class="k" style="color:#ff8f86">Sabato in piazza?</p><p style="font:800 230px/.84 T;text-transform:uppercase;margin-top:18px">Prima<br>di<br>partire</p>
<p class="tx" style="color:#ffd166;margin-top:40px">Quattro cose da sapere.</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:20px;top:1130px;width:470px;height:547px"><path d="${pathItalia}" fill="#34313a"/>
<circle cx="${RX}" cy="${RY}" r="24" fill="${COL.corteo}" stroke="#fff" stroke-width="7"/><circle cx="${CX}" cy="${CY}" r="24" fill="${COL.corteo}" stroke="#fff" stroke-width="7"/></svg></div>
<div class="lay" id="s1"><p class="nb">1</p><div class="st"><p class="k">Prima di tutto</p><p class="h">Controlla<br>la scheda</p>
<p class="tx">Ora e luogo possono cambiare all'ultimo. Apri l'evento sulla mappa e guarda la fonte.</p>
<div class="cd"><div id="c1"><small>Roma · USB</small><b>Ore 14</b><p>Piazza della Repubblica</p></div><div id="c2"><small>Cosenza · Cgil</small><b>Ore 12</b><p>Piazza Loreto</p></div></div>
<p style="font:600 36px/1.35 C;color:#6a6670;margin-top:36px" id="tr">Treni e aerei: nessuno sciopero nel weekend.</p></div></div>
<div class="lay" id="s2" style="background:#1c1b1f;color:#fff"><p class="nb" style="color:#ff8f86">2</p><div class="st"><p class="k" style="color:#ff8f86">Nello zaino</p><p class="h" style="margin-bottom:46px">Poco,<br>ma giusto</p>
<div class="li"><span></span><p>Acqua e qualcosa da mangiare</p></div><div class="li"><span></span><p>Un documento</p></div><div class="li"><span></span><p>Il telefono carico</p></div>
<div class="li" style="border-bottom:3px solid #fff"><span></span><p>Un punto d'incontro con chi è con te, se vi perdete</p></div></div></div>
<div class="lay" id="s3" style="background:#c8322a;color:#fff"><p class="nb" style="color:#fff;opacity:.2">3</p><div class="st"><p class="k" style="color:#ffd5d1">Salvali in rubrica</p><p class="h" style="margin-bottom:46px">Numeri<br>utili</p>
<div class="nu" id="n1"><small>Emergenze</small><b>112</b></div>
<div class="nu" id="n2" style="border-bottom:3px solid #fff"><small>Assistenza legale · Hub for Defenders</small><b style="font-size:104px">+39 353 495 3606</b><p>Rete di associazioni per i diritti, tra cui Arci, Amnesty International e Antigone.</p></div></div></div>
<div class="lay" id="s4"><p class="nb">4</p><div class="st"><p class="k">Le foto</p><p class="h">Fotografa<br>la piazza,<br>non le facce</p>
<p class="tx">Gli striscioni, i cartelli, la folla da lontano. I volti riconoscibili di altre persone solo se sono d'accordo.</p>
<p class="tx" style="font-size:44px;color:#6a6670" id="ft">Una piazza piena racconta più di una faccia.</p></div></div>
<div class="lay" id="s5" style="background:#1c1b1f;color:#fff"><div class="st" style="top:520px"><p class="k" style="color:#ff8f86">mappadellarivolta.org</p><p id="cd" style="font:800 140px/.9 T;text-transform:uppercase;margin-top:18px">Roma e Cosenza<br>sono già<br>sulla mappa.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:56px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:40px;color:#b3ada4">Fonti: usb.it, cgil.it, Cosenza Channel, hubfordefenders.org, Virgilio. La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.45);e.style.opacity=a;e.style.transform='translateY('+(50*(1-a))+'px)';};
window.render=(t)=>{let s=0;for(let i=0;i<T.length;i++)if(t>=T[i])s=i;for(let i=0;i<6;i++)$('s'+i).style.display=i===s?'block':'none';const u=t-T[s];
 const dk=s===0||s===2||s===3||s===5;$('mk').style.color=dk?'#fff':'#1c1b1f';$('mk').querySelector('i').style.background=s===3?'#fff':'#c8322a';$('mk').style.display=s===0?'none':'flex';
 up($('s'+s).querySelector('.st'),u);const nb=$('s'+s).querySelector('.nb');if(nb)nb.style.transform='translateX('+(80*(1-ez(u/0.8)))+'px)';
 if(s===1){up($('c1'),u,1.2);up($('c2'),u,1.5);up($('tr'),u,2.6);}
 if(s===2)[...$('s2').querySelectorAll('.li')].forEach((e,i)=>up(e,u,0.7+0.6*i));
 if(s===3){up($('n1'),u,0.7);up($('n2'),u,1.5);}
 if(s===4)up($('ft'),u,1.8);
 if(s===5){$('cd').style.opacity=ez((u-0.3)/0.4);$('sg').style.opacity=ez((u-1.1)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1.1)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.6, 'cover'], [7.2, 'k1'], [11.4, 'k2'], [15.4, 'k3'], [18.9, 'k4'], [22.6, 'k5']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/p11-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/p11-muto.mp4', cartella: 'out/f-p11' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-p11.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, 5)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T[5] + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/p11-cover.png -i out/p11-muto.mp4 -i out/bling-p11.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-partire11.mp4`);
}
console.log('ok');
