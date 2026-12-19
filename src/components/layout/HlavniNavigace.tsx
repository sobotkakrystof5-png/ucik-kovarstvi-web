'use client';

/**
 * Hlavní navigace pro desktop: Výrobky · Realizace · O mně · Kontakt, bez rozbalování.
 * Výrobky jsou od 2026-12-19 jedna stránka s mřížkou (rozhodnutí uživatele).
 * Aktuální stránka má `aria-current="page"`, aktivní sekce `data-active` (zvýraznění).
 */
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { hlavniMenu } from '@/content/navigace';
import styles from './HlavniNavigace.module.css';

const jeAktivni = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function HlavniNavigace() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Hlavní menu">
      <ul className={styles.list}>
        {hlavniMenu.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className={styles.link}
              aria-current={pathname === p.href ? 'page' : undefined}
              data-active={jeAktivni(pathname, p.href) || undefined}
            >
              {p.nazev}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
