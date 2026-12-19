/** Hlavní menu (brief §3). Výrobky jsou jedna stránka, bez rozbalování (od 2026-12-19). */
export type NavPolozka = { href: string; nazev: string };

export const vyrobkyHref = '/vyrobky';

export const hlavniMenu: NavPolozka[] = [
  { href: vyrobkyHref, nazev: 'Výrobky' },
  { href: '/realizace', nazev: 'Realizace' },
  { href: '/o-mne', nazev: 'O mně' },
  { href: '/kontakt', nazev: 'Kontakt' },
];
