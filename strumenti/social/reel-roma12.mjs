// Reel "Sabato 12 a Roma" in stile collage su carta, sottotitoli parola per parola. Uso: node reel-roma12.mjs [video]
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, xy, W, H, CHROME } from './motore.mjs';
const b64 = (f, t = 'jpeg') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const CARTA = b64('foto12/carta.jpg'), AER = b64('foto12/t-aereo.png', 'png'), BRE = b64('foto12/t-brescia.png', 'png');
const [RX, RY] = xy(41.9028, 12.4964);
// scene: [inizio, fine]
const SC = { a: [0, 3.4], b: [3.4, 6.0], c: [6.0, 9.8], d: [9.8, 13.6], e: [13.6, 16.6], f: [16.6, 19.8], g: [19.8, 23.4], h: [23.4, 27.4] }, TOT = 27.4;
// sottotitoli: [t, testo, parole evidenziate]
const CAP = [[0.25, 'Non ci hanno ascoltato.', ['ascoltato.']], [3.5, 'Quindi continuiamo.', ['continuiamo.']],
  [6.3, 'I salari valgono', ['salari']], [7.7, 'meno che nel 2008.', ['2008.']], [10.1, 'Spesa militare 2027:', ['militare']], [11.6, 'mai così alta.', ['alta.']],
  [13.8, 'Salari.', ['Salari.']], [14.5, 'Pensioni.', ['Pensioni.']], [15.2, 'Sanità.', ['Sanità.']], [15.9, 'Scuola.', ['Scuola.']],
  [20.0, 'Ci vediamo', []], [20.8, 'a Roma.', ['Roma.']]];
