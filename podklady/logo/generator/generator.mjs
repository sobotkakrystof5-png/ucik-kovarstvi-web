// Spuštění (mimo repozitář, aby se do projektu netahaly závislosti):
//   mkdir /tmp/logo && cp generator.mjs /tmp/logo && cd /tmp/logo
//   npm i opentype.js @fontsource/albert-sans && node generator.mjs ./vystup
// Parametry tvaru jsou v objektu U (poloměr voluty R0, otáčky TURNS, kulička BALL).
// Logo Kovářství Jiří Učík
// Znak: kované U z jednoho prutu. Pravá noha rovná, levá nahoře stočená do volutky,
// prut se do závitu zužuje a končí kuličkou (podle kaligrafie pana Učíka a jeho volut).
// Nápis: kované U + ČÍK v Albert Sans 400 (písmo webu), stejná tloušťka tahu.
// Jednotky = jednotky písma (verzálka 700, dřík 80), osa y dolů, účaří y = 0.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import opentype from 'opentype.js';

const OUT = process.argv[2];
mkdirSync(OUT, { recursive: true });
const C = { ink: '#1B1613', light: '#EFE4CF', dark: '#15110E', zar: '#E8662A' };
const font = (w, sub) => opentype.parse(readFileSync(new URL(`./node_modules/@fontsource/albert-sans/files/albert-sans-${sub}-${w}-normal.woff`, import.meta.url)).buffer);
const F = { 400: { lat: font(400, 'latin'), ext: font(400, 'latin-ext') }, 500: { lat: font(500, 'latin'), ext: font(500, 'latin-ext') } };
const pick = (w, ch) => (ch.charCodeAt(0) < 0x100 ? F[w].lat : F[w].ext);

// ---------- KOVANÉ U ----------
const CAP = 700, BAR = 80;
const U = { R0: 182, TURNS: 1.25, REND: 30, LX: 420, SPAN: 456, OVER: 7, TAPER_END: 44, BALL: 44 };
function kovaneU() {
  const { R0, LX, SPAN, OVER } = U;
  const RX = LX + SPAN, rb = SPAN / 2, cxb = LX + rb;
  const cyb = OVER - BAR / 2 - rb;                 // střed spodního oblouku
  const TH = U.TURNS * 2 * Math.PI, K = (R0 - U.REND) / TH;
  const rTop = R0 - K * Math.PI / 2;                // poloměr voluty v nejvyšším bodě
  const legTop = -CAP + rTop + (BAR + (U.TAPER_END - BAR) * 0.2) / 2;  // horní hrana voluty = verzálka
  const scx = LX - R0, scy = legTop;                // střed voluty
  const pts = [];
  for (let i = 0; i <= 12; i++) pts.push([RX, -CAP + (cyb + CAP) * i / 12, BAR]);
  for (let i = 1; i <= 90; i++) { const t = Math.PI * i / 90; pts.push([cxb + rb * Math.cos(t), cyb + rb * Math.sin(t), BAR]); }
  for (let i = 1; i <= 12; i++) pts.push([LX, cyb - (cyb - legTop) * i / 12, BAR]);
  const M = 260;                                    // archimédovská spirála, 1¼ otáčky
  for (let i = 1; i <= M; i++) {
    const f = i / M, th = f * TH, a = -th, r = R0 - K * th;
    pts.push([scx + r * Math.cos(a), scy + r * Math.sin(a), BAR + (U.TAPER_END - BAR) * f]);
  }
  // obrys: posun osy po normále na obě strany
  const L = [], Rr = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    L.push([p[0] - dy * p[2] / 2, p[1] + dx * p[2] / 2]); Rr.push([p[0] + dy * p[2] / 2, p[1] - dx * p[2] / 2]);
  });
  const ring = [...L, ...Rr.reverse()].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`);
  const end = pts[pts.length - 1];
  const d = `M${ring.join('L')}Z` +
    `M${(end[0] - U.BALL).toFixed(1)} ${end[1].toFixed(1)}a${U.BALL} ${U.BALL} 0 1 0 ${2 * U.BALL} 0a${U.BALL} ${U.BALL} 0 1 0 ${-2 * U.BALL} 0Z`;
  const xs = L.concat(Rr).map((p) => p[0]);
  return { d, x0: Math.min(...xs), x1: RX + BAR / 2, y0: -CAP, y1: OVER, adv: RX + BAR / 2 };
}
const KU = kovaneU();

// ---------- text na křivky ----------
function textPath(str, w, size, x0, yBase, tracking = 0) {
  let x = x0, d = '', prev = null;
  for (const ch of str) {
    const f = pick(w, ch), g = f.charToGlyph(ch), s = size / f.unitsPerEm;
    if (prev && prev.f === f) x += f.getKerningValue(prev.g, g) * s;
    d += g.getPath(x, yBase, size).toPathData(1);
    x += g.advanceWidth * s + tracking;
    prev = { f, g };
  }
  return { d, w: x - x0 - tracking };
}

const svg = (vb, inner, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}"><title>${label}</title>${inner}</svg>\n`;
const vb = (x0, y0, x1, y1, p) => `${(x0 - p).toFixed(0)} ${(y0 - p).toFixed(0)} ${(x1 - x0 + 2 * p).toFixed(0)} ${(y1 - y0 + 2 * p).toFixed(0)}`;

