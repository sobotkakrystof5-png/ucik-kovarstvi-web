/**
 * Reference zákazníků na Úvodu.
 *
 * ZATÍM PRÁZDNÉ. Klient žádné reference nedodal a nikdy se nevymýšlejí (CLAUDE.md §3,
 * anti-ai-slop-web pravidlo 11, brief §8). Dokud je `text` null, stránka ukáže
 * viditelné místo [DOPLNÍ KLIENT: …], stejně jako PhotoSlot u fotek.
 *
 * Co je potřeba od klienta ke každé referenci: doslovná slova zákazníka (se souhlasem),
 * jméno nebo iniciály, obec, o jakou zakázku šlo. Volitelně odkaz na realizaci v galerii.
 * Hvězdičky ani AggregateRating se nepoužívají, dokud nejsou skutečné recenze (seo.ts TODO).
 */
import type { CastGalerie } from './realizace';

export type Reference = {
  id: string;
  /** Doslovná slova zákazníka. */
  text: string | null;
  /** Jméno nebo iniciály, jak zákazník souhlasí. */
  jmeno: string | null;
  obec: string | null;
  /** Co se pro zákazníka dělalo, např. „kovaná brána a plot“. */
  zakazka: string | null;
  /** Část galerie, kde je realizace vidět. */
  cast?: CastGalerie;
};

export const reference: Reference[] = [
  { id: 'reference-01', text: null, jmeno: null, obec: null, zakazka: null },
  { id: 'reference-02', text: null, jmeno: null, obec: null, zakazka: null },
  { id: 'reference-03', text: null, jmeno: null, obec: null, zakazka: null },
];
