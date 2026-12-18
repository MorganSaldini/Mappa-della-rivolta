// Reel EVENTI "Oggi in piazza, ora per ora" — sabato 19/12/2026 19:15. Uso: node reel-oggi19.mjs [video]
// Fonti e verifiche del 18/12: vedi bozze/2026-12-19-1915.md. Le schede vengono controllate in public/dati/eventi.json.
import fs from 'node:fs'; import { execSync } from 'node:child_process'; import { chromium } from 'playwright-core';
import { cssBase, rendi, pathItalia, W, H, CHROME, xy } from './motore.mjs';
const ev = JSON.parse(fs.readFileSync('../../public/dati/eventi.json')).eventi;
const ORE = [
  ['10', [['2026-12-19-bari-corteo-01', 'Bari', 'I medici di famiglia della Puglia']]],
  ['11', [['2026-12-19-poggibonsi-corteo-01', 'Poggibonsi', 'Per il punto nascita di Campostaggia']]],
  ['14', [['2026-12-15-udine-corteo-01', 'Udine', 'Contro il carovita'], ['2026-12-19-morbegno-corteo-01', 'Morbegno', 'Contro la violenza di genere']]],
  ['15', [['2026-12-19-milano-corteo-01', 'Milano', 'Contro il carovita'], ['2026-12-19-firenze-corteo-01', 'Firenze', 'Per la casa, contro il caro affitti']]]];
