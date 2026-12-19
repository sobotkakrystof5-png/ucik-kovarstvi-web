/**
 * Logo v hlavičce a patičce (podklady/logo/, brief §2).
 * Hlavička: název UČÍK (46 px, mobil 32 px) a vedle obor. Patička (`velky`): celé světlé logo.
 * SVG jdou přes `unoptimized` (next/image je nepřevádí); soubory se kešují pro všechny stránky.
 * Atributy width/height mají zobrazenou velikost, ne přirozenou (2698 px): když se CSS modul
 * nenačte (hot reload, výpadek), logo nevyskočí přes celou obrazovku.
 */
import Image from 'next/image';
import Link from 'next/link';
import { brand } from '@/content/brand';
import styles from './Wordmark.module.css';

const ALT = 'Kovářství Jiří Učík, úvodní stránka';

export function Wordmark({ velky = false }: { velky?: boolean }) {
  const logo = velky ? brand.plneSvetle : brand.nazev;
  const vyska = velky ? 136 : 46;
  const sirka = Math.round((logo.sirka / logo.vyska) * vyska);
  return (
    <Link href="/" className={[styles.mark, velky && styles.velky].filter(Boolean).join(' ')}>
      <Image
        className={styles.logo}
        src={logo.src}
        alt={ALT}
        width={sirka}
        height={vyska}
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
