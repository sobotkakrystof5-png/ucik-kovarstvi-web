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
import { fotkyRealizaci } from './fotky-realizaci';
import { kontakt } from './kontakt';
import { doGalerie, realizaceCasti, realizaceKategorie, type CastGalerie } from './realizace';
import type { Foto, Pomer } from './typy';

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

// Fotky boxů a vzorů jsou ze stávajícího webu klienta (fotky-realizaci.ts, 2026-12-19).
const hero = (id: string, popis: string, alt: string, src: string | null = null): Foto => ({ id, popis, alt, src });

const vzor = (nazev: string, druh: Vzor['druh'], n: number, src: string | null): Vzor => ({
  nazev,
  druh,
  foto: {
    id: `brany-vzory-${String(n).padStart(2, '0')}`,
    popis: `${druh} ${nazev}`,
    alt: `Kovaná ${druh} ${nazev} od Kovářství Jiří Učík`,
    src,
  },
});

// Vzory podle brief §4: brány a branky ze stávající galerie
const B = '/foto/realizace/brany-a-ploty/';
const vzoryBran: Vzor[] = (
  [
    ['Civitas', 'vjezdova-vrata-civitas'],
    ['Fort', 'kovana-brana-fort'],
    ['Decent', 'kovana-brana-decent'],
    ['Villa', 'kovana-brana-villa'],
    ['Ornament', 'vjezdova-brana-ornament'],
    ['Stébla', 'kovana-brana-stebla'],
    ['Renesance', 'branka-renesance'],
    ['Luční zvonce', 'kovana-brana-lucni-zvonce'],
    ['Ancient', 'kovana-brana-ancient'],
  ] as const
).map(([n, f], i) => vzor(n, 'brána', i + 1, `${B}${f}.jpg`));
const vzoryBranek: Vzor[] = (
  [
    ['Bodce', 'branka-bodce'],
    ['Český lev', 'branka-cesky-lev'],
  ] as const
).map(([n, f], i) => vzor(n, 'branka', i + 10, `${B}${f}.jpg`));

