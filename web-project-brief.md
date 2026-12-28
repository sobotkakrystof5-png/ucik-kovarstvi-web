# CLAUDE CODE PROMPT: web Kovářství Jiří Učík

Celý tento dokument vlož jako první úkol do Claude Code v novém, prázdném repozitáři. Spolu s ním patří do kořene projektu `CLAUDE.md` a `AGENTS.md`.

Projekt pracuje s lokálními skills v `.claude/skills/`. Který skill patří ke kterému kroku, říká sekce 12, kdy je použít a s jakými omezeními, říká `AGENTS.md`. **Když je skill v rozporu s tímto zadáním, platí zadání.**

---

## 0. KRITICKÉ: WEB NESMÍ VYPADAT JAKO „AI ŠABLONA“

Tohle je nejdůležitější pokyn celého zadání a řídí se jím každé rozhodnutí níže. Většina webů vytvořených AI vypadá stejně: poznatelně, uniformně, bez duše. Tento web musí být opak. Má působit, jako by ho pro pana Učíka navrhl a ručně doladil zkušený designér, který zná jeho řemeslo.

**Vyhni se těmto typickým vzorům „AI webu“:**
- Obecný hero „velký nadpis uprostřed + podnadpis + dvě tlačítka vedle sebe + ilustrace nebo gradient vpravo“. Hero tady stojí na fotce pana Učíka při práci, nadpis je vlevo, kompozice je asymetrická.
- Přehnaná symetrie a vystředění všeho. Pracuj s asymetrickou mřížkou, nech prvky přesahovat, vytvářej napětí.
- Mřížky „feature karet“ se stejnou ikonou nahoře, nadpisem a textem opakované 3–4krát. Každá sekce má vlastní kompozici.
- Fialovomodré a duhové gradienty, glassmorphism bez účelu, generické 3D ilustrace, neupravené sady ikon.
- Plošné „fade-in + slide-up“ na všem při scrollu. Animace mají vlastní rytmus a účel.
- Lorem ipsum a fráze typu „Jsme tým profesionálů“, „Kvalita je naší prioritou“. Každý text musí být konkrétní a v hlasu pana Učíka.
- Všude stejné odsazení a stejná šířka kontejneru. Sekce mají dýchat různě, s různou hustotou a rytmem.
- Dvojice písem, která vypadá jako výchozí Tailwind/shadcn. Tracking, výška řádku a kontrast velikostí musí být záměrné.

**Místo toho:**
- Vlastní motiv z kovářského řemesla, používaný jako podpis, ne jako dekorace na každém rohu: **jemný vzor podkov** na jedné ploše (přání zadavatele 2026-12-19) a **škála žáru oceli** jako jediný gradient. Pan Učík koně nepodkovává, podkova je jen motiv řemesla, ne nabízená služba.
- **Ruční nákresy pana Učíka** u kroků „Jak pracuji“: nákres vedle hotového výrobku je osobní příběh, který nemá žádná šablona.
- Původní motivy „Světla výhně“ (voluta, barvy žáru, jiskry, chladnoucí přechody) jsou od redesignu 2026-12-19 **zrušené** (rozhodnutí zadavatele „úplně od nuly“).
- Každá stránka a sekce má vlastní kompoziční logiku: jiný poměr textu a obrazu, jiné zarovnání, jiný rytmus. Procházení webu má připomínat listování pečlivě sestaveným portfoliem.
- Tiché mikrointerakce: tlačítko se při najetí zvedne o 1 px a při stisku zmáčkne, odkaz dotáhne linku, fotka v odkazu se přiblíží o 2 %. Žádné obecné `scale-105`, žádná záře.
- CSS a komponenty piš, jako by je člověk ladil pixel po pixelu: konzistentně, ale ne strojově uniformně.

Když si nejsi jistý, jestli prvek nepůsobí šablonovitě, zeptej se nebo navrhni originálnější variantu, než sáhneš po nejběžnějším řešení.

---

## 1. KONTEXT PROJEKTU A OBSAH OD KLIENTA

**Klient:** Jiří Učík, Kovářství Jiří Učík (na webu též „UMĚLECKÉ KOVÁŘSTVÍ Jiří Učík“)
**Obor:** zakázkové a umělecké kovářství, užitkové i dekorativní výrobky do interiéru i exteriéru
**Na trhu od:** 1993 podle katalogu dodavatelů a podle stránky „O kovářství Učík“ na stávajícím webu klienta („působí na trhu kovařiny již od roku 1993“, ověřeno 2026-12-19). Do výslovného potvrzení tento rok na webu nepoužívej (viz sekce 11).
**Adresa dílny:** Litoměřická 3, 411 41 Žitenice (u Litoměřic, Ústecký kraj)
**IČO:** 11454571 (fyzická osoba podnikající dle živnostenského zákona)
**Datová schránka:** a64xvi9
**Telefon:** 603 582 254
**E-mail:** kovarstvi.ucik@seznam.cz
**Provozní doba:** dle telefonické domluvy
**Doména:** kovarstviucik.cz (stávající web běží na WordPressu, bude nahrazen)

**Zdrojový obsah o kovářství** (přeformuluj stylisticky, ale zachovej všechna fakta; nic nevymýšlej, nedoplňuj čísla, která klient neuvedl):

