/**
 * Písmo přes next/font: stáhne se při buildu a servíruje z vlastní domény.
 * Žádné Google CDN za běhu (GDPR, CSP `font-src 'self'`, DECISIONS.md 003).
 *
 * Albert Sans (SIL OFL 1.1), vylosované skillem design-taste-frontend pro typ „service“.
 * Variabilní osa wght; používají se jen 400 (nadpisy, text) a 500 (tlačítka, štítky).
 * Podmnožina latin-ext kvůli češtině.
 */
import { Albert_Sans } from 'next/font/google';

export const albert = Albert_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-albert',
  display: 'swap',
});
