import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import { HlavickaStranky } from '@/components/stranka/HlavickaStranky';
import { SkladackaPribehu } from '@/components/skladacka/SkladackaPribehu';
import { ZavolejteMi } from '@/components/stranka/ZavolejteMi';
import { omne } from '@/content/omne';
import { metadataStranky } from '@/lib/seo';
import styles from './o-mne.module.css';

export const metadata = metadataStranky({ ...omne.seo, cesta: '/o-mne' });

/**
 * O mně jako příběh (osobní směr webu, 2026-12-19): představení s portrétem, pak kapitoly jako 3D skládačka
 * (každá kapitola = dílek, Dílna ji dokončí; jen na počítači), nakonec detaily z práce.
 */
export default function OMnePage() {
  const { portret, predstaveni, kapitoly, dilna, detaily } = omne;
  return (
    <>
      <HlavickaStranky
        stitek="O mně"
        nadpis={omne.nadpis}
        uvod={<p>{omne.uvod}</p>}
        drobky={[{ nazev: 'O mně', href: '/o-mne' }]}
      />

      <section className={`wrap ${styles.portret}`} aria-labelledby="predstaveni">
        <div className={styles.predstaveni}>
          <h2 id="predstaveni">{predstaveni.nadpis}</h2>
          {predstaveni.text.map((odstavec) => (
            <p key={odstavec}>{odstavec}</p>
          ))}
        </div>
        <div className={styles.foto}>
          <PhotoSlot
            id={portret.id}
            popis={portret.popis}
            alt={portret.alt}
            src={portret.src}
            pomer="4:5"
            sizes="(min-width: 64rem) 32vw, (min-width: 40rem) 40vw, 100vw"
            priority
          />
        </div>
      </section>

      <SkladackaPribehu
        kroky={[
          ...kapitoly.map(({ id, nadpis, text, doplni, foto }) => ({ id, nadpis, text, doplni, foto })),
          // Na počítači fotku Dílny nahrazuje složená skládačka, na tabletu a mobilu je u textu
          { id: 'dilna', nadpis: dilna.nadpis, text: [dilna.text], doplni: [dilna.doplni], foto: dilna.foto, fotoBezSceny: true },
        ]}
        obraz={omne.skladacka}
      />

      <ul className={`wrap ${styles.details}`} aria-label="Detaily z práce">
        {detaily.map((d) => (
          <li key={d.id}>
            <PhotoSlot
              id={d.id}
              popis={d.popis}
              alt={d.alt}
              src={d.src}
              pomer="4:3"
              sizes="(min-width: 64rem) 30vw, 100vw"
            />
          </li>
        ))}
      </ul>

      <ZavolejteMi nadpis="Chcete se domluvit?" veta="Zavolejte mi, nebo napište. Na dílnu se můžete přijet podívat po domluvě." />
    </>
  );
}
