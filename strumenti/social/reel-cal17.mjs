// Reel 17/12/2026 19:15 — MAPPA, come si usa: iscriversi al calendario. Uso: node reel-cal17.mjs [video]  (prima registra-cal17.mjs)
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core'; import { cssBase, rendi, CHROME } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi;
const ok = (id, st) => { const e = ev.find((x) => x.id === id); if (!e || e.stato !== st) throw new Error('scheda cambiata: ' + id); };
ok('2026-12-18-roma-sciopero_categoria-01', 'verificato'); ok('2026-12-19-roma-sciopero_categoria-01', 'verificato'); ok('2026-12-16-napoli-sciopero_categoria-01', 'annullato'); ok('2027-01-15-roma-sciopero_categoria-01', 'verificato');
const T = [0, 2.6, 6.2, 9.8, 13.8, 17.6], TOT = 21.6, B = '#23406e', R = '#c8322a', G = '#ffd166';
const img = (f) => 'data:image/jpeg;base64,' + fs.readFileSync('cap17/' + f).toString('base64'); const pos = JSON.parse(fs.readFileSync('cap17/pos.json'));
const PW = 560, PH = Math.round(PW * 844 / 390);
const css = cssBase + `body{background:${B};color:#fff}.lay{display:none}.k{font:700 40px T;letter-spacing:.12em;text-transform:uppercase;color:${G}}
.c{position:absolute;left:80px;right:80px;top:255px}.c p.h{font:800 86px/.95 T;text-transform:uppercase;margin-top:12px}
.ph{position:absolute;left:${(1080 - PW) / 2 - 16}px;top:600px;width:${PW + 32}px;height:${PH + 32}px;background:#1c1b1f;border-radius:64px;padding:16px;box-shadow:0 40px 90px #0007}
.sc{position:relative;width:${PW}px;height:${PH}px;border-radius:50px;overflow:hidden;background:#f6f3ee}.sc img{position:absolute;left:0;top:0;width:${PW}px}
.in{position:absolute;inset:0;transform-origin:0 22%}.hl{position:absolute;border:6px solid ${R};border-radius:14px;background:#ffd16655}.tap{position:absolute;width:90px;height:90px;border-radius:50%;background:#c8322a88;border:6px solid #fff}
.ag{position:absolute;left:80px;right:80px;top:600px;background:#fff;color:#1c1b1f;border-radius:36px;padding:20px 44px 36px;box-shadow:0 40px 90px #0005}
.ri{display:grid;grid-template-columns:170px 1fr;gap:26px;align-items:center;border-bottom:3px solid #1c1b1f16;padding:30px 0}.ri:last-child{border:0}.ri .g{font:800 92px/.8 T;color:${R}}.ri .g small{display:block;font:700 30px T;letter-spacing:.08em;text-transform:uppercase;color:#6b6770;margin-bottom:12px}
.ev{background:#dfe8f7;border-left:12px solid #2a5db0;border-radius:12px;padding:22px 26px;font:700 42px/1.18 C}`;
const hl = (r) => { const [x, y, w, h] = r; return `<div class="hl" style="left:${x * PW - 8}px;top:${y * PH - 7}px;width:${w * PW + 16}px;height:${h * PH + 14}px"></div><div class="tap" style="left:${(x + w / 2) * PW - 45}px;top:${(y + h / 2) * PH - 20}px"></div>`; };
const ri = (g, m, t, x = '') => `<div class="ri"><p class="g"><small>${m}</small>${g}</p><div class="ev" ${x}>${t}</div></div>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="lay" id="s0"><div class="c" style="top:300px"><p class="k">La mappa, istruzioni per l'uso</p><p style="font:800 176px/.86 T;text-transform:uppercase;margin-top:22px">Gli scioperi<br><span style="color:${G}">nel tuo<br>calendario</span></p></div>
<div id="fo" style="position:absolute;left:290px;top:1010px;width:500px;height:500px;background:#fff;border-radius:60px;overflow:hidden;box-shadow:0 40px 90px #0006;color:#1c1b1f;text-align:center"><p style="background:${R};color:#fff;font:800 64px/120px T;text-transform:uppercase;letter-spacing:.06em">Venerdì</p><p style="font:800 290px/.95 T;margin-top:14px">18</p><p style="font:700 40px C;color:#2a5db0">● sciopero della scuola</p></div></div>
<div class="lay" id="s1"><div class="c"><p class="k">Dove</p><p class="h">Apri la mappa e scendi<br>fino all'elenco</p></div><div class="ph"><div class="sc"><img id="i1" src="${img('mappa.jpg')}"><img id="i2" src="${img('elenco.jpg')}"></div></div></div>
<div class="lay" id="s2"><div class="c"><p class="k">Con iPhone</p><p class="h">Tocca «Iscriviti<br>al calendario»</p></div><div class="ph"><div class="sc"><div class="in"><img src="${img('elenco.jpg')}">${hl(pos.cal)}</div></div></div></div>
<div class="lay" id="s3"><div class="c"><p class="k">Con Android: dal computer</p><p class="h">Premi «Aggiungi<br>a Google Calendar»</p></div><div class="ph"><div class="sc"><div class="in"><img src="${img('elenco.jpg')}">${hl(pos.goo)}</div></div></div></div>
<div class="lay" id="s4"><div class="c"><p class="k">Fatto</p><p class="h">Le date arrivano da sole.<br>E se salta, lo vedi</p></div><div class="ag">
${ri(16, 'mer · dic', `<b style="color:${R}">ANNULLATO:</b> Sciopero del personale ANM di Napoli`, 'id="an" style="background:#fdeceb;border-color:#c8322a"')}${ri(18, 'ven · dic', 'Sciopero nazionale della scuola')}${ri(19, 'sab · dic', 'Sciopero nazionale dei vigili del fuoco')}${ri(15, 'ven · gen', 'Sciopero nazionale ENAV e Techno Sky')}</div>
<p style="position:absolute;left:80px;right:80px;top:1500px;font:600 34px/1.35 C;color:#dbe5f5" id="nt">Entrano solo le mobilitazioni verificate. L'aggiornamento può metterci qualche ora.</p></div>
<div class="lay" id="s5" style="background:${R}"><div class="c" style="top:330px"><p class="k" style="color:#ffd5d1">Una volta sola, poi ci pensa lui</p><p style="font:800 124px/.9 T;text-transform:uppercase;margin-top:20px">mappadella<br>rivolta.org</p><p style="font:600 50px/1.3 C;margin-top:34px;color:#ffe9e6">Link in bio. Gratis, senza account.</p>
<p id="cd" style="font:800 96px/.92 T;text-transform:uppercase;margin-top:80px">Mandalo a chi<br>lo scopre sempre<br>alla fermata</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:64px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:${R};color:#fff;border-radius:40px;padding:4px 24px;font-size:42px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 32px/1.4 C;margin-top:56px;color:#ffe1de">Catture del sito del 16 dicembre. La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" style="color:#fff"><i id="mi"></i>Mappa della Rivolta</div>
<script>const T=${JSON.stringify(T)},PH=${PH},cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
window.render=(t)=>{let s=0;T.forEach((x,i)=>{if(t>=x)s=i});T.forEach((_,i)=>$('s'+i).style.display=i===s?'block':'none');const u=t-T[s],L=$('s'+s);$('mi').style.background=s===5?'#fff':'${R}';
const c=L.querySelector('.c'),a=s?ez(u/.4):1;c.style.opacity=a;c.style.transform='translateY('+40*(1-a)+'px)';
if(s===0)$('fo').style.transform='rotate('+(-4+1.5*Math.sin(u*3))+'deg)';
if(s===1){const k=ez((u-1.1)/1);$('i1').style.top=-PH*k+'px';$('i2').style.top=PH*(1-k)+'px';}
if(s===2||s===3){const h=L.querySelector('.hl'),p=L.querySelector('.tap'),n=L.querySelector('.in');n.style.transformOrigin=(s===2?'8%':'42%')+' 21%';n.style.transform='scale('+(1+.5*ez((u-.3)/.8))+')';h.style.opacity=ez((u-.8)/.3);const q=(u-1.3)%1.1;p.style.opacity=u>1.3?.9*(1-cl(q/.8)):0;p.style.transform='scale('+(.5+cl(q/.8))+')';}
if(s===4){[...L.querySelectorAll('.ri')].forEach((e,i)=>{const b=ez((u-(i===0?2:.35+(i-1)*.4))/.35);e.style.opacity=b;e.style.transform='translateX('+60*(1-b)+'px)'});}
if(s===5){$('cd').style.opacity=ez((u-.6)/.4);const b=ez((u-1.1)/.35);$('sg').style.opacity=b;$('sg').style.transform='scale('+(.8+.2*b)+')';}};</script></body></html>`;
fs.mkdirSync('out', { recursive: true });
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[0.5, 'cover'], [5.5, 'k1'], [7.8, 'k2'], [11.4, 'k3'], [17.2, 'k4'], [21, 'k5']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/c17-${n}.png` }); } await b.close();
if (process.argv[2] === 'video') { await rendi({ html, durata: TOT, uscita: 'out/c17-muto.mp4', cartella: 'out/f-c17' }); const C = 0.6;
  execSync(`python3 suoni.py out/bling-c17.wav ${(C + TOT).toFixed(2)} "${[...T.slice(1, 5), 15.8].map((x) => (C + x).toFixed(2)).join(',')}" ${(C + T[5] + .3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${C} -i out/c17-cover.png -i out/c17-muto.mp4 -i out/bling-c17.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-cal17.mp4`); }
console.log('ok');