const capEnd = (i) => (i + 1 < CAP.length ? i + 2 === CAP.length + 0 && false ? 0 : Math.min(CAP[i + 1][0], Object.values(SC).find(([a, b]) => CAP[i][0] >= a && CAP[i][0] < b)[1]) : SC.g[1]);
const busta = `<svg viewBox="0 0 300 380" width="430"><rect x="10" y="10" width="280" height="360" rx="6" fill="#fffdf8" stroke="#1c1b1f" stroke-width="5"/><rect x="10" y="10" width="280" height="64" fill="#1c1b1f"/><text x="150" y="54" font-family="T" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">BUSTA PAGA</text>${[110, 150, 190, 230].map((y) => `<rect x="34" y="${y}" width="150" height="14" fill="#cfc8bd"/><rect x="214" y="${y}" width="54" height="14" fill="#cfc8bd"/>`).join('')}<line x1="34" y1="280" x2="268" y2="280" stroke="#1c1b1f" stroke-width="4"/><text x="34" y="330" font-family="T" font-weight="800" font-size="40" fill="#1c1b1f">NETTO</text><text x="268" y="330" font-family="T" font-weight="800" font-size="40" fill="#c8322a" text-anchor="end">€ ???</text></svg>`;
const carro = `<svg viewBox="0 0 420 240" width="560"><path d="M40 150h340l-30 60H70z" fill="#3a383e"/>${[90, 150, 210, 270, 330].map((x) => `<circle cx="${x}" cy="182" r="22" fill="#1c1b1f" stroke="#6b6770" stroke-width="5"/>`).join('')}<path d="M70 150l30-55h200l40 55z" fill="#4a4850"/><rect x="150" y="62" width="120" height="44" rx="10" fill="#3a383e"/><rect x="262" y="74" width="150" height="16" rx="6" fill="#3a383e"/></svg>`;
const css = cssBase + `
body{background:url(${CARTA}) center/cover}.lay{position:absolute;inset:0;display:none}
.stk{filter:drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(0 18px 22px rgba(0,0,0,.35))}
.lab{position:absolute;display:inline-block;padding:12px 26px;font:800 54px/1 T;text-transform:uppercase;letter-spacing:.02em;box-shadow:0 10px 18px rgba(0,0,0,.25)}
.nero{background:#1c1b1f;color:#fff}.ross{background:#c8322a;color:#fff}.carta{background:#f6f3ee;color:#1c1b1f;border:4px solid #1c1b1f}
#cap{position:absolute;left:50px;right:50px;top:1300px;text-align:center;font:800 118px/1.02 T;text-transform:uppercase;color:#1c1b1f}
#cap span{display:inline-block;margin:0 4px;transform-origin:50% 80%}#cap span.hl{background:#c8322a;color:#fff;padding:0 18px}
.big{position:absolute;left:0;right:0;text-align:center;font:800 330px/.85 T;color:#c8322a;text-shadow:0 8px 0 #1c1b1f}
.st{position:absolute;left:0;right:0;text-align:center;font:800 210px/.9 T;text-transform:uppercase}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="a"><img id="aer" class="stk" src="${AER}" style="position:absolute;left:90px;top:300px;width:900px;transform:rotate(-3deg)"><div class="lab nero" id="la1" style="left:120px;top:250px;transform:rotate(-4deg)">Sabato 12 dicembre</div></div>
<div class="lay" id="b"><img class="stk" src="${AER}" style="position:absolute;left:90px;top:300px;width:900px;transform:rotate(-3deg)"><div class="lab ross" id="lb1" style="left:560px;top:1080px;font-size:90px;transform:rotate(3deg)">Roma</div></div>
<div class="lay" id="c"><div class="stk" id="bst" style="position:absolute;left:325px;top:330px;transform:rotate(-6deg)">${busta}</div><div class="big" id="n1" style="top:770px">−8,7%</div><div class="lab nero" id="lc1" style="left:100px;top:280px;font-size:36px">Fonte: OIL</div></div>
<div class="lay" id="d"><div class="stk" id="cr" style="position:absolute;left:260px;top:360px">${carro}</div><div class="big" id="n2" style="top:720px;font-size:250px">40 MLD €</div><div class="lab nero" id="ld1" style="left:100px;top:280px;font-size:36px">Fonte: Osservatorio Milex</div></div>
<div class="lay" id="e"><img id="bre" class="stk" src="${BRE}" style="position:absolute;left:110px;top:300px;width:860px;transform:rotate(2deg)"></div>
<div class="lay" id="f"><div class="st" id="f1" style="top:380px;color:#1c1b1f">In tanti.</div><div class="st" id="f2" style="top:620px;color:#c8322a">Decisi.</div><div class="st" id="f3" style="top:860px"><span style="background:#1c1b1f;color:#fff;padding:0 30px">Pacifici.</span></div></div>
<div class="lay" id="g"><svg viewBox="0 0 ${W} ${H}" style="position:absolute;left:200px;top:260px;width:680px;height:790px"><path d="${pathItalia}" fill="#f6f3ee" stroke="#1c1b1f" stroke-width="5"/><circle id="pul" cx="${RX}" cy="${RY}" r="30" fill="none" stroke="#c8322a" stroke-width="8"/><circle id="pin" cx="${RX}" cy="${RY}" r="26" fill="#c8322a" stroke="#fff" stroke-width="6"/></svg>
<div class="lab nero" id="lg1" style="left:80px;top:300px;font-size:64px;transform:rotate(-3deg)">Sabato 12 · ore 14</div><div class="lab ross" id="lg2" style="left:300px;top:1010px;font-size:52px;transform:rotate(2deg)">Piazza della Repubblica</div></div>
<div class="lay" id="h"><div style="position:absolute;left:80px;right:80px;top:380px"><p id="h1" style="font:800 150px/.88 T;text-transform:uppercase;color:#1c1b1f">Condividi<br>con chi vuole<br><span style="background:#c8322a;color:#fff;padding:0 20px">esserci.</span></p>
<div id="h2" style="display:inline-flex;align-items:center;gap:22px;margin-top:60px;background:#1c1b1f;color:#fff;padding:22px 36px;border-radius:60px;font:800 56px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:42px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 36px/1.35 C;margin-top:50px;color:#1c1b1f">Tutte le piazze, con la loro fonte: mappadellarivolta.org</p><p style="font:600 32px C;margin-top:20px;color:#3a383e">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p style="font:600 26px/1.4 C;margin-top:34px;color:#6b6770">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div id="cap"></div><div class="m" style="color:#1c1b1f"><i></i>Mappa della Rivolta</div>
<script>
const SC=${JSON.stringify(SC)},CAP=${JSON.stringify(CAP.map((c, i) => [...c, capEnd(i)]))};
const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const pop=(e,u,r=0)=>{const a=cl(u/0.18),s=u<0?0:(a<1?0.4+0.75*a:1+0.08*Math.exp(-(u-0.18)*12));e.style.opacity=u<0?0:1;e.style.transform='scale('+s+') rotate('+r+'deg)';};
const slam=(e,u,r=0)=>{const a=ez(u/0.22);e.style.opacity=u<0?0:a;e.style.transform='scale('+(1.6-0.6*a)+') rotate('+r+'deg)';};
const sl=(e,u,dx,dy,r=0)=>{const a=ez(u/0.35);e.style.opacity=u<0?0:1;e.style.transform='translate('+dx*(1-a)+'px,'+dy*(1-a)+'px) rotate('+r+'deg)';};
let lastCap=-1;
window.render=(t)=>{let cur='a';for(const k in SC){const [a,b]=SC[k];$(k).style.display=t>=a&&t<b?'block':'none';if(t>=a&&t<b)cur=k;}const u=t-SC[cur][0];
 // sottotitoli
 const ci=CAP.findIndex(c=>t>=c[0]&&t<c[3]);const cap=$('cap');
 if(ci<0){cap.innerHTML='';lastCap=-1;}else{const [t0,tx,hl]=CAP[ci];if(ci!==lastCap){cap.innerHTML=tx.split(' ').map(w=>'<span class="'+(hl.includes(w)?'hl':'')+'">'+w+'</span>').join(' ');lastCap=ci;}
  [...cap.children].forEach((s,i)=>pop(s,t-t0-i*0.13));}
 cap.style.top=(cur==='f'||cur==='h'||cur==='g')?'1180px':'1300px';
 if(cur==='a'){sl($('aer'),u,0,120,-3);$('aer').style.transform+=' scale('+(1+0.03*u)+')';slam($('la1'),u-0.9,-4);}
 if(cur==='b'){slam($('lb1'),u-0.8,3);}
 if(cur==='c'){sl($('bst'),u,-700,0,-6);slam($('n1'),u-0.5);const n=Math.min(8.7,8.7*ez((u-0.5)/0.9));$('n1').textContent='−'+n.toFixed(1).replace('.',',')+'%';pop($('lc1'),u-1.4);}
 if(cur==='d'){sl($('cr'),u,700,0);slam($('n2'),u-0.4);$('n2').textContent=Math.round(40*ez((u-0.4)/0.9))+' MLD €';pop($('ld1'),u-1.4);}
 if(cur==='e'){sl($('bre'),u,0,-160,2);$('bre').style.filter+='';}
 if(cur==='f'){slam($('f1'),u-0.1,-2);slam($('f2'),u-0.9,1);slam($('f3'),u-1.7,-1);}
 if(cur==='g'){const p=$('pul');const k=(u*1.4)%1;p.setAttribute('r',20+40*k);p.style.opacity=1-k;slam($('lg1'),u-0.3,-3);slam($('lg2'),u-0.9,2);}
 if(cur==='h'){sl($('h1'),u,0,60);sl($('h2'),u-0.6,0,40);}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.9, 'cover'], [5.5, 'k1'], [9.3, 'k2'], [13.0, 'k3'], [16.2, 'k4'], [19.5, 'k5'], [22.5, 'k6'], [27.0, 'k7']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out12/rr-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out12/rr-muto.mp4', cartella: 'out12/f-rr' }); const Cv = 0.6;
  const tb = [0.25, 3.5, 6.5, 10.2, 13.8, 14.5, 15.2, 15.9, 16.7, 17.5, 18.3, 20.1, 23.5].map((x) => (Cv + x).toFixed(2)).join(',');
  execSync(`python3 suoni.py out12/bling-rr.wav ${(Cv + TOT).toFixed(2)} "${tb}" ${(Cv + SC.h[0] + 0.6).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out12/rr-cover.png -i out12/rr-muto.mp4 -i out12/bling-rr.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out12/reel-roma12.mp4`);
}
console.log('ok');
