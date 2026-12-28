'use client';

/**
 * Scroll pro skládačku příběhu (O mně). Obsah renderuje server, tady se jen čte poloha kapitol.
 *
 * Zapisuje na obal:
 *   data-zive   jakmile běží JS a není omezený pohyb; bez něj CSS ukáže složený obraz,
 *   --p         0 až počet kapitol: kolik dílků už je na místě (desetinně, dílek právě v letu),
 *   data-on     na kapitole [data-krok], jejíž dílek se právě skládá nebo naposledy zapadl.
 *
 * Dílek i letí, zatímco horní hrana kapitoly i jede od spodku okna k „cílové čáře“:
 * do 40 % výšky okna. Pod 1024 px je scéna skrytá (jen počítač, 2026-12-27) a nic se nepočítá.
 * Bez React stavu, jen requestAnimationFrame, stejně jako PrubehPostupu.
 */
import { useEffect, useRef } from 'react';

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function PrubehSkladacky({ className, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const kroky = Array.from(el.querySelectorAll<HTMLElement>('[data-krok]'));
    const pocitac = window.matchMedia('(min-width: 1024px)');
    if (!kroky.length) return;

    let snimek = 0;
    let posledni = -1;

    const spocitej = () => {
      snimek = 0;
      if (!pocitac.matches) return;
      const vh = window.innerHeight;
      const zacatek = vh * 0.92;
      const cil = vh * 0.4;
      const draha = Math.max(1, zacatek - cil);

      let p = 0;
      kroky.forEach((k) => {
        const top = k.getBoundingClientRect().top;
        p += Math.min(1, Math.max(0, (zacatek - top) / draha));
      });
      el.style.setProperty('--p', p.toFixed(3));

      const aktivni = Math.min(kroky.length - 1, Math.floor(p - 0.001));
      if (aktivni !== posledni) {
        posledni = aktivni;
        kroky.forEach((k, i) => k.toggleAttribute('data-on', i === aktivni));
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
