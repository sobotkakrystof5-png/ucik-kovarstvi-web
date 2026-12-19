/**
 * Výrobky: jedna stránka /vyrobky se 6 skupinami a 16 boxy (od 2026-12-19,
 * rozhodnutí uživatele místo samostatných stránek skupin a kategorií).
 *
 * Skupina = sekce s nadpisem a kotvou (/vyrobky#slug). Box = kategorie; skupina
 * bez kategorií je sama jedním boxem. Klik na box otevře lightbox s fotkami.
 * Názvy a slugy (kotvy) jsou PRACOVNÍ, ověří je keyword research (fáze 0).
 * Texty jen z faktů v brief §1, nic nedoplňovat.
 */
import type { GalerieFoto } from '@/components/galerie/Lightbox';
import { kontakt } from './kontakt';
import { doGalerie, realizaceCasti, realizaceKategorie, type CastGalerie } from './realizace';
import type { Foto } from './typy';

export type Vzor = {
  nazev: string;
  druh: 'brána' | 'branka';
  foto: Foto;
};

export type Kategorie = {
  slug: string;
  nazev: string;
  /** Jedna věta do boxu. */
  kratce: string;
  /** Fotka boxu, v lightboxu je první. */
  hero: Foto;
};

export type Skupina = {
  slug: string;
  nazev: string;
  /** Jedna věta (box u skupiny bez kategorií). */
  kratce: string;
  /** Úvod sekce. */
  text: string[];
  /** Fotka boxu, jen u skupiny bez kategorií. */
  hero?: Foto;
  /** Prázdné pole = skupina je sama jedním boxem. */
  kategorie: Kategorie[];
  /** Pojmenované vzory u skupiny bez kategorií, jdou do lightboxu. */
  vzory?: Vzor[];
};

const hero = (id: string, popis: string, alt: string): Foto => ({ id, popis, alt, src: null });

const vzor = (nazev: string, druh: Vzor['druh'], n: number): Vzor => ({
  nazev,
  druh,
  foto: {
    id: `brany-vzory-${String(n).padStart(2, '0')}`,
    popis: `${druh} ${nazev}`,
    alt: `Kovaná ${druh} ${nazev} od Kovářství Jiří Učík`,
    src: null,
  },
});

// Vzory podle brief §4: brány a branky ze stávající galerie
const vzoryBran: Vzor[] = [
  'Civitas',
  'Fort',
  'Decent',
  'Villa',
  'Ornament',
  'Stébla',
  'Renesance',
  'Luční zvonce',
  'Ancient',
].map((n, i) => vzor(n, 'brána', i + 1));
const vzoryBranek: Vzor[] = ['Bodce', 'Český lev'].map((n, i) => vzor(n, 'branka', i + 10));

