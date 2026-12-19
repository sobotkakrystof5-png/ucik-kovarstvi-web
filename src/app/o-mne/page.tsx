import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import { HlavickaStranky } from '@/components/stranka/HlavickaStranky';
import { ZavolejteMi } from '@/components/stranka/ZavolejteMi';
import { omne } from '@/content/omne';
import { metadataStranky } from '@/lib/seo';
import styles from './o-mne.module.css';

export const metadata = metadataStranky({ ...omne.seo, cesta: '/o-mne' });

/**
 * O mně jako příběh (osobní směr webu, 2026-12-19): portrét, pak kapitoly,
 * fotka a text se střídají stranou (levá linka / dělicí linka), dílna, detaily.
 */
export default function OMnePage() {
  const { portret, kapitoly, dilna, detaily } = omne;
  return (
    <>
      <HlavickaStranky
        stitek="O mně"
        nadpis={omne.nadpis}
        uvod={<p>{omne.uvod}</p>}
        drobky={[{ nazev: 'O mně', href: '/o-mne' }]}
      />

      <div className={`wrap ${styles.portret}`}>
        <PhotoSlot
          id={portret.id}
          popis={portret.popis}
          alt={portret.alt}
          src={portret.src}
          pomer="4:5"
          sizes="(min-width: 64rem) 40vw, 100vw"
          priority
        />
      </div>

      {kapitoly.map((k, i) => (
        <section
          key={k.id}
          id={k.id}
          className={`wrap ${styles.kapitola} ${i % 2 ? styles.obracene : ''}`}
          aria-labelledby={`${k.id}-nadpis`}
        >
          <div className={styles.text}>
            <h2 id={`${k.id}-nadpis`}>{k.nadpis}</h2>
            {k.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {k.doplni.map((d) => (
              <p key={d}>
                <em className="todo-klient">[DOPLNÍ KLIENT: {d}]</em>
              </p>
            ))}
          </div>
          {k.foto && (
            <div className={styles.foto}>
              <PhotoSlot
                id={k.foto.id}
                popis={k.foto.popis}
                alt={k.foto.alt}
                src={k.foto.src}
                pomer="3:2"
                sizes="(min-width: 64rem) 50vw, 100vw"
              />
            </div>
          )}
        </section>
      ))}

      <section className={`wrap ${styles.kapitola}`} aria-labelledby="dilna-nadpis">
        <div className={styles.text}>
          <h2 id="dilna-nadpis">{dilna.nadpis}</h2>
          <p>{dilna.text}</p>
          <p>
            <em className="todo-klient">[DOPLNÍ KLIENT: {dilna.doplni}]</em>
          </p>
        </div>
        <div className={styles.foto}>
          <PhotoSlot
            id={dilna.foto.id}
            popis={dilna.foto.popis}
            alt={dilna.foto.alt}
            src={dilna.foto.src}
            pomer="3:2"
            sizes="(min-width: 64rem) 50vw, 100vw"
          />
        </div>
      </section>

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
