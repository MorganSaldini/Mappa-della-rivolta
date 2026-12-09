// Vista dall'alto stilizzata del percorso del corteo (geometria indicativa, disegno originale)
const L0 = 12.484, L1 = 12.518, A0 = 41.883, A1 = 41.907, PW = 1700, PH = 1580;
export const P = (lat, lng) => [((lng - L0) / (L1 - L0)) * PW, ((A1 - lat) / (A1 - A0)) * PH];
export const PIANO = { w: PW, h: PH };
export const ROUTE = [
  [41.9027, 12.4963, 'Piazza della Repubblica'], [41.9014, 12.4985, 'Piazza dei Cinquecento'], [41.9005, 12.4992, 'Via Cavour'], [41.8984, 12.4978, 'Via Cavour'],
  [41.8962, 12.4950, 'Via Cavour'], [41.8941, 12.4917, 'Via degli Annibaldi'], [41.8916, 12.4929, 'Via degli Annibaldi'], [41.8901, 12.4938, 'Colosseo'],
  [41.8892, 12.4968, 'Via Labicana'], [41.8883, 12.4998, 'Via Labicana'], [41.8874, 12.5027, 'Via Merulana'], [41.8862, 12.5052, 'Piazza San Giovanni']];
export const GIOV = [[41.9036, 12.5132], [41.9046, 12.5085], [41.9041, 12.5022], [41.9031, 12.4985], [41.9027, 12.4963]];
function rnd(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const lm = {
  colosseo: P(41.8902, 12.4922), oppio: [P(41.8946, 12.4936), P(41.8946, 12.4975), P(41.8918, 12.4990), P(41.8910, 12.4952)],
  termini: P(41.9009, 12.5017), smm: P(41.8976, 12.4985), sgv: P(41.8859, 12.5058), sap: P(41.9036, 12.5132), rep: P(41.9027, 12.4963)};
const inPoly = ([x, y], poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const vicino = ([x, y], [a, b], r) => (x - a) ** 2 + (y - b) ** 2 < r * r;
export function pianoSVG() {
  const R = rnd(42); let s = '';
  // isolati
  for (let gy = -40; gy < PH + 40; gy += 46 + R() * 22) for (let gx = -40; gx < PW + 40; gx += 52 + R() * 30) {
    const w = 34 + R() * 30, h = 30 + R() * 20, c = [gx + w / 2, gy + h / 2];
    if (inPoly(c, lm.oppio) || vicino(c, lm.colosseo, 120) || vicino(c, lm.termini, 140) || vicino(c, lm.sgv, 110) || vicino(c, lm.rep, 70)) continue;
    const g = 215 + Math.floor(R() * 18); s += `<rect x="${gx.toFixed(0)}" y="${gy.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="3" fill="rgb(${g},${g - 6},${g - 14})"/>`; }
  const pt = (a) => a.map((p) => p.map((v) => v.toFixed(0)).join(',')).join(' ');
  s += `<polygon points="${pt(lm.oppio)}" fill="#b9c7a3"/>`;
  s += `<ellipse cx="${lm.colosseo[0]}" cy="${lm.colosseo[1]}" rx="78" ry="62" fill="#d9c7a6" stroke="#8c7a5c" stroke-width="8"/><ellipse cx="${lm.colosseo[0]}" cy="${lm.colosseo[1]}" rx="40" ry="28" fill="#c8b48f"/>`;
  s += `<g transform="rotate(-38 ${lm.termini[0]} ${lm.termini[1]})"><rect x="${lm.termini[0] - 190}" y="${lm.termini[1] - 50}" width="380" height="100" rx="6" fill="#c9c1b3"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${lm.termini[0] - 175}" y="${lm.termini[1] - 40 + i * 14}" width="350" height="5" fill="#a39b8d"/>`).join('')}</g>`;
  s += `<path d="M${lm.rep[0] - 46} ${lm.rep[1]}A46 46 0 0 1 ${lm.rep[0] + 46} ${lm.rep[1]}" fill="none" stroke="#bfb6a6" stroke-width="22"/><circle cx="${lm.rep[0]}" cy="${lm.rep[1]}" r="12" fill="#9fb7c8"/>`;
  s += `<rect x="${lm.smm[0] - 22}" y="${lm.smm[1] - 36}" width="44" height="72" fill="#c8b48f" transform="rotate(-30 ${lm.smm[0]} ${lm.smm[1]})"/>`;
  s += `<rect x="${lm.sgv[0] - 20}" y="${lm.sgv[1] - 50}" width="40" height="100" fill="#c8b48f" transform="rotate(10 ${lm.sgv[0]} ${lm.sgv[1]})"/><rect x="${lm.sgv[0] - 110}" y="${lm.sgv[1] - 40}" width="80" height="80" rx="8" fill="#e9e3d6"/>`;
  s += `<rect x="${lm.sap[0] - 90}" y="${lm.sap[1] - 70}" width="180" height="140" rx="10" fill="#cfd8c0"/>`;
  return s;
}
export const nomi = { colosseo: lm.colosseo, termini: lm.termini, sgv: lm.sgv, sap: lm.sap, rep: lm.rep };
