/**
 * SEO pomocníci: metadata stránek a JSON-LD (web-project-brief.md §8).
 * Title a description jsou kromě Úvodu zatím PRACOVNÍ (fáze 0 až před spuštěním).
 */
import type { Metadata } from 'next';
import { kontakt } from '@/content/kontakt';
import { krajePusobnosti, oblast } from '@/content/oblast';
import { skupinaKotva, skupiny } from '@/content/vyrobky';

/** Výchozí OG obrázek, dokud nejsou fotky (typografický, bez fotky). */
export const OG_OBRAZEK = { url: '/og/og-vychozi.png', width: 1200, height: 630, alt: kontakt.firma };

export function metadataStranky({
  title,
  description,
  cesta,
  absolutni = false,
}: {
  title: string;
  description: string;
  /** Kanonická cesta, např. '/realizace/brany-a-ploty'. */
  cesta: string;
  /** Title bez šablony „| Kovářství Jiří Učík“ (Úvod). */
  absolutni?: boolean;
}): Metadata {
  return {
    title: absolutni ? { absolute: title } : title,
    description,
    alternates: { canonical: cesta },
    openGraph: {
      type: 'website',
      locale: 'cs_CZ',
      siteName: kontakt.firma,
      title: absolutni ? title : `${title} | ${kontakt.firma}`,
      description,
      url: cesta,
      images: [OG_OBRAZEK],
    },
  };
}

/** Bezplatné zaměření a návrh, doprava a montáž (brief §1). */
const sluzby = [
  { name: 'Zaměření a návrh', price: 0 },
  { name: 'Doprava a montáž kovaných výrobků' },
];

/** LocalBusiness (brief §8): bez openingHours, provozní doba je „dle domluvy“. */
export function localBusinessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${kontakt.web}/#firma`,
    name: kontakt.firma,
    alternateName: 'Umělecké kovářství Jiří Učík',
    description:
      'Umělecké kovářství s dílnou v Žitenicích u Litoměřic. Kované brány, ploty, zábradlí, mříže, dveře, kování, krbové nářadí, nábytek a zakázky na přání. Zaměření a návrh zdarma, kování, doprava i montáž. Ústecký, Liberecký a Středočeský kraj, Praha.',
    url: kontakt.web,
    telephone: '+420603582254',
    email: kontakt.email,
    founder: { '@type': 'Person', name: kontakt.jmeno },
    address: {
      '@type': 'PostalAddress',
      streetAddress: kontakt.adresa.ulice,
      postalCode: kontakt.adresa.psc.replace(' ', ''),
      addressLocality: kontakt.adresa.obec,
      addressRegion: kontakt.adresa.region,
      addressCountry: 'CZ',
    },
    areaServed: [
      ...krajePusobnosti.map((name) => ({ '@type': 'AdministrativeArea', name })),
      ...oblast.map((m) => ({ '@type': 'City', name: m.nazev })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Kované výrobky a služby',
      itemListElement: [
        ...skupiny.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `${s.nazev}, zakázková kovářská výroba`,
            url: `${kontakt.web}${skupinaKotva(s.slug)}`,
          },
        })),
        ...sluzby.map(({ name, price }) => ({
          '@type': 'Offer',
          ...(price === undefined ? {} : { price, priceCurrency: 'CZK' }),
          itemOffered: { '@type': 'Service', name },
        })),
      ],
    },
    identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: kontakt.ico },
    image: `${kontakt.web}${OG_OBRAZEK.url}`,
    // TODO (fáze 3): až vznikne/ověří se Google Business Profile, Firmy.cz
    // a případné sociální sítě, doplnit jejich URL do `sameAs: [...]`.
    // TODO: AggregateRating/Review jen s reálnými recenzemi (GBP, Firmy.cz),
    // nikdy nevyplňovat odhadem ani nulami (brief §8).
  };
}

/** WebSite jen na Úvodu: název webu ve výsledcích vyhledávání. */
export function webSiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${kontakt.web}/#web`,
    name: kontakt.firma,
    alternateName: 'Umělecké kovářství Jiří Učík',
    url: `${kontakt.web}/`,
    inLanguage: 'cs',
    publisher: { '@id': `${kontakt.web}/#firma` },
  };
}

export type Drobek = { nazev: string; href: string };

export function breadcrumbLd(drobky: Drobek[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: drobky.map((d, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: d.nazev,
      item: `${kontakt.web}${d.href === '/' ? '' : d.href}`,
    })),
  };
}
