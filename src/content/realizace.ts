/**
 * Realizace: jediný zdroj pro galerii, boxy na stránce Výrobky i Úvod
 * (web-project-brief.md §5).
 *
 * Od 2026-12-19 skutečné fotky ze stávajícího webu klienta (fotky-realizaci.ts).
 * Jen část „Z dílny“ zůstává ukázková (`ukazka: true`, `src: null`): fotky dílny
 * na starém webu nejsou, dodá je klient. `misto` a `rok` se nikdy nedoplňují odhadem.
 */
import { fotkyRealizaci } from './fotky-realizaci';
import { kontakt } from './kontakt';
import type { Pomer } from './typy';

export type CastGalerie =
  | 'brany-a-ploty'
  | 'mrize-dvere-kovani'
  | 'zabradli-a-balkony'
  | 'krby'
  | 'nabytek-a-interier'
  | 'zakazky-na-prani'
  | 'z-dilny';

export type Realizace = {
  id: string;
  nazev: string;
  cast: CastGalerie;
  /** Slug kategorie ve skupině (u skupin s kategoriemi). */
  kategorie?: string;
  vzor?: string;
  misto?: string;
  rok?: number;
  alt: string;
  src: string | null;
  pomer: Pomer;
  /** Ukázková položka bez skutečné realizace za sebou. */
  ukazka: boolean;
  /** Patří do výběru na Úvodu. */
  vybrana?: boolean;
  /** Věta pana Učíka k zakázce (osobní směr webu), ukáže se v lightboxu. Jen skutečná slova. */
  slovo?: string;
};

export type CastInfo = {
  slug: CastGalerie;
  nazev: string;
  /** Co v části najdete (brief §5). */
  obsah: string;
  seo: { title: string; description: string };
};

// PRACOVNÍ slugy a SEO, viz poznámka v vyrobky.ts
export const casti: CastInfo[] = [
  {
    slug: 'brany-a-ploty',
    nazev: 'Brány a ploty',
    obsah: 'Najdete tu vrata, brány, branky a ploty, včetně pojmenovaných vzorů.',
    seo: {
      title: 'Realizace: kované brány a ploty',
      description:
        'Fotky kovaných bran, vrat, branek a plotů z dílny Jiřího Učíka. Vzory Fort, Civitas, Villa, Bodce a další. Chcete podobnou? Zavolejte 603 582 254.',
    },
  },
  {
    slug: 'mrize-dvere-kovani',
    nazev: 'Mříže, dveře a kování',
    obsah: 'Najdete tu okenní a vstupní mříže, dveře, kliky, klepadla a panty.',
    seo: {
      title: 'Realizace: kované mříže, dveře a kování',
      description:
        'Fotky kovaných okenních a vstupních mříží, dveří, klik, klepadel a pantů. Kovářství Jiří Učík, Žitenice u Litoměřic. Tel. 603 582 254.',
    },
  },
  {
    slug: 'zabradli-a-balkony',
    nazev: 'Zábradlí a balkony',
    obsah: 'Najdete tu schodišťová zábradlí, balkony a balkónky.',
    seo: {
      title: 'Realizace: kované zábradlí a balkony',
      description:
        'Fotky kovaných schodišťových zábradlí, balkonů a balkónků z dílny Jiřího Učíka u Litoměřic. Chcete podobné? Zavolejte 603 582 254.',
    },
  },
  {
    slug: 'krby',
    nazev: 'Krby',
    obsah: 'Najdete tu dýmníky, rošty a krbové nářadí.',
    seo: {
      title: 'Realizace: dýmníky, rošty a krbové nářadí',
      description:
        'Fotky kovaných dýmníků, krbových roštů a souprav krbového nářadí. Kovářství Jiří Učík, Žitenice u Litoměřic. Tel. 603 582 254.',
    },
  },
  {
    slug: 'nabytek-a-interier',
    nazev: 'Nábytek a interiér',
    obsah: 'Najdete tu postele, stoly, židle, police, svícny, zrcadla, plastiky a stojany na víno.',
    seo: {
      title: 'Realizace: kovaný nábytek a interiér',
      description:
        'Fotky kovaných postelí, stolů, židlí, polic, svícnů, zrcadel, plastik a stojanů na víno. Kovářství Jiří Učík u Litoměřic. Tel. 603 582 254.',
    },
  },
  {
    slug: 'zakazky-na-prani',
    nazev: 'Zakázky na přání',
    obsah: 'Najdete tu vývěsní štíty, kostelní kříže a renovace, meče, zahradní prvky a zvonky.',
    seo: {
      title: 'Realizace: kovářské zakázky na přání',
      description:
        'Vývěsní štíty, kostelní kříže a jejich renovace, meče, zahradní prvky a zvonky z dílny Jiřího Učíka. Máte nápad? Zavolejte 603 582 254.',
    },
  },
  {
    slug: 'z-dilny',
    nazev: 'Z dílny',
    obsah: 'Najdete tu výheň, práci u kovadliny, rozpracované kusy a nákresy.',
    seo: {
      title: 'Z kovářské dílny v Žitenicích',
      description:
        'Výheň, práce u kovadliny, rozpracované kusy a ruční nákresy. Nahlédněte do kovářské dílny Jiřího Učíka v Žitenicích u Litoměřic.',
    },
  },
];

