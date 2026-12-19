/**
 * Úvod (web-project-brief.md §4), vzhled „Výheň na světle“ (2026-12-19).
 * Pořadí podle toho, co zákazník potřebuje vidět nejdřív (pokyn uživatele):
 *   1 Hero: nadpis, žárová linka, která se po načtení rozžhaví, tlačítka, tři fakta, fotka
 *   2 Vybrané realizace hned pod herem: šest dlaždic
 *   3 Reference zákazníků (zatím [DOPLNÍ KLIENT], nevymýšlí se)
 *   4 Co vykovu: tři skupiny s fotkou
 *   5 Jak pracuji: tmavá sekce u výhně, průchod pěti kroky při scrollu (PrubehPostupu),
 *     fotka kroku se mění, žárová lišta se plní, jak „železo“ prochází postupem;
 *     u každého kroku ruční nákres (samostatná stránka Jak pracuji zrušena 2026-12-19)
 *   6 Kovář: plocha se vzorem podkov, moment „word-highlight“, portrét
 *   7 Kde pracuji: mapa krajů a seznam měst
 *   8 Závěr (tmavý, se září výhně) a patička
 * Gradient jen škála žáru (tokens.css), obsah se při scrollu odhalí (.odhal).
 */
import Link from 'next/link';
import { Akce } from '@/components/akce/Akce';
import { PhotoSlot } from '@/components/photo-slot/PhotoSlot';
import { PrubehPostupu } from '@/components/pohyb/PrubehPostupu';
import { Zvyrazneni } from '@/components/pohyb/Zvyrazneni';
import { ZavolejteMi } from '@/components/stranka/ZavolejteMi';
import { MapaOblasti } from '@/components/uvod/MapaOblasti';
import { kontakt } from '@/content/kontakt';
import { mestaSkupiny, skupinyKraju } from '@/content/oblast';
import { kroky } from '@/content/postup';
import { castHref, najdiCast, vybraneRealizace } from '@/content/realizace';
import { reference } from '@/content/reference';
import { uvod } from '@/content/uvod';
import { najdiSkupinu, skupinaKotva } from '@/content/vyrobky';
import { metadataStranky } from '@/lib/seo';
import styles from './uvod.module.css';

export const metadata = metadataStranky({
  ...uvod.seo,
  cesta: '/',
  absolutni: true,
});