- Kovářská dílna vyrábí na zakázku kovové a kované prvky do interiéru i exteriéru: brány, branky, vrata, ploty, zábradlí, mříže, dveře, kliky, postele, židle, stoly, vývěsní štíty, krbové soupravy, svícny, stojany na víno, poštovní schránky a další dekorace.
- Kovářské práce se realizují podle návrhů zákazníka i podle návrhů kovářství.
- Komplexní služba: zhotovení výrobku, jeho doprava a montáž.
- Mříže jsou vhodné pro novostavby i historické domy.
- Kované brány, branky a ploty: dlouhá životnost a vysoká odolnost, příjemný vzhled, malé nároky na údržbu.
- Zakázky na přání: vývěsní štíty, výroba nebo renovace kostelních křížů a dalších kovaných kostelních prvků, historické předměty (číše, poháry, mísy, makety), kované meče, zahradní stolky a židle.
- Kovářství navazuje na tradice klasické kovařiny, ale využívá nové technologie a postupy.
- Pojmenované vzory výrobků ze stávající galerie: Civitas, Ancient, Decent, Fort, Luční zvonce, Ornament, Stébla, Villa, Renesance, Bodce, Český lev. Další ukázky: domovní kovaný zvoneček „Drak“, plastika „strom“, kostelní kříž, klepadlo s nákresem.
- Oblast působnosti: Litoměřice, Roudnice nad Labem, Praha, Ústí nad Labem, Štětí, Louny, Mělník, Lovosice, Úštěk, Budyně nad Ohří, Libochovice, Most, Bílina, Česká Lípa, Terezín, Teplice.

**Další fakta ze stávajícího webu klienta** (kovarstviucik.cz, stránky Naše služby, O kovářství a úvody galerií, převzato 2026-12-19 na pokyn uživatele; na novém webu použitá v `src/content/vyrobky.ts`, `postup.ts`, `uvod.ts`):

- Zaměření a vytvoření návrhu je zdarma. Ceny jsou smluvní, odvíjejí se od množství a náročnosti práce, spotřebovaného materiálu a dopravy. Před zakázkou se společně podívají na představu zákazníka. Raritní výrobek lze společně nakreslit a popsat.
- Povrchová úprava žárovým i galvanickým zinkem, barva podle vzorníku. Montáž a doprava zajištěna. Na provedenou práci záruka kvality (délku klient neuvádí).
- Návrh interiérových řešení pro restaurace, hotely apod. ve spolupráci s architektem. Dobové vybavení hospod, hradů, zámků i domácností.
- Opravy, rekonstrukce a restaurování starých kovaných prvků: kovové prvky kostelů, historické meče, ručičky veřejných historických hodin. Doložené fotkami: restaurovaný meč z katovny v Litoměřicích, kříž na kostele v Litoměřicích, hodinové ručičky v Lovosicích.
- Brány: i kované prvky k vjezdům (stylové ukazatele), motivy včetně kovaných symbolů a dekorací, dobový vzhled.
- Mříže na okna, na dveře, do interiéru, k vnitřním vchodům a brankám. Dveře: dvířka od kamen a kamenných pecí, stylizované železné dveře (vstup do hradu, zámku, vily), výroba a renovace okenních rámů, mříží a parapetů.
- Kliky na míru, ve stejném stylu i panty a zašupovací (zasouvací) zámky; klepadla, madla, panty.
- Zábradlí pro domovní schodiště, vchod a vchodové schodiště, balkon, jiné hrazení.
- Krby: dýmníky, odtahy a odvod kouře, digestoře, kryté krby, pícky a pece, dvířka, okování, mřížování před rošty. Krbové nářadí: lopatka, košťátko (smetáček), pohrabáč, stojan, koš na dřevo, motiv draka.
- Nábytek se navrhuje od vhodného motivu pro danou místnost. Interiér: věšáky, svícny jedno- i víceramenné, nástěnné, na motiv nebo filmovou předlohu, popelníky, lampičky, plastiky, stojany na víno, rámy zrcadel a obrazů (i podle filmových motivů).
- Zahrada a exteriér: držáky na pochodně a louče, zahradní stolky a židle, lavičky, odpočívadla, doplňky k zahradnímu nábytku, terasám, můstkům a plotům, kování na studny, venkovní dekorace a plastiky.
- Ostatní: poštovní schránky, domovní jmenovky, zvonce a zvonečky, stojan na noty / jídelní lístek, kované hračky pro děti, podkovy, okování nábytku, kancelářské doplňky, kované květiny.
- Další názvy vzorů z názvů souborů galerie: Keř, Otepy, Špice, Větve, Oblouk, Elipsy.

**Cíl webu:** ukázat práci, vzbudit důvěru v člověka a přivést poptávky telefonem a e-mailem. Web **nemá poptávkový formulář** (rozhodnutí klienta). Každá stránka musí vést k jedné akci: zavolat nebo napsat.

**Tón:** lidský, osobní, přirozený. Mluví sám kovář v první osobě („vykovu“, „přijedu namontovat“), zákazníka oslovuje „Vy“. Krátké věty, žádná firemní fráze. Například „Vykovu Vám bránu, která vydrží generace“, ne „Nabízíme komplexní služby v oblasti kovovýroby“.

**Vzor copywritingu (klient, 2026-12-19):** texty webu kovarstvi-noha.cz. Přebírá se metoda, ne věty: konkrétní řemeslný detail místo přívlastku, odpovědi na skutečné otázky zákazníků, z čeho se skládá cena, postup krok za krokem, výzva s instrukcí, co poslat, důvěra z ověřitelných faktů. Reklamní fráze, refrén klíčového slova a emoji z reference se nepřebírají. Postup a kontrolní seznam: skill `copywriting-ucik`. Fakta pro texty se sbírají v `podklady/rozhovor-a-foceni.md`.

**Pravidla pro české texty** (podle skillu humanize-text-cs; pokud ho máš lokálně, použij ho na každý text před dokončením stránky):
- Žádné dlouhé ani krátké pomlčky jako spojka uprostřed věty. Použij čárku, tečku nebo spojku.
- Žádné fráze „nicméně“, „v neposlední řadě“, „je důležité poznamenat“, „nejde jen o X, ale i o Y“, nadužívané „klíčový“ a „zásadní“.
- Žádné trojice vyjmenovávané pořád dokola, žádné tučné slovo uprostřed věty, žádné shrnutí na konci.
- Střídej délku vět. Text má znít jako člověk, který rozumí řemeslu, ne jako reklama.

