// Catture del sito (telefono 390x844) per il reel "Trova il 4 dicembre sulla mappa".
// Serve prima public/ su localhost:8765 (python3 -m http.server 8765 -d ../../public). Dati: public/dati/eventi.json (copia del 2/12/2026).
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { apri } from './cattura2.mjs'; import { CHROME } from './motore.mjs';
fs.mkdirSync('cap4', { recursive: true });
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] });
const p = await apri(b); const K = 1080 / 390;
const log = []; let n = 0;
const shot = async (nome, tap = null) => { const f = `cap4/${String(n++).padStart(2, '0')}-${nome}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); log.push({ f, nome, tap }); };
const pos = async (el) => { const r = await el.boundingBox(); return [(r.x + r.width / 2) * K, (r.y + r.height / 2) * K]; };
const vedi = async (sel, top = 90) => { await p.evaluate(([s, t]) => { const r = document.querySelector(s).getBoundingClientRect(); window.scrollBy(0, r.top - t); }, [sel, top]); await p.waitForTimeout(500); };
await shot('home');
await vedi('#box-filtri', 140);
const sum = await p.$('#box-filtri summary'); await shot('tap-filtri', await pos(sum)); await sum.tap(); await p.waitForTimeout(500);
await shot('filtri-aperti');
const per = await p.$('#filtro-periodo'); await shot('tap-periodo', await pos(per));
await p.selectOption('#filtro-periodo', 'giorno'); await p.waitForTimeout(500); await shot('periodo-giorno');
const g = await p.$('#filtro-giorno'); await shot('tap-giorno', await pos(g));
await p.evaluate(() => { const g = document.querySelector('#filtro-giorno'); g.value = '2026-12-04'; g.dispatchEvent(new Event('change', { bubbles: true })); }); await p.waitForTimeout(1200);
await shot('giorno-4');
console.log('conta', await p.$eval('#filtro-conta', (e) => e.textContent));
await vedi('#mappa', 70); await p.evaluate(() => window.__mappa.setView([42.6, 11.4], 5, { animate: false })); await p.waitForTimeout(1800);
await shot('mappa-4');
await vedi('#titolo-elenco', 70); await p.waitForTimeout(400); await shot('elenco-4');
const voce = await p.$('[data-vai="2026-12-04-roma-presidio-01"]'); console.log('voce', !!voce);
if (voce) { await p.evaluate(() => document.querySelector('[data-vai="2026-12-04-roma-presidio-01"]').scrollIntoView({ block: 'center' })); await p.waitForTimeout(400); await shot('tap-voce', await pos(voce)); await voce.tap(); await p.waitForTimeout(2500); }
console.log('popup', !!(await p.$('.leaflet-popup'))); await shot('scheda');
fs.writeFileSync('cap4/log.json', JSON.stringify(log)); console.log(log.map((x) => x.nome).join(' '));
await b.close();
