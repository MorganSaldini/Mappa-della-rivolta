// Reel "Sabato 12 a Roma" v2: foto a colori, percorso del corteo dall'alto. Uso: node reel-roma12b.mjs [video]
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, CHROME } from './motore.mjs'; import { P, PIANO, ROUTE, GIOV, pianoSVG, nomi } from './percorso-roma.mjs';
const b64 = (f, t = 'jpeg') => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
const CARTA = b64('foto12/carta.jpg'), AER = b64('foto12/c-aereo.png', 'png'), BOL = b64('foto12/c-folla2.png', 'png'), BRE = b64('foto12/c-brescia.png', 'png');
const SC = { a: [0, 3.2], b: [3.2, 5.8], c: [5.8, 9.4], d: [9.4, 13.0], e: [13.0, 15.9], f: [15.9, 20.3], g: [20.3, 30.8], h: [30.8, 35.6] }, TOT = 35.6;
const CAP = [[0.25, 'Non ci hanno ascoltato.', ['ascoltato.']], [3.35, 'Quindi continuiamo.', ['continuiamo.']],
  [6.1, 'I salari valgono', ['salari']], [7.5, 'meno che nel 2008.', ['2008.']], [9.7, 'Spesa militare 2027:', ['militare']], [11.2, 'mai così alta.', ['alta.']],
  [13.15, 'Salari.', ['Salari.']], [13.85, 'Pensioni.', ['Pensioni.']], [14.55, 'Sanità.', ['Sanità.']], [15.25, 'Scuola.', ['Scuola.']],
  [17.9, 'Determinati a ottenere risultati.', ['risultati.']]];
