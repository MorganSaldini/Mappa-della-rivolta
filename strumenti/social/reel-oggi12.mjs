// Reel EVENTI "Oggi in piazza" — sabato 12/12/2026, Roma e Cosenza. Uso: node reel-oggi12.mjs [video]
// Dati: /api/mobilitazioni letto l'11/12/2026 (generato 11:40 UTC, 53 eventi). Usati solo `verificato` con fonte:
// sab 12 Roma manifestazione nazionale USB; sab 12 Cosenza manifestazione nazionale Cgil; lun 14 otto scioperi locali di categoria;
// mer 16 sciopero del personale Italo; ven 18 sciopero nazionale della scuola (La Voce dei Giusti).
// Verifica web 11/12: Cosenza ore 12 piazza Loreto → piazza dei Bruzi, fine verso le 17 (CalabriaNews24 / Polizia Municipale; cgil.it; ANSA 4/12).
// Roma ore 14 piazza della Repubblica (Vivere Ancona 10/12; usb.it). Italo 16/12: 9:01-16:59 Filt, Fit, Ugl, Fast; 23 ore Uilt (QuiFinanza 8/12, RFI).
// Scuola 18/12: studenti.it 1/12. Franchigia treni 18/12-7/1 (studenti.it 26/11). Esclusi: taxi 15/12 (dato per revocato, da sistemare sulla mappa).
import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, COL, xy } from './motore.mjs';
const T = [0, 3.0, 7.0, 11.0, 16.4], TOT = 21;
const [rx, ry] = xy(41.9028, 12.4964), [cx, cy] = xy(39.2988, 16.254);
const PROSSIMI = [[COL.sciopero_categoria, 'Lun 14 dic', '8 scioperi locali', 'Rifiuti, bus, gas, merci, aeroporti: da Torino a Cagliari.'], [COL.sciopero_categoria, 'Mer 16 dic', 'Treni Italo', 'Sciopero del personale, il grosso dalle 9 alle 17.'], [COL.sciopero_categoria, 'Ven 18 dic', 'Scuola', 'Sciopero nazionale di un sindacato di base.']];
const css = cssBase + `.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.st{position:absolute;left:80px;right:80px;top:290px}.h{font:800 124px/.9 T;text-transform:uppercase;margin-top:18px}.tx{font:600 52px/1.3 C;margin-top:30px}
.ora{display:flex;align-items:flex-end;gap:30px;margin-top:50px}.ora b{font:800 150px/.82 T;white-space:nowrap}.ora span{font:700 56px/1.05 T;text-transform:uppercase;padding-bottom:8px}
.r{display:grid;grid-template-columns:34px 1fr;gap:22px;border-top:2px solid #3a383e;padding:30px 0}.r i{width:30px;height:30px;border-radius:50%;margin-top:10px}.r small{display:block;font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#ff8f86}.r b{display:block;font:800 66px/1 T;text-transform:uppercase;margin-top:4px}.r span{display:block;font:600 38px/1.28 C;color:#e8e4dd;margin-top:8px}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0" style="background:#1c1b1f;color:#fff"><div class="st" style="top:360px"><p class="k" style="color:#ff8f86">Sabato 12 dicembre</p><p style="font:800 230px/.84 T;text-transform:uppercase;margin-top:18px">Oggi<br>in piazza</p><p class="tx" style="font-size:56px;color:#e8e4dd">Roma e Cosenza.</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:-10px;top:1000px;width:580px;height:674px"><path d="${pathItalia}" fill="#34313a"/><circle id="p1" cx="${rx}" cy="${ry}" r="22" fill="${COL.corteo}" stroke="#fff" stroke-width="6"/><circle id="p2" cx="${cx}" cy="${cy}" r="22" fill="${COL.corteo}" stroke="#fff" stroke-width="6"/></svg></div>
<div class="lay" id="s1"><div class="st"><p class="k">Cosenza · Cgil</p><p class="h">Il Sud<br>in piazza</p><p class="tx" style="font-style:italic;color:#6a6670;font-size:44px">«Una e indivisibile. L'Italia riparte dal Mezzogiorno»</p>
<div class="ora"><b style="color:#c8322a">Ore 12</b><span>Piazza Loreto<br><span style="color:#8a8590;padding:0">→ piazza dei Bruzi</span></span></div>
<p class="tx" style="font-size:44px;color:#3a383e">Manifestazione nazionale. Il comizio finale chiude verso le 17.</p></div></div>
<div class="lay" id="s2" style="background:#c8322a;color:#fff"><div class="st"><p class="k" style="color:#ffd5d1">Roma · USB</p><p class="h">Carovita<br>e riarmo</p><p class="tx" style="color:#ffe9e6;font-size:46px">Manifestazione nazionale, con sindacati di base, studenti e movimenti per la casa.</p>
<div class="ora"><b>Ore 14</b><span>Piazza della<br>Repubblica</span></div></div></div>
<div class="lay" id="s3" style="background:#1c1b1f;color:#fff"><div class="st" style="top:280px"><p class="k" style="color:#ff8f86">E la settimana dopo?</p><p class="h" style="margin-bottom:30px">Sulla mappa</p>
${PROSSIMI.map(([c, a, b, x]) => `<div class="r"><i style="background:${c}"></i><div><small>${a}</small><b>${b}</b><span>${x}</span></div></div>`).join('')}
<p id="fr" style="font:600 34px/1.35 C;color:#b3ada4;margin-top:24px;border-top:2px solid #3a383e;padding-top:26px">Dal 18 dicembre al 7 gennaio i treni non possono scioperare: è la tregua delle feste.</p></div></div>
<div class="lay" id="s4" style="background:#c8322a;color:#fff"><div class="st" style="top:400px"><p class="k" style="color:#ffd5d1">Eri in piazza oggi?</p><p id="cd" style="font:800 124px/.9 T;text-transform:uppercase;margin-top:18px">Mandaci<br>una foto<br>della piazza.</p><p class="tx" style="color:#ffe9e6">In privato. Pubblichiamo solo immagini senza volti riconoscibili.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:40px;color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.45);e.style.opacity=a;e.style.transform='translateY('+(50*(1-a))+'px)';};
window.render=(t)=>{let s=0;for(let i=0;i<T.length;i++)if(t>=T[i])s=i;for(let i=0;i<5;i++)$('s'+i).style.display=i===s?'block':'none';const u=t-T[s];
 const dk=s!==1;$('mk').style.color=dk?'#fff':'#1c1b1f';$('mk').querySelector('i').style.background=(s===2||s===4)?'#fff':'#c8322a';$('mk').style.display=s===0?'none':'flex';
 up($('s'+s).querySelector('.st'),u);
 if(s===0){$('p1').setAttribute('r',22+10*(0.5+0.5*Math.sin(u*5)));$('p2').setAttribute('r',22+10*(0.5+0.5*Math.sin(u*5+1.6)));}
 if(s===1||s===2){const o=$('s'+s).querySelector('.ora');up(o,u,0.6);[...$('s'+s).querySelectorAll('.tx')].forEach((e,i)=>up(e,u,0.3+0.9*i));}
 if(s===3){[...$('s3').querySelectorAll('.r')].forEach((e,i)=>up(e,u,0.5+0.8*i));up($('fr'),u,3.0);}
 if(s===4){$('cd').style.opacity=ez((u-0.3)/0.4);$('sg').style.opacity=ez((u-1.2)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1.2)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.6, 'cover'], [6.6, 'k1'], [10.6, 'k2'], [16.0, 'k3'], [20.8, 'k4']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/o12-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/o12-muto.mp4', cartella: 'out/f-o12' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-o12.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, 4)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T[4] + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/o12-cover.png -i out/o12-muto.mp4 -i out/bling-o12.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-oggi12.mp4`);
}
console.log('ok');
