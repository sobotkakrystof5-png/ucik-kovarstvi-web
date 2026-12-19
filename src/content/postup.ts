/**
 * Jak pracuji: pět kroků (web-project-brief.md §4).
 * Ke každému kroku ruční nákres a fotka z dílny (zatím placeholdery).
 * Samostatná stránka /jak-pracuji zrušena 2026-12-19, nákresy i fotky jsou v sekci na Úvodu.
 * Konkrétní postupy, které brief neuvádí, jsou [DOPLNÍ KLIENT].
 */
import type { Foto } from './typy';

export type Krok = {
  cislo: number;
  nazev: string;
  /** Krátká verze pro Úvod. */
  kratce: string;
  /** Delší verze, zobrazuje se v sekci Jak pracuji na Úvodu. */
  text: string[];
  /** Chybějící údaj od klienta, zobrazí se jako [DOPLNÍ KLIENT: …]. */
  doplni?: string;
  nakres: Foto;
  dilna: Foto;
};

const foto = (cislo: number, druh: 'nakres' | 'dilna', popis: string, alt: string, src: string | null = null): Foto => ({
  id: `postup-${druh}-0${cislo}`,
  popis,
  alt,
  src,
});

// Skutečné ruční nákresy klienta ze stávajícího webu (fotky-realizaci.ts, 2026-12-19).
const N = '/foto/realizace/zakazky-na-prani/';

export const kroky: Krok[] = [
  {
    cislo: 1,
    nazev: 'Nápad',
    kratce: 'Zavoláte mi nebo pošlete fotku místa a řeknete, co si představujete.',
    text: [
      'Všechno začíná tím, co potřebujete. Zavoláte mi, nebo pošlete fotku místa, kam má výrobek přijít, a řeknete, co si představujete.',
      'Stačí to říct i přibližně, zbytek spolu dořešíme.',
    ],
    nakres: foto(1, 'nakres', 'ruční nákres klepadla', 'Ruční nákres kovaného klepadla', `${N}rucni-nakres-klepadla.jpg`),
    dilna: foto(1, 'dilna', 'fotka místa od zákazníka nebo rozhovor nad nákresem', 'Rozhovor nad návrhem v dílně'),
  },
  {
    cislo: 2,
    nazev: 'Návrh a nákres',
    kratce: 'Vyjdu z Vašeho návrhu, nebo Vám ho nakreslím sám.',
    text: [
      'Když máte vlastní návrh, vyjdu z něj. Když ne, nakreslím Vám ho já.',
      'Ruční nákres ukáže, jak bude výrobek vypadat, ještě než rozpálím výheň, takže případné úpravy se dělají na papíře a ne na hotovém železe.',
      'Zaměření i návrh máte zdarma. Cena se pak odvíjí od toho, kolik je na výrobku práce a jak je náročný, kolik spotřebuje materiálu a jak daleko ho vezu.',
    ],
    nakres: foto(2, 'nakres', 'ruční nákres mříží', 'Ruční nákres kovaných mříží', `${N}rucni-nakres-mrizi.jpg`),
    dilna: foto(2, 'dilna', 'kreslení návrhu na ponku v dílně', 'Kreslení návrhu v dílně'),
  },
  {
    cislo: 3,
    nazev: 'Kování',
    kratce: 'Kovám ve výhni a na kovadlině tak, jak se to dělalo vždycky.',
    text: [
      'Kovám tradičně, ve výhni a na kovadlině. Navazuji na klasickou kovařinu, a kde to práci pomůže, použiji i nové technologie a postupy.',
    ],
    nakres: foto(3, 'nakres', 'ruční nákres pantu s ornamentem', 'Ruční nákres kovaného pantu s ornamentem', `${N}rucni-nakres-pantu.jpg`),
    dilna: foto(3, 'dilna', 'rozžhavené železo na kovadlině pod kladivem', 'Kování rozžhaveného železa na kovadlině'),
  },
  {
    cislo: 4,
    nazev: 'Povrchová úprava',
    kratce: 'Úprava se liší podle toho, jestli bude výrobek venku, nebo v domě.',
    text: [
      'Hotový kus dostane povrchovou úpravu podle místa, kam půjde. Venku musí odolat počasí, kdežto v interiéru rozhoduje spíš vzhled.',
      'Železo můžu nechat zinkovat žárově i galvanicky. Barvu si vyberete podle vzorníku.',
    ],
    nakres: foto(4, 'nakres', 'nákres s poznámkou o povrchové úpravě', 'Nákres s poznámkou o povrchové úpravě'),
    dilna: foto(4, 'dilna', 'výrobek během povrchové úpravy', 'Povrchová úprava kovaného výrobku'),
  },
  {
    cislo: 5,
    nazev: 'Doprava a montáž',
    kratce: 'Hotový výrobek Vám přivezu a namontuji.',
    text: [
      'Výrobek Vám přivezu a namontuji, takže nemusíte shánět dopravu ani nikoho dalšího na montáž. Na hotovou práci dávám záruku.',
    ],
    nakres: foto(5, 'nakres', 'montážní nákres nebo osazení na místě', 'Montážní nákres'),
    dilna: foto(5, 'dilna', 'montáž hotové brány nebo zábradlí u zákazníka', 'Montáž kovaného výrobku u zákazníka'),
  },
];