const capEnd = (i) => { const sc = Object.values(SC).find(([a, b]) => CAP[i][0] >= a && CAP[i][0] < b); return i + 1 < CAP.length ? Math.min(CAP[i + 1][0], sc[1]) : sc[1]; };
const rp = ROUTE.map(([a, b]) => P(a, b)), gp = GIOV.map(([a, b]) => P(a, b));
const dPath = (pts) => 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
// lunghezze cumulative per sapere dove siamo
const cum = [0]; for (let i = 1; i < rp.length; i++) cum.push(cum[i - 1] + Math.hypot(rp[i][0] - rp[i - 1][0], rp[i][1] - rp[i - 1][1]));
const LEN = cum.at(-1), TAPPE = ROUTE.map((r, i) => [cum[i] / LEN, r[2]]);
const busta = `<svg viewBox="0 0 300 380" width="430"><rect x="10" y="10" width="280" height="360" rx="6" fill="#fffdf8" stroke="#1c1b1f" stroke-width="5"/><rect x="10" y="10" width="280" height="64" fill="#1c1b1f"/><text x="150" y="54" font-family="T" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">BUSTA PAGA</text>${[110, 150, 190, 230].map((y) => `<rect x="34" y="${y}" width="150" height="14" fill="#cfc8bd"/><rect x="214" y="${y}" width="54" height="14" fill="#cfc8bd"/>`).join('')}<line x1="34" y1="280" x2="268" y2="280" stroke="#1c1b1f" stroke-width="4"/><text x="34" y="330" font-family="T" font-weight="800" font-size="40" fill="#1c1b1f">NETTO</text><text x="268" y="330" font-family="T" font-weight="800" font-size="40" fill="#c8322a" text-anchor="end">€ ???</text></svg>`;
const carro = `<svg viewBox="0 0 420 240" width="560"><path d="M40 150h340l-30 60H70z" fill="#4b5320"/>${[90, 150, 210, 270, 330].map((x) => `<circle cx="${x}" cy="182" r="22" fill="#1c1b1f" stroke="#6b6770" stroke-width="5"/>`).join('')}<path d="M70 150l30-55h200l40 55z" fill="#5d6630"/><rect x="150" y="62" width="120" height="44" rx="10" fill="#4b5320"/><rect x="262" y="74" width="150" height="16" rx="6" fill="#4b5320"/></svg>`;
const css = cssBase + `
body{background:url(${CARTA}) center/cover}.lay{position:absolute;inset:0;display:none}
.stk{filter:drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(0 18px 22px rgba(0,0,0,.35))}
.lab{position:absolute;display:inline-block;padding:12px 26px;font:800 54px/1 T;text-transform:uppercase;letter-spacing:.02em;box-shadow:0 10px 18px rgba(0,0,0,.25);white-space:nowrap}
.nero{background:#1c1b1f;color:#fff}.ross{background:#c8322a;color:#fff}.chiaro{background:#f6f3ee;color:#1c1b1f;border:4px solid #1c1b1f}
#cap{position:absolute;left:50px;right:50px;top:1300px;text-align:center;font:800 118px/1.02 T;text-transform:uppercase;color:#1c1b1f}
#cap span{display:inline-block;margin:0 4px;transform-origin:50% 80%}#cap span.hl{background:#c8322a;color:#fff;padding:0 18px}
.big{position:absolute;left:0;right:0;text-align:center;font:800 330px/.85 T;color:#c8322a;text-shadow:0 8px 0 #1c1b1f}
.st{position:absolute;left:70px;right:70px;font:800 150px/.88 T;text-transform:uppercase}
#cam{position:absolute;left:0;top:0;width:1080px;height:1920px;perspective:1500px;overflow:hidden}
#pl{position:absolute;left:0;top:0;width:${PIANO.w}px;height:${PIANO.h}px;transform-origin:0 0;background:#efe9df;box-shadow:0 0 0 4000px #efe9df}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="a"><img id="aer" class="stk" src="${AER}" style="position:absolute;left:90px;top:300px;width:900px;transform:rotate(-3deg)"><div class="lab nero" id="la1" style="left:120px;top:250px;transform:rotate(-4deg)">Sabato 12 dicembre</div></div>
<div class="lay" id="b"><img id="bol" class="stk" src="${BOL}" style="position:absolute;left:80px;top:520px;width:920px;transform:rotate(3deg)"><div class="lab ross" id="lb1" style="left:90px;top:420px;font-size:70px;transform:rotate(-3deg)">Sabato tocca a Roma</div></div>
<div class="lay" id="c"><div class="stk" id="bst" style="position:absolute;left:325px;top:330px;transform:rotate(-6deg)">${busta}</div><div class="big" id="n1" style="top:770px">−8,7%</div><div class="lab nero" id="lc1" style="left:100px;top:280px;font-size:36px">Fonte: OIL</div></div>
<div class="lay" id="d"><div class="stk" id="cr" style="position:absolute;left:260px;top:360px">${carro}</div><div class="big" id="n2" style="top:720px;font-size:250px">40 MLD €</div><div class="lab nero" id="ld1" style="left:100px;top:280px;font-size:36px">Fonte: Osservatorio Milex</div></div>
<div class="lay" id="e"><img id="bre" class="stk" src="${BRE}" style="position:absolute;left:110px;top:300px;width:860px;transform:rotate(2deg)"></div>
<div class="lay" id="f"><div class="lab nero" id="f0" style="left:80px;top:300px;transform:rotate(-3deg)">Sabato</div>
<p class="st" id="f1" style="top:420px;color:#1c1b1f">Serve la<br>presenza</p><p class="st" id="f2" style="top:690px"><span style="background:#c8322a;color:#fff;padding:0 22px">di tutti.</span></p>
<div class="lab chiaro" id="f3" style="left:80px;top:1660px;font-size:40px">In piazza, pacificamente</div></div>
<div class="lay" id="g"><div id="cam"><div id="pl"><svg width="${PIANO.w}" height="${PIANO.h}" style="position:absolute;left:0;top:0;overflow:visible">${pianoSVG()}
<path d="${dPath(rp)}" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
<path id="giov" d="${dPath(gp)}" pathLength="1" fill="none" stroke="#1c1b1f" stroke-width="14" stroke-dasharray="0.03 0.02" stroke-linecap="round"/>
<path id="giovM" d="${dPath(gp)}" pathLength="1" fill="none" stroke="#efe9df" stroke-width="18" stroke-dasharray="1 1" stroke-dashoffset="0"/>
<path id="rt" d="${dPath(rp)}" pathLength="1" fill="none" stroke="#c8322a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>
<circle id="hg" r="16" fill="#1c1b1f" stroke="#fff" stroke-width="6"/><circle id="hd" r="20" fill="#c8322a" stroke="#fff" stroke-width="7"/>
<circle cx="${nomi.rep[0]}" cy="${nomi.rep[1]}" r="18" fill="#1c1b1f" stroke="#fff" stroke-width="6"/>
<g id="fin" opacity="0"><circle cx="${nomi.sgv[0]}" cy="${nomi.sgv[1]}" r="26" fill="#c8322a" stroke="#fff" stroke-width="8"/></g>
<text x="${nomi.colosseo[0]}" y="${nomi.colosseo[1] + 110}" font-family="T" font-weight="800" font-size="34" fill="#6b5a3e" text-anchor="middle">COLOSSEO</text>
<text x="${nomi.termini[0]}" y="${nomi.termini[1] - 90}" font-family="T" font-weight="800" font-size="34" fill="#6b6770" text-anchor="middle">TERMINI</text>
<text x="${nomi.sap[0]}" y="${nomi.sap[1] + 104}" font-family="T" font-weight="800" font-size="34" fill="#5d6b4a" text-anchor="middle">SAPIENZA</text></svg></div></div>
<div class="lab nero" id="g0" style="left:70px;top:260px;font-size:50px;transform:rotate(-2deg)">Sabato 12 · Il percorso</div>
<div class="lab chiaro" id="g1" style="left:70px;top:360px;font-size:40px">Corteo giovanile · Sapienza, ore 12:30</div>
<div class="lab ross" id="g2" style="left:70px;top:360px;font-size:44px">Corteo nazionale · Piazza della Repubblica, ore 14</div>
<div id="via" class="lab nero" style="left:50%;top:1330px;font-size:96px;transform:translateX(-50%)"></div>
<div class="lab chiaro" style="left:70px;top:1660px;font-size:30px">Percorso indicativo · fonte: promotori</div></div>
<div class="lay" id="h"><div style="position:absolute;left:80px;right:80px;top:330px"><p id="h1" style="font:800 124px/.9 T;text-transform:uppercase;color:#1c1b1f">Condividi<br>questo video</p>
<p id="h1b" style="font:800 74px/1 T;text-transform:uppercase;margin-top:24px;color:#1c1b1f">con chi pensi dovrebbe<br><span style="background:#c8322a;color:#fff;padding:0 16px">venire in piazza con te.</span></p>
<div id="h2" style="display:inline-flex;align-items:center;gap:22px;margin-top:56px;background:#1c1b1f;color:#fff;padding:22px 36px;border-radius:60px;font:800 56px T"><span style="background:#c8322a;color:#fff;border-radius:40px;padding:4px 24px;font-size:42px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 36px/1.35 C;margin-top:46px;color:#1c1b1f">Tutte le piazze, con la loro fonte: mappadellarivolta.org</p><p style="font:600 32px C;margin-top:18px;color:#3a383e">♥ Gratis e senza pubblicità: se puoi, sostienila con un caffè.</p>
<p style="font:600 26px/1.4 C;margin-top:30px;color:#6b6770">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div id="cap"></div><div class="m" style="color:#1c1b1f"><i></i>Mappa della Rivolta</div>
<script>
const SC=${JSON.stringify(SC)},CAP=${JSON.stringify(CAP.map((c, i) => [...c, capEnd(i)]))},TAPPE=${JSON.stringify(TAPPE)},GP=${JSON.stringify(gp)},REP=${JSON.stringify(nomi.rep)},SGV=${JSON.stringify(nomi.sgv)};
const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),ezio=(x)=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},$=(i)=>document.getElementById(i);
const pop=(e,u,r=0)=>{const a=cl(u/0.18),s=u<0?0:(a<1?0.4+0.75*a:1+0.08*Math.exp(-(u-0.18)*12));e.style.opacity=u<0?0:1;e.style.transform='scale('+s+') rotate('+r+'deg)';};
const slam=(e,u,r=0,base='')=>{const a=ez(u/0.22);e.style.opacity=u<0?0:a;e.style.transform=base+' scale('+(1.6-0.6*a)+') rotate('+r+'deg)';};
const sl=(e,u,dx,dy,r=0)=>{const a=ez(u/0.35);e.style.opacity=u<0?0:1;e.style.transform='translate('+dx*(1-a)+'px,'+dy*(1-a)+'px) rotate('+r+'deg)';};
const lerp=(a,b,k)=>a+(b-a)*k;let lastCap=-1,lastVia='';
const cam=(x,y,s,rx,rz)=>{$('pl').style.transform='translate(540px,880px) rotateX('+rx+'deg) rotateZ('+rz+'deg) scale('+s+') translate('+(-x)+'px,'+(-y)+'px)';};
window.render=(t)=>{let cur='a';for(const k in SC){const [a,b]=SC[k];$(k).style.display=t>=a&&t<b?'block':'none';if(t>=a&&t<b)cur=k;}const u=t-SC[cur][0];
 const ci=CAP.findIndex(c=>t>=c[0]&&t<c[3]);const cap=$('cap');
 if(ci<0){cap.innerHTML='';lastCap=-1;}else{const [t0,tx,hl]=CAP[ci];if(ci!==lastCap){cap.innerHTML=tx.split(' ').map(w=>'<span class="'+(hl.includes(w)?'hl':'')+'">'+w+'</span>').join(' ');lastCap=ci;}[...cap.children].forEach((s,i)=>pop(s,t-t0-i*0.13));}
 cap.style.top=cur==='f'?'1120px':'1300px';
 if(cur==='a'){sl($('aer'),u,0,120,-3);$('aer').style.transform+=' scale('+(1+0.03*u)+')';slam($('la1'),u-0.9,-4);}
 if(cur==='b'){sl($('bol'),u,0,-140,3);$('bol').style.transform+=' scale('+(1+0.03*u)+')';slam($('lb1'),u-0.7,-3);}
 if(cur==='c'){sl($('bst'),u,-700,0,-6);slam($('n1'),u-0.5);const n=Math.min(8.7,8.7*ez((u-0.5)/0.9));$('n1').textContent='−'+n.toFixed(1).replace('.',',')+'%';pop($('lc1'),u-1.4);}
 if(cur==='d'){sl($('cr'),u,700,0);slam($('n2'),u-0.4);$('n2').textContent=Math.round(40*ez((u-0.4)/0.9))+' MLD €';pop($('ld1'),u-1.4);}
 if(cur==='e'){sl($('bre'),u,0,-160,2);}
 if(cur==='f'){slam($('f0'),u-0.1,-3);slam($('f1'),u-0.4);slam($('f2'),u-1.0,-1);pop($('f3'),u-2.6);}
 if(cur==='g'){
  // 0-0.8 entrata; 0.8-2.8 corteo giovanile; 2.8-3.6 Repubblica; 3.6-9.2 percorso; 9.2-10.5 arrivo
  const kg=ezio((u-0.8)/2.0),kr=ezio((u-3.6)/5.6),rt=$('rt'),L=1;
  $('giovM').setAttribute('stroke-dashoffset',-kg);rt.setAttribute('stroke-dashoffset',1-kr);
  const tot=rt.getTotalLength(),hp=rt.getPointAtLength(tot*kr);$('hd').setAttribute('cx',hp.x);$('hd').setAttribute('cy',hp.y);$('hd').style.opacity=u>3.4?1:0;$('hg').style.opacity=u>0.8&&u<3.6?1:0;
  let x,y,s,rx,rz;
  if(u<2.8){const gl=$('giov'),gt=gl.getTotalLength(),gpnt=gl.getPointAtLength(gt*kg);$('hg').setAttribute('cx',gpnt.x);$('hg').setAttribute('cy',gpnt.y);x=lerp(1150,gpnt.x,ez(u/0.8));y=lerp(500,gpnt.y,ez(u/0.8));s=lerp(0.62,0.95,ez(u/1.2));rx=lerp(0,48,ez(u/1.2));rz=lerp(0,-10,ez(u/1.2));}
  else if(u<3.6){x=REP[0];y=REP[1];s=0.95;rx=48;rz=-10;}
  else{x=hp.x;y=hp.y;s=lerp(0.95,1.05,kr);rx=48;rz=lerp(-10,8,kr);if(u>9.2){const k=ez((u-9.2)/1.0);s=lerp(1.05,0.62,k);rx=lerp(48,30,k);x=lerp(hp.x,1150,k);y=lerp(hp.y,900,k);}}
  cam(x,y,s,rx,rz);
  $('g0').style.opacity=1;pop($('g1'),u-0.8);$('g1').style.display=u<2.8?'inline-block':'none';$('g2').style.display=u>=2.8?'inline-block':'none';pop($('g2'),u-2.8);
  let via='';if(u<2.8&&u>0.8)via='Dalla Sapienza';else if(u>=2.8&&u<3.6)via='Piazza della Repubblica';else if(u>=3.6){for(const [f,n] of TAPPE)if(kr>=f-0.001)via=n;}
  if(u>9.2)via='Piazza San Giovanni';$('fin').setAttribute('opacity',u>9.0?1:0);
  const v=$('via');if(via!==lastVia){v.textContent=via;lastVia=via;v.dataset.t=t;}v.style.display=via?'inline-block':'none';const dv=t-(+v.dataset.t||0);v.style.transform='translateX(-50%) scale('+(dv<0.2?0.6+2*dv:1)+')';}
 if(cur==='h'){sl($('h1'),u,0,60);sl($('h1b'),u-0.3,0,60);sl($('h2'),u-0.8,0,40);}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.9, 'cover'], [5.4, 'k1'], [19.6, 'k2'], [22.0, 'k3'], [23.6, 'k4'], [26.5, 'k5'], [28.8, 'k6'], [30.6, 'k7'], [35.3, 'k8']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out12/r2-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out12/r2-muto.mp4', cartella: 'out12/f-r2' }); const Cv = 0.6;
  const C = (v) => (Cv + v).toFixed(2), tagli = [SC.b[0], SC.c[0], SC.d[0], SC.e[0], SC.f[0], SC.h[0]].map(C).join(','), carte = [0.9, 3.9, 7.2, 10.8, 16.0, 16.4, 17.0, 21.1, 23.1].map(C).join(',');
  execSync(`python3 transizioni.py out12/fx-r2.wav ${C(TOT)} "whoosh:${tagli}" "carta:${carte}" "riser:${C(SC.g[0])}"`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out12/r2-cover.png -i out12/r2-muto.mp4 -i out12/fx-r2.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out12/reel-roma12-v3.mp4`);
}
console.log('ok');
