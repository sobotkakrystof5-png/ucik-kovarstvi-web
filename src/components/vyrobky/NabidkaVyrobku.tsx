'use client';

/**
 * Výrobky na jedné stránce: 6 sekcí (skupiny s kotvou), v každé boxy kategorií.
 * Klik na box otevře sdílený lightbox s fotkami toho výrobku (Lightbox.tsx),
 * první je fotka boxu. Jeden dialog pro celou stránku.
 *
 * Box je karta s jedním tlačítkem v názvu, jehož plocha (::after) pokrývá celou
 * kartu: čtečka slyší jen název, klik funguje kamkoli na kartu.
 */
import { useState } from 'react';
import { Lightbox, useLightbox, type GalerieFoto } from '@/components/galerie/Lightbox';
import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import type { SekceVyrobku } from '@/content/vyrobky';
import styles from './NabidkaVyrobku.module.css';

export function NabidkaVyrobku({ sekce }: { sekce: SekceVyrobku[] }) {
  const lb = useLightbox();
  const [fotky, setFotky] = useState<GalerieFoto[]>([]);

  return (
    <>
      {sekce.map((s, si) => (
        <section key={s.slug} id={s.slug} className={`wrap ${styles.sekce}`} aria-labelledby={`${s.slug}-nadpis`}>
          <div className={styles.hlava}>
            <h2 id={`${s.slug}-nadpis`} className={styles.nadpis}>
              {s.nazev}
            </h2>
            {s.text.map((p) => (
              <p key={p} className={styles.text}>
                {p}
              </p>
            ))}
            {/* Slovo kováře: jeho vlastní věta k sekci, podepsaná (osobní směr webu) */}
            <figure className={styles.slovo}>
              <blockquote>
                {s.slovo.text ? (
                  <p>„{s.slovo.text}“</p>
                ) : (
                  <p>
                    <em className="todo-klient">[DOPLNÍ KLIENT: {s.slovo.doplni}]</em>
                  </p>
                )}
              </blockquote>
              <figcaption>Jiří Učík</figcaption>
            </figure>
          </div>

          <ul className={`${styles.boxy} ${s.boxy.length === 1 ? styles.jeden : ''}`}>
            {s.boxy.map((b, bi) => (
              <li key={b.klic} className={styles.box}>
                <PhotoSlot
                  id={b.foto.id}
                  popis={b.foto.popis}
                  alt={b.foto.alt}
                  src={b.foto.src}
                  pomer={s.boxy.length === 1 ? '16:9' : '3:2'}
                  pomerMobil="3:2"
                  sizes={s.boxy.length === 1 ? '(min-width: 64rem) 60vw, 100vw' : '(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw'}
                  priority={si === 0 && bi === 0}
                  className={styles.foto}
                />
                <h3 className={styles.nazev}>
                  <button
                    type="button"
                    className={styles.otevrit}
                    aria-haspopup="dialog"
                    onClick={(e) => {
                      setFotky(b.fotky);
                      lb.otevrit(0, e.currentTarget);
                    }}
                  >
                    {b.nazev}
                  </button>
                </h3>
                <p className={styles.kratce}>{b.kratce}</p>
                <p className={styles.vyzva} aria-hidden="true">
                  Prohlédnout fotky
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Lightbox lb={lb} fotky={fotky} />
    </>
  );
}
