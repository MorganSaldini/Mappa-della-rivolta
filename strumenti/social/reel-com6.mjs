// Reel EVENTI "Com'è andata" — domenica 6/12/2026: sciopero generale del 4/12 e le due piazze di Roma del 5/12. Uso: node reel-com6.mjs [video]
// Fonti (verifica web del 5/12/2026): città dei cortei del 4 = CUB (cub.it, 27/11 agg. 4/12); "Siamo duemila" a Milano = CUB riportata da ANSA e Open (4/12);
// adesione trasporti = USB (usb.it, 4/12 17:12); Roma 27% = Atac via ANSA (4/12). 5/12: La Capitale (La Terra chiamò), Sky TG24 (sanità, 62 adesioni secondo gli organizzatori).
// Prossimi: /api/mobilitazioni del 5/12 15:11 UTC; ora e luogo del 12/12 da usb.it (4/12). Vedi bozze/2026-12-06-1915.md.
import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, COL, xy } from './motore.mjs';
const T = [0, 3.0, 7.6, 12.4, 16.8, 20.8], TOT = 25;
const CITTA = [['Milano', 45.4642, 9.19], ['Bergamo', 45.698, 9.677], ['Torino', 45.0703, 7.6869], ['Genova', 44.4056, 8.9463], ['Trento', 46.0748, 11.1217], ['Bologna', 44.4949, 11.3426], ['Firenze', 43.7696, 11.2558], ['Roma', 41.9028, 12.4964], ['Napoli', 40.8518, 14.2681], ['Palermo', 38.1157, 13.3615], ['Catania', 37.5079, 15.083]];
const PROSSIMI = [[COL.sciopero_categoria, 'Lun 7 dic', 'Autotrasporto merci', 'Sciopero nazionale di 24 ore, USB.'], [COL.corteo, 'Sab 12 dic', 'Roma, manifestazione USB', 'Nazionale, contro carovita e riarmo. Ore 14, piazza della Repubblica.'], [COL.sciopero_categoria, 'Mer 16 · Ven 18', 'Treni Italo, poi la scuola', 'E altri scioperi locali: li trovi sulla mappa.']];
const dots = CITTA.map(([n, la, ln], i) => { const [x, y] = xy(la, ln); return `<g class="ct" data-i="${i}"><circle cx="${x}" cy="${y}" r="20" fill="${COL.sciopero_generale}" stroke="#fff" stroke-width="6"/></g>`; }).join('');
const css = cssBase + `.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.st{position:absolute;left:80px;right:80px;top:290px}.h{font:800 116px/.9 T;text-transform:uppercase;margin-top:18px}.tx{font:600 50px/1.3 C;margin-top:28px}
.cl{display:flex;flex-wrap:wrap;gap:12px 14px;margin-top:34px}.cl span{font:700 38px T;text-transform:uppercase;padding:8px 20px;border-radius:40px;background:#e6e0d6;color:#1c1b1f;opacity:0}
.nm{border-top:3px solid #1c1b1f;padding:28px 0}.nm b{display:block;font:800 120px/.95 T}.nm span{display:block;font:600 42px/1.25 C;margin-top:8px}.nm small{display:block;font:700 32px T;letter-spacing:.08em;text-transform:uppercase;color:#c8322a;margin-top:10px}
.pz{border-top:2px solid #3a383e;padding:34px 0}.pz small{display:block;font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#ff8f86}.pz b{display:block;font:800 76px/1 T;text-transform:uppercase;margin-top:6px}.pz span{display:block;font:600 40px/1.3 C;color:#e8e4dd;margin-top:12px}
.r{display:grid;grid-template-columns:34px 1fr;gap:22px;border-top:2px solid #d8d2c8;padding:30px 0}.r i{width:30px;height:30px;border-radius:50%;margin-top:10px}.r small{display:block;font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#c8322a}.r b{display:block;font:800 66px/1 T;text-transform:uppercase;margin-top:4px}.r span{display:block;font:600 38px/1.28 C;color:#4a474f;margin-top:8px}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0" style="background:#1c1b1f;color:#fff"><div class="st" style="top:330px"><p class="k" style="color:#ff8f86">Venerdì 4 · sabato 5 dicembre</p><p style="font:800 220px/.84 T;text-transform:uppercase;margin-top:18px">Com'è<br>andata</p><p class="tx" style="font-size:54px;color:#e8e4dd">Lo sciopero generale e le due piazze di Roma.</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:-40px;top:1010px;width:560px;height:651px"><path d="${pathItalia}" fill="#34313a"/>${dots.replaceAll('class="ct"', 'class="c0"')}</svg></div>
<div class="lay" id="s1"><div class="st" style="top:250px"><p class="k">Venerdì 4 · sciopero generale</p><p class="h">Cortei in<br>11 città</p><p class="tx" style="font-size:40px;color:#4a474f">Sindacati di base, tutte le categorie. L'elenco è della CUB.</p><div class="cl">${CITTA.map(([n]) => `<span>${n}</span>`).join('')}</div></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;left:250px;top:960px;width:620px;height:721px"><path d="${pathItalia}" fill="#e6e0d6"/>${dots}</svg></div>
<div class="lay" id="s2"><div class="st" style="top:260px"><p class="k">Venerdì 4 · i numeri, e chi li dà</p>
<div class="nm" style="margin-top:30px"><b>2.000</b><span>in corteo a Milano.</span><small>Secondo la CUB</small></div>
<div class="nm"><b>65%</b><span>dei treni regionali soppressi. Voli cancellati: 40%, esclusi i garantiti.</span><small>Secondo l'USB</small></div>
<div class="nm" style="border-bottom:3px solid #1c1b1f"><b>27%</b><span>l'adesione a Roma, in mattinata.</span><small>Secondo Atac</small></div></div></div>
<div class="lay" id="s3" style="background:#1c1b1f;color:#fff"><div class="st" style="top:270px"><p class="k" style="color:#ff8f86">Sabato 5 · Roma</p><p class="h" style="margin-bottom:30px">Due piazze</p>
<div class="pz"><small>Piazza del Popolo</small><b>Per il clima</b><span>«La Terra chiamò», promossa da nove associazioni ambientaliste, tra cui WWF, Legambiente e Greenpeace.</span></div>
<div class="pz" style="border-bottom:2px solid #3a383e"><small>Da piazza Vittorio ai Fori Imperiali</small><b>Per la sanità pubblica</b><span>Medici, infermieri, studenti. 62 organizzazioni aderenti, secondo i promotori.</span></div></div></div>
<div class="lay" id="s4"><div class="st" style="top:280px"><p class="k">E adesso?</p><p class="h" style="margin-bottom:30px">Sulla mappa</p>
${PROSSIMI.map(([c, a, b, x]) => `<div class="r"><i style="background:${c}"></i><div><small>${a}</small><b>${b}</b><span>${x}</span></div></div>`).join('')}</div></div>
<div class="lay" id="s5" style="background:#c8322a;color:#fff"><div class="st" style="top:400px"><p class="k" style="color:#ffd5d1">Eri in piazza?</p><p id="cd" style="font:800 124px/.9 T;text-transform:uppercase;margin-top:18px">Mandaci<br>una foto<br>della piazza.</p><p class="tx" style="color:#ffe9e6">In privato. Pubblichiamo solo immagini senza volti riconoscibili.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:40px;color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.45);e.style.opacity=a;e.style.transform='translateY('+(50*(1-a))+'px)';};
const ct=[...document.querySelectorAll('#s1 .ct')],ch=[...document.querySelectorAll('#s1 .cl span')];
window.render=(t)=>{let s=0;for(let i=0;i<T.length;i++)if(t>=T[i])s=i;for(let i=0;i<6;i++)$('s'+i).style.display=i===s?'block':'none';const u=t-T[s];
 const dk=s===0||s===3||s===5;$('mk').style.color=dk?'#fff':'#1c1b1f';$('mk').querySelector('i').style.background=s===5?'#fff':'#c8322a';$('mk').style.display=s===0?'none':'flex';
 up($('s'+s).querySelector('.st'),u);
 if(s===1){ct.forEach((g,i)=>{const a=ez((u-0.6-0.25*i)/0.3);g.style.opacity=a;});ch.forEach((e,i)=>{e.style.opacity=ez((u-0.6-0.25*i)/0.3);});}
 if(s===2)[...$('s2').querySelectorAll('.nm')].forEach((e,i)=>up(e,u,0.4+1.1*i));
 if(s===3)[...$('s3').querySelectorAll('.pz')].forEach((e,i)=>up(e,u,0.5+1.2*i));
 if(s===4)[...$('s4').querySelectorAll('.r')].forEach((e,i)=>up(e,u,0.5+0.8*i));
 if(s===5){$('cd').style.opacity=ez((u-0.3)/0.4);$('sg').style.opacity=ez((u-1.2)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1.2)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.6, 'cover'], [7.2, 'k1'], [12.0, 'k2'], [16.4, 'k3'], [20.4, 'k4'], [24.6, 'k5']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/c6-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/c6-muto.mp4', cartella: 'out/f-c6' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-c6.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, 5)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T[5] + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/c6-cover.png -i out/c6-muto.mp4 -i out/bling-c6.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-com6.mp4`);
}
console.log('ok');
