import { HlavickaStranky } from '@/components/stranka/HlavickaStranky';
import { ZavolejteMi } from '@/components/stranka/ZavolejteMi';
import { NabidkaVyrobku } from '@/components/vyrobky/NabidkaVyrobku';
import { sekceVyrobku, skupinaKotva, skupiny } from '@/content/vyrobky';
import { metadataStranky } from '@/lib/seo';
import styles from './vyrobky.module.css';

// PRACOVNÍ SEO (fáze 0 před spuštěním)
export const metadata = metadataStranky({
  title: 'Kované výrobky na zakázku',
  description:
    'Kované brány a ploty, mříže, dveře a kování, zábradlí, krbové nářadí, nábytek i zakázky na přání. Výroba a montáž z dílny v Žitenicích u Litoměřic.',
  cesta: '/vyrobky',
});

/**
 * Výrobky na jedné stránce (od 2026-12-19): rozcestník na 6 skupin, pak sekce
 * s boxy. Klik na box otevře fotky. Samostatné stránky skupin a kategorií zrušené.
 */
export default function VyrobkyPage() {
  return (
    <>
      <HlavickaStranky
        stitek="Výrobky"
        nadpis="Co všechno vykovu"
        uvod={
          <p>
            Všechno vyrábím na zakázku, podle Vašeho návrhu nebo podle svého. Když na výrobek kliknete,
            otevřou se fotky, a u každé mi můžete rovnou napsat, že chcete něco podobného. Zaměření i návrh
            máte zdarma, cena se pak odvíjí od toho, kolik je na výrobku práce a materiálu a jak daleko ho vezu.
          </p>
        }
        drobky={[{ nazev: 'Výrobky', href: '/vyrobky' }]}
      />

      <nav className={`wrap ${styles.rozcestnik}`} aria-label="Skupiny výrobků">
        <ul>
          {skupiny.map((s) => (
            <li key={s.slug}>
              <a href={skupinaKotva(s.slug)}>{s.nazev}</a>
            </li>
          ))}
        </ul>
      </nav>

      <NabidkaVyrobku sekce={sekceVyrobku()} />

      <ZavolejteMi
        nadpis="Nevidíte, co hledáte?"
        veta="Popište mi po telefonu, co potřebujete, nebo pošlete fotku místa a přibližné rozměry. Dělám i zakázky na přání."
      />
    </>
  );
}