/** Střídání poměrů u ukázkových položek bez fotky (část „Z dílny“). */
const POMERY: Pomer[] = ['3:2', '4:5', '1:1', '3:2', '4:5', '3:2', '1:1', '4:5', '3:2'];

// Z dílny: místa pro fotky, které na starém webu nejsou (výheň, práce u kovadliny…)
const zDilny = [
  'Výheň',
  'Práce u kovadliny',
  'Rozpracovaný kus',
  'Ruční nákres na ponku',
  'Rozžhavené železo',
  'Nářadí v dílně',
  'Kování voluty',
  'Dílna v Žitenicích',
  'Hotový kus před povrchovou úpravou',
];

const cislo = (i: number) => String(i + 1).padStart(2, '0');

export const realizace: Realizace[] = [
  ...casti
    .filter((c) => c.slug !== 'z-dilny')
    .flatMap((c) =>
      fotkyRealizaci
        .filter((f) => f.cast === c.slug)
        .map((f, i): Realizace => ({
          id: `realizace-${c.slug}-${cislo(i)}`,
          nazev: f.nazev,
          cast: f.cast,
          kategorie: f.kategorie,
          vzor: f.vzor,
          misto: f.misto,
          alt: `${f.nazev}${f.misto ? `, ${f.misto}` : ''}, Kovářství Jiří Učík`,
          src: f.src,
          pomer: f.pomer,
          ukazka: false,
          vybrana: f.vybrana,
          slovo: f.slovo,
        })),
    ),
  ...zDilny.map(
    (nazev, i): Realizace => ({
      id: `realizace-z-dilny-${cislo(i)}`,
      nazev,
      cast: 'z-dilny',
      alt: `${nazev}, Kovářství Jiří Učík`,
      src: null,
      pomer: POMERY[i % POMERY.length]!,
      ukazka: true,
    }),
  ),
];

export const castHref = (c: CastGalerie) => `/realizace/${c}`;
export const najdiCast = (slug: string) => casti.find((c) => c.slug === slug);
export const realizaceCasti = (c: CastGalerie) => realizace.filter((r) => r.cast === c);
export const realizaceKategorie = (c: CastGalerie, kategorie: string) =>
  realizace.filter((r) => r.cast === c && r.kategorie === kategorie);
export const vybraneRealizace = () => realizace.filter((r) => r.vybrana);

/** Popisek fotky: co to je, místo a rok jen když je klient dodal (brief §5). */
export const popisek = (r: Realizace) => [r.nazev, r.misto, r.rok].filter(Boolean).join(', ');

/** Převod pro klientskou galerii: jen serializovatelná pole a odkaz pro „Chci podobné“. */
export const doGalerie = (r: Realizace) => ({
  id: r.id,
  nazev: r.nazev,
  vzor: r.vzor,
  popisek: popisek(r),
  alt: r.alt,
  src: r.src,
  pomer: r.pomer,
  slovo: r.slovo,
  odkaz: `${kontakt.web}${castHref(r.cast)}#${r.id}`,
});