---

## 2. LOGO A DESIGNOVÝ SYSTÉM: STYL „SVĚTLO VÝHNĚ“

Web je jednoduchý, lidský a klidný jako dobře udělaná dílna. Oheň se objevuje jen na několika místech, ale tam naplno. **Oheň je koření, ne hlavní jídlo.**

### Logo
- **Návrh 2026-12-19** (navrhl Claude na pokyn uživatele, schválil uživatel 2026-12-19): `podklady/logo/`, prezentace `podklady/logo/index.html`. Znak je kované U z jednoho prutu: pravá noha rovná, levá nahoře stočená do voluty, prut se do závitu zužuje a končí kuličkou. Zdroje: ruční kaligrafie jména pana Učíka, voluty z jeho mříží, rovné pruty jeho branek. Nápis UČÍK s kovaným U místo prvního písmene, zbytek Albert Sans 400; JIŘÍ a UMĚLECKÉ KOVÁŘSTVÍ v Albert Sans 500.
- Varianty: hlavní (světlé / tmavé), na výšku, samotný znak, jen název (pod 160 px šířky), favicona.
- Logo je vždy jednobarevné: saze #1B1613 na světlém, kost #EFE4CF na tmavém. Žár do loga nepatří.
- Původní koncept (U se dvěma volutami, kovadlina, plamen, Cinzel) se nepoužije.
- **Schváleno a nasazeno do kódu 2026-12-19:** hlavička `public/brand/logo-nazev.svg` (výška 30 px, vedle „umělecký kovář“), patička `public/brand/logo-svetle.svg`, favicona `src/app/icon.svg`, OG `public/og/og-vychozi.png`. Cesty a rozměry v `src/content/brand.ts`.

> **Redesign 2026-12-19:** design systém „Světlo výhně“ (papír, uhel, měď, Fraunces, Source Sans 3, voluta) byl zrušen 2026-12-12. Paletu „Cobalt on sand“ zadavatel 2026-12-19 zamítl („modrá je příšerná“), tmavou „Výheň“ téhož dne taky („chci světlé, minimalistické pozadí“). Platí „Výheň na světle“ níže: světlý základ, žár jen jako akcent, tma jen v sekcích, kde dává smysl. Od „Světla výhně“ se liší tím, že gradient je škála žáru oceli, ne ozdoba, a že vedle krémové plochy není zlatá ani patkové písmo. Krémovou plochu (nebělené plátno) chtěl zadavatel 2026-12-19 místo původní neutrální šedobílé. Tokeny jsou v `src/styles/tokens.css`.

### Barvy (design tokeny), paleta „Výheň na světle“
| Token | Hex | Použití |
|---|---|---|
| `--bg` | #F8F1E5 | Vápenná omítka: hlavní plocha (světlá krémová, bez zlaté, pravidlo 06 `anti-ai-slop-web`), s texturou `public/textura/omitka.webp` |
| `--surface` | #EFE4D4 | Omítka ve stínu: výplň fotek a placeholderů, plocha se vzorem podkov |
| `--ink` | #1B1613 | Saze: text, linky |
| `--muted` | #5D554E | Štítky, data, doplňky |
| `--cta` | #1B1613 | Hlavní tlačítko: saze, písmo kost `--cta-ink` #EFE4CF, při najetí `--cta-hover` #3A302A. V tmavých sekcích obráceně: kost, písmo saze, při najetí #FFF8EA. Oranžovou na tlačítkách zadavatel 2026-12-26 zamítl („přehnaná“) |
| `--accent` | #E8662A | Oranžový žár: jen drobné detaily (focus, podtržení, mapa), nikdy plocha tlačítka |
| `--accent-text` | #B8411A | Žár jako barva textu na světlé ploše |

**Tmavé sekce** (třída `.tma`, o stupeň tmavší `.surface-inv`): saze #1E1814, okuj #2A221C (patička, menu a lightbox #19130F / #251D18), text kost #EFE4CF, doplňky #A99F91. Použití: „Jak pracuji“ na Úvodu, závěr „Ozvěte se“ na každé stránce, patička, mobilní menu, lightbox a panel 3D skládačky na O mně (od 2026-12-19, se září výhně zespodu, jen v pravé polovině obsahu; od 2026-12-27 jen na počítači od 1024 px).

**Škála žáru oceli** (`--zar-*`, gradient `--zar`): temně červená #5C1A0E → třešňová #A3251A → oranžová #E05A1F → žlutá #F5A43A → bílý žár #FFE2B0. Kovář podle barvy žhavení odhaduje teplotu, proto je to jediný gradient webu.

- Gradient jen takto: **žárová linka** (pod H1 se po načtení rozžhaví, dělí sekce, horní hrana patičky, `.zar-linka`), **lišta průběhu** v „Jak pracuji“, **světlo výhně** jen v tmavých sekcích (`.vyhen`) a slabá záře u dna placeholderů v tmavých sekcích. Žádný gradient v textu, žádná záře při najetí, žádný mesh/blob. Výjimka z pravidla 03 `anti-ai-slop-web` na výslovné přání zadavatele, v kódu `slop-exception: 03`.
- Světlo výhně drží nejvýš 30rem od spodní hrany sekce, aby se ve vysoké sekci nerozlilo do hněda.
- Pod obsahem sotva znatelné tahy štětkou (vápenná omítka, generátor `podklady/pozadi/generator.mjs`). Zrno přes celou stránku zrušeno 2026-12-26, špinilo fotky i barvu plochy.
- Kontrast WCAG (změřeno 2026-12-26): světlé ink/bg 15,98:1 · ink/surface 14,28:1 · muted/bg 6,51:1 · muted/surface 5,82:1 · tlačítko 14,24:1 (písmo), při najetí nejméně 10:1 · accent-text/bg 4,91:1 (na surface jen 4,39:1, tam nikdy malý text); tmavé ink/bg 13,94:1 · muted/bg 6,74:1 · žlutá/bg 8,57:1. Třešňová na tmě nikdy na text.

