/**
 * Skládačka příběhu (O mně, na pokyn uživatele 2026-12-19): vlevo kapitoly, vpravo přilepená
 * 3D scéna. Pět železných dílků leží rozházených na ponku; jak návštěvník čte, dílek kapitoly
 * se zvedne, cestou se otočí lícem nahoru, hrany mu prohřeje žár a zapadne do desky.
 * Po poslední kapitole se ponk srovná čelem k divákovi a dílky dají jednu fotku.
 *
 * Čisté CSS 3D (perspektiva + preserve-3d), žádná knihovna. Server spočítá tvary a polohy,
 * PrubehSkladacky jen zapisuje --p podle scrollu. Bez JS a při omezeném pohybu je obraz složený.
 * Text kapitol je normální HTML (SEO, čtečky), scéna je pro čtečky skrytá.
 */
import { getImageProps } from 'next/image';
import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import type { Foto } from '@/content/typy';
import { cestaNaDesce, cestaOrezu, DILKY, stylDilku } from './geometrie';
import { PrubehSkladacky } from './PrubehSkladacky';
import styles from './SkladackaPribehu.module.css';

export type KrokPribehu = {
  id: string;
  nadpis: string;
  text: string[];
  doplni: string[];
  foto?: Foto;
};

type Props = {
  /** Přesně tolik kapitol, kolik je dílků (5). */
  kroky: KrokPribehu[];
  /** Fotka, kterou dílky složí. Rozměry jsou skutečné rozměry souboru. */
  obraz: { src: string; sirka: number; vyska: number };
};

const VRSTVY_HRANY = [1, 2, 3, 4];

export function SkladackaPribehu({ kroky, obraz }: Props) {
  const n = DILKY.length;
  const { props: img } = getImageProps({
    src: obraz.src,
    alt: '',
    width: obraz.sirka,
    height: obraz.vyska,
    sizes: '(min-width: 64rem) 34vw, 70vw',
  });
  // Poloha a rozměr fotky v dílku jsou v CSS, z next/image se bere jen zdroj.
  // Všech pět dílků má stejné src/srcSet/sizes, prohlížeč fotku stáhne jednou.
  const imgProps = { src: img.src, srcSet: img.srcSet, sizes: img.sizes };

  return (
    <PrubehSkladacky className={`wrap ${styles.pribeh}`}>
      <div className={styles.kroky}>
        {kroky.map((k, i) => (
          <article key={k.id} id={k.id} data-krok="" className={styles.krok} aria-labelledby={`${k.id}-nadpis`}>
            <p className={`stitek ${styles.cislo}`}>
              Dílek {i + 1} z {n}
            </p>
            <h2 id={`${k.id}-nadpis`}>{k.nadpis}</h2>
            {k.text.map((p) => (
              <p key={p} className={styles.odstavec}>
                {p}
              </p>
            ))}
            {k.doplni.map((d) => (
              <p key={d} className={styles.odstavec}>
                <em className="todo-klient">[DOPLNÍ KLIENT: {d}]</em>
              </p>
            ))}
            {k.foto && (
              <div className={styles.foto}>
                <PhotoSlot
                  id={k.foto.id}
                  popis={k.foto.popis}
                  alt={k.foto.alt}
                  src={k.foto.src}
                  pomer="3:2"
                  sizes="(min-width: 64rem) 36vw, 100vw"
                />
              </div>
            )}
          </article>
        ))}
      </div>

      <div className={styles.scena} data-scena="" aria-hidden="true" style={{ '--n': n } as React.CSSProperties}>
        <div className={styles.svet}>
          <div className={styles.ponk}>
            <div className={`vzor-podkovy ${styles.stul}`} />
            <div className={styles.deska}>
              <svg className={styles.obrysy} viewBox="0 0 2 3" preserveAspectRatio="none">
                {DILKY.map((d, i) => (
                  <path key={i} d={cestaNaDesce(d)} />
                ))}
              </svg>
              {DILKY.map((d, i) => {
                const styl = { ...stylDilku(d, i), '--orez': `url(#skladacka-dilek-${i})` } as React.CSSProperties;
                return (
                  <div key={i} className={styles.misto} style={styl}>
                    <span className={styles.stin} />
                    <div className={styles.dilek}>
                      {VRSTVY_HRANY.map((v) => (
                        <span key={v} className={styles.hrana} style={{ '--v': v } as React.CSSProperties} />
                      ))}
                      <span className={styles.lice}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- zdroj z getImageProps, výřez fotky řídí CSS */}
                        <img {...imgProps} alt="" loading="lazy" decoding="async" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <span className={styles.lista} />
        <svg className={styles.defs} width="0" height="0" focusable="false">
          <defs>
            {DILKY.map((d, i) => (
              <clipPath key={i} id={`skladacka-dilek-${i}`} clipPathUnits="objectBoundingBox">
                <path d={cestaOrezu(d)} />
              </clipPath>
            ))}
          </defs>
        </svg>
      </div>
    </PrubehSkladacky>
  );
}
