'use client';

/**
 * Moment „word-highlight“ (design-taste-frontend, assets/moments/word-highlight, přepsáno do Reactu
 * kvůli CSP s nonce: žádný cizí skript). Jedna věta stojí v polovičním inkoustu a slovo po slově
 * zčerná, jak prochází středem obrazovky; zvýrazněné slovo dostane akcent. Při scrollu nahoru se vrací.
 *
 * Bez JS a při omezeném pohybu je celá věta v plném inkoustu (výchozí stav renderu).
 * Mění se jen barva slov (meta.json momentu), žádný layout.
 */
import { Fragment, useEffect, useRef, useState } from 'react';
import styles from './Zvyrazneni.module.css';

type Props = {
  /** Text před zvýrazněným slovem. */
  pred: string;
  /** Jedno nebo dvě slova, která dostanou akcent. */
  zvyraznene?: string;
  /** Text za zvýrazněným slovem. */
  po?: string;
  className?: string;
};

const slova = (t: string) => t.split(/\s+/).filter(Boolean);

export function Zvyrazneni({ pred, zvyraznene = '', po = '', className }: Props) {
  const a = slova(pred);
  const b = slova(zvyraznene);
  const c = slova(po);
  const celkem = a.length + b.length + c.length;

  const ref = useRef<HTMLParagraphElement>(null);
  // Výchozí stav = vše rozsvícené (server, bez JS, omezený pohyb)
  const [rozsviceno, setRozsviceno] = useState(celkem);
  const [zive, setZive] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const OD = 0.85; // horní hrana věty v 85 % výšky okna rozsvítí první slovo
    const DO = 0.45; // spodní hrana ve 45 % rozsvítí poslední
    let snimek = 0;
    const spocitej = () => {
      snimek = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * OD;
      const end = vh * DO;
      const t = Math.min(1, Math.max(0, (start - r.top) / Math.max(1, start - end + r.height)));
      const naKonci =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setRozsviceno(naKonci ? celkem : Math.round(t * celkem));
    };
    const naScroll = () => {
      if (!snimek) snimek = requestAnimationFrame(spocitej);
    };
    // Zapnutí živého režimu až v rámci requestAnimationFrame, ne synchronně v efektu
    const start = requestAnimationFrame(() => {
      setZive(true);
      spocitej();
    });
    window.addEventListener('scroll', naScroll, { passive: true });
    window.addEventListener('resize', naScroll, { passive: true });
    return () => {
      cancelAnimationFrame(start);
      cancelAnimationFrame(snimek);
      window.removeEventListener('scroll', naScroll);
      window.removeEventListener('resize', naScroll);
    };
  }, [celkem]);

  let i = 0;
  const slovo = (w: string, akcent: boolean) => {
    const index = i++;
    return (
      <Fragment key={index}>
        <span
          className={[styles.w, index < rozsviceno && styles.on, akcent && styles.akcent]
            .filter(Boolean)
            .join(' ')}
        >
          {w}
        </span>{' '}
      </Fragment>
    );
  };

  return (
    <p
      ref={ref}
      className={[styles.text, zive && styles.zive, className].filter(Boolean).join(' ')}
      data-moment="word-highlight"
    >
      {a.map((w) => slovo(w, false))}
      {b.length > 0 && <strong className={styles.strong}>{b.map((w) => slovo(w, true))}</strong>}
      {c.map((w) => slovo(w, false))}
    </p>
  );
}
