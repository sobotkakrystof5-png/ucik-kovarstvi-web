/**
 * Hlavička: pevná, 72 px, neprůhledná, vlasová linka pod ní, stejná v každé hloubce scrollu
 * (design-taste-frontend system.md, Nav). Vlevo název, uprostřed menu, vpravo jediné tlačítko.
 * 640–1023 px: tlačítko Zavolat zůstává vedle Menu. Pod 640 px: Zavolat je ve spodní liště.
 */
import { Akce } from '@/components/akce/Akce';
import { kontakt } from '@/content/kontakt';
import { HlavniNavigace } from './HlavniNavigace';
import { MobilniMenu } from './MobilniMenu';
import { Wordmark } from './Wordmark';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Wordmark />
        <HlavniNavigace />
        <div className={styles.call}>
          <Akce href={kontakt.telefon.href} velikost="mala" aria-label={`Zavolat ${kontakt.telefon.zobrazeni}`}>
            Zavolat {kontakt.telefon.zobrazeni}
          </Akce>
        </div>
        <MobilniMenu />
      </div>
    </header>
  );
}
