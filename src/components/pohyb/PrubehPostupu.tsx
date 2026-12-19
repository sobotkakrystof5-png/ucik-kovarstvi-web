'use client';

/**
 * Průchod postupem na Úvodu: návštěvník při scrollu prochází pět kroků práce.
 * Obal jen sleduje scroll a zapisuje do DOM stav, obsah (texty, fotky) renderuje server.
 *
 * Zapisuje:
 *   data-zive         na obalu, jakmile běží JS a není omezený pohyb (jinak je vše vidět najednou),
 *   data-aktivni="i"  na obalu: index kroku, který prochází středem okna,
 *   --p               na obalu: 0–1, jak daleko je návštěvník v celém postupu (plní žárovou lištu),
 *   data-on           na prvcích [data-krok] a [data-foto] s aktivním indexem.
 *
 * Bez React stavu, takže scroll nepřekresluje strom. Jen requestAnimationFrame a čtení rozměrů.
 */
import { useEffect, useRef } from 'react';

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function PrubehPostupu({ className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const kroky = Array.from(el.querySelectorAll<HTMLElement>('[data-krok]'));
    const fotky = Array.from(el.querySelectorAll<HTMLElement>('[data-foto]'));
    const prvniKrok = kroky[0];
    const posledniKrok = kroky[kroky.length - 1];
    if (!prvniKrok || !posledniKrok) return;

    let snimek = 0;
    let posledni = -1;

    const spocitej = () => {
      snimek = 0;
      const stred = window.innerHeight * 0.5;
      // Aktivní je poslední krok, jehož horní hrana už minula střed okna
      let aktivni = 0;
      kroky.forEach((k, i) => {
        if (k.getBoundingClientRect().top <= stred) aktivni = i;
      });
      const prvni = prvniKrok.getBoundingClientRect();
      const posl = posledniKrok.getBoundingClientRect();
      const rozsah = Math.max(1, posl.top + posl.height * 0.5 - prvni.top);
      const p = Math.min(1, Math.max(0, (stred - prvni.top) / rozsah));
      el.style.setProperty('--p', p.toFixed(3));

      if (aktivni !== posledni) {
        posledni = aktivni;
        el.dataset.aktivni = String(aktivni);
        kroky.forEach((k, i) => k.toggleAttribute('data-on', i === aktivni));
        fotky.forEach((f, i) => f.toggleAttribute('data-on', i === aktivni));
      }
    };

    const naScroll = () => {
      if (!snimek) snimek = requestAnimationFrame(spocitej);
    };

    const start = requestAnimationFrame(() => {
      el.dataset.zive = '';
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
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