export const skupiny: Skupina[] = [
  {
    slug: 'brany-a-ploty',
    nazev: 'Brány a ploty',
    kratce: 'Vrata, brány, branky i ploty, které dlouho vydrží a nevyžadují mnoho údržby.',
    text: [
      'Kovanou bránu, branku nebo plot Vám vykovu podle Vašeho návrhu nebo podle některého z mých vzorů. Kované železo dlouho vydrží, dobře snáší počasí a nevyžaduje mnoho údržby.',
      'Mohu udělat vjezdová vrata i branku k nim, a pokud chcete, tak i celý plot kolem pozemku ve stejném stylu. Hotové dílo Vám přivezu a namontuji.',
    ],
    hero: hero('brany-hero-01', 'kovaná brána u domu za denního světla, celkový pohled', 'Kovaná brána a plot u rodinného domu'),
    kategorie: [],
    vzory: [...vzoryBran, ...vzoryBranek],
  },
  {
    slug: 'mrize-dvere-kovani',
    nazev: 'Mříže, dveře a kování',
    kratce: 'Okenní a vstupní mříže, kované dveře a také kování, jako jsou kliky, klepadla a panty.',
    text: [
      'Mříže kovám pro novostavby i pro historické domy. Mohu k nim vyrobit také dveře, dvířka a okenní prvky a nakonec i kování, které budete mít každý den v ruce.',
    ],
    kategorie: [
      {
        slug: 'mrize',
        nazev: 'Mříže',
        kratce: 'Okenní i vstupní mříže pro novostavby i pro staré domy.',
        hero: hero('mrize-mrize-hero-01', 'kovaná okenní mříž na historickém domě', 'Kovaná okenní mříž na historickém domě'),
      },
      {
        slug: 'dvere-dvirka-okna',
        nazev: 'Dveře, dvířka, okna',
        kratce: 'Kované dveře a dvířka vyrobené na míru Vašemu otvoru.',
        hero: hero('mrize-dvere-hero-01', 'kované vstupní dveře, celkový pohled', 'Kované vstupní dveře'),
      },
      {
        slug: 'kliky-madla-klepadla-panty',
        nazev: 'Kliky, madla, klepadla, panty',
        kratce: 'Kování jako jednotlivý kus nebo jako celá sada ke dveřím.',
        hero: hero('mrize-kovani-hero-01', 'kované klepadlo na dřevěných dveřích, detail', 'Kované klepadlo na dveřích'),
      },
    ],
  },
  {
    slug: 'zabradli-a-balkony',
    nazev: 'Zábradlí a balkony',
    kratce: 'Zábradlí na schody a také balkony a balkónky.',
    text: [
      'Zábradlí dělám na míru konkrétnímu schodišti, balkonu nebo balkónku, a to uvnitř domu i venku. Navrhnu ho sám, nebo podle Vašeho nákresu.',
      'Hotové zábradlí Vám přivezu a na místě namontuji.',
    ],
    hero: hero('zabradli-hero-01', 'kované schodišťové zábradlí v interiéru', 'Kované schodišťové zábradlí v interiéru'),
    kategorie: [],
  },
  {
    slug: 'krby',
    nazev: 'Krby',
    kratce: 'Vyrábím dýmníky, rošty i krbové nářadí.',
    text: [
      'Ke krbu vykovu dýmník, rošt i soupravu nářadí. Když je všechno z jedné dílny, jednotlivé kusy k sobě dobře pasují.',
    ],
    kategorie: [
      {
        slug: 'dymniky-a-rosty',
        nazev: 'Dýmníky a rošty',
        kratce: 'Vyrobené na rozměr Vašeho krbu.',
        hero: hero('krby-dymniky-hero-01', 'kovaný dýmník nad otevřeným krbem', 'Kovaný dýmník nad krbem'),
      },
      {
        slug: 'krbove-naradi',
        nazev: 'Krbové nářadí',
        kratce: 'Krbové soupravy včetně stojanu.',
        hero: hero('krby-naradi-hero-01', 'kovaná krbová souprava na stojanu vedle krbu', 'Kovaná krbová souprava se stojanem'),
      },
    ],
  },
  {
    slug: 'nabytek-a-interier',
    nazev: 'Nábytek a interiér',
    kratce: 'Kovaný nábytek a doplňky do domu, třeba postele, stoly, židle, police, svícny nebo zrcadla.',
    text: [
      'Kovaný nábytek a doplňky do interiéru dělám na zakázku. Postel, stůl nebo police tak mají přesně ten rozměr a tvar, který potřebujete.',
    ],
    kategorie: [
      {
        slug: 'zidle-stoly-postele',
        nazev: 'Židle, stoly, postele',
        kratce: 'Kovaný nábytek, který se vejde do Vaší místnosti.',
        hero: hero('nabytek-nabytek-hero-01', 'kovaná postel v ložnici', 'Kovaná postel v ložnici'),
      },
      {
        slug: 'regaly-police-drzaky',
        nazev: 'Regály, police, držáky',
        kratce: 'Vyrobené na míru místu, kam mají přijít.',
        hero: hero('nabytek-police-hero-01', 'kovaná police na zdi s knihami', 'Kovaná nástěnná police'),
      },
      {
        slug: 'svicny',
        nazev: 'Svícny',
        kratce: 'Svícny na stůl i na zeď.',
        hero: hero('nabytek-svicny-hero-01', 'kovaný svícen se zapálenou svíčkou', 'Kovaný svícen'),
      },
      {
        slug: 'zrcadla-a-ramy',
        nazev: 'Zrcadla a rámy',
        kratce: 'Kovaný rám v takovém rozměru a tvaru, jaký chcete.',
        hero: hero('nabytek-zrcadla-hero-01', 'zrcadlo v kovaném rámu na zdi', 'Zrcadlo v kovaném rámu'),
      },
      {
        slug: 'lampicky-plastiky-stojany-na-vino',
        nazev: 'Lampičky, plastiky, stojany na víno',
        kratce: 'Menší kusy do interiéru.',
        hero: hero('nabytek-plastiky-hero-01', 'kovaná plastika stromu', 'Kovaná plastika stromu'),
      },
    ],
  },
  {
    slug: 'zakazky-na-prani',
    nazev: 'Zakázky na přání',
    kratce: 'Vývěsní štíty, kostelní kříže, meče i další kusy, které nepatří do ostatních skupin.',
    text: [
      'Dělám i zakázky, které nepatří k branám ani k nábytku. Jsou to třeba vývěsní štíty, kostelní kříže a jejich renovace, kované meče nebo zahradní stolky a židle. Vyrobím také historické předměty, například číše, poháry, mísy nebo makety.',
      'Když máte nápad a nevíte, jestli se dá vykovat, zavolejte mi a spolu to probereme.',
    ],
    kategorie: [
      {
        slug: 'vyvesni-stity-krize-mece',
        nazev: 'Vývěsní štíty, kříže, meče',
        kratce: 'Vývěsní štíty, kostelní kříže včetně renovací a kované meče.',
        hero: hero('zakazky-stity-hero-01', 'kostelní kříž nebo vývěsní štít, celkový pohled', 'Kovaný kostelní kříž'),
      },
      {
        slug: 'zahrada',
        nazev: 'Zahrada',
        kratce: 'Zahradní stolky, židle a další kované prvky do zahrady.',
        hero: hero('zakazky-zahrada-hero-01', 'kovaný zahradní stolek se židlemi v zahradě', 'Kovaný zahradní stolek a židle'),
      },
      {
        slug: 'ostatni',
        nazev: 'Ostatní',
        kratce: 'Zvonečky, poštovní schránky a historické předměty.',
        hero: hero('zakazky-ostatni-hero-01', 'kovaný domovní zvoneček Drak', 'Kovaný domovní zvoneček Drak'),
      },
      {
        slug: 'nakresy-a-vzorky',
        nazev: 'Nákresy a vzorky',
        kratce: 'Ruční nákresy a vzorky, podle kterých výrobky vznikají.',
        hero: hero('zakazky-nakresy-hero-01', 'ruční perokresba výrobku vedle hotového kusu', 'Ruční nákres kovaného výrobku'),
      },
    ],
  },
];

