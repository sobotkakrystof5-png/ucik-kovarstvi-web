'use client';

/**
 * Galerie realizací s lightboxem (web-project-brief.md §5).
 *
 * Klik na fotku otevře lightbox (Lightbox.tsx). Data přicházejí ze
 * src/content/realizace.ts přes serverovou stránku.
 */
import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import { Lightbox, useLightbox, type GalerieFoto } from './Lightbox';
import styles from './Galerie.module.css';

export type { GalerieFoto };

type Props = {
  fotky: GalerieFoto[];
  /** `mozaika`: různé poměry ve sloupcích. `rada`: jednotně 3:2. */
  rozvrzeni?: 'mozaika' | 'rada';
  /** Popisek pro čtečky, např. „Realizace: Brány a ploty“. */
  nazev: string;
};

export function Galerie({ fotky, rozvrzeni = 'mozaika', nazev }: Props) {
  const lb = useLightbox();

  return (
    <>
      <ul className={`${styles.grid} ${styles[rozvrzeni]}`} aria-label={nazev}>
        {fotky.map((f, i) => (
          <li key={f.id} id={f.id} className={styles.item}>
            <button
              type="button"
              className={styles.open}
              onClick={(e) => lb.otevrit(i, e.currentTarget)}
              aria-haspopup="dialog"
              aria-label={`Zvětšit: ${f.popisek}`}
            >
              <PhotoSlot
                id={f.id}
                popis={f.nazev}
                alt={f.alt}
                pomer={rozvrzeni === 'rada' ? '3:2' : f.pomer}
                src={f.src}
                sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"
              />
            </button>
            <p className={styles.caption}>
              {f.nazev}
              {f.vzor && !f.nazev.includes(f.vzor) && <span className="muted">, vzor {f.vzor}</span>}
            </p>
          </li>
        ))}
      </ul>

      <Lightbox lb={lb} fotky={fotky} />
    </>
  );
}