export default function UvodPage() {
  const { hero, coVykovam, kovar } = uvod;
  const vybrane = vybraneRealizace().slice(0, 6);

  return (
    <>
      {/* 1. Hero: vstoupí jednou po načtení (data-enter, globals.css) */}
      <section
        className={`screen ${styles.hero}`}
        style={{ '--h': 0.88 } as React.CSSProperties}
        aria-labelledby="uvod-nadpis"
        data-enter
      >
        <div className={`wrap grid ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <h1 id="uvod-nadpis">{hero.nadpis}</h1>
            {/* Žárová linka se po načtení rozžhaví zleva doprava, jako prut ve výhni */}
            <span className={`zar-linka ${styles.heroZar}`} aria-hidden="true" />
            <p
              className={`lead ${styles.heroLead}`}
              data-enter-krok
              style={{ '--i': 0 } as React.CSSProperties}
            >
              {hero.lead}
            </p>
            <div className={styles.heroActions}>
              <span data-enter-krok style={{ '--i': 1 } as React.CSSProperties}>
                <Akce href={kontakt.telefon.href}>Zavolat {kontakt.telefon.zobrazeni}</Akce>
              </span>
              <span data-enter-krok style={{ '--i': 2 } as React.CSSProperties}>
                <Akce href="#realizace-nadpis" varianta="linka">
                  Prohlédnout realizace
                </Akce>
              </span>
            </div>
            <ul
              className={styles.fakta}
              data-enter-krok
              style={{ '--i': 3 } as React.CSSProperties}
            >
              {hero.fakta.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className={styles.heroMedia}>
            <PhotoSlot
              id={hero.foto.id}
              popis={hero.foto.popis}
              alt={hero.foto.alt}
              src={hero.foto.src}
              pomer="4:5"
              sizes="(min-width: 1024px) 44vw, 100vw"
              priority
              vstup
              className={styles.heroPhoto}
            />
          </div>
        </div>
      </section>

      {/* 2. Vybrané realizace hned pod herem */}
      <section className={`sekce ${styles.realizace}`} aria-labelledby="realizace-nadpis">
        <div className="wrap">
          <div className={`odhal ${styles.realizaceHead}`}>
            <h2 id="realizace-nadpis">{uvod.realizace.nadpis}</h2>
            <Link href="/realizace" className="link">
              Všechny realizace
            </Link>
          </div>
          <ul className={`grid ${styles.tiles}`}>
            {vybrane.map((r) => (
              <li key={r.id} className={`odhal ${styles.tile}`}>
                <Link href={`${castHref(r.cast)}#${r.id}`} className={styles.tileLink}>
                  <PhotoSlot
                    id={`uvod-${r.id}`}
                    popis={r.nazev}
                    alt={r.alt}
                    src={r.src}
                    pomer="4:5"
                    sizes="(min-width: 1024px) 30vw, 50vw"
                  />
                  <span className={styles.tileMeta}>
                    <span className={styles.tileName}>{r.nazev}</span>
                    <span className={styles.tileCast}>{najdiCast(r.cast)?.nazev}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Reference: jen skutečná slova zákazníků, do té doby viditelné místo pro klienta */}
      <section className={`sekce ${styles.reference}`} aria-labelledby="reference-nadpis">
        <div className="wrap">
          <span className={`zar-linka ${styles.linka}`} aria-hidden="true" />
          <h2 id="reference-nadpis" className="odhal">
            {uvod.reference.nadpis}
          </h2>
          <ul className={`grid ${styles.refs}`}>
            {reference.map((r) => (
              <li key={r.id} className={`odhal ${styles.ref}`}>
                <figure>
                  <blockquote className={styles.refText}>
                    {r.text ? (
                      <p>{r.text}</p>
                    ) : (
                      <p>
                        <em className="todo-klient">
                          [DOPLNÍ KLIENT: doslovná slova zákazníka, se souhlasem]
                        </em>
                      </p>
                    )}
                  </blockquote>
                  <figcaption className={styles.refKdo}>
                    <span className={styles.refJmeno}>
                      {r.jmeno ?? <em className="todo-klient">[DOPLNÍ KLIENT: jméno, obec]</em>}
                      {r.jmeno && r.obec ? `, ${r.obec}` : ''}
                    </span>
                    <span className={styles.refZakazka}>
                      {r.zakazka ?? <em className="todo-klient">[DOPLNÍ KLIENT: zakázka]</em>}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Co vykovu */}
      <section className={`sekce ${styles.co}`} aria-labelledby="co-nadpis">
        <div className="wrap">
          <span className={`zar-linka ${styles.linka}`} aria-hidden="true" />
          <div className={`grid odhal ${styles.head}`}>
            <h2 id="co-nadpis" className={styles.headTitle}>
              {coVykovam.nadpis}
            </h2>
            <p className={styles.headText}>
              Ke krbu vykovu <Link href={skupinaKotva('krby')}>dýmník, rošt i nářadí</Link>. Dělám také{' '}
              <Link href={skupinaKotva('zakazky-na-prani')}>zakázky na přání</Link>, například vývěsní
              štíty, kostelní kříže, meče nebo zvoneček na dům.{' '}
              <Link href="/vyrobky">Všechny výrobky</Link>
            </p>
          </div>
          <ul className={`grid ${styles.cards}`}>
            {coVykovam.dlazdice.map((d) => {
              const s = najdiSkupinu(d.skupina);
              const druha = d.odkaz && najdiSkupinu(d.odkaz.skupina);
              if (!s) return null;
              return (
                <li key={d.skupina} className={`odhal ${styles.card}`}>
                  <Link href={skupinaKotva(s.slug)} className={styles.cardLink}>
                    <PhotoSlot
                      id={d.foto.id}
                      popis={d.foto.popis}
                      alt={d.foto.alt}
                      src={d.foto.src}
                      pomer="4:3"
                      sizes="(min-width: 1024px) 30vw, 100vw"
                    />
                    <h3 className={styles.cardName}>{d.nazev}</h3>
                  </Link>
                  <p className={styles.cardText}>
                    {d.veta}
                    {d.odkaz && druha && (
                      <>
                        {' '}
                        <Link href={skupinaKotva(druha.slug)}>{d.odkaz.text}</Link>.
                      </>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. Jak pracuji: tmavá sekce u výhně, průchod kroky při scrollu */}
      <section className={`tma vyhen ${styles.postup}`} aria-labelledby="postup-nadpis">
        <div className="wrap">
          <div className={`grid odhal ${styles.head}`}>
            <h2 id="postup-nadpis" className={styles.headTitle}>
              {uvod.postup.nadpis}
            </h2>
            <p className={styles.headText}>
              {uvod.postup.uvod}
            </p>
          </div>
          <PrubehPostupu className={`grid ${styles.prubeh}`}>
            {/* Vlevo lepicí panel: fotka aktivního kroku a žárová lišta průběhu */}
            <div className={styles.panel} aria-hidden="true">
              <div className={styles.fotky}>
                {kroky.map((k, i) => (
                  <div
                    key={k.cislo}
                    className={styles.fotka}
                    data-foto
                    data-on={i === 0 ? '' : undefined}
                  >
                    <PhotoSlot
                      id={`uvod-postup-0${k.cislo}`}
                      popis={k.dilna.popis}
                      alt=""
                      src={k.dilna.src}
                      pomer="4:5"
                      sizes="(min-width: 1024px) 40vw, 100vw"
                    />
                  </div>
                ))}
              </div>
              <div className={styles.lista}>
                <span className={styles.listaZar} />
                <ol className={styles.listaKroky}>
                  {kroky.map((k) => (
                    <li key={k.cislo}>{k.cislo}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Vpravo kroky: aktivní svítí, ostatní jsou ztlumené */}
            <ol className={styles.kroky}>
              {kroky.map((k, i) => (
                <li key={k.cislo} className={styles.krok} data-krok>
                  {/* Číslo kroku stoupá škálou žáru: od oranžové u prvního hovoru po žlutou u montáže */}
                  <span
                    className={`zar-cislo ${styles.krokNum}`}
                    style={
                      {
                        '--zar-i': i / Math.max(kroky.length - 1, 1),
                      } as React.CSSProperties
                    }
                    aria-hidden="true"
                  >
                    {String(k.cislo).padStart(2, '0')}
                  </span>
                  <h3 className={styles.krokName}>{k.nazev}</h3>
                  {k.text.map((t) => (
                    <p key={t} className={styles.krokText}>
                      {t}
                    </p>
                  ))}
                  {k.doplni && (
                    <p className={styles.krokText}>
                      <em className="todo-klient">[DOPLNÍ KLIENT: {k.doplni}]</em>
                    </p>
                  )}
                  {/* Ruční nákres pana Učíka (brief §0). Na desktopu je fotka z dílny
                      vlevo v lepicím panelu, na mobilu (bez panelu) leží vedle nákresu. */}
                  <div className={styles.krokObrazy}>
                    <figure className={styles.krokObraz}>
                      <PhotoSlot
                        id={`uvod-postup-nakres-0${k.cislo}`}
                        popis={k.nakres.popis}
                        alt={k.nakres.alt}
                        src={k.nakres.src}
                        pomer="1:1"
                        sizes="(min-width: 1024px) 240px, 50vw"
                      />
                      <figcaption className={styles.krokPopisek}>{k.nakres.popis}</figcaption>
                    </figure>
                    <figure className={`${styles.krokObraz} ${styles.krokDilna}`}>
                      <PhotoSlot
                        id={`uvod-postup-0${k.cislo}-m`}
                        popis={k.dilna.popis}
                        alt={k.dilna.alt}
                        src={k.dilna.src}
                        pomer="1:1"
                        sizes="50vw"
                      />
                      <figcaption className={styles.krokPopisek}>{k.dilna.popis}</figcaption>
                    </figure>
                  </div>
                </li>
              ))}
              <li className={styles.vyzva}>
                <p className={styles.vyzvaText}>{uvod.postup.vyzva}</p>
                <Akce href={kontakt.telefon.href}>Zavolat {kontakt.telefon.zobrazeni}</Akce>
              </li>
            </ol>
          </PrubehPostupu>
        </div>
      </section>

      {/* 6. Kovář: plocha se vzorem podkov, věta se rozsvítí slovo po slově */}
      <section className={`screen vzor-podkovy ${styles.kovar}`} aria-labelledby="kovar-nadpis">
        <div className={`wrap grid ${styles.kovarGrid}`}>
          <div className={`odhal ${styles.kovarText}`}>
            <h2 id="kovar-nadpis" className={styles.kovarTitle}>
              {kovar.nadpis}
            </h2>
            <Zvyrazneni
              pred={kovar.veta.pred}
              zvyraznene={kovar.veta.zvyraznene}
              po={kovar.veta.po}
              className={styles.kovarVeta}
            />
            <p className={styles.kovarP}>{kovar.text[0]}</p>
            {/* Dočasně textový podpis, později sken podpisu (brief §4) */}
            <p className={styles.sign}>{kovar.podpis}</p>
            <Link href="/o-mne" className="link">
              Víc o mně
            </Link>
          </div>
          <div className={styles.kovarMedia}>
            <PhotoSlot
              id={kovar.portret.id}
              popis={kovar.portret.popis}
              alt={kovar.portret.alt}
              src={kovar.portret.src}
              pomer="4:5"
              sizes="(min-width: 1024px) 34vw, 100vw"
              className={styles.kovarFoto}
            />
          </div>
        </div>
      </section>

      {/* 7. Kde pracuji: mapa krajů a rozbalovací seznam měst (bez JS, <details>) */}
      <section className={`screen ${styles.oblast}`} aria-labelledby="oblast-nadpis">
        <div className={`wrap grid ${styles.oblastGrid}`}>
          <span className={`zar-linka ${styles.linka} ${styles.linkaGrid}`} aria-hidden="true" />
          <div className={styles.oblastText}>
            <h2 id="oblast-nadpis">{uvod.oblast.nadpis}</h2>
            <p>{uvod.oblast.text}</p>
            <div className={styles.kraje}>
              {skupinyKraju.map((s) => {
                const mesta = mestaSkupiny(s);
                return (
                  <details key={s.id} className={styles.kraj} data-skupina={s.id}>
                    <summary>
                      <span className={styles.krajNazev}>{s.nazev}</span>
                      <span className={styles.krajPocet}>
                        {mesta.length}{' '}
                        {mesta.length === 1 ? 'město' : mesta.length < 5 ? 'města' : 'měst'}
                      </span>
                    </summary>
                    <ul className={styles.krajMesta}>
                      {mesta.map((m) => (
                        <li key={m.nazev}>{m.nazev}</li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </div>
          <div className={`odhal ${styles.oblastMap}`}>
            <MapaOblasti />
          </div>
        </div>
      </section>

      {/* 8. Závěr: velký telefon (close-type) */}
      <ZavolejteMi nadpis={uvod.ozvete.nadpis} veta={uvod.ozvete.veta} />
    </>
  );
}
