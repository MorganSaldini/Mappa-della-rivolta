// Screenshot del sito in versione telefono, dai file del repository (fondo mappa semplificato: le tile OSM non sono raggiungibili da qui)
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
import { chromium } from 'playwright-core'; import { feature } from 'topojson-client'; import { CHROME } from './motore.mjs';
const require = createRequire(import.meta.url); const PUB = path.resolve('../../public');
const paesi = feature(require('world-atlas/countries-50m.json'), require('world-atlas/countries-50m.json').objects.countries);
const tipi = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
const mare = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mOsuHi3HgAGJwJ+5V6CjQAAAABJRU5ErkJggg==', 'base64');
const b = await chromium.launch({ executablePath: CHROME });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await p.route('**/*', async (r) => {
  const u = new URL(r.request().url());
  if (u.pathname.startsWith('/api/mobilitazioni')) return r.fulfill({ contentType: 'application/json', body: fs.readFileSync(PUB + '/dati/eventi.json') });
  if (u.hostname === 'sito.test') {
    const f = path.join(PUB, u.pathname === '/' ? 'index.html' : u.pathname);
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    let body = fs.readFileSync(f);
    if (f.endsWith('app.js')) body = body.toString().replace("mappa = L.map('mappa', { zoomControl: true, scrollWheelZoom: false, minZoom: 4 });", "$&window.__m = mappa;");
    return r.fulfill({ contentType: tipi[path.extname(f)] || 'application/octet-stream', body });
  }
  if (/overlay/.test(u.pathname)) return r.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64') });
  if (/tile|tiles/.test(u.hostname)) return r.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64') });
  return r.abort();
});
await p.goto('https://sito.test/', { waitUntil: 'load' }); await p.waitForTimeout(2500);
await p.locator('#mappa').getByText('Mappa', { exact: false }).last().click().catch(() => {}); await p.waitForTimeout(1200);
await p.evaluate(() => document.querySelectorAll('[class*=sostieni-barra],[class*=banner]').forEach((e) => { if (/caff/.test(e.textContent) && e.offsetHeight < 200) e.remove(); }));
await p.evaluate((g) => { const m = window.__m; if (!m) return; const L = window.L;
  L.geoJSON(g, { style: { color: '#c9c1b3', weight: 1, fillColor: '#f2efe9', fillOpacity: 1 }, interactive: false, pane: 'tilePane' }).addTo(m);
  document.getElementById('mappa').style.background = '#aad3df'; document.querySelectorAll('.leaflet-tile').forEach((t) => t.style.opacity = 0); document.querySelectorAll('.cc-banner,[id*=cookie]').forEach((e) => e.remove()); }, paesi);
await p.waitForTimeout(800);
const [, , SEL, OUT] = process.argv;
if (SEL) { await p.evaluate((s) => { const e = document.querySelector(s); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 80); }, SEL); await p.waitForTimeout(600); }
await p.screenshot({ path: OUT || 'out/sito-telefono.png' });
const y = await p.evaluate(() => { const e = document.getElementById('mappa'); const r = e.getBoundingClientRect(); return [r.top + scrollY, r.height]; });
console.log('mappa a', y); await b.close();