### Typografie
- Jedno písmo na celý web: **Albert Sans** (OFL, ověřeno), řezy 400 (nadpisy i text) a 500 (tlačítka, štítky). Hierarchie kontrastem velikostí, ne tučností.
- Nadpisy: H1 40 → 72 px, H2 30 → 48 px, H3 24 → 28 px, prostrkání −0,025 em (H1 −0,035 em).
- Text: základ 18 px (17 px na mobilu), výška řádku 1,6, max. 62 znaků na řádek. Nic menšího než 14 px.
- Fonty přes `next/font` (self-hosting při buildu). **Žádné načítání z Google CDN** za běhu (GDPR, CSP).

### Vizuální jazyk
- Fotky jsou hlavní hrdina. Rámečky fotek se zaobleným rohem 20 px a vlasovým rámečkem.
- 12sloupcová mřížka (mezera 24 px), obsah max. 1280 px, okraje 80 / 48 / 24 px. Levá linka = sloupec 1, dělicí linka = sloupec 7.
- Rytmus Úvodu: světlé sekce, jedna tmavá „u výhně“ (postup) uprostřed a tmavý konec (závěr + patička).
- Ornamenty: škála žáru a velmi tlumený vzor podkov (drobná vlasová kresba, 7,5 % sazí) na ploše sekce „Kovář“. Ostatní linky jen vlasové (1 px).

### Pohyb (přesně tyto, nic navíc)
0. **Intro při otevření webu** (3 s, od 2026-12-26 na přání zadavatele): znak se vytáhne jedním tahem jako prut, vedle něj „Umělecké kovářství / Jiří Učík“, pod nimi žárová linka, pak se plocha rozplyne do stránky. Znak zůstává v barvě sazí. Klik, klávesa nebo scroll intro přeskočí, při přechodech uvnitř webu se neopakuje.
1. **Vstup hera** (po intru): nadpis se zvedne, žárová linka pod ním se rozžhaví zleva doprava, po ní text a tlačítka, fotka se usadí z 1,05 na 1. Jednou po načtení.
2. **Průchod postupem** (`PrubehPostupu`, Úvod): vlevo se drží fotka aktivního kroku a lišta průběhu, která se plní škálou žáru; vpravo kroky, aktivní svítí, ostatní ztlumené. Na konci výzva k zavolání. Na mobilu a při omezeném pohybu jsou kroky pod sebou, každý se svou fotkou, nic se neztlumuje.
3. **Při scrollu (čisté CSS, `animation-timeline: view()`):** žárové linky se rozžhaví, nadpisy, dlaždice a reference se zvednou o 20 px a rozsvítí. Prohlížeč bez podpory ukáže vše hned.
4. **Doutnání:** jádro záře v tmavých sekcích pomalu dýchá (7 s).
5. **Zvýraznění slova** v sekci „Kovář“: věta se dopisuje slovo po slovu, „vydržet“ má podtržení v žáru.
6. **Mikrointerakce:** tlačítko při najetí o stupeň zesvětlá a posune se o 1 px, stisk 1 px dolů a scale 0,985; odkaz dotáhne linku; fotka v odkazu zoom 1,02; mega menu se otevře se 150ms záměrem.

Při `prefers-reduced-motion: reduce` je všechno statické a přechody okamžité.

---

## 3. TECHNICKÝ STACK

**Zvolený stack:** Next.js (App Router) + TypeScript, hosting Vercel.
- Styly: Tailwind CSS s vlastními tokeny ze sekce 2 (žádný výchozí vzhled shadcn), nebo CSS Modules. Hlavní je výsledek podle sekce 0.
- Animace: CSS a malý vlastní canvas pro jiskry. Framer Motion jen tam, kde opravdu pomůže.
- Obrázky: `next/image`, formát WebP/AVIF, `sizes` pro responzivitu, `loading="lazy"` mimo první obrazovku.
- Žádný backend, žádná databáze, žádné API klíče. **Web nemá formulář**, kontakt jde přes `tel:` a `mailto:` odkazy.
- Obsah (kategorie, vzory, realizace, texty) drž v typovaných souborech v `src/content/`, aby šlo fotky a texty doplnit bez zásahu do komponent.
- Mapa na stránce Kontakt: jednoduchý iframe Mapy.cz (žádné JS SDK). Přesné hostname ověř a zapiš do CSP (sekce 7).
- Bez analytiky a bez cookies, dokud o nich klient nerozhodne. Proto žádná cookie lišta.

**Struktura webu:** vícestránkový web. Je to závazné rozhodnutí.
- Skutečné routování, každá položka menu má vlastní URL. Úvodní stránka je rozcestník, ne souhrn všeho obsahu.
- Sdílený layout s hlavičkou a patičkou, aktuální stránka zvýrazněná v menu.
- Každá stránka má vlastní SEO metadata.

**Mapa rout:**
```
/                                   Úvod
/vyrobky                            Všechny výrobky na jedné stránce: 6 sekcí (kotvy
                                    #brany-a-ploty, #mrize-dvere-kovani, #zabradli-a-balkony,
                                    #krby, #nabytek-a-interier, #zakazky-na-prani), 16 boxů
/realizace                          Galerie, všechny části
/realizace/[cast]                   brany-a-ploty, mrize-dvere-kovani, zabradli-a-balkony,
                                    krby, nabytek-a-interier, zakazky-na-prani, z-dilny
/o-mne
/kontakt
```
(Samostatná stránka `/jak-pracuji` zrušena 2026-12-19, postup je jen na Úvodu, rozhodl uživatel.)
(Samostatné stránky 6 skupin a 16 kategorií zrušeny 2026-12-19, výrobky jsou jedna stránka s mřížkou boxů, rozhodl uživatel. Cena: slabší pozice na konkrétní dotazy typu „kované zábradlí“. Pokud keyword research ukáže silnou poptávku, dá se jednotlivá skupina znovu vyčlenit.)
Celkem 16 kategorií jako na původním webu, seskupených do 6 skupin.