export const skupinaKotva = (slug: string) => `/vyrobky#${slug}`;
export const najdiSkupinu = (slug: string) => skupiny.find((s) => s.slug === slug);

/* ---------- Data pro mřížku boxů (serializovatelná, jdou do klientské komponenty) ---------- */

export type BoxVyrobku = {
  klic: string;
  nazev: string;
  kratce: string;
  foto: Foto;
  /** Fotky do lightboxu, první je fotka boxu. */
  fotky: GalerieFoto[];
};

export type SekceVyrobku = {
  slug: string;
  nazev: string;
  text: string[];
  boxy: BoxVyrobku[];
};

const fotkaBoxu = (slug: string, nazev: string, f: Foto): GalerieFoto => ({
  id: f.id,
  nazev,
  popisek: f.alt,
  alt: f.alt,
  src: f.src,
  pomer: '3:2',
  odkaz: `${kontakt.web}${skupinaKotva(slug)}`,
});

const fotkaVzoru = (slug: string, v: Vzor): GalerieFoto => ({
  id: v.foto.id,
  nazev: `Kovaná ${v.druh} ${v.nazev}`,
  vzor: v.nazev,
  popisek: `Kovaná ${v.druh} ${v.nazev}`,
  alt: v.foto.alt,
  src: v.foto.src,
  pomer: '4:5',
  odkaz: `${kontakt.web}${skupinaKotva(slug)}`,
});

function boxySkupiny(s: Skupina): BoxVyrobku[] {
  const cast = s.slug as CastGalerie;
  if (s.kategorie.length > 0) {
    return s.kategorie.map((k) => ({
      klic: `${s.slug}-${k.slug}`,
      nazev: k.nazev,
      kratce: k.kratce,
      foto: k.hero,
      fotky: [fotkaBoxu(s.slug, k.nazev, k.hero), ...realizaceKategorie(cast, k.slug).map(doGalerie)],
    }));
  }
  if (!s.hero) return [];
  // Realizace s pojmenovaným vzorem už jsou mezi vzory, nezdvojovat.
  const vzory = s.vzory ?? [];
  const realizace = realizaceCasti(cast).filter((r) => !vzory.some((v) => v.nazev === r.vzor));
  return [
    {
      klic: s.slug,
      nazev: s.nazev,
      kratce: s.kratce,
      foto: s.hero,
      fotky: [
        fotkaBoxu(s.slug, s.nazev, s.hero),
        ...vzory.map((v) => fotkaVzoru(s.slug, v)),
        ...realizace.map(doGalerie),
      ],
    },
  ];
}

export const sekceVyrobku = (): SekceVyrobku[] =>
  skupiny.map((s) => ({ slug: s.slug, nazev: s.nazev, text: s.text, boxy: boxySkupiny(s) }));
