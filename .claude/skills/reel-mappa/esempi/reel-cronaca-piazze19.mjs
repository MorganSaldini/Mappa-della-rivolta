// Reel 19/12/2026 sera: "Oggi in piazza per tante ragioni" (salute e carovita). Voce: audio-oggi19/voce.mp3 (ElevenLabs, Adriatico).
// Fatti verificati il 19/12 pomeriggio: Bari News24 (oltre 3.500 a Bari), Gazzetta di Siena (Poggibonsi), LaPresse e ANSA (Milano), comunicati (Firenze), schede della mappa (Udine), Businessonline e Il Giorno (Decathlon).
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core'; import { cssBase, rendi, CHROME, pathItalia, xy, W, H } from './motore.mjs';
const CARTA = 'data:image/jpeg;base64,' + fs.readFileSync('foto-v16/carta.jpg').toString('base64');
const P = '#0d4a5c', G = '#ffc857', R = '#c8322a', K = '#1c1b1f';
const SC = { a: [0, 5.0], b: [5.0, 15.9], c: [15.9, 20.3], d: [20.3, 28.5], e: [28.5, 41.2] }, TOT = 41.2;
const CITTA = { Milano: [45.4642, 9.19, 'Arco della Pace', 20.47, [-40, -70]], Udine: [46.0711, 13.2346, 'contro il carovita', 21.5, [30, -10]], Firenze: [43.7696, 11.2558, 'per la casa', 22.56, [30, 10]] };
const dots = Object.entries(CITTA).map(([c, [la, lo, sub, , [dx, dy]]]) => { const [x, y] = xy(la, lo); return `<g class="dot" data-c="${c}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="22" fill="${G}" stroke="${K}" stroke-width="6"/><text x="${x + dx}" y="${y + dy}" font-family="T" font-weight="800" font-size="56" fill="#fff">${c.toUpperCase()}</text><text x="${x + dx}" y="${y + dy + 40}" font-family="C" font-weight="600" font-size="32" fill="#cfe0e6">${sub}</text></g>`; }).join('');
const BM = '<svg viewBox="0 0 24 24" width="110" height="110"><path id="bmp" d="M19 21l-7-5.5L5 21V3.8A.8.8 0 0 1 5.8 3h12.4a.8.8 0 0 1 .8.8z" fill="none" stroke="#1c1b1f" stroke-width="1.9" stroke-linejoin="round"/></svg>';
const PL = '<svg viewBox="0 0 24 24" width="110" height="110"><path d="M22 3L9.2 10.1M22 3l-7.3 18-3.5-8.1L3 9.4z" fill="none" stroke="#1c1b1f" stroke-width="1.9" stroke-linejoin="round"/></svg>';
const FOTO = (f) => 'data:image/jpeg;base64,' + fs.readFileSync('foto-p19/' + f).toString('base64');
const MAIL = 'paginadellarivolta@gmail.com';
const css = cssBase + `
html,body{background:transparent}#e{background:url(${CARTA}) center/cover}.ov{position:absolute;inset:0;background:linear-gradient(180deg,#1c1b1fcc 0%,#1c1b1f66 45%,#1c1b1f99 100%)}.lay{position:absolute;inset:0;display:none}.pet{background:${P};color:#fff}
.lab{position:absolute;display:inline-block;padding:12px 26px;font:800 56px/1 T;text-transform:uppercase;box-shadow:0 10px 18px rgba(0,0,0,.22);white-space:nowrap}
.nero{background:${K};color:#fff}.ross{background:${R};color:#fff}.gia{background:${G};color:${K}}
.st{position:absolute;left:70px;right:70px;font:800 140px/.88 T;text-transform:uppercase}.hl{background:${R};color:#fff;padding:8px 18px 0;display:inline-block;line-height:.95;margin-top:16px}
.card{position:absolute;left:70px;right:70px;background:#fffdf8;border:5px solid ${K};padding:34px 40px;box-shadow:0 18px 26px rgba(0,0,0,.2)}
.card i{display:block;font:700 34px T;letter-spacing:.12em;text-transform:uppercase;font-style:normal;color:${R}}.card b{display:block;font:800 96px/.92 T;text-transform:uppercase;margin-top:6px}.card span{display:block;font:600 40px/1.3 C;margin-top:12px;color:#3a383e}
.ig{display:flex;flex-direction:column;align-items:center;gap:14px;background:#fff;border-radius:36px;padding:34px 20px 28px;box-shadow:0 14px 30px #0002}.ig b{font:800 50px T;text-transform:uppercase;color:${K}}.ico{position:relative;width:110px;height:110px}
.pol{position:absolute;background:#fff;padding:14px 14px 16px;box-shadow:0 18px 30px #0007}.pol img{display:block;width:100%}.pol p{font:700 26px C;color:#1c1b1f;margin-top:10px}
.rip{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:6px solid ${R};opacity:0}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="a"><div class="ov"></div><p class="rep" style="position:absolute;left:70px;top:1560px;font:600 26px C;color:#ffffffcc;background:#1c1b1f99;padding:6px 14px">Video: piazze della community dei mesi scorsi</p><div class="lab nero" id="a0" style="left:70px;top:330px;transform:rotate(-3deg)">Oggi, 19 dicembre</div>
<p class="st" id="a1" style="top:460px;color:#fff">Oggi in piazza<br>per tante<br><span class="hl">ragioni.</span></p>
<div class="lab gia" id="a2" style="left:440px;top:1000px;transform:rotate(4deg);font-size:64px">E ti riguardano tutte</div></div>
<div class="lay" id="b"><div class="ov"></div><p class="rep" style="position:absolute;left:70px;top:1560px;font:600 26px C;color:#ffffffcc;background:#1c1b1f99;padding:6px 14px">Video: piazze della community dei mesi scorsi</p><div class="lab ross" id="b0" style="left:70px;top:330px;transform:rotate(-2deg)">La prima: il diritto alla salute</div>
<div class="card" id="b1" style="top:480px"><i>Bari · lungomare</i><b><span id="n35" style="display:inline;font:inherit;color:${K};margin:0">3.500</span>+ medici<br>di famiglia</b><span>con infermieri e una quindicina di sindaci</span><span style="font-size:26px;color:#6b6770">Stima di Bari News24</span></div>
<div class="card" id="b2" style="top:960px;transform:rotate(1.5deg);padding-top:24px"><img src="${FOTO('poggibonsi.jpg')}" style="display:block;width:100%;height:230px;object-fit:cover;margin-bottom:18px"><i>Poggibonsi (Siena)</i><b>Si difende<br>il punto nascita</b><span>dell'ospedale di Campostaggia</span></div></div>
<div class="lay pet" id="c"><p id="c0" style="position:absolute;left:70px;right:70px;top:420px;font:800 100px/.95 T;text-transform:uppercase">Ma oggi risuonava<br>anche un'altra parola.</p>
<p id="c1" style="position:absolute;left:0;right:0;top:820px;text-align:center;font:800 230px/.9 T;text-transform:uppercase;color:${G}">Carovita</p></div>
<div class="lay pet" id="d"><div class="lab gia" id="d0" style="left:70px;top:300px">Carovita</div>
<svg viewBox="0 0 ${W} ${H}" style="position:absolute;left:60px;top:400px;width:960px;height:1117px;overflow:visible"><path d="${pathItalia}" fill="#ffffff1a" stroke="#ffffff55" stroke-width="3"/>${dots}</svg>
<div class="pol" id="pa" style="left:60px;top:930px;width:330px"><img src="${FOTO('arco.jpg')}" style="height:400px;object-fit:cover"><p>Arco della Pace, Milano</p></div>
<div class="pol" id="pd" style="right:50px;top:1130px;width:420px"><img src="${FOTO('decathlon.jpg')}" style="height:260px;object-fit:cover"><p>Un negozio Decathlon</p></div>
<div class="lab ross" id="d1" style="left:70px;top:1500px;font-size:50px;transform:rotate(-2deg)">Decathlon · sciopero nei negozi per i salari</div></div>
<div class="lay" id="e"><p class="st" id="e0" style="top:300px;font-size:130px;color:${K}">Eri in<br><span class="hl">piazza?</span></p>
<div style="position:absolute;left:70px;right:70px;top:660px;display:grid;grid-template-columns:1fr 1fr;gap:36px">
<div class="ig" id="es"><div class="ico">${BM}<i class="rip"></i></div><b>Salva</b></div>
<div class="ig" id="ec"><div class="ico"><div id="plane">${PL}</div><i class="rip"></i></div><b>Condividi</b></div></div>
<div id="e1" style="position:absolute;left:70px;right:70px;top:1000px;background:#fff;border:5px solid ${K};padding:28px 30px;box-shadow:0 14px 24px #0002">
<p style="font:700 34px T;letter-spacing:.1em;text-transform:uppercase;color:${R}">Mandaci foto e video</p>
<p style="font:700 58px/1.1 C;color:${K};margin-top:8px;word-break:break-all"><span id="mail"></span><span id="cur" style="color:${R}">|</span></p>
<p style="font:600 30px C;color:#6b6770;margin-top:8px">Solo immagini senza volti riconoscibili</p></div>
<p id="e2" style="position:absolute;left:70px;right:70px;top:1330px;font:800 64px/1 T;text-transform:uppercase;color:${K}">Fai sapere a tutti perché<br>si è scesi in piazza.</p>
<p style="position:absolute;left:70px;right:70px;top:1560px;font:600 24px/1.4 C;color:#6b6770">Fonti: Bari News24, Gazzetta di Siena, LaPresse, ANSA, comunicati dei promotori, schede della mappa. Foto: Wikimedia Commons, CC BY-SA (Zairon; Daniele Costantini; PoggibonsiPanorama4). Video: community. La mappa riporta informazioni pubbliche con la loro fonte.</p></div>
<div class="m" id="logo"><i></i>Mappa della Rivolta</div>
<script>
const SC=${JSON.stringify(SC)},CT=${JSON.stringify(CITTA)},MAIL=${JSON.stringify(MAIL)};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const slam=(e,u,base='')=>{const a=ez(u/0.22);e.style.opacity=u<0?0:a;e.style.transform=base+' scale('+(1.5-0.5*a)+')';};
const pop=(e,u,base='')=>{const a=cl(u/0.18),s=u<0?0:(a<1?0.4+0.75*a:1+0.08*Math.exp(-(u-0.18)*12));e.style.opacity=u<0?0:1;e.style.transform=base+' scale('+s+')';};
const sl=(e,u,dx,dy,base='')=>{const a=ez(u/0.4);e.style.opacity=u<0?0:1;e.style.transform='translate('+dx*(1-a)+'px,'+dy*(1-a)+'px) '+base;};
const rip=(e,k)=>{e.style.opacity=k<0||k>0.5?0:1-k/0.5;e.style.transform='scale('+(1+k*9)+')';};
window.render=(t)=>{let cur='a';for(const k in SC){const [a,b]=SC[k];const on=t>=a&&t<b;$(k).style.display=on?'block':'none';if(on)cur=k;}
 const u=t-SC[cur][0];$('logo').style.color=cur==='e'?'#1c1b1f':'#fff';
 if(cur==='a'){slam($('a0'),u,'rotate(-3deg)');sl($('a1'),u-0.2,0,90);slam($('a2'),u-3.3,'rotate(4deg)');}
 if(cur==='b'){slam($('b0'),u-0.2,'rotate(-2deg)');sl($('b1'),u-2.4,-900,0);$('n35').textContent=Math.round(3500*ez((u-2.6)/1.4)).toLocaleString('it-IT',{useGrouping:'always'});sl($('b2'),u-6.2,900,0,'rotate(1.5deg)');}
 if(cur==='c'){sl($('c0'),u-0.3,0,60);slam($('c1'),u-3.45);}
 if(cur==='d'){slam($('d0'),u);document.querySelectorAll('.dot').forEach((g)=>{const k=t-CT[g.dataset.c][3];g.style.opacity=k<0?0:1;g.style.transform='scale('+(k<0?0:(k<0.18?0.4+0.75*k/0.18:1))+')';});pop($('pa'),t-20.6,'rotate(-4deg)');pop($('pd'),t-25.0,'rotate(3deg)');pop($('d1'),t-25.3,'rotate(-2deg)');}
 if(cur==='e'){sl($('e0'),u-0.2,0,60);sl($('es'),u-0.9,-500,0);sl($('ec'),u-1.05,500,0);
  rip($('es').querySelector('.rip'),u-1.7);$('bmp').setAttribute('fill',u>1.7?'#1c1b1f':'none');
  sl($('e1'),u-2.4,0,60);const n=Math.round(MAIL.length*cl((u-2.9)/3.6));$('mail').textContent=MAIL.slice(0,n);$('cur').style.opacity=(Math.floor(u*3)%2&&n<MAIL.length)?0:1;
  rip($('ec').querySelector('.rip'),u-7.3);const k=u-7.35,pl=$('plane');if(k<0){pl.style.transform='none';pl.style.opacity=1;}else if(k<0.55){const a=ez(k/0.55);pl.style.transform='translate('+(380*a)+'px,'+(-380*a)+'px) rotate('+(-20*a)+'deg) scale('+(1-0.5*a)+')';pl.style.opacity=1-a;}else{const a=ez((k-0.55)/0.3);pl.style.transform='scale('+(0.6+0.4*a)+')';pl.style.opacity=a;}
  sl($('e2'),u-8.0,0,50);}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[4.6, 'cover'], [10.0, 'k1'], [15.5, 'k2'], [20.0, 'k3'], [26.5, 'k4'], [34.0, 'k5'], [40.5, 'k6']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out16/p19-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  const dir = 'out16/f19'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  { const bb = await chromium.launch({ executablePath: CHROME }); const pp = await bb.newPage({ viewport: { width: 1080, height: 1920 } });
    await pp.setContent(html); await pp.evaluate(() => document.fonts.ready);
    for (let i = 0; i < Math.round(TOT * 30); i++) { await pp.evaluate((t) => window.render(t), i / 30); await pp.screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.png`, omitBackground: true }); }
    await bb.close(); }
  // fondo: video della community (volti sfocati) per le prime due scene, nero dopo (le altre scene sono coprenti)
  execSync(`ffmpeg -v error -y -ss 0 -t 14.1 -i video-oggi19/c1.mp4 -ss 3.5 -t 1.8 -i video-oggi19/c2.mp4 -f lavfi -t ${(TOT - 15.9).toFixed(2)} -i color=c=black:s=1080x1920:r=30 -filter_complex "[0:v]fps=30,setsar=1[a];[1:v]fps=30,setsar=1[b];[2:v]setsar=1[c];[a][b][c]concat=n=3:v=1:a=0[v]" -map "[v]" -c:v libx264 -crf 18 -pix_fmt yuv420p out16/p19-bg.mp4`);
  execSync(`ffmpeg -v error -y -i out16/p19-bg.mp4 -framerate 30 -i ${dir}/f%04d.png -filter_complex "[0:v][1:v]overlay=0:0:shortest=1,format=yuv420p" -c:v libx264 -crf 18 out16/p19-muto.mp4`);
  const Cv = 0.6, C = (v) => (Cv + v).toFixed(2);
  const E = [['entrata', 0], ['entrata', 0.2], ['timbro', 3.3], ['entrata', 5.2], ['entrata', 7.4], ['contatore', 7.6, 1.4], ['entrata', 11.2], ['swish', 16.2], ['impatto', 19.35],
    ['entrata', 20.3], ['entrata', 20.47], ['entrata', 21.5], ['entrata', 22.56], ['timbro', 24.96], ['entrata', 28.7], ['tap', 30.2], ['tastiera', 31.4, 3.6], ['tap', 35.85], ['aereo', 35.9], ['entrata', 36.5]]
    .map(([k, t, ...r]) => [k, +(Cv + t).toFixed(2), ...r]);
  fs.writeFileSync('out16/fx19.json', JSON.stringify(E)); execSync(`python3 sfx23.py out16/fx19.wav ${C(TOT)} out16/fx19.json`);
  execSync(`ffmpeg -v error -y -i audio-oggi19/voce.mp3 -af loudnorm=I=-15:TP=-1.5:LRA=9 -ar 44100 out16/voce19.wav`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out16/p19-cover.png -i out16/p19-muto.mp4 -i out16/voce19.wav -i out16/fx19.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v];[2:a]adelay=${Cv * 1000},apad[vo];[3:a]volume=0.9[fx];[vo][fx]amix=inputs=2:duration=first:normalize=0[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -t ${C(TOT)} -movflags +faststart out16/reel-piazze19.mp4`);
}
console.log('ok');