**Slugy jsou pracovní.** Struktura (6 skupin a 16 kategorií jako sekce a boxy na `/vyrobky`, ostatní stránky) je závazná, ale názvy slugů a nadpisů se před založením rout ověří keyword researchem ve fázi 0 (sekce 12). Po spuštění se slugy nemění, každá změna by znamenala další přesměrování.

**Hlavní menu:** Výrobky (bez rozbalování, od 2026-12-19) · Realizace · O mně · Kontakt · a vpravo zvýrazněné tlačítko **Zavolat** (`tel:+420603582254`).

---

## 4. OBSAH STRÁNEK (V POŘADÍ)

Skill `craftsman-site-layout` slouží jen jako kontrolní seznam struktury podstránek: hlavička stránky, patička, závěrečný pás s výzvou k zavolání. Kompozice jednotlivých sekcí se řídí touto sekcí a sekcí 0. Ze skillu se **nepřebírá**: štítky nad nadpisy (eyebrows, na webu nejsou nikde), kontaktní formulář, formulář pro reference, ceník, pás se statistikami a počítadly (čísla nemáme a nevymýšlíme), opakované stejné mřížky karet.

### Úvod `/`
Pořadí upraveno 2026-12-19 na pokyn zadavatele: realizace a reference hned nahoře, postup jako průchod.
1. **Úvodní scéna:** nadpis H1 vlevo „Jiří Učík, umělecké kovářství Litoměřice“ (osobní značka + hlavní klíčové slovo, uživatel 2026-12-26), pod ním žárová linka, podnadpis v hlasu kováře („Vykovu Vám bránu, která vydrží generace.“, obor a místo), dvě akce: **Zavolat 603 582 254** a **Prohlédnout realizace**. Řádek tří faktů pod tlačítky uživatel zrušil 2026-12-26. Vpravo fotka pana Učíka při práci (u výhně nebo kovadliny, tvář vidět); jméno je v H1. (Změna 2026-12-19: web se staví na osobě kováře, ne na řemesle obecně.)
2. **Vybrané realizace:** 6 fotek s názvem a částí galerie, odkaz na `/realizace`.
3. **Co říkají zákazníci:** tři reference. **Jen skutečné**, se souhlasem zákazníka (slova, jméno nebo iniciály, obec, zakázka). Do dodání viditelné `[DOPLNÍ KLIENT]`, data v `src/content/reference.ts`. Bez hvězdiček.
4. **Co vykovu:** tři fotodlaždice (Brány a ploty, Mříže a zábradlí, Nábytek a interiér) s odkazy na skupiny, ostatní skupiny jako odkazy v úvodu sekce.
5. **Jak pracuji:** tmavá sekce, průchod pěti kroky (nápad, návrh a nákres, kování, povrchová úprava, doprava a montáž) s ručním nákresem a fotkou z dílny ke každému kroku a výzvou k zavolání na konci.
6. **O kováři:** portrét u výhně, krátký osobní text v první osobě a podpis. Odkaz na `/o-mne`.
7. **Kde pracuji:** SVG mapa ČR po krajích, dílna v Žitenicích, rozbalovací seznam krajů s městy; rozbalený kraj se na mapě rozsvítí. (Změna 2026-10-13.)
8. **Ozvěte se:** tmavý pás, velké telefonní číslo a e-mail, věta „Pošlete mi fotku místa nebo nákres a domluvíme se“. Žádný formulář.

### Výrobky `/vyrobky` (jedna stránka, od 2026-12-19)
Hlavička, řádek odkazů na 6 skupin (kotvy), pak 6 sekcí. Sekce = skupina: nadpis H2 a úvodní text vlevo, vpravo boxy kategorií po dvou. Skupina bez kategorií (Brány a ploty, Zábradlí a balkony) je sama jedním širokým boxem. Box = fotka, název, jedna věta. Klik na box otevře lightbox s fotkami výrobku (první je fotka boxu, pak realizace té kategorie; u bran i pojmenované vzory Civitas, Fort, Decent, Villa, Ornament, Stébla, Renesance, Luční zvonce, Ancient, Bodce, Český lev) s tlačítkem „Chci podobné“ a telefonem. Na konci výzva k zavolání.

Delší texty skupin (řemeslný detail, povrch, cena, časté dotazy podle skillu `copywriting-ucik`) patří do sekce skupiny na stránce, **nikdy jen do lightboxu** (text v lightboxu vyhledávače nečtou). Vznikají až z odpovědí klienta. Po fázi 0 se rozhodne, zda 2–3 skupiny s největší hledaností dostanou zpět vlastní stránku (rozhodnutí 2026-12-19).

### Realizace `/realizace` a `/realizace/[cast]`
Galerie rozdělená podle činností. Detail v sekci 5.

### O mně `/o-mne`
Příběh pana Učíka, dílna v Žitenicích. **Životopisné údaje zatím nemáme**, použij jasně označený textový placeholder `[DOPLNÍ KLIENT: ...]`, nic nevymýšlej.

### Kontakt `/kontakt`
Telefon a e-mail jako velké klikací odkazy, adresa dílny, provozní doba „dle telefonické domluvy“, IČO, datová schránka, mapa Mapy.cz, fotka dílny zvenku. Bez formuláře.

### Patička (všude)
Logo, krátký popis, rychlé odkazy, telefon, e-mail, adresa, IČO, „© Kovářství Jiří Učík“ s aktuálním rokem.

### Mobil
Dole stále viditelná lišta **Zavolat | Napsat** (tel a mailto). Menu jako celostránkový panel s velkými položkami pro palec.

---

