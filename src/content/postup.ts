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

// Skutečné fotky klienta ze stávajícího webu (fotky-realizaci.ts, 2026-12-19): nákresy, vzorky,
// restaurování v dílně a hotová brána. Záběry pana Učíka při práci dodá klient.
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
    dilna: foto(1, 'dilna', 'vzorek kované výplně', 'Vzorek kované výplně z dílny', `${N}vzorek-kovane-vyplne.jpg`),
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
    dilna: foto(2, 'dilna', 'ruční nákres mříže se zámkem', 'Ruční nákres kované mříže se zámkem', `${N}rucni-nakres-mrize-se-zamkem.jpg`),
  },
  {
    cislo: 3,
    nazev: 'Kování',
    kratce: 'Kovám ve výhni a na kovadlině tak, jak se to dělalo vždycky.',
    text: [
      'Kovám tradičně, ve výhni a na kovadlině. Navazuji na klasickou kovařinu, a kde to práci pomůže, použiji i nové technologie a postupy.',
    ],
    nakres: foto(3, 'nakres', 'ruční nákres pantu s ornamentem', 'Ruční nákres kovaného pantu s ornamentem', `${N}rucni-nakres-pantu.jpg`),
    dilna: foto(3, 'dilna', 'restaurování kostelního kříže v dílně', 'Kostelní kříž při restaurování v dílně', `${N}restaurovani-kostelniho-krize-2.jpg`),
  },
  {
    cislo: 4,
    nazev: 'Povrchová úprava',
    kratce: 'Úprava se liší podle toho, jestli bude výrobek venku, nebo v domě.',
    text: [
      'Hotový kus dostane povrchovou úpravu podle místa, kam půjde. Venku musí odolat počasí, kdežto v interiéru rozhoduje spíš vzhled.',
      'Železo můžu nechat zinkovat žárově i galvanicky. Barvu si vyberete podle vzorníku.',
    ],
    nakres: foto(4, 'nakres', 'ruční nákres mříže s ornamentem', 'Ruční nákres kované mříže s ornamentem', `${N}rucni-nakres-mrize-s-ornamentem.jpg`),
    dilna: foto(4, 'dilna', 'vzorek kované výplně s barevnou úpravou', 'Vzorek kované výplně s barevnou povrchovou úpravou', `${N}vzorek-kovane-vyplne-10.jpg`),
  },
  {
    cislo: 5,
    nazev: 'Doprava a montáž',
    kratce: 'Hotový výrobek Vám přivezu a namontuji.',
    text: [
      'Výrobek Vám přivezu a namontuji, takže nemusíte shánět dopravu ani nikoho dalšího na montáž. Na hotovou práci dávám záruku.',
    ],
    nakres: foto(5, 'nakres', 'ruční nákres mříže, detail', 'Detail ručního nákresu kované mříže', `${N}rucni-nakres-mrize-detail-2.jpg`),
    dilna: foto(5, 'dilna', 'namontovaná posuvná brána u domu', 'Namontovaná posuvná kovaná brána u rodinného domu', '/foto/realizace/brany-a-ploty/posuvna-kovana-brana.jpg'),
  },
];
