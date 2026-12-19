/**
 * sitemap.xml (brief §8): všechny indexovatelné stránky, bez 404.
 * Výrobky jsou jedna stránka (skupiny jsou jen kotvy), realizace se generují z dat.
 */
import type { MetadataRoute } from 'next';
import { kontakt } from '@/content/kontakt';
import { castHref, casti } from '@/content/realizace';

export default function sitemap(): MetadataRoute.Sitemap {
  const cesty = ['/', '/vyrobky', '/realizace', ...casti.map((c) => castHref(c.slug)), '/o-mne', '/kontakt'];
  return cesty.map((c) => ({ url: `${kontakt.web}${c === '/' ? '' : c}` }));
}
