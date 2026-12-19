/**
 * Geometrie skládačky příběhu (O mně): pět dílků na desce 2 × 3 políčka.
 * Spodní dílek (Dílna) je široký přes oba sloupce, takže dílků je přesně tolik jako kapitol.
 *
 * Všechno se počítá v jednotkách políček (deska x 0–2, y 0–3) a na serveru.
 * Tvar zámku je souměrný, takže dva sousední dílky dostanou na společné hraně
 * přesně stejnou křivku, jen ji projdou opačným směrem (žádná mezera ani překryv).
 */

export const SLOUPCE = 2;
export const RADKY = 3;
/** O kolik políčka přesahuje prvek dílku na každé straně (místo pro výstupek zámku). */
const OKRAJ = 0.25;

type Bod = [number, number];

/** Výstupek zámku na hraně délky 1: [podél hrany, vyboulení]. Souměrný kolem 0,5. */
const ZAMEK: Bod[][] = [
  [[0.36, 0], [0.42, 0], [0.43, 0.04], [0.4, 0.09]],
  [[0.4, 0.09], [0.36, 0.16], [0.42, 0.22], [0.5, 0.22]],
  [[0.5, 0.22], [0.58, 0.22], [0.64, 0.16], [0.6, 0.09]],
  [[0.6, 0.09], [0.57, 0.04], [0.58, 0], [0.64, 0]],
];

/**
 * Směr výstupku na vnitřních hranách desky: +1 dolů / doprava, −1 nahoru / doleva.
 * Svislé hrany: klíč `x,y` = hrana na x mezi řádky y a y+1. Vodorovné: `y,x`.
 */
const SVISLE: Record<string, 1 | -1> = { '1,0': 1, '1,1': -1 };
const VODOROVNE: Record<string, 1 | -1> = { '1,0': 1, '1,1': -1, '2,0': -1, '2,1': 1 };

export type Dilek = {
  /** Levý horní roh a rozměr v políčkách. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Kde dílek leží na ponku, než ho příběh přenese na místo (levý horní roh, políčka). */
  ponk: Bod;
  /** Natočení na ponku ve stupních: kolem svislé osy obrazu, rubem nahoru (180), náklon při zvedání. */
  rz: number;
  ry: number;
  rx: number;
};

/**
 * Pořadí = pořadí kapitol: začátky, řemeslo, nákresy, zakázka, dílna.
 * Na ponku leží dílky těsně kolem desky (přesah nanejvýš ~0,85 políčka), aby zůstaly
 * uvnitř tmavého panelu scény a nelétaly až k okrajům stránky (pokyn uživatele 2026-12-19).
 */
export const DILKY: Dilek[] = [
  { x: 0, y: 0, w: 1, h: 1, ponk: [-0.8, 2.25], rz: 24, ry: 180, rx: 22 },
  { x: 1, y: 0, w: 1, h: 1, ponk: [1.8, 1.95], rz: -37, ry: 0, rx: -18 },
  { x: 0, y: 1, w: 1, h: 1, ponk: [1.75, -0.3], rz: 58, ry: 180, rx: 16 },
  { x: 1, y: 1, w: 1, h: 1, ponk: [-0.85, 0.15], rz: -19, ry: 0, rx: -20 },
  { x: 0, y: 2, w: 2, h: 1, ponk: [-0.25, 2.62], rz: 7, ry: 0, rx: 12 },
];

const f = (n: number) => Number(n.toFixed(4));

/**
 * Obrys dílku v souřadnicích desky (políčka), po směru hodinových ručiček.
 * Vrací seznam segmentů: čára (L) nebo kubická křivka (C).
 */