## 5. GALERIE PODLE ČINNOSTÍ

| Část | Obsah | Route |
|---|---|---|
| Vše | Výběr nejlepších realizací | /realizace |
| Brány a ploty | Vrata, brány, branky, ploty, pojmenované vzory | /realizace/brany-a-ploty |
| Mříže, dveře a kování | Okenní a vstupní mříže, dveře, kliky, klepadla, panty | /realizace/mrize-dvere-kovani |
| Zábradlí a balkony | Schodišťová zábradlí, balkony, balkónky | /realizace/zabradli-a-balkony |
| Krby | Dýmníky, rošty, krbové nářadí | /realizace/krby |
| Nábytek a interiér | Postele, stoly, židle, police, svícny, zrcadla, plastiky, stojany na víno | /realizace/nabytek-a-interier |
| Zakázky na přání | Vývěsní štíty, kostelní kříže a renovace, meče, zahradní prvky, zvonky | /realizace/zakazky-na-prani |
| Z dílny | Výheň, práce u kovadliny, rozpracované kusy, nákresy | /realizace/z-dilny |

Chování:
- Nahoře filtr ve tvaru štítků. Přepnutí funguje jako odkaz na route části (sdílitelná URL), s plynulým přechodem bez skoku layoutu.
- Mřížka fotek různých poměrů (3:2, 4:5, 1:1), ne pravidelné čtverce.
- Klik otevře fotku přes celou obrazovku (lightbox): šipky, klávesnice, Esc, swipe na mobilu, správný focus management.
- Popisek u každé fotky: co to je, vzor, místo realizace, rok (jen pokud ho klient dodá).
- Tlačítko **Chci podobné**: otevře `mailto:kovarstvi.ucik@seznam.cz` s předvyplněným předmětem „Poptávka: podobné jako [název realizace]“ a v těle odkazem na fotku. Vedle něj odkaz `tel:`.
- Stejná data se zobrazují i na stránkách skupin a kategorií (jeden zdroj v `src/content/realizace.ts`).

Datový model jedné realizace (návrh):
```ts
type Realizace = {
  id: string;            // např. "brana-fort-001"
  nazev: string;         // "Kovaná brána Fort"
  cast: CastGalerie;     // část galerie
  kategorie?: string;    // slug kategorie
  vzor?: string;         // "Fort"
  misto?: string;        // "Litoměřicko"
  rok?: number;          // jen pokud dodá klient
  alt: string;           // popisný alt text (SEO)
  src: string | null;    // null = zobraz placeholder
  pomer: "3:2" | "4:5" | "1:1" | "16:9" | "21:9";
};
```

---

## 6. PRAVIDLA PRO PLACEHOLDERY FOTEK

Fotky klient ještě nedodal. **Každé místo pro fotku je prázdný placeholder. Žádné fotobanky, žádné obrázky generované AI, žádné výplně z externích zdrojů.**

- Jedna komponenta `PhotoSlot`: rámeček na ploše `--surface` se zaobleným rohem, krátký popisek, co tam patří (např. „FOTO: brána Fort za denního světla“).
- Pevně nastavený `aspect-ratio` podle finálního layoutu, aby se po doplnění fotek nic neposunulo.
- Každý slot má ID podle vzoru `stranka-sekce-01` (např. `uvod-hero-01`) a popisný `alt` připravený pro finální fotku.
- Výměna fotky = doplnění `src` v `src/content/`, žádný zásah do komponent.

Počty a umístění:
| Stránka / sekce | Počet | Co má fotka ukazovat | Poměr |
|---|---|---|---|
| Úvod: úvodní scéna | 1 | Výheň nebo rozžhavené železo na kovadlině, tmavé teplé světlo | 16:9 (mobil 4:5) |
| Úvod: Co vykovu | 3 | Brána a plot; mříž nebo zábradlí; interiérový výrobek | 4:5, 1:1, 3:2 |
| Úvod: Vybrané realizace | 6 | Hotové realizace z různých skupin | 3:2 |
| Úvod: Jak pracuji | 10 | Ke každému z 5 kroků (nápad, nákres, kování, povrchová úprava, montáž) ruční nákres a fotka z dílny | 1:1 |
| Úvod: O kováři | 2 | Portrét u výhně; detail rukou s kladivem | 4:5, 3:2 |
| Úvod: Ozvěte se | 1 | Detail kovaného prvku (volitelné) | 4:5 |
| Stránka skupiny (6×) | 1 + 6 | Úvodní fotka; výběr realizací | 21:9; 3:2 |
| Stránka kategorie (16×) | 1 + 4 + 6 | Úvodní fotka; pojmenované vzory; galerie | 21:9; 4:5; 3:2 |
| Realizace, každá část | min. 9 | Realizace dané činnosti | mix 3:2, 4:5, 1:1 |
| O mně | 5 | Portrét, dílna zvenku, tři detaily z práce | 4:5, 3:2 |
| Kontakt | 1 | Dílna v Žitenicích zvenku | 3:2 |

Mapa v sekci „Kde pracuji“ je ilustrace, ne fotka.

---

## 7. BEZPEČNOST (skills web-security-*)

Projekt je nový, takže vynucující CSP platí od prvního dne a web se staví tak, aby jí vyhověl.

- `web-security-setup`: celý základ níže, jednou po založení projektu (šablony `next.config.js`, `middleware.ts`, `security.txt`, CI workflow jsou v jeho `assets/`).
- `web-security-memory`: založení a údržba `.claude/security/`.
- `web-security-review`: před každým commitem a nasazením, hlavně u mapy (iframe) a čehokoli externího.
- `web-security-audit`: po každém nasazení na preview i produkci a jednou měsíčně (`scripts/security-check.sh`).

