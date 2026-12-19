// Reel 23/12/2026: 48 anni del Servizio sanitario nazionale. Voce: audio-ssn23/voce-tot.mp3 (ElevenLabs, voce Adriatico).
// Uso: node reel-ssn23.mjs [video]. Tempi delle scene allineati alle pause della voce.
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core'; import { cssBase, rendi, CHROME } from './motore.mjs';
const CARTA = 'data:image/jpeg;base64,' + fs.readFileSync('foto-v16/carta.jpg').toString('base64');
const P = '#0d4a5c', G = '#ffc857', R = '#c8322a', K = '#1c1b1f';
const SC = { a: [0, 5.4], b: [5.4, 16.5], c: [16.5, 21.2], d: [21.2, 33.0], e: [33.0, 45.4], f: [45.4, 52.6], g: [52.6, 58.6] }, TOT = 58.6;
const tessera = `<div id="tes" style="position:absolute;left:120px;top:880px;width:840px;height:420px">
<div class="tp" id="tl" style="clip-path:polygon(0 0,52% 0,47% 30%,53% 55%,46% 80%,50% 100%,0 100%)"></div><div class="tp" id="tr" style="clip-path:polygon(52% 0,100% 0,100% 100%,50% 100%,46% 80%,53% 55%,47% 30%)"></div></div>`;
const tcont = `<p style="font:800 54px T;text-transform:uppercase;border-bottom:4px solid ${K};padding-bottom:10px">Tessera della mutua</p>
${[['Mestiere', 'impiegata'], ['A carico', 'due figli'], ['Cure', 'quelle previste dalla tua cassa']].map(([a, b]) => `<div style="display:grid;grid-template-columns:230px 1fr;border-bottom:2px solid #1c1b1f33;padding:18px 0"><span style="font:700 30px T;letter-spacing:.08em;text-transform:uppercase;color:#6b6770">${a}</span><span style="font:600 38px C">${b}</span></div>`).join('')}
<div class="tim t1" style="right:30px;top:60px">Cambi lavoro?</div><div class="tim t2" style="left:30px;top:300px;font-size:50px">Senza lavoro? Paghi tu</div>`;
const css = cssBase + `
body{background:url(${CARTA}) center/cover}.lay{position:absolute;inset:0;display:none}.pet{background:${P};color:#fff}
.lab{position:absolute;display:inline-block;padding:12px 26px;font:800 56px/1 T;text-transform:uppercase;box-shadow:0 10px 18px rgba(0,0,0,.22);white-space:nowrap}
.nero{background:${K};color:#fff}.ross{background:${R};color:#fff}.gia{background:${G};color:${K}}.chiaro{background:#f6f3ee;color:${K};border:5px solid ${K}}
.st{position:absolute;left:70px;right:70px;font:800 140px/.88 T;text-transform:uppercase}.hl{background:${R};color:#fff;padding:8px 18px 0;display:inline-block;line-height:.95;margin-top:16px}
.tp{position:absolute;inset:0;background:#efe3c8;color:${K};border-radius:10px;box-shadow:0 30px 60px #0006;padding:34px 46px}
.tim{position:absolute;border:8px solid ${R};color:${R};font:800 58px/1 T;padding:12px 22px;text-transform:uppercase;transform:rotate(-12deg);opacity:0}
.big{font:800 300px/.85 T}
.ig{display:flex;flex-direction:column;align-items:center;gap:20px;background:#fff;border-radius:40px;padding:50px 20px 40px;box-shadow:0 14px 30px #0002}.ig b{font:800 60px T;text-transform:uppercase;color:#1c1b1f}.ico{position:relative;width:150px;height:150px}
.rip{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:6px solid var(--c,#c8322a);opacity:0;pointer-events:none}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="a"><div class="lab nero" id="a0" style="left:70px;top:330px;transform:rotate(-3deg)">Lo sapevi?</div>
<p class="st" id="a1" style="top:460px;color:${K}">Puoi andare<br>dal medico<br><span class="hl">senza dire</span><br><span class="hl">che lavoro fai.</span></p></div>
<div class="lay pet" id="b"><div class="lab gia" id="b0" style="left:70px;top:330px">Non è sempre stato così</div>
<p id="b1" style="position:absolute;left:70px;top:470px;font:800 64px T;color:${G};text-transform:uppercase">Legge n. 833</p>
<p id="b2" class="big" style="position:absolute;left:62px;top:540px">23 dic<br><span id="anno">1978</span></p>
<p id="b3" style="position:absolute;left:70px;right:70px;top:1080px;font:600 56px/1.25 C">Le cure sono per tutti, «senza distinzione di condizioni individuali o sociali».</p></div>
<div class="lay" id="c"><p class="st" id="c0" style="top:330px;color:${K}">Com'era<br><span class="hl">prima?</span></p>
<div id="c1" style="position:absolute;left:120px;top:840px;width:840px;height:420px;filter:blur(18px);opacity:.6"><div class="tp">${tcont}</div></div>
<div class="lab nero" id="c2" style="left:50%;top:1000px;font-size:62px;transform:translateX(-50%) rotate(-2deg)">Te lo diciamo alla fine</div></div>
<div class="lay" id="d"><div class="lab ross" id="d0" style="left:70px;top:320px;transform:rotate(-2deg)">Non è stato un regalo</div>
<p id="d1" class="big" style="position:absolute;left:62px;top:450px;color:${K}">1970</p>
<p id="d2" style="position:absolute;left:70px;right:70px;top:730px;font:800 70px/1 T;text-transform:uppercase;color:${K}">Primo sciopero generale unitario per la riforma della sanità</p>
<div id="d3" style="position:absolute;left:70px;right:70px;top:1120px"><div style="display:flex;justify-content:space-between;font:800 64px T;color:${K}"><span>1970</span><span>1978</span></div>
<div style="height:46px;background:#1c1b1f22;border-radius:23px;margin-top:14px;overflow:hidden"><i id="bar" style="display:block;height:100%;width:0;background:${R}"></i></div>
<p id="d4" style="font:800 80px T;text-transform:uppercase;margin-top:28px;color:${R}">8 anni di lotte</p></div></div>
<div class="lay" id="e"><div class="lab nero" id="e0" style="left:70px;top:320px;transform:rotate(-3deg)">Prima del 1978</div>
<p class="st" id="e1" style="top:450px;font-size:120px;color:${K}">C'erano le mutue.<br><span class="hl">A ogni mestiere<br>la sua cassa.</span></p>${tessera}</div>
<div class="lay pet" id="f"><div class="lab gia" id="f0" style="left:70px;top:330px">Oggi</div>
<p id="f1" class="big" style="position:absolute;left:62px;top:460px;color:${G}">5.716</p>
<p id="f2" style="position:absolute;left:70px;right:70px;top:740px;font:800 76px/1 T;text-transform:uppercase">medici di famiglia in meno di quelli che servono</p>
<p id="f3" style="position:absolute;left:70px;top:930px;font:600 32px C;color:#cfe0e6">Stima Fondazione Gimbe, marzo 2026</p>
<p id="f4" style="position:absolute;left:70px;right:70px;top:1080px;font:800 104px/.9 T;text-transform:uppercase">Quello che è stato conquistato<br><span style="background:${G};color:${K};padding:6px 16px 0;display:inline-block;margin-top:14px">si difende.</span></p></div>
<div class="lay" id="g"><div style="position:absolute;left:70px;right:70px;top:330px">
<p id="g0" style="font:800 130px/.88 T;text-transform:uppercase;color:${K}">Ti è stato<br><span class="hl">utile?</span></p></div>
<div style="position:absolute;left:70px;right:70px;top:780px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
<div class="ig" id="gs"><div class="ico"><svg viewBox="0 0 24 24" width="150" height="150"><path id="bmp" d="M19 21l-7-5.5L5 21V3.8A.8.8 0 0 1 5.8 3h12.4a.8.8 0 0 1 .8.8z" fill="none" stroke="#1c1b1f" stroke-width="1.9" stroke-linejoin="round"/></svg><i class="rip"></i></div><b>Salva</b></div>
<div class="ig" id="gc"><div class="ico"><div id="plane"><svg viewBox="0 0 24 24" width="150" height="150"><path d="M22 3L9.2 10.1M22 3l-7.3 18-3.5-8.1L3 9.4z" fill="none" stroke="#1c1b1f" stroke-width="1.9" stroke-linejoin="round"/></svg></div><i class="rip"></i></div><b>Condividi</b></div></div>
<p id="g2" style="position:absolute;left:70px;right:70px;top:1180px;font:600 48px/1.3 C;color:${K};text-align:center">con qualcuno che non lo sa.</p>
<div id="g3" style="position:absolute;left:50%;top:1300px;transform:translateX(-50%);display:flex;align-items:center;gap:26px;background:#fff;padding:22px 30px;border-radius:30px;box-shadow:0 14px 30px #0002">
<span style="width:90px;height:90px;border-radius:50%;background:${R};display:grid;place-items:center;color:#fff;font:800 40px T">M</span>
<span style="font:700 44px C;color:${K}">mappadellarivolta</span>
<span id="segui" style="position:relative;background:#0095f6;color:#fff;font:700 40px C;padding:14px 34px;border-radius:16px;min-width:230px;text-align:center">Segui<i class="rip" style="--c:#0095f6"></i></span></div>
<p style="position:absolute;left:70px;right:70px;top:1560px;font:600 24px/1.4 C;color:#6b6770">Fonti: legge 23 dicembre 1978 n. 833, art. 1; Fisac Cgil; «La sanità in Italia», Fp Cgil; Fondazione Gimbe (marzo 2026). La mappa riporta informazioni pubbliche con la loro fonte.</p></div>
<div class="m" id="logo"><i></i>Mappa della Rivolta</div>
<script>
const SC=${JSON.stringify(SC)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
document.querySelectorAll('.tp').forEach((e)=>{if(!e.innerHTML)e.innerHTML=${JSON.stringify(tcont)};});
const slam=(e,u,base='')=>{const a=ez(u/0.22);e.style.opacity=u<0?0:a;e.style.transform=base+' scale('+(1.5-0.5*a)+')';};
const pop=(e,u,base='')=>{const a=cl(u/0.18),s=u<0?0:(a<1?0.4+0.75*a:1+0.08*Math.exp(-(u-0.18)*12));e.style.opacity=u<0?0:1;e.style.transform=base+' scale('+s+')';};
const sl=(e,u,dx,dy,base='')=>{const a=ez(u/0.4);e.style.opacity=u<0?0:1;e.style.transform='translate('+dx*(1-a)+'px,'+dy*(1-a)+'px) '+base;};
window.render=(t)=>{let cur='a';for(const k in SC){const [a,b]=SC[k];const on=t>=a&&t<b;$(k).style.display=on?'block':'none';if(on)cur=k;}
 const u=t-SC[cur][0];$('logo').style.color=(cur==='b'||cur==='f')?'#fff':'#1c1b1f';
 if(cur==='a'){slam($('a0'),u,'rotate(-3deg)');sl($('a1'),u-0.25,0,90);}
 if(cur==='b'){slam($('b0'),u);sl($('b1'),u-2.0,0,40);slam($('b2'),u-2.2);$('anno').textContent=String(Math.round(1900+78*ez((u-2.2)/1.4)));sl($('b3'),u-6.4,0,60);}
 if(cur==='c'){sl($('c0'),u,0,-60);sl($('c1'),u-0.3,0,300);pop($('c2'),u-2.1,'translateX(-50%) rotate(-2deg)');}
 if(cur==='d'){slam($('d0'),u,'rotate(-2deg)');slam($('d1'),u-1.6);sl($('d2'),u-2.6,0,60);sl($('d3'),u-7.6,0,60);$('bar').style.width=(100*ez((u-8.0)/2.2))+'%';pop($('d4'),u-10.3);}
 if(cur==='e'){slam($('e0'),u,'rotate(-3deg)');sl($('e1'),u-1.2,0,60);sl($('tes'),u-2.4,-900,0,'rotate(-3deg)');
  [['.t1',5.4,-12],['.t2',8.4,8]].forEach(([q,s,r])=>document.querySelectorAll('#tes '+q).forEach((e)=>{const k=u-s;e.style.opacity=k<0?0:1;e.style.transform='rotate('+r+'deg) scale('+(k<0?2:1+1*Math.max(0,1-k/0.15))+')';}));
  document.querySelectorAll('#tl .tim, #tr .tim').forEach((e)=>{});const k=ez((u-11.3)/0.7);$('tl').style.transform='translate('+(-60*k)+'px,'+(40*k)+'px) rotate('+(-6*k)+'deg)';$('tr').style.transform='translate('+(60*k)+'px,'+(70*k)+'px) rotate('+(7*k)+'deg)';$('tes').style.opacity=1-cl((u-11.7)/0.5)*0.0;}
 if(cur==='f'){slam($('f0'),u);slam($('f1'),u-0.3);$('f1').textContent=Math.round(5716*ez((u-0.3)/1.4)).toLocaleString('it-IT',{useGrouping:'always'});sl($('f2'),u-1.0,0,50);sl($('f3'),u-1.4,0,30);sl($('f4'),u-4.0,0,70);}
 if(cur==='g'){sl($('g0'),u,0,60);sl($('gs'),u-0.3,-500,0);sl($('gc'),u-0.45,500,0);
  const rip=(e,k)=>{e.style.opacity=k<0||k>0.5?0:1-k/0.5;e.style.transform='scale('+(1+k*9)+')';};
  rip($('gs').querySelector('.rip'),u-1.0);$('bmp').setAttribute('fill',u>1.0?'#1c1b1f':'none');$('gs').querySelector('svg').style.transform='scale('+(u>1.0&&u<1.25?1.25:1)+')';
  rip($('gc').querySelector('.rip'),u-3.3);const k=u-3.35;const pl=$('plane');
  if(k<0){pl.style.transform='none';pl.style.opacity=1;}else if(k<0.55){const a=ez(k/0.55);pl.style.transform='translate('+(420*a)+'px,'+(-420*a)+'px) rotate('+(-20*a)+'deg) scale('+(1-0.5*a)+')';pl.style.opacity=1-a;}
  else{const a=ez((k-0.55)/0.3);pl.style.transform='scale('+(0.6+0.4*a)+')';pl.style.opacity=a;}
  sl($('g2'),u-3.5,0,30);sl($('g3'),u-3.9,0,60,'translateX(-50%)');
  const sg=$('segui');rip(sg.querySelector('.rip'),u-4.7);if(u>4.7){sg.firstChild.textContent='Segui già';sg.style.background='#efefef';sg.style.color='#1c1b1f';}else{sg.firstChild.textContent='Segui';sg.style.background='#0095f6';sg.style.color='#fff';}}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[4.8, 'cover'], [15.5, 'k1'], [20.8, 'k2'], [32.5, 'k3'], [42.5, 'k4'], [44.9, 'k4b'], [52.2, 'k5'], [54.0, 'k6a'], [56.3, 'k6b'], [58.4, 'k6']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out16/s23-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out16/s23-muto.mp4', cartella: 'out16/f23' }); const Cv = 0.6;
  const C = (v) => (Cv + v).toFixed(2);
  const E = [['riser', 7.6, 1.4], ['bling', 9.0], ['entrata', 11.8], ['carta', 16.75], ['timbro', 18.6], ['battito', 21.2], ['battito', 22.8], ['swish', 23.8],
    ['entrata', 28.8], ['carica', 29.2, 2.2], ['impatto', 31.5], ['entrata', 33.0], ['entrata', 34.2], ['carta', 35.4], ['timbro', 38.4], ['timbro', 41.4], ['strappo', 44.3],
    ['entrata', 45.4], ['contatore', 45.7, 1.4], ['impatto', 49.4], ['entrata', 52.6], ['tap', 53.6], ['tap', 55.9], ['aereo', 55.95], ['tap', 57.3]].map(([k, t, ...r]) => [k, +(Cv + t).toFixed(2), ...r]);
  fs.writeFileSync('out16/fx23.json', JSON.stringify(E)); execSync(`python3 sfx23.py out16/fx23.wav ${C(TOT)} out16/fx23.json`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out16/s23-cover.png -i out16/s23-muto.mp4 -i audio-ssn23/voce-tot.mp3 -i out16/fx23.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v];[2:a]adelay=${Cv * 1000}|${Cv * 1000},apad[vo];[3:a]volume=0.9[fx];[vo][fx]amix=inputs=2:duration=first:normalize=0[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -t ${C(TOT)} -movflags +faststart out16/reel-ssn23.mp4`);
}
console.log('ok');
