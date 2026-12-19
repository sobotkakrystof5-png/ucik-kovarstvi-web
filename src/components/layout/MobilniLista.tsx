/**
 * Spodní lišta pod 640 px: Zavolat | Napsat (brief §4, system.md `nav.actionbar`).
 * Na ploše webu s vlasovou linkou nahoře, dvě tlačítka 48 px. Od 640 px skrytá,
 * tam je Zavolat v hlavičce.
 */
import { Akce } from '@/components/akce/Akce';
import { kontakt, mailtoHref } from '@/content/kontakt';
import styles from './MobilniLista.module.css';

export function MobilniLista() {
  return (
    <nav className={styles.bar} aria-label="Rychlý kontakt">
      <Akce href={kontakt.telefon.href} className={styles.action}>
        Zavolat
      </Akce>
      <Akce href={mailtoHref} varianta="linka" className={styles.action}>
        Napsat
      </Akce>
    </nav>
  );
}
