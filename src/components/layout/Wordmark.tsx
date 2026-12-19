/**
 * Dočasný textový název, dokud nepřijde finální logo (CLAUDE.md §4: logo Claude nekreslí).
 * Jméno 20 px v písmu webu, pod ním obor. Až bude logo, stačí vyplnit brand.logoSrc.
 */
import Image from 'next/image';
import Link from 'next/link';
import { brand } from '@/content/brand';
import styles from './Wordmark.module.css';

export function Wordmark({ velky = false }: { velky?: boolean }) {
  return (
    <Link href="/" className={[styles.mark, velky && styles.velky].filter(Boolean).join(' ')}>
      {brand.logoSrc ? (
        <Image
          src={brand.logoSrc}
          alt="Kovářství Jiří Učík, úvodní stránka"
          width={brand.logoSirka}
          height={brand.logoVyska}
          priority
        />
      ) : (
        <>
          <span className="visually-hidden">Kovářství Jiří Učík, úvodní stránka</span>
          <span className={styles.name} aria-hidden="true">
            Jiří Učík
          </span>
          <span className={styles.trade} aria-hidden="true">
            umělecký kovář
          </span>
        </>
      )}
    </Link>
  );
}
