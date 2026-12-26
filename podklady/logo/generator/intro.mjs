// Data znaku pro intro (src/components/intro/): node podklady/logo/generator/intro.mjs
// Čte schválený public/brand/znak.svg, tvar nemění. Jen vynechá body, které leží na spojnici
// sousedů (odchylka do 0,5 jednotky z 914, při 150 px méně než 0,1 px), aby inline SVG neváželo 10 kB.
// Osa prutu má stejné parametry jako kovaneU() v generator.mjs; při změně loga srovnat i tady.
import { readFileSync, writeFileSync } from 'node:fs';

const koren = new URL('../../../', import.meta.url);
const svg = readFileSync(new URL('public/brand/znak.svg', koren), 'utf8');
const d = svg.match(/<path d="([^"]+)"/)[1];
const viewBox = svg.match(/viewBox="([^"]+)"/)[1];

// Douglas–Peucker
function zjednodus(b, tol) {
  if (b.length < 3) return b;
  const [ax, ay] = b[0], [cx, cy] = b.at(-1);
  const l = Math.hypot(cx - ax, cy - ay);
  let max = 0, kde = 0;
  for (let i = 1; i < b.length - 1; i++) {
    const [x, y] = b[i];
    const v = l ? Math.abs((cx - ax) * (ay - y) - (ax - x) * (cy - ay)) / l : Math.hypot(x - ax, y - ay);
    if (v > max) { max = v; kde = i; }
  }
  if (max <= tol) return [b[0], b.at(-1)];
  return [...zjednodus(b.slice(0, kde + 1), tol).slice(0, -1), ...zjednodus(b.slice(kde), tol)];
}

const [, prut, kulicka] = d.match(/^(M[^Z]+Z)(M.+)$/);
const body = prut.slice(1, -1).split('L').map((p) => p.split(' ').map(Number));
const obrys = `M${zjednodus(body, 0.5).map((p) => p.join(' ')).join('L')}Z${kulicka}`;

// Osa prutu: rovná noha shora, spodní oblouk, levá noha, voluta
const CAP = 700, BAR = 80, R0 = 182, TURNS = 1.25, REND = 30, LX = 420, SPAN = 456, OVER = 7, TAPER = 44;
const RX = LX + SPAN, rb = SPAN / 2, cyb = OVER - BAR / 2 - rb;
const TH = TURNS * 2 * Math.PI, K = (R0 - REND) / TH;
const legTop = -CAP + (R0 - (K * Math.PI) / 2) + (BAR + (TAPER - BAR) * 0.2) / 2;
const voluta = [];
for (let i = 0; i <= 260; i++) {
  const th = (i / 260) * TH, r = R0 - K * th;
  voluta.push([LX - R0 + r * Math.cos(-th), legTop + r * Math.sin(-th)]);
}
const f = (n) => +n.toFixed(1);
// Začátek o 60 nad nohou, aby kulatý konec masky na začátku neukázal tečku
const osa = `M${RX} ${-CAP - 60}V${f(cyb)}A${rb} ${rb} 0 0 1 ${LX} ${f(cyb)}L${zjednodus(voluta, 0.5).map((p) => p.map(f).join(' ')).join('L')}`;

writeFileSync(new URL('src/content/znak-intro.ts', koren), `/**
 * Znak pro intro. Generuje podklady/logo/generator/intro.mjs z public/brand/znak.svg, ručně neupravovat.
 * \`obrys\` je schválený tvar znaku, \`osa\` je střed prutu, po kterém ho maska při intru vytáhne.
 */
export const znakIntro = {
  viewBox: '${viewBox}',
  obrys: '${obrys}',
  osa: '${osa}',
};
`);
console.log('bodů', body.length, '→', zjednodus(body, 0.5).length, '| obrys', obrys.length, 'B | osa', osa.length, 'B');
