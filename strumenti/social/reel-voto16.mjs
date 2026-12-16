// Reel 16/12/2026 "Voto fuori sede, astenersi o annullare". Uso: node reel-voto16.mjs [video]
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core'; import { cssBase, rendi, CHROME } from './motore.mjs';
const CARTA = 'data:image/jpeg;base64,' + fs.readFileSync('foto-v16/carta.jpg').toString('base64');
const SC = { a: [0, 3.6], b: [3.6, 10.6], c: [10.6, 14.8], d: [14.8, 22.0], e: [22.0, 30.4], f: [30.4, 36.4], g: [36.4, 42.0] }, TOT = 42.0;
const BAR = [['Politiche 2018', 72.94], ['Politiche 2022', 63.91], ['Europee 2024', 49.69], ['Referendum 2025', 30.5], ['Referendum 2026', 58.93]];
const scheda = (segni, x0) => `<svg viewBox="0 0 300 380" width="400"><rect x="8" y="8" width="284" height="364" rx="6" fill="#fffdf8" stroke="#1c1b1f" stroke-width="5"/>
${[0, 1, 2, 3].map((i) => `<rect x="${40 + (i % 2) * 120}" y="${50 + Math.floor(i / 2) * 150}" width="100" height="120" rx="6" fill="none" stroke="#9c958a" stroke-width="4"/><circle cx="${90 + (i % 2) * 120}" cy="${100 + Math.floor(i / 2) * 150}" r="28" fill="#e7e1d6"/>`).join('')}
${segni.map((i) => `<path class="x" d="M${66 + (i % 2) * 120} ${76 + Math.floor(i / 2) * 150}l48 48M${114 + (i % 2) * 120} ${76 + Math.floor(i / 2) * 150}l-48 48" stroke="#1c1b1f" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"/>`).join('')}</svg>`;
const modulo = `<svg viewBox="0 0 320 420" width="460"><rect x="8" y="8" width="304" height="404" rx="6" fill="#fffdf8" stroke="#1c1b1f" stroke-width="5"/><rect x="8" y="8" width="304" height="70" fill="#1c1b1f"/>
<text x="160" y="40" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">DOMANDA DI VOTO</text><text x="160" y="66" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">FUORI SEDE</text>
${[110, 150, 190, 230, 270].map((y) => `<rect x="34" y="${y}" width="${y % 80 ? 252 : 180}" height="12" fill="#cfc8bd"/>`).join('')}<rect x="34" y="320" width="22" height="22" fill="none" stroke="#1c1b1f" stroke-width="4"/><rect x="34" y="356" width="22" height="22" fill="none" stroke="#1c1b1f" stroke-width="4"/><rect x="70" y="326" width="150" height="10" fill="#cfc8bd"/><rect x="70" y="362" width="120" height="10" fill="#cfc8bd"/></svg>`;
const css = cssBase + `
body{background:url(${CARTA}) center/cover}.lay{position:absolute;inset:0;display:none}
.stk{filter:drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(0 18px 22px rgba(0,0,0,.3))}
.lab{position:absolute;display:inline-block;padding:12px 26px;font:800 52px/1 T;text-transform:uppercase;box-shadow:0 10px 18px rgba(0,0,0,.22);white-space:nowrap}
.nero{background:#1c1b1f;color:#fff}.ross{background:#c8322a;color:#fff}.chiaro{background:#f6f3ee;color:#1c1b1f;border:4px solid #1c1b1f}
.st{position:absolute;left:70px;right:70px;font:800 140px/.88 T;text-transform:uppercase;color:#1c1b1f}.hl{background:#c8322a;color:#fff;padding:8px 18px 0;display:inline-block;line-height:.95;margin-top:18px}
.big{position:absolute;left:0;right:0;text-align:center;font:800 400px/.85 T;color:#c8322a;text-shadow:0 8px 0 #1c1b1f}
.br{position:absolute;left:80px;width:920px;height:150px}.br b{position:absolute;left:0;top:0;font:800 40px T;text-transform:uppercase;color:#1c1b1f}.br i{position:absolute;left:0;top:52px;height:78px;background:#1c1b1f}.br em{position:absolute;top:58px;font:800 64px/1 T;font-style:normal;color:#1c1b1f}
.card{position:absolute;width:440px;top:580px;padding:34px 30px;border:5px solid #1c1b1f;background:#fffdf8;box-shadow:0 18px 26px rgba(0,0,0,.2)}.card h3{font:800 58px/.95 T;text-transform:uppercase}
.card p{font:600 34px/1.25 C;margin-top:26px;padding-top:20px;border-top:3px solid #1c1b1f22}.card p b{display:block;font:800 30px T;letter-spacing:.08em;text-transform:uppercase;color:#6b6770}
.ok{color:#2e8b57;font-weight:800}.no{color:#c8322a;font-weight:800}
.pass{position:absolute;left:80px;right:80px;font:600 46px/1.2 C;color:#1c1b1f;display:flex;gap:26px;align-items:flex-start}.pass span{flex:none;width:76px;height:76px;border-radius:50%;background:#c8322a;color:#fff;font:800 50px/76px T;text-align:center}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="a"><div class="lab nero" id="a0" style="left:80px;top:330px;transform:rotate(-3deg)">Elezioni politiche 2022</div>
<div class="big" id="a1" style="top:520px">36%</div><p class="st" id="a2" style="top:900px;text-align:center">degli aventi diritto<br><span class="hl">non ha votato.</span></p></div>
<div class="lay" id="b"><p class="st" id="b0" style="top:280px;font-size:120px">Andiamo a votare<br><span class="hl">sempre meno</span></p>
${BAR.map(([n, v], i) => `<div class="br" id="br${i}" style="top:${640 + i * 175}px"><b>${n}</b><i style="width:0"></i><em>${String(v).replace('.', ',')}%</em></div>`).join('')}
<div class="lab chiaro" id="b6" style="left:80px;top:1540px;font-size:34px">Affluenza alle urne · Ministero dell'Interno</div></div>
<div class="lay" id="c"><div class="lab nero" id="c0" style="left:80px;top:360px;transform:rotate(-2deg)">Costituzione · articolo 1</div>
<p class="st" id="c1" style="top:500px;font-size:130px">"La sovranità<br>appartiene<br><span class="hl">al popolo"</span></p>
<div class="lab ross" id="c2" style="left:80px;top:1130px;font-size:60px;transform:rotate(2deg)">Non è destra o sinistra</div></div>
<div class="lay" id="d"><div class="lab nero" id="d0" style="left:80px;top:300px">Studi o lavori fuori?</div>
<div class="stk" id="d1" style="position:absolute;left:310px;top:420px;transform:rotate(-5deg)">${modulo}</div>
<div class="lab ross" id="d2" style="left:600px;top:800px;font-size:58px;transform:rotate(8deg)">Entro il 31/12</div>
<div class="pass" id="d3" style="top:1060px"><span>1</span><p>Domanda al <b>Comune dove vivi</b>, di persona o via email/PEC</p></div>
<div class="pass" id="d4" style="top:1230px"><span>2</span><p>Documento, tessera elettorale e prova di studio, lavoro o cure</p></div>
<div class="pass" id="d5" style="top:1400px"><span>3</span><p>Voti dove vivi, senza tornare a casa</p></div></div>
<div class="lay" id="e"><p class="st" id="e0" style="top:270px;font-size:104px">Astenersi o<br><span class="hl">annullare?</span></p>
<div class="card" id="e1" style="left:60px"><h3>Resto<br>a casa</h3><p><b>Seggi</b><span class="no">Non cambia nulla</span></p><p><b>Si vede?</b>Ti confondi con chi non è interessato</p><p><b>Referendum</b><span class="no">Non conta per il quorum</span></p></div>
<div class="card" id="e2" style="left:580px"><h3>Scheda bianca<br>o nulla</h3><p><b>Seggi</b><span class="no">Non cambia nulla</span></p><p><b>Si vede?</b><span class="ok">Contata e messa a verbale</span></p><p><b>Referendum</b><span class="ok">Conta per il quorum</span></p></div>
<div class="lab nero" id="e3" style="left:50%;top:1560px;font-size:44px;transform:translateX(-50%)">I seggi li decidono solo i voti validi</div></div>
<div class="lay" id="f"><p class="st" id="f0" style="top:270px;font-size:110px">Come si fa?</p>
<div class="stk" id="f1" style="position:absolute;left:70px;top:520px;transform:rotate(-4deg)">${scheda([], 0)}</div>
<div class="stk" id="f2" style="position:absolute;left:600px;top:540px;transform:rotate(4deg)">${scheda([0, 3], 0)}</div>
<div class="lab nero" id="f3" style="left:90px;top:1080px;font-size:46px">Bianca: nessun segno</div>
<div class="lab ross" id="f4" style="left:560px;top:1170px;font-size:46px">Nulla: più liste</div>
<div class="lab chiaro" id="f5" style="left:80px;top:1340px;font-size:36px">Niente scritte né disegni sulla scheda</div></div>
<div class="lay" id="g"><div style="position:absolute;left:80px;right:80px;top:300px"><p id="g0" style="font:800 112px/.9 T;text-transform:uppercase;color:#1c1b1f">Non ti<br>rappresenta<br><span class="hl">nessuno?</span></p>
<p id="g1" style="font:800 72px/1 T;text-transform:uppercase;margin-top:30px;color:#1c1b1f">Fallo vedere.<br>Restare a casa non lo vede nessuno.</p>
<p id="g2" style="font:600 40px/1.3 C;margin-top:34px;color:#1c1b1f">Mandalo a chi studia o lavora fuori: la domanda scade il 31 dicembre.</p>
<div id="g3" style="display:inline-flex;align-items:center;gap:22px;margin-top:40px;background:#1c1b1f;color:#fff;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:#c8322a;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 26px/1.4 C;margin-top:34px;color:#6b6770">Fonti: Ministero dell'Interno (Eligendo), Costituzione artt. 1 e 48, legge sul voto fuori sede. La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" style="color:#1c1b1f"><i></i>Mappa della Rivolta</div>
<script>
const SC=${JSON.stringify(SC)},BAR=${JSON.stringify(BAR)};
const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const pop=(e,u,base='')=>{const a=cl(u/0.18),s=u<0?0:(a<1?0.4+0.75*a:1+0.08*Math.exp(-(u-0.18)*12));e.style.opacity=u<0?0:1;e.style.transform=base+' scale('+s+')';};
const slam=(e,u,base='')=>{const a=ez(u/0.22);e.style.opacity=u<0?0:a;e.style.transform=base+' scale('+(1.5-0.5*a)+')';};
const sl=(e,u,dx,dy,base='')=>{const a=ez(u/0.4);e.style.opacity=u<0?0:1;e.style.transform='translate('+dx*(1-a)+'px,'+dy*(1-a)+'px) '+base;};
window.render=(t)=>{let cur='a';for(const k in SC){const [a,b]=SC[k];$(k).style.display=t>=a&&t<b?'block':'none';if(t>=a&&t<b)cur=k;}const u=t-SC[cur][0];
 if(cur==='a'){slam($('a0'),u-0.05,'rotate(-3deg)');slam($('a1'),u-0.4);$('a1').textContent=Math.round(36*ez((u-0.4)/1.0))+'%';sl($('a2'),u-1.2,0,80);}
 if(cur==='b'){sl($('b0'),u,0,-60);BAR.forEach(([n,v],i)=>{const e=$('br'+i),k=ez((u-0.6-i*0.9)/0.8);e.style.opacity=u-0.6-i*0.9<0?0:1;const w=7.2*v*k;e.querySelector('i').style.width=w+'px';e.querySelector('i').style.background=v<50?'#c8322a':'#1c1b1f';const em=e.querySelector('em');em.style.left=(w+20)+'px';em.textContent=(v*k).toFixed(v%1?2:1).replace(/\\.?0+$/,'').replace('.',',')+'%';});pop($('b6'),u-5.2);}
 if(cur==='c'){slam($('c0'),u,'rotate(-2deg)');sl($('c1'),u-0.4,0,80);slam($('c2'),u-2.0,'rotate(2deg)');}
 if(cur==='d'){slam($('d0'),u);sl($('d1'),u-0.3,-700,0,'rotate(-5deg)');slam($('d2'),u-1.1,'rotate(8deg)');sl($('d3'),u-2.0,0,60);sl($('d4'),u-3.4,0,60);sl($('d5'),u-4.8,0,60);}
 if(cur==='e'){sl($('e0'),u,0,-60);sl($('e1'),u-0.6,-600,0);sl($('e2'),u-2.4,600,0);[...$('e1').querySelectorAll('p')].forEach((p,i)=>p.style.opacity=u>1.2+i*0.9?1:0.08);[...$('e2').querySelectorAll('p')].forEach((p,i)=>p.style.opacity=u>3.0+i*0.9?1:0.08);pop($('e3'),u-6.2,'translateX(-50%)');}
 if(cur==='f'){sl($('f0'),u,0,-60);sl($('f1'),u-0.3,0,500,'rotate(-4deg)');sl($('f2'),u-1.6,0,500,'rotate(4deg)');document.querySelectorAll('#f2 .x').forEach((x,i)=>x.setAttribute('stroke-dashoffset',1-ez((u-2.2-i*0.45)/0.35)));pop($('f3'),u-0.9);pop($('f4'),u-3.2);pop($('f5'),u-4.0);}
 if(cur==='g'){sl($('g0'),u,0,60);sl($('g1'),u-0.8,0,60);sl($('g2'),u-1.8,0,40);sl($('g3'),u-2.4,0,40);}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[3.2, 'cover'], [10.2, 'k1'], [14.5, 'k2'], [21.8, 'k3'], [30.2, 'k4'], [36.2, 'k5'], [41.8, 'k6']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out16/v-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out16/v-muto.mp4', cartella: 'out16/f' }); const Cv = 0.6;
  const C = (v) => (Cv + v).toFixed(2), tagli = [SC.b[0], SC.d[0], SC.e[0], SC.g[0]].map(C).join(','), carte = [SC.d[0] + 0.3, SC.f[0] + 0.3, SC.f[0] + 1.6].map(C).join(',');
  execSync(`python3 transizioni.py out16/fx.wav ${C(TOT)} "whoosh:${tagli}" "carta:${carte}"`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out16/v-cover.png -i out16/v-muto.mp4 -i out16/fx.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v];[2:a]volume=0.45[a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out16/reel-voto16.mp4`);
}
console.log('ok');
