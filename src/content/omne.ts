/**
 * O mně (brief §4): příběh pana Učíka po kapitolách (osobní směr webu, 2026-12-19).
 * Životopisné údaje klient zatím nedodal: všechno, co chybí, je [DOPLNÍ KLIENT: …].
 * V `text` jsou jen fakta z briefu §1. Nic nevymýšlet, rok 1993 nepoužívat.
 * Podklady se získají rozhovorem, otázky jsou v podklady/rozhovor-a-foceni.md.
 */
import type { Foto } from './typy';

const f = (id: string, popis: string, alt: string, src: string | null = null): Foto => ({ id, popis, alt, src });

export type Kapitola = {
  /** Kotva a klíč. */
  id: string;
  nadpis: string;
  /** Ověřená fakta v první osobě. */
  text: string[];
  /** Co doplní klient, zobrazí se jako [DOPLNÍ KLIENT: …]. */
  doplni: string[];
  foto?: Foto;
};

export const omne = {
  seo: {
    title: 'O mně: kovář Jiří Učík ze Žitenic',
    description:
      'Jiří Učík, umělecký kovář s dílnou v Žitenicích u Litoměřic. Navazuje na tradice klasické kovařiny a kove na zakázku do domu i na zahradu.',
  },
  nadpis: 'Jiří Učík, kovář ze Žitenic',
  uvod: 'Kovám na zakázku v dílně v Žitenicích u Litoměřic. Tady je pár slov o tom, kdo Vám bránu nebo zábradlí vykove.',
  /** Malý portrét v závěru „Ozvěte se“ na každé stránce (ZavolejteMi): zákazník vidí, komu volá. */
  // Portrét dodal uživatel 2026-12-28 (výřezy jedné fotky), po focení se vymění za ostřejší z dílny
  portretZaver: f('spolecne-zaver-portret-01', 'portrét', 'Jiří Učík', '/foto/jiri-ucik/portret-tvar.jpg'),
  portret: f('omne-portret-01', 'portrét Jiřího Učíka', 'Kovář Jiří Učík', '/foto/jiri-ucik/portret.jpg'),
  /** Text vedle portrétu (2026-12-26). Jen fakta z briefu §1, životopis patří do kapitol níž. */
  predstaveni: {
    nadpis: 'Od vrat po svícen',
    text: [
      'Kovám velké kusy i drobnosti. Vrata, plot nebo zábradlí, ale taky kliku, stojan na víno nebo poštovní schránku. Na přání dělám vývěsní štíty, kované meče a prvky do kostelů. Pro restaurace a hotely navrhuji kované vybavení společně s architektem.',
      'Než začnu kovat, projdeme spolu, co si představujete a kam má výrobek přijít. Zaměření i návrh máte zdarma.',
      'Hotový kus Vám přivezu a namontuji, ať bydlíte v Litoměřicích, na Mělníku nebo v Praze.',
    ],
  },
  kapitoly: <Kapitola[]>[
    {
      id: 'zacatky',
      nadpis: 'Jak jsem začínal',
      text: [],
      doplni: [
        'jak se dostal ke kovářství, od koho se učil a od kdy kove samostatně',
        'proč zůstal u řemesla',
      ],
      // Dnešní dílna, ne historická fotka: alt nesmí tvrdit opak. Vymění se za starou fotku, pokud nějaká je
      foto: f('omne-zacatky-01', 'stěna dílny s nářadím', 'Stěna dílny s kovářským nářadím, starými dechovými nástroji a plakátem Hefaistonu 1995', '/foto/dilna/stena-s-naradim.jpg'),
    },
    {
      id: 'remeslo',
      nadpis: 'Jak přemýšlím o práci',
      text: [
        'Navazuji na tradice klasické kovařiny. Kde to práci pomůže, používám i nové technologie a postupy.',
        'Ke kovařině patří i opravy starých kusů. Restauroval jsem meč z litoměřické katovny a kříž na kostele v Litoměřicích. V Lovosicích prošly mou dílnou ručičky veřejných hodin.',
      ],
      doplni: ['co ho na řemesle baví, čím se v práci řídí a čemu se dnes věnuje nejvíc'],
      foto: f('omne-remeslo-01', 'kované voluty na pracovním stole', 'Vykované voluty položené na pracovním stole s kresbou', '/foto/dilna/kovane-voluty-vyrez.jpg'),
    },
    {
      id: 'nakresy',
      nadpis: 'Návrh na papíře',
      text: [
        'Když máte vlastní návrh, vyjdu z něj. Když ne, nakreslím Vám ho sám. Na papíře se dá všechno upravit dřív, než rozpálím výheň.',
      ],
      doplni: ['jak kreslí návrhy (tužka, měřítko, kolik variant), jak dlouho to trvá'],
      // Skutečné fotky ze stávajícího webu klienta (staženo 2026-12-19)
      foto: { ...f('omne-nakres-01', 'ruční nákres mříže s ornamentem', 'Ruční nákres kované mříže s ornamentem'), src: '/foto/realizace/zakazky-na-prani/rucni-nakres-mrize-s-ornamentem.jpg' },
    },
  ],
  dilna: {
    nadpis: 'Dílna',
    text: 'Dílnu mám v Žitenicích na adrese Litoměřická 3, kousek od Litoměřic. Návštěvu si prosím domluvte předem po telefonu.',
    doplni: 'krátký popis dílny (výheň, vybavení, jak dlouho tam kove)',
    foto: { ...f('omne-dilna-01', 'restaurování kostelního kříže v dílně', 'Kostelní kříž při restaurování v dílně'), src: '/foto/realizace/zakazky-na-prani/restaurovani-kostelniho-krize.jpg' },
  },
  /**
   * Fotka, kterou na konci složí 3D skládačka příběhu (4 dílky = 3 kapitoly + Dílna).
   * Zatím dílna (restaurování kříže), po focení se vymění za portrét pana Učíka na výšku
   * (deska má poměr 2:3, fotka se ořízne na střed). `sirka`/`vyska` = skutečné rozměry souboru.
   */
  skladacka: {
    src: '/foto/realizace/zakazky-na-prani/restaurovani-kostelniho-krize.jpg',
    sirka: 1500,
    vyska: 2000,
  },
  detaily: [
    { ...f('omne-detail-01', 'ruční kresba kladiva a kleští', 'Ruční kresba kovářského kladiva a kleští'), src: '/foto/realizace/zakazky-na-prani/rucni-kresba-kovarskeho-naradi.jpg' },
    { ...f('omne-detail-02', 'detail kované výplně brány', 'Detail kované brány Luční zvonce'), src: '/foto/realizace/brany-a-ploty/detail-brany-lucni-zvonce.jpg' },
    // Skutečná fotka ze stávajícího webu klienta (staženo 2026-12-19)
    { ...f('omne-detail-03', 'detail práce: hotový ornament zblízka', 'Detail kované mříže s listovým ornamentem a volutami'), src: '/foto/realizace/mrize-dvere-kovani/mriz-s-ornamentem-detail-2.jpg' },
  ],
};
