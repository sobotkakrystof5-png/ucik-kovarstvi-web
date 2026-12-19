/**
 * Logo v hlavičce a patičce (podklady/logo/, brief §2).
 * Hlavička: název UČÍK (výška 30 px) a vedle obor. Patička (`velky`): celé světlé logo.
 * SVG jdou přes `unoptimized` (next/image je nepřevádí); soubory se kešují pro všechny stránky.
 */
import Image from 'next/image';
import Link from 'next/link';
import { brand } from '@/content/brand';
import styles from './Wordmark.module.css';

const ALT = 'Kovářství Jiří Učík, úvodní stránka';

export function Wordmark({ velky = false }: { velky?: boolean }) {
  const logo = velky ? brand.plneSvetle : brand.nazev;
  return (
    <Link href="/" className={[styles.mark, velky && styles.velky].filter(Boolean).join(' ')}>
      <Image
        className={styles.logo}
        src={logo.src}
        alt={ALT}
        width={logo.sirka}
        height={logo.vyska}
        unoptimized
        priority={!velky}
      />
      {!velky && (
        <span className={styles.trade} aria-hidden="true">
          umělecký kovář
        </span>
      )}
    </Link>
  );
}
