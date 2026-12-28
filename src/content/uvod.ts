/**
 * Texty Úvodu (web-project-brief.md §4). Hlas kováře v první osobě,
 * zákazníka oslovuje „Vy“. Bez roku založení, dokud ho klient nepotvrdí.
 * SEO: hlavní slovo „umělecké kovářství Litoměřice“ zadal uživatel 2026-12-26 (memory/keywords.md).
 */
import type { Foto } from './typy';

type Dlazdice = {
  skupina: string;
  nazev: string;
  veta: string;
  /** Druhá skupina v jedné dlaždici (Mříže a zábradlí). */
  odkaz?: { text: string; skupina: string };
  foto: Foto;
};

// Fotky dlaždic jsou ze stávajícího webu klienta (fotky-realizaci.ts, 2026-12-19).
const f = (id: string, popis: string, alt: string, src: string | null = null): Foto => ({ id, popis, alt, src });

export const uvod = {
  seo: {
    title: 'Jiří Učík | Umělecké kovářství Litoměřice',
    description:
      'Kované brány a ploty z dílny v Žitenicích u Litoměřic. Zaměření a návrh zdarma, kování, doprava i montáž. Ústecký, Liberecký, Středočeský kraj a Praha.',
  },
  hero: {
    // Osobní značka + hlavní klíčové slovo Úvodu (pokyn uživatele 2026-12-26)
    nadpis: 'Jiří Učík, umělecké kovářství Litoměřice',
    podpis: 'Jiří Učík, umělecký kovář, Žitenice',
    // Podnadpis hera (redesign 2026-12-19): obor a místo na první obrazovce, jen fakta z briefu §1
    // Jméno kováře je v H1, tady se neopakuje
    // První věta je původní H1, tónová ukázka z briefu §1 schválená klientem
    lead: 'Vykovu Vám bránu, která vydrží generace. V dílně v Žitenicích u Litoměřic kovám na zakázku brány, ploty, zábradlí, mříže i nábytek. Hotový výrobek Vám přivezu a namontuji.',
    // Zatím dílna (2026-12-28), po focení se vymění za pana Učíka při práci
    foto: f(
      'uvod-hero-01',
      'výheň a kovadlina v dílně',
      'Hořící výheň a kovadlina s kladivy v kovářské dílně v Žitenicích',
      '/foto/dilna/vyhen-a-kovadlina-vyrez.jpg',
    ),
  },
  coVykovam: {
    nadpis: 'Co vykovu',
    dlazdice: <Dlazdice[]>[
      {
        skupina: 'brany-a-ploty',
        nazev: 'Brány a ploty',
        veta: 'Vyrábím vrata, brány, branky i ploty, a to podle Vašeho návrhu nebo podle mých vzorů.',
        foto: f('uvod-vyrobky-01', 'kovaná brána a plot za denního světla', 'Kovaná brána a plot Fort', '/foto/realizace/brany-a-ploty/kovana-brana-a-plot-fort.jpg'),
      },
      {
        skupina: 'mrize-dvere-kovani',
        nazev: 'Mříže a zábradlí',
        veta: 'Kovám okenní mříže pro nové i historické domy a také',
        odkaz: { text: 'zábradlí na schody a balkony', skupina: 'zabradli-a-balkony' },
        foto: f('uvod-vyrobky-02', 'kované zábradlí balkonu, detail', 'Kované zábradlí balkonu se zlacenými květy', '/foto/realizace/zabradli-a-balkony/zabradli-balkonu-se-zlacenymi-kvety.jpg'),
      },
      {
        skupina: 'nabytek-a-interier',
        nazev: 'Nábytek a interiér',
        veta: 'Do domu kovám postele, stoly, police i svícny, vždy na míru Vaší místnosti.',
        foto: f('uvod-vyrobky-03', 'kovaný konferenční stůl v interiéru', 'Kovaný konferenční stůl s dřevěnou deskou', '/foto/realizace/nabytek-a-interier/konferencni-stul-s-drevenou-deskou.jpg'),
      },
    ],
  },
  realizace: {
    nadpis: 'Vybrané realizace',
  },
  reference: {
    nadpis: 'Co říkají zákazníci',
  },
  postup: {
    nadpis: 'Jak pracuji',
    uvod: 'Práce probíhá v pěti krocích, od prvního telefonátu až po montáž.',
    vyzva: 'První krok je telefonát.',
  },
  kovar: {
    nadpis: 'Kovář',
    // Věta pro moment „word-highlight“ (zvýrazní se slovo „vydržet“); text je druhý odstavec níže
    veta: {
      pred: 'Kovám věci, které mají',
      zvyraznene: 'vydržet',
      po: 'a které se Vám budou líbit, ať už jde o bránu před domem, nebo o svícen na stole.',
    },
    text: [
      // Jméno a dílna jsou už v heru, tady se neopakují
      'Navazuji na klasickou kovařinu, ale když práci pomůže nový postup, použiji ho. Opravuji i staré kusy, restauroval jsem třeba meč z litoměřické katovny nebo ručičky veřejných hodin v Lovosicích.',
      'Kovám věci, které mají vydržet a které se Vám budou líbit, ať už jde o bránu před domem, nebo o svícen na stole.',
    ],
    podpis: 'Jiří Učík',
    // Portrét dodal uživatel 2026-12-28 (výřez 640 × 800), po focení se vymění za ostřejší z dílny
    portret: f('uvod-kovar-01', 'portrét Jiřího Učíka', 'Kovář Jiří Učík', '/foto/jiri-ucik/portret.jpg'),
    detail: f('uvod-kovar-02', 'detail rukou s kladivem nad kovadlinou', 'Ruce kováře s kladivem'),
  },
  oblast: {
    nadpis: 'Kde pracuji',
    text: 'Dílnu mám v Žitenicích u Litoměřic. Výrobky vozím a montuji v Ústeckém, Libereckém a Středočeském kraji i v Praze, třeba v Teplicích, v České Lípě nebo na Mělníku.',
  },
  ozvete: {
    nadpis: 'Ozvěte se',
    veta: 'Pošlete mi fotku místa a přibližné rozměry, nebo rovnou nákres, a domluvíme se.',
  },
};
