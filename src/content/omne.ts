/**
 * O mně (brief §4): příběh pana Učíka po kapitolách (osobní směr webu, 2026-12-19).
 * Životopisné údaje klient zatím nedodal: všechno, co chybí, je [DOPLNÍ KLIENT: …].
 * V `text` jsou jen fakta z briefu §1. Nic nevymýšlet, rok 1993 nepoužívat.
 * Podklady se získají rozhovorem, otázky jsou v podklady/rozhovor-a-foceni.md.
 */
import type { Foto } from './typy';

const f = (id: string, popis: string, alt: string): Foto => ({ id, popis, alt, src: null });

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
  portretZaver: f('spolecne-zaver-portret-01', 'portrét', 'Jiří Učík'),
  portret: f('omne-portret-01', 'portrét Jiřího Učíka v dílně, dívá se do objektivu', 'Kovář Jiří Učík v dílně'),
  kapitoly: <Kapitola[]>[
    {
      id: 'zacatky',
      nadpis: 'Jak jsem začínal',
      text: [],
      doplni: [
        'jak se dostal ke kovářství, od koho se učil a od kdy kove samostatně',
        'proč zůstal u řemesla',
      ],
      foto: f('omne-zacatky-01', 'starší fotka z dílny nebo z učení, pokud nějaká je', 'Jiří Učík v začátcích u kovadliny'),
    },
    {
      id: 'remeslo',
      nadpis: 'Jak přemýšlím o práci',
      text: [
        'Navazuji na tradice klasické kovařiny. Kde to práci pomůže, používám i nové technologie a postupy.',
      ],
      doplni: ['co ho na řemesle baví, čím se v práci řídí a čemu se dnes věnuje nejvíc'],
      foto: f('omne-remeslo-01', 'ruce s kladivem nad rozžhaveným kusem', 'Ruce kováře s kladivem nad rozžhaveným železem'),
    },
    {
      id: 'nakresy',
      nadpis: 'Návrh na papíře',
      text: [
        'Když máte vlastní návrh, vyjdu z něj. Když ne, nakreslím Vám ho sám. Na papíře se dá všechno upravit dřív, než rozpálím výheň.',
      ],
      doplni: ['jak kreslí návrhy (tužka, měřítko, kolik variant), jak dlouho to trvá'],
      foto: f('omne-nakres-01', 'ruční nákres vedle hotového výrobku podle něj', 'Ruční nákres Jiřího Učíka vedle hotového výrobku'),
    },
    {
      id: 'zakazka',
      nadpis: 'Zakázka, na kterou rád vzpomínám',
      text: [],
      doplni: ['jedna konkrétní zakázka: co to bylo, pro koho (bez jména, pokud nesouhlasí) a proč si ji pamatuje'],
      foto: f('omne-zakazka-01', 'ta konkrétní zakázka, hotová na místě', 'Oblíbená zakázka Jiřího Učíka'),
    },
  ],
  dilna: {
    nadpis: 'Dílna',
    text: 'Dílnu mám v Žitenicích na adrese Litoměřická 3, kousek od Litoměřic. Návštěvu si prosím domluvte předem po telefonu.',
    doplni: 'krátký popis dílny (výheň, vybavení, jak dlouho tam kove)',
    foto: f('omne-dilna-01', 'dílna v Žitenicích zvenku', 'Kovářská dílna v Žitenicích zvenku'),
  },
  detaily: [
    f('omne-detail-01', 'detail práce: kladivo a kovadlina', 'Kladivo na kovadlině'),
    f('omne-detail-02', 'detail práce: rozžhavený kus v kleštích', 'Rozžhavené železo v kovářských kleštích'),
    // Skutečná fotka ze stávajícího webu klienta (staženo 2026-12-19)
    { ...f('omne-detail-03', 'detail práce: hotový ornament zblízka', 'Detail kované mříže s listovým ornamentem a volutami'), src: '/foto/realizace/mrize-dvere-kovani/mriz-s-ornamentem-detail-2.jpg' },
  ],
};
