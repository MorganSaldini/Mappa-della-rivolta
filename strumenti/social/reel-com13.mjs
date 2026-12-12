// Reel EVENTI "Com'è andata" — domenica 13/12/2026: le due manifestazioni nazionali di sabato 12 (Cosenza Cgil, Roma USB). Uso: node reel-com13.mjs [video]
// Fonti (verifica web del 12/12/2026, mattina): Cosenza ore 12 piazza Loreto → piazza dei Bruzi (cgil.it, comunicato 10/12); dato salari -31% = Cgil su dati Inps e Istat (stesso comunicato);
// Roma corteo USB dalle 14:30 da piazza della Repubblica a piazza di Porta San Giovanni (La Capitale 11/12; usb.it). Prossimi: eventi.json (copia di /api/mobilitazioni del 12/12 09:22 UTC).
// NUMERI: vuoto nella bozza (le piazze non erano ancora iniziate). Al giro finale riempire con le stime (promotori prima, poi agenzie/Questura, sempre "secondo ...").
// Vedi bozze/2026-12-13-1915.md.
import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, COL, xy } from './motore.mjs';
const NUMERI = [['30mila', 'a Cosenza.', 'Secondo la Cgil · oltre 12mila per la Gazzetta del Sud'], ['100mila', 'a Roma.', 'Secondo i promotori (USB e collettivi studenteschi)']]; // es. [['50mila', 'in piazza a Cosenza.', 'Secondo la Cgil'], ['…', 'in corteo a Roma.', 'Secondo l\'USB']]
const PROSSIMI = [[COL.sciopero_categoria, 'Lun 14 dic', 'Otto scioperi locali', 'Rifiuti, bus, gas, merci e aeroporti, da Torino a Crotone.'], [COL.sciopero_categoria, 'Mer 16 dic', 'Treni Italo', 'Il grosso dalle 9 alle 17.'], [COL.sciopero_categoria, 'Ven 18 dic', 'Scuola', 'Sciopero nazionale di un sindacato di base. Poi la tregua di Natale.']];
const SC = ['s0', 's1', 's2', ...(NUMERI.length ? ['s3'] : []), 's4', 's5'];
const DUR = { s0: 3.0, s1: 5.0, s2: 4.6, s3: 4.6, s4: 4.6, s5: 4.2 };
const T = []; let acc = 0; for (const s of SC) { T.push(+acc.toFixed(2)); acc += DUR[s]; } const TOT = +acc.toFixed(2);
const PZ = [['Cosenza', 39.2983, 16.2537, COL.corteo], ['Roma', 41.9028, 12.4964, COL.corteo]];
const dots = PZ.map(([, la, ln, c]) => { const [x, y] = xy(la, ln); return `<g class="ct"><circle cx="${x}" cy="${y}" r="30" fill="${c}" stroke="#fff" stroke-width="8"/></g>`; }).join('');
const css = cssBase + `.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:#c8322a}
.st{position:absolute;left:80px;right:80px;top:290px}.h{font:800 120px/.9 T;text-transform:uppercase;margin-top:18px}.tx{font:600 50px/1.3 C;margin-top:28px}
.pc{display:flex;align-items:center;gap:18px;margin-top:40px;font:700 40px/1.2 T;text-transform:uppercase}.pc i{flex:none;width:26px;height:26px;border-radius:50%;background:#c8322a}.pc em{font-style:normal;color:#8a8590}
.dt{margin-top:60px;border-top:3px solid currentColor;padding-top:30px}.dt b{display:block;font:800 150px/.9 T}.dt span{display:block;font:600 44px/1.28 C;margin-top:12px}.dt small{display:block;font:700 32px T;letter-spacing:.08em;text-transform:uppercase;margin-top:14px;color:#c8322a}
.nm{border-top:3px solid #1c1b1f;padding:28px 0}.nm b{display:block;font:800 120px/.95 T}.nm span{display:block;font:600 42px/1.25 C;margin-top:8px}.nm small{display:block;font:700 32px T;letter-spacing:.08em;text-transform:uppercase;color:#c8322a;margin-top:10px}
.r{display:grid;grid-template-columns:34px 1fr;gap:22px;border-top:2px solid #d8d2c8;padding:30px 0}.r i{width:30px;height:30px;border-radius:50%;margin-top:10px}.r small{display:block;font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:#c8322a}.r b{display:block;font:800 66px/1 T;text-transform:uppercase;margin-top:4px}.r span{display:block;font:600 38px/1.28 C;color:#4a474f;margin-top:8px}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0" style="background:#1c1b1f;color:#fff"><div class="st" style="top:330px"><p class="k" style="color:#ff8f86">Sabato 12 dicembre</p><p style="font:800 220px/.84 T;text-transform:uppercase;margin-top:18px">Com'è<br>andata</p><p class="tx" style="font-size:54px;color:#e8e4dd">Due manifestazioni nazionali nello stesso giorno: Cosenza e Roma.</p></div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;right:-40px;top:1010px;width:560px;height:651px"><path d="${pathItalia}" fill="#34313a"/>${dots}</svg></div>
<div class="lay" id="s1"><div class="st" style="top:280px"><p class="k">Cosenza · Cgil</p><p class="h">Il Sud<br>in piazza</p>
<p class="pc"><i></i>Piazza Loreto <em>→</em> piazza dei Bruzi</p>
<p class="tx" style="font-size:44px;color:#4a474f">Per salari, lavoro e servizi nel Mezzogiorno. «Una e indivisibile» il nome della giornata.</p>
<div class="dt"><b>−31%</b><span>quanto guadagna in meno chi lavora nel privato al Sud, rispetto al Centro-Nord.</span><small>Secondo la Cgil, su dati Inps e Istat</small></div></div></div>
<div class="lay" id="s2" style="background:#c8322a;color:#fff"><div class="st" style="top:300px"><p class="k" style="color:#ffd5d1">Roma · USB</p><p class="h">Carovita<br>e riarmo</p>
<p class="pc"><i style="background:#fff"></i>Piazza della Repubblica <em style="color:#ffd5d1">→</em> San Giovanni</p>
<p class="tx" style="color:#ffe9e6">Il corteo nazionale dei sindacati di base, con studenti e movimenti per la casa. Partito alle 14:30.</p></div></div>
<div class="lay" id="s3"><div class="st" style="top:280px"><p class="k">I numeri, e chi li dà</p>
${NUMERI.map(([n, s, c], i) => `<div class="nm" style="${i === 0 ? 'margin-top:30px' : ''}${i === NUMERI.length - 1 ? ';border-bottom:3px solid #1c1b1f' : ''}"><b>${n}</b><span>${s}</span><small>${c}</small></div>`).join('')}</div></div>
<div class="lay" id="s4"><div class="st" style="top:280px"><p class="k">E adesso?</p><p class="h" style="margin-bottom:30px">Sulla mappa</p>
${PROSSIMI.map(([c, a, b, x]) => `<div class="r"><i style="background:${c}"></i><div><small>${a}</small><b>${b}</b><span>${x}</span></div></div>`).join('')}</div></div>
<div class="lay" id="s5" style="background:#1c1b1f;color:#fff"><div class="st" style="top:400px"><p class="k" style="color:#ff8f86">Eri in piazza?</p><p id="cd" style="font:800 124px/.9 T;text-transform:uppercase;margin-top:18px">Mandaci<br>una foto<br>della piazza.</p><p class="tx" style="color:#e8e4dd">In privato. Pubblichiamo solo immagini senza volti riconoscibili.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:50px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:40px;color:#cfcac2">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)},SC=${JSON.stringify(SC)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.45);e.style.opacity=a;e.style.transform='translateY('+(50*(1-a))+'px)';};
window.render=(t)=>{let k=0;for(let i=0;i<T.length;i++)if(t>=T[i])k=i;const s=SC[k];for(const id of ['s0','s1','s2','s3','s4','s5'])$(id).style.display=id===s?'block':'none';const u=t-T[k];
 const dk=s==='s0'||s==='s2'||s==='s5';$('mk').style.color=dk?'#fff':'#1c1b1f';$('mk').querySelector('i').style.background=s==='s2'?'#fff':'#c8322a';$('mk').style.display=s==='s0'?'none':'flex';
 up($(s).querySelector('.st'),u);
 if(s==='s0')[...document.querySelectorAll('#s0 .ct')].forEach((g,i)=>{g.style.opacity=ez((u-0.5-0.4*i)/0.3);});
 if(s==='s1'){up($('s1').querySelector('.pc'),u,0.5);up($('s1').querySelector('.dt'),u,1.6);}
 if(s==='s2')up($('s2').querySelector('.pc'),u,0.5);
 if(s==='s3')[...$('s3').querySelectorAll('.nm')].forEach((e,i)=>up(e,u,0.4+1.1*i));
 if(s==='s4')[...$('s4').querySelectorAll('.r')].forEach((e,i)=>up(e,u,0.5+0.8*i));
 if(s==='s5'){$('cd').style.opacity=ez((u-0.3)/0.4);$('sg').style.opacity=ez((u-1.2)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1.2)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (let i = 0; i < SC.length; i++) { await p.evaluate((x) => window.render(x), T[i] + DUR[SC[i]] - 0.3); await p.screenshot({ path: `out/c13-${i === 0 ? 'cover' : 'k' + i}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/c13-muto.mp4', cartella: 'out/f-c13' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-c13.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, -1)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T.at(-1) + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/c13-cover.png -i out/c13-muto.mp4 -i out/bling-c13.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-com13.mp4`);
}
console.log('ok', { T, TOT });
