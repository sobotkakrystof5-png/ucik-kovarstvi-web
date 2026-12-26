'use client';

/**
 * Intro při otevření webu (na pokyn uživatele 2026-12-26), celé trvá 2 s: znak se vytáhne jedním
 * tahem jako prut, vedle něj nastoupí „Umělecké kovářství / Jiří Učík“, pod nimi se rozžhaví linka
 * a plocha se rozplyne do stránky.
 *
 * Časování je celé v CSS, takže intro skončí i bez JS a stránka pod ním je od začátku v HTML
 * (vyhledávače, čtečky). JS dělá jen dvě věci: klik, klávesa nebo scroll intro přeskočí,
 * a po doběhnutí se intro odstraní, aby při přechodech mezi stránkami nezdržovalo vstup hera
 * (globals.css: --intro). Je v layoutu, takže se při navigaci uvnitř webu neopakuje.
 * Při omezeném pohybu se nezobrazí vůbec.
 */
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { znakIntro } from '@/content/znak-intro';
import styles from './Intro.module.css';

/** Intro 2 s + doběh vstupu hera; dřív se --intro nesmí vrátit na 0, hero by poskočilo. */
const UKLID_MS = 4500;

export function Intro() {
  const cesta = usePathname();
  const [prvniCesta] = useState(cesta);
  const [preskoceno, setPreskoceno] = useState(false);
  const [hotovo, setHotovo] = useState(false);

  useEffect(() => {
    const preskoc = () => setPreskoceno(true);
    const udalosti = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    udalosti.forEach((u) => window.addEventListener(u, preskoc, { passive: true, once: true }));
    const uklid = window.setTimeout(() => setHotovo(true), UKLID_MS);
    return () => {
      udalosti.forEach((u) => window.removeEventListener(u, preskoc));
      window.clearTimeout(uklid);
    };
  }, []);

  if (hotovo || cesta !== prvniCesta) return null;

  return (
    <div className={styles.intro} data-intro={preskoceno ? 'preskoceno' : 'bezi'} aria-hidden="true">
      <div className={styles.sestava}>
        <svg className={styles.znak} viewBox={znakIntro.viewBox}>
          <mask id="intro-prut" maskUnits="userSpaceOnUse" x="42" y="-803" width="914" height="914">
            <path className={styles.osa} d={znakIntro.osa} pathLength={1} />
          </mask>
          <path d={znakIntro.obrys} fill="currentColor" mask="url(#intro-prut)" />
        </svg>
        <p className={styles.napis}>
          <span>Umělecké kovářství</span>
          <span>Jiří Učík</span>
        </p>
        <span className={styles.linka} />
      </div>
    </div>
  );
}