function obrys(d: Dilek): { start: Bod; seg: Array<['L', Bod] | ['C', Bod, Bod, Bod]> } {
  const seg: Array<['L', Bod] | ['C', Bod, Bod, Bod]> = [];

  // Jedna hrana délky 1 z A do B; `vyboul` je jednotkový vektor výstupku v souřadnicích desky, nebo null.
  const hrana = (a: Bod, b: Bod, vyboul: Bod | null) => {
    if (!vyboul) {
      seg.push(['L', b]);
      return;
    }
    const bod = ([t, v]: Bod): Bod => [
      a[0] + t * (b[0] - a[0]) + v * vyboul[0],
      a[1] + t * (b[1] - a[1]) + v * vyboul[1],
    ];
    const prvni = ZAMEK[0];
    if (!prvni) return;
    seg.push(['L', bod(prvni[0] as Bod)]);
    for (const [, c1, c2, k] of ZAMEK) seg.push(['C', bod(c1 as Bod), bod(c2 as Bod), bod(k as Bod)]);
    seg.push(['L', b]);
  };

  const vodorovna = (y: number, x: number): Bod | null => {
    if (y === 0 || y === RADKY) return null;
    const s = VODOROVNE[`${y},${x}`];
    return s ? [0, s] : null;
  };
  const svisla = (x: number, y: number): Bod | null => {
    if (x === 0 || x === SLOUPCE) return null;
    const s = SVISLE[`${x},${y}`];
    return s ? [s, 0] : null;
  };

  const { x, y, w, h } = d;
  // Horní hrana zleva doprava
  for (let i = 0; i < w; i++) hrana([x + i, y], [x + i + 1, y], vodorovna(y, x + i));
  // Pravá shora dolů
  for (let j = 0; j < h; j++) hrana([x + w, y + j], [x + w, y + j + 1], svisla(x + w, y + j));
  // Spodní zprava doleva
  for (let i = w - 1; i >= 0; i--) hrana([x + i + 1, y + h], [x + i, y + h], vodorovna(y + h, x + i));
  // Levá zdola nahoru
  for (let j = h - 1; j >= 0; j--) hrana([x, y + j + 1], [x, y + j], svisla(x, y + j));

  return { start: [x, y], seg };
}

const naCestu = (start: Bod, seg: ReturnType<typeof obrys>['seg'], prevod: (b: Bod) => Bod) => {
  const p = (b: Bod) => prevod(b).map(f).join(' ');
  let d = `M${p(start)}`;
  for (const s of seg) d += s[0] === 'L' ? ` L${p(s[1])}` : ` C${p(s[1])} ${p(s[2])} ${p(s[3])}`;
  return `${d} Z`;
};

/** Cesta pro `<clipPath clipPathUnits="objectBoundingBox">`: 0–1 v rámci prvku dílku i s okrajem. */
export function cestaOrezu(d: Dilek) {
  const { start, seg } = obrys(d);
  const sirka = d.w + 2 * OKRAJ;
  const vyska = d.h + 2 * OKRAJ;
  return naCestu(start, seg, ([bx, by]) => [(bx - d.x + OKRAJ) / sirka, (by - d.y + OKRAJ) / vyska]);
}

/** Cesta obrysu na desce (viewBox 0 0 2 3): prázdná místa, kam dílky zapadnou. */
export function cestaNaDesce(d: Dilek) {
  const { start, seg } = obrys(d);
  return naCestu(start, seg, (b) => b);
}

const pct = (n: number) => `${f(n * 100)}%`;

/**
 * Inline CSS proměnné dílku: poloha na desce, poloha a výřez fotky uvnitř, start na ponku.
 * Posuny `--dx`/`--dy` jsou v % vlastní velikosti prvku (translate), takže sedí na každé šířce.
 */
export function stylDilku(d: Dilek, i: number): Record<string, string | number> {
  const sirka = d.w + 2 * OKRAJ;
  const vyska = d.h + 2 * OKRAJ;
  return {
    '--i': i,
    '--l': pct((d.x - OKRAJ) / SLOUPCE),
    '--t': pct((d.y - OKRAJ) / RADKY),
    '--w': pct(sirka / SLOUPCE),
    '--h': pct(vyska / RADKY),
    '--fl': pct(-(d.x - OKRAJ) / sirka),
    '--ft': pct(-(d.y - OKRAJ) / vyska),
    '--fw': pct(SLOUPCE / sirka),
    '--fh': pct(RADKY / vyska),
    '--dx': pct((d.ponk[0] - d.x) / sirka),
    '--dy': pct((d.ponk[1] - d.y) / vyska),
    '--rz': `${d.rz}deg`,
    '--ry': `${d.ry}deg`,
    '--rx': `${d.rx}deg`,
  };
}
