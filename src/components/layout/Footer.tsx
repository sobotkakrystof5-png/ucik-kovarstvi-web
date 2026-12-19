/**
 * Patička „footer-dark“ (vylosováno, design-taste-frontend system.md, Footer):
 * na nejtmavší ploše jméno velké vlevo, sloupce vpravo, dole právní řádek. Horní hranu tvoří
 * žárová linka: patička navazuje na záři závěru jako hrana výhně.
 * Obsah podle brief §4: odkazy, telefon, e-mail, adresa, IČO, datová schránka, © rok.
 */
import Link from 'next/link';
import { kontakt, mailtoHref } from '@/content/kontakt';
import { hlavniMenu } from '@/content/navigace';
import { Wordmark } from './Wordmark';
import styles from './Footer.module.css';

export function Footer() {
  const rok = new Date().getFullYear();
  const { adresa } = kontakt;

  return (
    <footer className={`surface-inv ${styles.footer}`}>
      <span className={`zar-linka ${styles.hrana}`} aria-hidden="true" />
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.about}>
          <Wordmark velky />
          <p className={styles.desc}>
            Kovářská dílna v Žitenicích u Litoměřic. Kovám na zakázku do domu i na zahradu,
            podle Vašeho návrhu nebo podle svého. Hotový výrobek Vám přivezu a namontuji.
          </p>
        </div>

        <nav className={styles.col} aria-labelledby="paticka-stranky">
          <h2 id="paticka-stranky" className={styles.head}>
            Stránky
          </h2>
          <ul>
            {hlavniMenu.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.nazev}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.head}>Kontakt</h2>
          <ul>
            <li>
              <a href={kontakt.telefon.href}>{kontakt.telefon.zobrazeni}</a>
            </li>
            <li>
              <a href={mailtoHref}>{kontakt.email}</a>
            </li>
          </ul>
          <address className={styles.address}>
            {adresa.ulice}
            <br />
            {adresa.psc} {adresa.obec}
          </address>
          <p className={styles.hours}>Provozní doba {kontakt.provozniDoba}</p>
        </div>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <p>
          © {rok} {kontakt.firma}
        </p>
        <p>
          IČO {kontakt.ico} · datová schránka {kontakt.datovaSchranka}
        </p>
      </div>
    </footer>
  );
}
