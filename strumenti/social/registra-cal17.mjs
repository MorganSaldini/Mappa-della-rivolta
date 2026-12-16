// Catture del sito (telefono) per il reel "Gli scioperi nel tuo calendario" (17/12/2026).
// Prima: python3 -m http.server 8765 -d ../../public &   Dati: public/dati/eventi.json
import fs from 'node:fs'; import { chromium } from 'playwright-core'; import { apri } from './cattura2.mjs'; import { CHROME } from './motore.mjs';
fs.mkdirSync('cap17', { recursive: true });
const b = await chromium.launch({ executablePath: CHROME, args: ['--lang=it-IT'] }); const p = await apri(b);
const vai = async (sel, top) => { await p.evaluate(([s, t]) => window.scrollBy(0, document.querySelector(s).getBoundingClientRect().top - t), [sel, top]); await p.waitForTimeout(700); };
await p.evaluate(() => window.__mappa && window.__mappa.setView([42.2, 12.4], 5, { animate: false }));
await vai('#mappa', 70); await p.waitForTimeout(1500); await p.screenshot({ path: 'cap17/mappa.jpg', type: 'jpeg', quality: 90 });
await vai('#titolo-elenco', 110); await p.screenshot({ path: 'cap17/elenco.jpg', type: 'jpeg', quality: 90 });
const q = async (s) => { const r = await (await p.$(s)).boundingBox(); return [r.x / 390, r.y / 844, r.width / 390, r.height / 844]; };
fs.writeFileSync('cap17/pos.json', JSON.stringify({ cal: await q('#link-calendario'), goo: await q('#google-calendario') })); console.log(fs.readFileSync('cap17/pos.json', 'utf8')); await b.close();
