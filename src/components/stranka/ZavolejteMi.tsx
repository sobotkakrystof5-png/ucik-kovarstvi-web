/**
 * Závěr každé stránky „close-type“ (vylosováno, design-taste-frontend sections.md):
 * nadpis a jedna věta vlevo, telefon velkým písmem vpravo, pod ním e-mail.
 * Bez formuláře (rozhodnutí klienta). Plochu osvětluje zespodu žár (globals .vyhen), jádro pod telefonem.
 */
import { kontakt, mailtoHref } from '@/content/kontakt';
import styles from './ZavolejteMi.module.css';

type Props = {
  nadpis?: string;
  veta?: string;
  /** Úroveň nadpisu, aby seděla hierarchie stránky. */
  uroven?: 'h2' | 'h3';
};

export function ZavolejteMi({
  nadpis = 'Máte představu? Zavolejte mi.',
  veta = 'Pošlete mi fotku místa nebo nákres a domluvíme se.',
  uroven = 'h2',
}: Props) {
  const H = uroven;
  return (
    <section className={`tma vyhen ${styles.band}`} aria-labelledby="zavolejte-nadpis">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <H id="zavolejte-nadpis" className={styles.title}>
            {nadpis}
          </H>
          <p className={styles.veta}>{veta}</p>
        </div>
        <div className={styles.contact}>
          <a href={kontakt.telefon.href} className={styles.phone}>
            {kontakt.telefon.zobrazeni}
          </a>
          <a href={mailtoHref} className={`link ${styles.mail}`}>
            {kontakt.email}
          </a>
        </div>
      </div>
    </section>
  );
}