// ---------- SESTAVY ----------
function znak(fg) {
  const w = KU.x1 - KU.x0, h = KU.y1 - KU.y0, s = Math.max(w, h), cx = (KU.x0 + KU.x1) / 2, cy = (KU.y0 + KU.y1) / 2;
  return svg(vb(cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2, 40), `<path d="${KU.d}" fill="${fg}"/>`, 'Kovářství Jiří Učík');
}

const TR = 56;                         // prostrkání ČÍK
function nazev(fg) {                   // U + ČÍK
  const t = textPath('ČÍK', 400, 1000, KU.adv + 70, 0, TR);
  return { el: `<path d="${KU.d}" fill="${fg}"/><path d="${t.d}" fill="${fg}"/>`, x0: KU.x0, x1: KU.adv + 70 + t.w, cStart: KU.adv + 70 };
}

function vodorovne(fg) {
  const n = nazev(fg);
  // JIŘÍ i obor: stejné písmo, velikost i prostrkání (0,14 em); velikost dorovná obor na šířku ČÍK
  const sub = 'UMĚLECKÉ KOVÁŘSTVÍ', TRK = 0.14;
  const w1 = textPath(sub, 500, 1, 0, 0, TRK).w;
  const small = (n.x1 - n.cStart - 6) / w1;
  const jiri = textPath('JIŘÍ', 500, small, n.cStart + 6, -CAP - 300, TRK * small);
  const pod = textPath(sub, 500, small, n.cStart + 6, 300, TRK * small);
  const inner = `${n.el}<path d="${jiri.d}" fill="${fg}"/><path d="${pod.d}" fill="${fg}"/>`;
  return svg(vb(n.x0, -CAP - 300 - 115, n.x1, 300, 40), inner, 'Jiří Učík, umělecké kovářství');
}

function jenNazev(fg) {
  const n = nazev(fg);
  return svg(vb(n.x0, -CAP - 190, n.x1, 10, 30), n.el, 'Učík');
}

function naVysku(fg) {
  // znak nahoře, pod ním JIŘÍ UČÍK a obor, vše na střed
  const s1 = textPath('JIŘÍ UČÍK', 500, 330, 0, 0, 70);
  const s2 = textPath('UMĚLECKÉ KOVÁŘSTVÍ', 500, 150, 0, 0, 0);
  const W = Math.max(s1.w, KU.x1 - KU.x0);
  const tr2 = (s1.w - s2.w) / ('UMĚLECKÉ KOVÁŘSTVÍ'.length - 1);
  const markX = (W - (KU.x1 - KU.x0)) / 2 - KU.x0;
  const y1 = 400, y2 = 640;
  const a = textPath('JIŘÍ UČÍK', 500, 330, (W - s1.w) / 2, y1, 70);
  const b = textPath('UMĚLECKÉ KOVÁŘSTVÍ', 500, 150, (W - s1.w) / 2, y2, tr2);
  const inner = `<g transform="translate(${markX.toFixed(1)} 0)"><path d="${KU.d}" fill="${fg}"/></g><path d="${a.d}" fill="${fg}"/><path d="${b.d}" fill="${fg}"/>`;
  return svg(vb(0, -CAP - 230, W, y2, 60), inner, 'Jiří Učík, umělecké kovářství');
}

function favicon() {
  const w = KU.x1 - KU.x0, h = KU.y1 - KU.y0, s = Math.max(w, h) * 1.36, cx = (KU.x0 + KU.x1) / 2, cy = (KU.y0 + KU.y1) / 2;
  const x = cx - s / 2, y = cy - s / 2;
  return svg(`${x.toFixed(0)} ${y.toFixed(0)} ${s.toFixed(0)} ${s.toFixed(0)}`,
    `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${s.toFixed(0)}" height="${s.toFixed(0)}" rx="${(s * 0.2).toFixed(0)}" fill="${C.dark}"/><path d="${KU.d}" fill="${C.light}"/>`, 'Kovářství Jiří Učík');
}

const files = {
  'ucik-znak.svg': znak(C.ink),
  'ucik-znak-svetly.svg': znak(C.light),
  'ucik-logo.svg': vodorovne(C.ink),
  'ucik-logo-svetle.svg': vodorovne(C.light),
  'ucik-logo-na-vysku.svg': naVysku(C.ink),
  'ucik-logo-na-vysku-svetle.svg': naVysku(C.light),
  'ucik-nazev.svg': jenNazev(C.ink),
  'ucik-favicon.svg': favicon(),
};
for (const [n, s] of Object.entries(files)) writeFileSync(`${OUT}/${n}`, s);
console.log(Object.keys(files).join(' '));