**Hlavičky** (v `next.config` přes `headers()` a nonce v `middleware`), vždy všechny společně:
| Hlavička | Hodnota |
|---|---|
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` (bez `preload`, ten až po měsíci provozu) |
| Content-Security-Policy | viz níže |
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `DENY` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | zakázat vše, co web nepoužívá (kamera, mikrofon, geolokace, platby, USB…) |
| Cross-Origin-Opener-Policy | `same-origin` |
| Cross-Origin-Resource-Policy | `same-origin` |
| X-XSS-Protection | `0` |

`poweredByHeader: false`, žádná hlavička s verzí.

**CSP (výchozí návrh):**
```
default-src 'self';
script-src 'self' 'nonce-{NONCE}' 'strict-dynamic';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
frame-src [ověřené hostname Mapy.cz];
frame-ancestors 'none';
base-uri 'self';
form-action 'none';
object-src 'none';
upgrade-insecure-requests;
```
- `script-src` nikdy `unsafe-inline` ani `unsafe-eval`. Inline skripty jen přes nonce ze `middleware` se `strict-dynamic`.
- `style-src 'unsafe-inline'` je vědomý kompromis kvůli stylům, které Next.js vkládá za běhu. Zapiš ho do `.claude/security/DECISIONS.md`.
- Žádné wildcardy. Každý nový hostname jde do `.claude/security/CSP-LOG.md` s důvodem.
- `form-action 'none'`, protože web nemá formulář. Pokud se formulář někdy přidá, je to změna, kterou schvaluje uživatel.
- Vercel preview toolbar potřebuje vlastní hostname jen v preview prostředí; v produkci ho nepovoluj.

**Repozitář a DNS:**
- `.gitignore`: `.env`, `.env.*`, `*.pem`, `*.key`, `.vercel`, `.DS_Store`.
- `public/.well-known/security.txt` s povinným `Expires` (kontakt doplní uživatel).
- GitHub Actions: `npm audit`, skenování tajemství (např. gitleaks) a kontrola hlaviček nasazené URL po každém pushi.
- DNS (předat tomu, kdo spravuje doménu kovarstviucik.cz): DNSSEC, CAA záznam. Klient používá e-mail na seznam.cz; **pokud z domény nic neodchází**, nastavit `v=spf1 -all` a DMARC `p=reject`. Před nastavením ověřit s uživatelem.

**Paměť bezpečnosti:** při inicializaci vytvoř `.claude/security/` se soubory `STATE.md`, `DECISIONS.md`, `CSP-LOG.md`, `AUDIT-LOG.md` (obsah viz `AGENTS.md`).

---

## 8. SEO

**Skills:** `seo-collabim-keyword-loop` a `seo-keyword-cluster-architect` ve fázi 0, `seo-complete-optimization` a `seo-quality-principles` při psaní textů, meta a schema, `seo-ai-risk-guard` jako Definition of Done každé stránky, `seo-new-site-audit` po spuštění.

**Klíčová slova:** schválená tabulka je v `memory/keywords.md` (stránka, hlavní slovo, vedlejší slova, hledanost, obtížnost, datum schválení). Z ní se berou slugy, title, H1 a meta description. Hledanost se neodhaduje, ověřuje ji uživatel v Collabimu. Jedno hlavní slovo patří jen jedné stránce (žádná kanibalizace mezi skupinou a její kategorií). Města z oblasti působnosti nedostanou vlastní stránky bez skutečného obsahu, lokální slova jdou do textů, titulků a `areaServed`.

- Každá stránka: vlastní `title`, `description`, canonical, OpenGraph (s placeholder OG obrázkem), `lang="cs"`.
- Jeden H1 na stránku, správná hierarchie nadpisů, sémantické HTML.
- JSON-LD `LocalBusiness` (název, adresa, telefon, e-mail, `areaServed` = kraje a města ze sekce 1, `hasOfferCatalog` = skupiny výrobků a služby, `openingHours` neuvádět, protože je „dle domluvy“), `BreadcrumbList` na podstránkách.
- `app/sitemap.ts` a `app/robots.ts`.
- Lokální klíčová slova přirozeně v textech a titulcích: kovářství Litoměřice, umělecký kovář Ústecký kraj, kované brány, kované ploty, kované zábradlí, kované mříže, krbové nářadí, kovaný nábytek. Bez keyword stuffingu.
- Popisné alt texty u všech fotek a placeholderů.
- **Přesměrování 301 ze starého webu** v `next.config` (`redirects()`):
  | Stará adresa | Nová adresa |
  |---|---|
  | /fotogalerie/ | /realizace |
  | /fotogalerie/vrata-brany-a-branky-ploty/ | /realizace/brany-a-ploty |
  | /fotogalerie/kovane-mrize/ | /realizace/mrize-dvere-kovani |
  | /fotogalerie/kovane-vyvesni-stity-krize-mece/ | /realizace/zakazky-na-prani |
  | /kontakt/ | /kontakt |
  | /komentare-a-diskuze-kovarstvi/ | / |

  **Úplný seznam starých adres zatím nemáme** (zbylé kategorie fotogalerie, stránka „Naše služby“). Připrav místo v konfiguraci a zeptej se uživatele.

**Po spuštění (mimo kód, podle `seo-new-site-audit`):** Google Search Console a Bing Webmaster Tools s odeslanou sitemapou, kontrola indexace přesměrovaných adres, Google Business Profile a Firmy.cz se stejnými údaji jako na webu (NAP), zápis do oborových katalogů. Recenze se nevymýšlejí ani nekupují, o hodnocení může klient požádat své zákazníky.

---

## 9. PŘÍSTUPNOST A VÝKON

- Kontrast textu minimálně WCAG AA.
- Ovládání klávesnicí (menu, rozbalovací Výrobky, lightbox), viditelný focus ve stylu „rozžhavení“.
- `prefers-reduced-motion` vypíná jiskry a animace.
- Core Web Vitals: žádné zbytečné blokující skripty, pevné `aspect-ratio` proti posunu layoutu, jiskry jako lehký canvas s pauzou mimo viewport.
- Hero fotka s `priority`, ostatní lazy.

---

## 10. PRÁVNÍ POŽADAVKY

- Web nesbírá osobní údaje (bez formuláře, bez analytiky, bez cookies), proto **cookie lišta není potřeba**.
- Pokud se přidá analytika nebo formulář, je potřeba doplnit zásady ochrany osobních údajů. Právní texty sám negeneruj, připrav jen prázdnou stránku k doplnění.

---

## 11. OTEVŘENÉ OTÁZKY (NEDOPLŇUJ ODHADEM)

- Rok začátku podnikání (1993?) a příběh pana Učíka pro stránku O mně.
- Fotky ve vysoké kvalitě a ruční nákresy.
- Úplný seznam starých URL pro přesměrování.
- Kdo spravuje doménu a DNS, posílá se z domény nějaký e-mail.
- Kontakt do `security.txt`.
- Zda nabízet i zámečnictví a kovovýrobu, jak je uvedeno v registrech. Rozhoduje i o klíčových slovech: „zámečnictví Litoměřice“ může mít vlastní stránku jen tehdy, když za ním je skutečná služba.
- Má klient Google Business Profile nebo záznam na Firmy.cz? Kdo k nim má přístup?
- Má stávající web na kovarstviucik.cz zpětné odkazy a návštěvnost (Search Console, Collabim)? Rozhoduje o tom, jak ambiciózní klíčová slova volit a které staré adresy přesměrovat přednostně.
- Hlavní konkurenti v regionu, pokud je uživatel zná (pro odhad obtížnosti ve fázi 0).

---

## 12. POSTUP IMPLEMENTACE

Po každém kroku: zápis do `memory/memory.md` (formát v `memory/pravidla.md`).

**Fáze 0: klíčová slova a slugy (před kódem)**
1. `seo-collabim-keyword-loop`: stránku po stránce Claude navrhne 3 až 6 kandidátů, uživatel ověří hledanost a obtížnost v Collabimu, Claude vybere hlavní a vedlejší slova. Pořadí: Úvod, 6 skupin, 16 kategorií, Realizace, O mně, Kontakt.
2. `seo-keyword-cluster-architect`: ze schválené tabulky přiřazení slov k routám, title, H1 a meta pro každou stránku, kontrola kanibalizace. Mapa rout ze sekce 3 zůstává, mění se nanejvýš slugy a nadpisy.
3. Schválení finálních slugů uživatelem, zápis do `memory/keywords.md` a do sekce 3.

**Fáze 1: stavba**
1. `git init` přímo ve složce projektu (vlastní repozitář kvůli Vercelu), inicializace Next.js (App Router, TypeScript).
2. `web-security-setup` + `web-security-memory`: hlavičky, CSP s nonce, `.gitignore`, `security.txt`, CI workflow, `.claude/security/` (sekce 7).
3. Design tokeny (barvy, škála žáru, písma přes `next/font`, rozestupy).
4. Layout: hlavička s menu a rozbalovacími Výrobky, mobilní panel, spodní lišta Zavolat | Napsat, patička. Kontrolní seznam struktury: `craftsman-site-layout` v mezích sekce 4.
5. Komponenty: `PhotoSlot`, tlačítka `Akce`, `Zvyrazneni` (pohyb slova), závěr `ZavolejteMi`. (Voluta a chladnoucí přechod zrušeny redesignem 2026-12-19.)
6. Obsahová data v `src/content/` (skupiny, kategorie, vzory, realizace s `src: null`, SEO údaje ze schválené tabulky klíčových slov).
7. Úvodní stránka včetně jisker.
8. Výrobky: přehled, skupiny, kategorie.
9. Realizace: filtr, mřížka, lightbox, „Chci podobné“.
10. O mně, Kontakt (s mapou, `web-security-review` kvůli iframe a CSP).
11. SEO: metadata, JSON-LD, sitemap, robots, přesměrování (`seo-complete-optimization`, `seo-quality-principles`).
12. Texty: `humanize-text-cs` na každou stránku, alt texty a meta description.
13. Kontrola každé stránky přes `seo-ai-risk-guard` (Definition of Done).

**Fáze 2: ověření a spuštění**
14. `web-security-review` celého kódu, `npm audit`, gitleaks.
15. Nasazení na Vercel preview, `web-security-audit` proti preview URL, ověření responzivity, klávesnice, kontrastu, konzole a Lighthouse.
16. Přesměrování starých adres, přepnutí domény, `web-security-audit` proti produkci, zápis do `.claude/security/AUDIT-LOG.md`.

**Fáze 3: po spuštění**
17. `seo-new-site-audit`: Search Console, sitemap, indexace, interní prolinkování, Google Business Profile a Firmy.cz (sekce 8).
18. Po měsíci bez problémů HSTS `preload`, dále jednou měsíčně `web-security-audit`.
19. Doplňování fotek a textů od klienta do `src/content/`, bez zásahu do komponent.

---

## 13. VÝSLEDNÝ DOJEM

Web má na první pohled působit jako dílna dobrého řemeslníka: klidný, poctivý, teplý, s ohněm, který zaujme, ale neřve. Nesmí být poznat, že vznikl v AI nástroji. Musí být rychlý, bezchybný na mobilu a vést návštěvníka k jediné akci: zavolat nebo napsat panu Učíkovi. Návštěvník má mít pocit, že web navrhl někdo, kdo pana Učíka i jeho řemeslo dobře zná.

---

**Poznámka pro Claude Code:** Piš čistý, okomentovaný kód s konzistentní strukturou a pojmenováním. Projekt postav tak, aby šlo doplnit fotky a texty bez zásahu do struktury kódu. Před dokončením každé stránky si polož otázku: „Vypadá to jako záměrná práce pro tohoto klienta, nebo jako generická šablona?“ Pokud to druhé, přepracuj to podle sekce 0.