const DOVE = { Bari: [26, 14, 's'], Poggibonsi: [-26, 34, 'e'], Udine: [28, 6, 's'], Morbegno: [-28, 4, 'e'], Milano: [-28, 16, 'e'], Firenze: [28, 4, 's'] };
const pt = ORE.flatMap(([, l], i) => l.map(([id, c]) => { const e = ev.find((x) => x.id === id); if (!e || e.stato !== 'verificato' || !e.fonte || e.data !== '2026-12-19') throw new Error('scheda da controllare: ' + id); return { c, i, p: xy(e.lat, e.lng) }; }));
fs.mkdirSync('out', { recursive: true });
const T = [0, 2.8, 5.8, 8.8, 12.4, 16.2, 19.8], TOT = 24, R = '#c8322a', A = '#ffb23e';
const css = cssBase + `.lay{display:none}.k{font:700 42px T;letter-spacing:.12em;text-transform:uppercase}.st{position:absolute;left:80px;right:80px;top:290px}
.tx{font:600 48px/1.3 C;margin-top:28px}.ci{border-top:4px solid #ffffff40;padding:22px 0 24px}.ci b{display:block;font:800 92px/.92 T;text-transform:uppercase}.ci span{display:block;font:600 44px/1.25 C;margin-top:8px;color:#e8e4dd}`;
const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body style="background:#1c1b1f;color:#fff">
<svg id="map" viewBox="0 0 ${W} ${H}" style="position:absolute;left:170px;top:800px;width:740px;height:860px;overflow:visible"><path d="${pathItalia}" fill="#37343d"/>
${pt.map((q, n) => `<g id="g${n}"><circle class="al" cx="${q.p[0]}" cy="${q.p[1]}" r="18" fill="${A}" opacity=".35"/><circle class="pu" cx="${q.p[0]}" cy="${q.p[1]}" r="15" fill="${R}" stroke="#fff" stroke-width="5"/><text x="${q.p[0] + DOVE[q.c][0]}" y="${q.p[1] + DOVE[q.c][1]}" text-anchor="${DOVE[q.c][2] === 'e' ? 'end' : 'start'}" font-family="T" font-weight="800" font-size="46" fill="#fff" stroke="#1c1b1f" stroke-width="8" paint-order="stroke">${q.c}</text></g>`).join('')}</svg>
<div class="lay" id="s0"><div class="st" style="top:290px"><p class="k" style="color:${A}">Sabato 19 dicembre</p><p style="font:800 220px/.82 T;text-transform:uppercase;margin-top:16px">Oggi<br>in piazza</p></div></div>
${ORE.map(([o, l], i) => `<div class="lay" id="s${i + 1}"><div class="st" style="display:grid;grid-template-columns:330px 1fr;gap:34px"><div><p class="k" style="color:${A}">Ore</p><p class="or" style="font:800 300px/.8 T;margin-top:16px;letter-spacing:-.02em">${o}</p></div><div>${l.map(([, c, t]) => `<div class="ci"><b>${c}</b><span>${t}</span></div>`).join('')}</div></div></div>`).join('')}
<div class="lay" id="s5" style="background:#f6f3ee;color:#1c1b1f"><div class="st" style="top:470px"><p class="k" style="color:${R}">Cambiato all'ultimo</p><p style="font:800 190px/.88 T;text-transform:uppercase;margin-top:22px;position:relative;display:inline-block">Sciopero<i id="ba" style="position:absolute;left:-14px;top:49%;height:16px;background:${R};transform:rotate(-4deg);transform-origin:left"></i></p><p style="font:800 112px/.9 T;text-transform:uppercase;margin-top:14px">Vigili del fuoco</p>
<p class="tx up" style="font-size:54px">Lo sciopero nazionale di oggi è stato <b>revocato</b> ieri.</p><p class="tx up" style="color:#3a383e">I sindacati dicono di avere ottenuto un impegno del Governo sulle risorse nella legge di bilancio.</p>
<p class="tx up" style="font-size:36px;color:#6b6770">Fonti: Conapo, CalabriaNews24, 18 dicembre.</p></div></div>
<div class="lay" id="s6" style="background:${R}"><div class="st" style="top:470px"><p class="k" style="color:#ffd5d1">C'eri anche tu?</p><p style="font:800 170px/.86 T;text-transform:uppercase;margin-top:20px">Mandaci<br>una foto</p><p class="tx" style="color:#ffe9e6;font-size:52px">Scrivici in privato. Usiamo solo immagini senza volti riconoscibili.</p>
<div id="sg" style="display:inline-flex;align-items:center;gap:22px;margin-top:60px;background:#fff;color:#1c1b1f;padding:22px 36px;border-radius:60px;font:800 54px T"><span style="background:${R};color:#fff;border-radius:40px;padding:4px 24px;font-size:40px">+ Segui</span>@mappadellarivolta</div>
<p style="font:600 34px/1.4 C;margin-top:56px;color:#ffe1de">La mappa riporta informazioni pubbliche con la loro fonte.</p></div></div>
<div class="m" id="mk"><i></i>Mappa della Rivolta</div>
<script>
const T=${JSON.stringify(T)},PT=${JSON.stringify(pt.map((q) => q.i))};const cl=(x)=>Math.max(0,Math.min(1,x)),ez=(x)=>1-Math.pow(1-cl(x),3),$=(i)=>document.getElementById(i);
const up=(e,u,d=0)=>{const a=ez((u-d)/0.4);e.style.opacity=a;e.style.transform='translateY('+(46*(1-a))+'px)';};
window.render=(t)=>{let s=0;for(let i=0;i<T.length;i++)if(t>=T[i])s=i;for(let i=0;i<T.length;i++)$('s'+i).style.display=i===s?'block':'none';const u=t-T[s];
 $('mk').style.color=s===5?'#1c1b1f':'#fff';$('mk').querySelector('i').style.background=s===6?'#fff':'${R}';$('map').style.display=s<5?'block':'none';
 PT.forEach((h,n)=>{const g=$('g'+n),ora=s===h+1,fatto=s===0||s>h+1,a=s===0?1:fatto?0.5:ora?ez((u-0.25)/0.35):0;g.style.opacity=a;g.querySelector('text').style.display=s===0?'none':'';
  g.querySelector('.al').setAttribute('r',s===0||ora?26+22*(0.5+0.5*Math.sin(u*5+n)):0);});
 if(s>0&&s<5){up($('s'+s).querySelector('.or'),u);[...$('s'+s).querySelectorAll('.ci')].forEach((e,i)=>up(e,u,0.15+0.45*i));}
 if(s===5){$('ba').style.width=(108*ez((u-0.5)/0.5))+'%';[...$('s5').querySelectorAll('.up')].forEach((e,i)=>up(e,u,0.7+0.5*i));}
 if(s===6){$('sg').style.opacity=ez((u-1)/0.3);$('sg').style.transform='scale('+(0.8+0.2*ez((u-1)/0.35))+')';}};
</script></body></html>`;
const b = await chromium.launch({ executablePath: CHROME }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
for (const [t, n] of [[2.6, 'cover'], [5.6, 'k1'], [8.6, 'k2'], [12.2, 'k3'], [16, 'k4'], [19.6, 'k5'], [23.8, 'k6']]) { await p.evaluate((x) => window.render(x), t); await p.screenshot({ path: `out/o19-${n}.png` }); }
await b.close();
if (process.argv[2] === 'video') {
  await rendi({ html, durata: TOT, uscita: 'out/o19-muto.mp4', cartella: 'out/f-o19' }); const Cv = 0.6;
  execSync(`python3 suoni.py out/bling-o19.wav ${(Cv + TOT).toFixed(2)} "${[0.4, ...T.slice(1, 6)].map((x) => (Cv + x).toFixed(2)).join(',')}" ${(Cv + T[6] + 0.3).toFixed(2)}`);
  execSync(`ffmpeg -v error -y -loop 1 -framerate 30 -t ${Cv} -i out/o19-cover.png -i out/o19-muto.mp4 -i out/bling-o19.wav -filter_complex "[0:v]format=yuv420p,setsar=1[c];[1:v]format=yuv420p,setsar=1[r];[c][r]concat=n=2:v=1:a=0[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart out/reel-oggi19.mp4`);
}
console.log('ok');
