/**
 * Hlavička podstránky: drobečky, H1 na levé lince a úvodní věta na dělicí lince
 * (sloupec 7, stejná jako u hera). Štítek nad H1 se od redesignu 2026-12-19 nezobrazuje
 * (typografie-bez-ai-slopu §4, design-taste-frontend: jediná tišší úroveň textu);
 * prop `stitek` zůstává kvůli volajícím a slouží jako název sekce v drobečcích.
 */
import type { Drobek } from '@/lib/seo';
import { Drobecky } from './Drobecky';
import styles from './HlavickaStranky.module.css';

type Props = {
  stitek: string;
  nadpis: string;
  uvod?: React.ReactNode;
  drobky?: Drobek[];
  /** `siroky`: úvod pod nadpisem přes celou šířku (krátké nadpisy). */
  rozvrzeni?: 'vedle' | 'pod';
  children?: React.ReactNode;
};

export function HlavickaStranky({ nadpis, uvod, drobky, rozvrzeni = 'vedle', children }: Props) {
  return (
    <header className={`wrap ${styles.head} ${rozvrzeni === 'pod' ? styles.pod : ''}`}>
      {drobky && <Drobecky drobky={drobky} />}
      <div className={styles.grid}>
        <div className={styles.title}>
          <h1>{nadpis}</h1>
        </div>
        {uvod && <div className={`lead ${styles.lead}`}>{uvod}</div>}
      </div>
      {children}
    </header>
  );
}
