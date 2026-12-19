/**
 * Závěr každé stránky „close-type“ (vylosováno, design-taste-frontend sections.md):
 * nadpis a jedna věta vlevo, telefon velkým písmem vpravo, pod ním e-mail.
 * Bez formuláře (rozhodnutí klienta). Plochu osvětluje zespodu žár (globals .vyhen), jádro pod telefonem.
 * Nad nadpisem malý portrét pana Učíka (osobní směr webu, 2026-12-19): zákazník vidí, komu volá.
 */
import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import { kontakt, mailtoHref } from '@/content/kontakt';
import { omne } from '@/content/omne';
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
          <figure className={styles.kovar}>
            <PhotoSlot
              id={omne.portretZaver.id}
              popis={omne.portretZaver.popis}
              alt={omne.portretZaver.alt}
              src={omne.portretZaver.src}
              pomer="1:1"
              sizes="6rem"
              className={styles.portret}
            />
            <figcaption className={styles.kovarJmeno}>Jiří Učík, kovář</figcaption>
          </figure>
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