export const skupiny: Skupina[] = [
  {
    slug: 'brany-a-ploty',
    nazev: 'Brány a ploty',
    kratce: 'Vrata, brány, branky i ploty, které dlouho vydrží a nevyžadují mnoho údržby.',
    text: [
      'Bránu málokdy řešíte samotnou. Patří k ní branka, často i plot kolem pozemku, a všechno by mělo vypadat jako jeden kus.',
      'Vykovu Vám vjezdová vrata, branku i plot ve stejném stylu, podle Vašeho návrhu nebo podle některého z mých vzorů. Fort, Villa, Civitas, Luční zvonce a další najdete níž. Do výplně můžu vykovat symbol nebo jinou ozdobu podle Vás a bráně dát dobový vzhled. K vjezdu dělám i drobnější kované prvky, třeba stylové ukazatele.',
      'Povrch může dostat žárový nebo galvanický zinek a barvu si vyberete podle vzorníku. Kovaná brána pak dlouho vydrží a moc údržby nepotřebuje.',
      'Na začátek mi stačí fotka vjezdu a jeho přibližná šířka. Podle toho Vám navrhnu, jak by brána mohla vypadat, a hotovou ji přivezu a namontuji.',
    ],
    hero: hero('brany-hero-01', 'kovaná vjezdová vrata u domu, celkový pohled', 'Kovaná vjezdová vrata Špice u rodinného domu', '/foto/realizace/brany-a-ploty/vjezdova-vrata-spice.jpg'),
    kategorie: [],
    vzory: [...vzoryBran, ...vzoryBranek],
  },
  {
    slug: 'mrize-dvere-kovani',
    nazev: 'Mříže, dveře a kování',
    kratce: 'Okenní a vstupní mříže, kované dveře a také kování, jako jsou kliky, klepadla a panty.',
    text: [
      'Mříž má chránit okno, ale zároveň ji každý den vidíte z ulice, takže by k domu měla sedět. Kovám je pro novostavby i pro historické domy.',
      'Mříž udělám na okno, na dveře, k vnitřnímu vchodu i jako ozdobu do interiéru. Železné dveře kovám třeba ke vstupu do sklepa, na hrad, zámek nebo do vily, dvířka zase ke kamnům a kamenným pecím ve starých domech. Vyrobím nebo opravím i okenní rámy a parapety.',
      'Kliku, kterou budete mít každý den v ruce, Vám vykovu na míru. Ve stejném stylu k ní udělám panty i zasouvací zámek, takže celé dveře budou mít jednotné kování. Dělám také klepadla a madla.',
      'U mříže mi pošlete rozměry okna a fotku celé fasády, ať vidím, k jakému domu se má hodit.',
    ],
    kategorie: [
      {
        slug: 'mrize',
        nazev: 'Mříže',
        kratce: 'Okenní i vstupní mříže pro novostavby i pro staré domy.',
        hero: hero('mrize-mrize-hero-01', 'kovaná okenní mříž na historickém domě', 'Kovaná mříž na okně kamenného domu', '/foto/realizace/mrize-dvere-kovani/mriz-na-okno-kamenneho-domu.jpg'),
      },
      {
        slug: 'dvere-dvirka-okna',
        nazev: 'Dveře, dvířka, okna',
        kratce: 'Kované dveře a dvířka vyrobené na míru Vašemu otvoru.',
        hero: hero('mrize-dvere-hero-01', 'kované železné dveře, celkový pohled', 'Kované železné dveře', '/foto/realizace/mrize-dvere-kovani/kovane-zelezne-dvere.jpg'),
      },
      {
        slug: 'kliky-madla-klepadla-panty',
        nazev: 'Kliky, madla, klepadla, panty',
        kratce: 'Kování jako jednotlivý kus nebo jako celá sada ke dveřím.',
        hero: hero('mrize-kovani-hero-01', 'kované klepadlo na dřevěných dveřích, detail', 'Kruhové kované klepadlo na dveře', '/foto/realizace/mrize-dvere-kovani/kruhove-klepadlo-na-dvere.jpg'),
      },
    ],
  },
  {
    slug: 'zabradli-a-balkony',
    nazev: 'Zábradlí a balkony',
    kratce: 'Zábradlí na schody a také balkony a balkónky.',
    text: [
      'Každé schodiště má jiný sklon a jinak končí. Proto zábradlí dělám vždy na míru tomu Vašemu, uvnitř domu i venku.',
      'Kovám zábradlí ke schodišti v domě, ke vchodu a vstupním schodům, na balkon i jako hrazení terasy. Navrhnu ho sám, nebo vyjdu z Vašeho nákresu.',
      'Pošlete mi fotku schodiště nebo balkonu a přibližnou délku zábradlí. Hotové zábradlí Vám pak přivezu a na místě namontuji.',
    ],
    hero: hero('zabradli-hero-01', 'kované schodišťové zábradlí v interiéru', 'Kované schodiště se zábradlím v interiéru', '/foto/realizace/zabradli-a-balkony/kovane-schodiste-v-interieru.jpg'),
    kategorie: [],
  },
  {
    slug: 'krby',
    nazev: 'Krby',
    kratce: 'Vyrábím dýmníky, rošty i krbové nářadí.',
    text: [
      'Když si ke krbu pořizujete dýmník, rošt i nářadí, vyplatí se mít všechno z jedné dílny. Jednotlivé kusy pak k sobě pasují tvarem i motivem.',
      'Dělám odtahy kouře a digestoře, kryté krby, pícky a pece, kovaná dvířka i mřížování před rošt. K tomu koš na dřevo a nářadí, tedy lopatku, smetáček a pohrabáč na stojanu nebo na zeď. Na krbovém nářadí vynikne vlastní motiv, třeba drak.',
      'Pošlete mi fotku krbu a jeho rozměry. Dýmník i rošt pak udělám přesně na něj.',
    ],
    kategorie: [
      {
        slug: 'dymniky-a-rosty',
        nazev: 'Dýmníky a rošty',
        kratce: 'Vyrobené na rozměr Vašeho krbu.',
        hero: hero('krby-dymniky-hero-01', 'kovaný dýmník nad otevřeným krbem', 'Kovaný dýmník nad krbem', '/foto/realizace/krby/kovany-dymnik-nad-krbem.jpg'),
      },
      {
        slug: 'krbove-naradi',
        nazev: 'Krbové nářadí',
        kratce: 'Krbové soupravy včetně stojanu.',
        hero: hero('krby-naradi-hero-01', 'kovaná krbová souprava na stojanu vedle krbu', 'Kované krbové nářadí na stojanu', '/foto/realizace/krby/krbove-naradi-na-stojanu.jpg'),
      },
    ],
  },
  {
    slug: 'nabytek-a-interier',
    nazev: 'Nábytek a interiér',
    kratce: 'Kovaný nábytek a doplňky do domu, třeba postele, stoly, židle, police, svícny nebo zrcadla.',
    text: [
      'Většinou máte v místnosti jedno konkrétní místo a hledáte kus, který se tam vejde a bude k ní ladit. Proto kovaný nábytek dělám na zakázku. Postel, stůl nebo police mají přesně ten rozměr a tvar, který potřebujete.',
      'Začínám motivem, který se do místnosti hodí, a nábytek podle něj navrhnu. Kovám také věšáky, garnýže, svícny s jedním i více rameny na stůl i na zeď, lampičky, plastiky a stojany na víno. Rám zrcadla nebo obrazu udělám i podle Vaší předlohy, třeba podle motivu z filmu.',
      'Interiér restaurace nebo hotelu navrhnu spolu s architektem. Pro začátek mi pošlete fotku místnosti a rozměry místa, kam má nábytek přijít.',
    ],
    kategorie: [
      {
        slug: 'zidle-stoly-postele',
        nazev: 'Židle, stoly, postele',
        kratce: 'Kovaný nábytek, který se vejde do Vaší místnosti.',
        hero: hero('nabytek-nabytek-hero-01', 'kovaná postel v ložnici', 'Kovaná postel s motivem motýla v ložnici', '/foto/realizace/nabytek-a-interier/postel-s-motivem-motyla.jpg'),
      },
      {
        slug: 'regaly-police-drzaky',
        nazev: 'Regály, police, držáky',
        kratce: 'Vyrobené na míru místu, kam mají přijít.',
        hero: hero('nabytek-police-hero-01', 'kovaný držák police pod trámem', 'Kovaný držák dřevěné police', '/foto/realizace/nabytek-a-interier/kovany-drzak-police.jpg'),
      },
      {
        slug: 'svicny',
        nazev: 'Svícny',
        kratce: 'Svícny na stůl i na zeď.',
        hero: hero('nabytek-svicny-hero-01', 'kovaný svícen ve tvaru stromu', 'Kovaný svícen ve tvaru stromu', '/foto/realizace/nabytek-a-interier/svicen-ve-tvaru-stromu.jpg'),
      },
      {
        slug: 'zrcadla-a-ramy',
        nazev: 'Zrcadla a rámy',
        kratce: 'Kovaný rám v takovém rozměru a tvaru, jaký chcete.',
        hero: hero('nabytek-zrcadla-hero-01', 'zrcadlo v kovaném rámu na zdi', 'Zrcadlo v kovaném rámu', '/foto/realizace/nabytek-a-interier/zrcadlo-v-kovanem-ramu.jpg'),
      },
      {
        slug: 'lampicky-plastiky-stojany-na-vino',
        nazev: 'Lampičky, plastiky, stojany na víno',
        kratce: 'Menší kusy do interiéru.',
        hero: hero('nabytek-plastiky-hero-01', 'kovaná plastika stromu', 'Kovaná plastika stromu', '/foto/realizace/nabytek-a-interier/plastika-stromu.jpg'),
      },
    ],
  },
  {
    slug: 'zakazky-na-prani',
    nazev: 'Zakázky na přání',
    kratce: 'Vývěsní štíty, kostelní kříže, meče i další kusy, které nepatří do ostatních skupin.',
    text: [
      'Některé věci se nedají koupit, musí se vykovat. Dělám vývěsní štíty, kostelní kříže, kované meče i zahradní stolky a židle. Vyrobím také historické předměty, například číše, poháry, mísy nebo makety.',
      'Na zahradu kovám lavičky, lávky, kryty a kování na studny, držáky na pochodně a louče nebo doplňky k terasám a plotům. K domu pak poštovní schránky, domovní jmenovky a zvonky.',
      'Opravuji a restauruji i staré kované věci. Restauroval jsem třeba meč z litoměřické katovny, kříž na kostele v Litoměřicích a ručičky veřejných hodin v Lovosicích. Hospodu, hrad nebo zámek, ale i obyčejný dům umím vybavit kováním v dobovém stylu.',
      'Když máte nápad a nevíte, jestli se dá vykovat, zavolejte mi. Můžeme ho spolu nakreslit a popsat.',
    ],
    kategorie: [
      {
        slug: 'vyvesni-stity-krize-mece',
        nazev: 'Vývěsní štíty, kříže, meče',
        kratce: 'Vývěsní štíty, kostelní kříže včetně renovací a kované meče.',
        hero: hero('zakazky-stity-hero-01', 'kovaný vývěsní štít vinařství', 'Kovaný vývěsní štít vinařství', '/foto/realizace/zakazky-na-prani/vyvesni-stit-vinarstvi.jpg'),
      },
      {
        slug: 'zahrada',
        nazev: 'Zahrada',
        kratce: 'Lavičky, lávky, kryty studní, zahradní stolky a židle i další kované prvky.',
        hero: hero('zakazky-zahrada-hero-01', 'kovaná zahradní lavička', 'Kovaná zahradní lavička', '/foto/realizace/zakazky-na-prani/zahradni-lavicka.jpg'),
      },
      {
        slug: 'ostatni',
        nazev: 'Ostatní',
        kratce: 'Zvonečky, poštovní schránky a historické předměty.',
        hero: hero('zakazky-ostatni-hero-01', 'kovaný domovní zvoneček Drak', 'Kovaný domovní zvoneček Drak', '/foto/realizace/zakazky-na-prani/domovni-zvonecek-drak.jpg'),
      },
      {
        slug: 'nakresy-a-vzorky',
        nazev: 'Nákresy a vzorky',
        kratce: 'Ruční nákresy a vzorky, podle kterých výrobky vznikají.',
        hero: hero('zakazky-nakresy-hero-01', 'ruční nákres klepadla', 'Ruční nákres kovaného klepadla', '/foto/realizace/zakazky-na-prani/rucni-nakres-klepadla.jpg'),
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
  /** Slovo kováře k sekci; `null` = ještě nedodal, zobrazí se [DOPLNÍ KLIENT]. */
  slovo: { text: string | null; doplni: string };
  boxy: BoxVyrobku[];
};

/**
 * „Slovo kováře“: dvě věty pana Učíka ke každé skupině (osobní směr webu, 2026-12-19).
 * Jen jeho skutečná slova z rozhovoru (podklady/rozhovor-a-foceni.md), nic nevymýšlet.
 */
const slovaKovare: Record<string, { text: string | null; doplni: string }> = {
  'brany-a-ploty': { text: null, doplni: 'dvě věty o tom, jak dělá brány a ploty a na co si u nich dává pozor' },
  'mrize-dvere-kovani': { text: null, doplni: 'dvě věty o mřížích a kování, třeba u historických domů' },
  'zabradli-a-balkony': { text: null, doplni: 'dvě věty o zábradlí: bezpečnost, zaměření, montáž' },
  krby: { text: null, doplni: 'dvě věty o krbovém nářadí a roštech' },
  'nabytek-a-interier': { text: null, doplni: 'dvě věty o kovaném nábytku a věcech do domu' },
  'zakazky-na-prani': { text: null, doplni: 'dvě věty o zakázkách na přání, třeba nejneobvyklejší, kterou dělal' },
};

/** Poměr stran skutečné fotky, aby ji lightbox neořízl; bez fotky výchozí poměr slotu. */
const pomerFotky = (src: string | null, vychozi: Pomer): Pomer =>
  fotkyRealizaci.find((f) => f.src === src)?.pomer ?? vychozi;

const fotkaBoxu = (slug: string, nazev: string, f: Foto): GalerieFoto => ({
  id: f.id,
  nazev,
  popisek: f.alt,
  alt: f.alt,
  src: f.src,
  pomer: pomerFotky(f.src, '3:2'),
  odkaz: `${kontakt.web}${skupinaKotva(slug)}`,
});

const fotkaVzoru = (slug: string, v: Vzor): GalerieFoto => ({
  id: v.foto.id,
  nazev: `Kovaná ${v.druh} ${v.nazev}`,
  vzor: v.nazev,
  popisek: `Kovaná ${v.druh} ${v.nazev}`,
  alt: v.foto.alt,
  src: v.foto.src,
  pomer: pomerFotky(v.foto.src, '4:5'),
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
      fotky: [
        fotkaBoxu(s.slug, k.nazev, k.hero),
        ...realizaceKategorie(cast, k.slug)
          .filter((r) => !r.src || r.src !== k.hero.src)
          .map(doGalerie),
      ],
    }));
  }
  if (!s.hero) return [];
  // Fotka vzoru je jedna z realizací, v lightboxu ji nezdvojovat (ani fotku boxu).
  const vzory = s.vzory ?? [];
  const uzVyrazene = new Set([s.hero.src, ...vzory.map((v) => v.foto.src)].filter(Boolean));
  const realizace = realizaceCasti(cast).filter((r) => !r.src || !uzVyrazene.has(r.src));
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
  skupiny.map((s) => ({
    slug: s.slug,
    nazev: s.nazev,
    text: s.text,
    slovo: slovaKovare[s.slug] ?? { text: null, doplni: 'dvě věty pana Učíka k této skupině' },
    boxy: boxySkupiny(s),
  }));
