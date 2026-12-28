# memory/memory.md — živý stav projektu

Co se skutečně stalo, kde projekt je a proč. Pravidla formátu: `memory/pravidla.md`. Zadání a fakta o klientovi: `web-project-brief.md`. Bezpečnost (až vznikne): `.claude/security/STATE.md`.

## Aktuální stav

- **Projekt:** web pro Kovářství Jiří Učík (zakázkové a umělecké kovářství, Žitenice u Litoměřic), doména kovarstviucik.cz.
- **Fáze:** fáze 1 (kroky 1–13) hotová s pracovními slugy (2026-10-05). Všechny stránky z brief §3 existují, build 40 stránek. Probíhá fáze 2 (2026-10-06): krok 14, pak 15. Krok 16 (produkce) čeká na fázi 0.
- **Stack:** Next.js 16.5.3 (App Router, Turbopack) + React 19.3 + TypeScript 5.9, CSS Modules + tokeny v `src/styles/tokens.css`, Vercel (projekt `kovarstvi-ucik`, zatím jen preview). Bez backendu, databáze, API klíčů a formuláře.
- **Skilly:** 17 lokálních v `.claude/skills/`, přehled v `AGENTS.md` §6.
- **Copywriting:** od 2026-12-19 podle skillu `copywriting-ucik` (vzor kovarstvi-noha.cz). Plný přepis textů čeká na odpovědi pana Učíka v `podklady/rozhovor-a-foceni.md`.
- **Redesign:** styl „Výheň na světle“ na větvi `redesign`, commitnutý, od 2026-12-27 sloučený do `main` (PR #3) a venku na https://ucik-kovarstvi-web.vercel.app s noindex. Předchozí kobaltová verze je v `git stash` jako „zaloha: kobalt na pisku pred ohnivym redesignem 2026-12-19“. Čeká na posouzení uživatelem.
- **Další krok:** kroky 14–15 hotové (2026-10-06). Fáze 3 je připravená předem (2026-10-06), checklist je v `memory/faze-3.md`. Ostře se spustí až po fázi 0 (keyword research) a kroku 16 (přesměrování, doména, produkce).

## Klíčová rozhodnutí

Bez výslovného pokynu uživatele se znovu neotevírají. Zdroj: `web-project-brief.md` a `CLAUDE.md` ve stavu k 2026-10-05.

- **2026-10-05** — Vícestránkový web se skutečným routováním podle mapy rout v brief §3 (16 kategorií v 6 skupinách). Next.js (App Router) + TypeScript, Vercel. Závazné.
- **2026-10-05** — Slugy v brief §3 jsou pracovní, ověří se keyword researchem ve fázi 0 a schválená tabulka bude v `memory/keywords.md`. Struktura rout se tím nemění, po spuštění se nemění ani slugy. Jedno hlavní slovo = jedna stránka, města bez vlastních stránek.
- **2026-10-05** — Postup ve fázích 0–3 podle brief §12. Vlastní git repo vznikne `git init` ve složce projektu ve fázi 1, krok 1 (kvůli Vercelu).
- **2026-10-05** — Bez poptávkového formuláře (rozhodnutí klienta). Kontakt jen `tel:` a `mailto:`, „Chci podobné“ otevírá předvyplněný e-mail. CSP `form-action 'none'`.
- **2026-10-05** — Bez analytiky a cookies, proto bez cookie lišty a bez zásad ochrany osobních údajů.
- **2026-10-05** — Fonty přes `next/font` (self-hosted), žádné Google CDN za běhu.
- **2026-10-05** — ~~Design „Světlo výhně“~~ (zrušeno 2026-12-12/19, viz níže).
- **2026-10-05** — Logo: dočasný textový wordmark (od 2026-12-19 v Albert Sans), dokud uživatel nedodá SVG. Logo Claude nekreslí.
- **2026-12-19** — Na výslovný pokyn uživatele navrhl logo Claude (vědomě přepisuje rozhodnutí z 2026-10-05 a koncept z brief §2: U s volutami, kovadlina, plamen, Cinzel). Znak: kované U z jednoho prutu, levá noha stočená do voluty s kuličkou, pravá rovná. Nápis: kované U + ČÍK v Albert Sans 400. Logo je vždy jednobarevné, žár do něj nepatří. Soubory v `podklady/logo/`. Do webu se vloží až po schválení.
- **2026-12-19** — Uživatel logo schválil („líbí se mi a skvěle pasuje k webu“) a je ve webu: hlavička název UČÍK, patička celé světlé logo, favicona, OG obrázek. Barvy loga: saze #1B1613, na tmavém kost #EFE4CF.
- **2026-10-05** — Fotky: jen `PhotoSlot` placeholdery, nikdy fotobanky ani AI obrázky. Data v `src/content/`.
- **2026-12-19** — **Fotky ze stávajícího webu klienta** (fotogalerie kovarstviucik.cz) se používají jako skutečné fotky realizací a výrobků. Vědomě přepisuje rozhodnutí z 2026-10-05 o pouhých placeholderech. Fotobanky ani AI obrázky dál zakázané, chybějící fotky (pan Učík, dílna, postup) dál `PhotoSlot`. Rozhodl uživatel.
- **2026-10-05** — Mapa na Kontaktu jako iframe Mapy.cz, mapka regionu na úvodu jako SVG ilustrace.
- **2026-10-05** — Bezpečnost: enforcing CSP od prvního dne (nový projekt), `style-src 'unsafe-inline'` jako vědomý kompromis kvůli Next.js, HSTS bez `preload`.
- **2026-10-05** — Přesměrování 301 ze starého WordPress webu přes `redirects()` v `next.config` (známé adresy v brief §8).
- **2026-10-05** — Styly: CSS Modules + globální tokeny jako CSS proměnné v `:root` (žádný Tailwind). Důvod: plná kontrola nad detailem, žádná závislost navíc, menší riziko „Tailwind/shadcn vzhledu“ (brief §0). Rozhodl uživatel.
- **2026-10-05** — Pořadí: fáze 1 kroky 1–5 (git, Next.js, bezpečnost, tokeny, layout, komponenty) proběhnou před fází 0, protože na slugech nezávisí. Fáze 0 (keyword research) musí proběhnout **před krokem 6** (data, routy kategorií, SEO). Vědomá odchylka od pořadí v brief §12, rozhodl uživatel.
- **2026-10-05** — Keyword research (fáze 0) se přesouvá **na konec stavby, před nasazení na produkci**. Vědomě přepisuje rozhodnutí z 2026-10-05 („fáze 0 před krokem 6“). Kroky 6–13 se staví s pracovními slugy, title, H1 a meta z brief §3; po fázi 0 se přepíšou v `src/content/`. Po spuštění se slugy nemění. Rozhodl uživatel.
- **2026-10-05** — Měď `--copper` (#B5532B) má na papíře jen 4,33:1, pro malý text a text tlačítek neprojde AA. Přidán odvozený `--copper-ink` #AF502A (4,58:1), měď ztmavená o 2 % světlosti. `--copper` zůstává pro velký text, linky a plochy. `--iron` na uhlu má 2,32:1, na tmavých plochách se místo něj používá `--paper-dim` (papír 68 % + uhel, ~7:1). Brief §2 to výslovně povoluje.
- **2026-10-05** — Next.js 16: `middleware.ts` se jmenuje `proxy.ts` (funkce `proxy`). CSP s nonce je v `src/proxy.ts`, ostatní hlavičky v `next.config.ts`, obojí ze `src/lib/security.ts`. Nonce vynucuje dynamické renderování všech stránek (`connection()` v root layoutu), kompromis v `.claude/security/DECISIONS.md` 005.
- **2026-10-05** — Paměť: pět dokumentů (`CLAUDE.md`, `AGENTS.md`, `memory/index.md`, `memory/pravidla.md`, `memory/memory.md`) + `memory/activity.log` plněný hookem. Průběžný stav se vede jen tady, ne v `CLAUDE.md`. Důvod: na pokyn uživatele, skill `project-memory-system`.
- **2026-12-12** — **Redesign od nuly.** Design „Světlo výhně“ (brief §2) se celý nahrazuje, včetně motivů (voluta, barvy žáru, jiskry, krémový papír, chladnoucí přechody). Řídí se skilly `anti-ai-slop-web` a `typografie-bez-ai-slopu`. Písma jen zdarma (SIL OFL), hostovaná lokálně, CSP beze změny. Charakter: řemeslně a pevně, s historií, technicky, typografie jako hlavní vizuál. Fraunces, Source Sans 3 a Cinzel jsou podle skillů zakázané. Vědomě přepisuje rozhodnutí „Design Světlo výhně“ z 2026-10-05. Rozhodl uživatel. Brief §2, `AGENTS.md` a `CLAUDE.md` §4 přepsány 2026-12-19.
- **2026-12-19** — **Nový design systém** podle `design-taste-frontend` (rozhodnutí uživatele „aplikuj a podle pravidel uprav celý projekt“): paleta „Cobalt on sand“ a písmo Albert Sans vylosované skriptem skillu, 12sloupcová mřížka, dělicí linka sloupec 7, jedna sekce na obrazovku na úvodu, vzor podkov jako jediný ornament, pohyb jen vstup hera + zvýraznění slova + tiché mikrointerakce. Detail v brief §2. Kde skill koliduje se zadáním, platí zadání: žádné náhradní fotky z fotobank, žádný formulář, žádný statický export ani `system.js` kitu (rozbily by CSP s nonce), text 18 px místo 16 px, logo-znak „stack“ nepoužit (logo nekreslíme). Zvedání karet o 2 px vynecháno (pravidlo 09 `anti-ai-slop-web`).

- **2026-12-19** — **Styl „Výheň“** místo „Cobalt on sand“: tmavý web (saze #15110E, okuj, text popel), jediný gradient je škála žáru oceli (záře výhně zespodu, žárová linka, záře v placeholderech), zrno, odhalení při scrollu v čistém CSS, doutnání záře. Písmo Albert Sans, mřížka a struktura beze změny. Gradienty jsou výjimka z pravidla 03 `anti-ai-slop-web` (`slop-exception: 03`), pravidla 01 a 09 dál platí. Vědomě přepisuje rozhodnutí o paletě „Cobalt on sand“ z 2026-12-19. Rozhodl uživatel („modrá je příšerná, pozadí je AI slop, chci styl ohně a gradienty, minimalisticky“).
- **2026-12-19** — **Krémová plocha** místo neutrálního vápna: `--bg` #f2e9d8 (nebělené plátno), `--surface` #e6dac3, ve tmě text barvy kosti #efe4cf (druhé kolo, uživatel chtěl krémovou výraznější). Sytost záměrně nízká, žádná zlatá ani patkové písmo, aby nevznikla krémovo-zlatá paleta (pravidlo 06 `anti-ai-slop-web`). Vědomě částečně přepisuje rozhodnutí z 2026-12-12 o vyřazení krémového papíru. Rozhodl uživatel („do pozadí krémovost, špetky kvality a vkusu“). Pozn.: základ webu je od 2026-12-19 světlý („Výheň na světle“, tma jen v sekcích `.tma`), dřívější zápis o tmavém webu tím neplatí.
- **2026-12-19** — **„Výheň na světle“**: světlý neutrální základ (vápno #EFEEEB, záměrně ne krémová), žár jen jako akcent, tma (`.tma`) jen v sekci „Jak pracuji“, v závěru a patičce. Úvod v novém pořadí: hero → realizace → reference → co vykovu → průchod postupem → kovář → kde pracuji → závěr. Reference jen skutečné od klienta, do té doby `[DOPLNÍ KLIENT]`. Vědomě přepisuje celotmavou „Výheň“ z téhož dne. Rozhodl uživatel („chci světlé, minimalistické pozadí, realizace a reference hned na úvodu, provést zákazníka celým procesem“).

- **2026-12-19** — **Výrobky na jedné stránce.** Zrušeno 22 podstránek (6 skupin + 16 kategorií) i rozbalovací menu Výrobky. `/vyrobky` má 6 sekcí s kotvami a 16 boxů; klik na box otevře lightbox s fotkami (fotka boxu, realizace kategorie, u bran vzory) a „Chci podobné“. Realizace zůstávají beze změny. Vědomě přepisuje závazné rozhodnutí z 2026-10-05 o samostatných routách skupin a kategorií. Cena: slabší SEO na konkrétní dotazy (kované zábradlí, brány…); po keyword researchu lze skupinu s velkou hledaností znovu vyčlenit. Web neběží na produkci, přesměrování netřeba. Rozhodl uživatel („jedna podstránka, ne mraky dropdownů, boxy v gridu, kam doplníme fotky“).
- **2026-12-19** — **Zrušena podstránka `/jak-pracuji`.** Postup v pěti krocích je jen jako sekce na Úvodu (plné texty i fotky z dílny tam už jsou). Mění mapu rout v brief §3 i hlavní menu. Web ještě neběží na produkci, takže bez přesměrování. Rozhodl uživatel („je zbytečná, je již na homepage“).
- **2026-12-19** — Ruční nákresy kroků se přesouvají do sekce Jak pracuji na Úvodu (u textu kroku, na mobilu vedle fotky z dílny). Rozhodl uživatel.
- **2026-12-19** — **Web se staví na osobě pana Učíka**, ne na řemesle obecně: jeho tvář a jméno na první obrazovce, jeho příběh, hlas v první osobě, on „provází“ zákazníka webem. Struktura rout, stack ani design systém se nemění. Příběh a fotky jen od klienta, nic se nedomýšlí. Rozhodl uživatel.

- **2026-12-19** — **Delší texty výrobků v sekcích na `/vyrobky`**, ne v lightboxu a zatím ne na vlastních stránkách. Po fázi 0 se rozhodne, zda 2–3 nejhledanější skupiny dostanou zpět vlastní stránku. Texty vzniknou až z odpovědí klienta, do té doby se sekce nenafukují placeholdery. Rozhodl uživatel (souhlas s doporučením).
- **2026-12-19** — **Copywriting podle kovarstvi-noha.cz** (klient označil za příkladný). Přebírá se metoda (řemeslný detail, odpovědi na otázky zákazníků, faktory ceny, postup, výzva s instrukcí, důvěra z faktů), ne věty ani reklamní povrch reference. Zakotveno ve skillu `copywriting-ucik`, brief §1 a DoD v `AGENTS.md`. Rozhodl uživatel.

- **2026-12-19** — **3D skládačka příběhu na O mně** (CSS 3D, skládá se scrollováním). Vědomá výjimka z pravidla „pohyb jen ve třech prvcích“ (brief §2) a z `design-taste-frontend` (3D scény jen na tech webech). Bez nové knihovny kvůli rychlosti na mobilu, Three.js uživatel odmítl. Rozhodl uživatel. (Od 2026-12-27 jen na počítači, viz níže.)

- **2026-12-26** — **Hlavní klíčové slovo Úvodu je „umělecké kovářství Litoměřice“** (`memory/keywords.md`), v H1 i title před ním stojí jméno Jiří Učík (osobní značka). Vědomě přepisuje H1 „Vykovu Vám bránu, která vydrží generace.“ (tón schválený klientem), věta je teď první v podnadpisu hera. Hledanost v Collabimu neověřena. Rozhodl uživatel.

- **2026-12-26** — **Pozadí „vápenná omítka“**: `--bg` #f8f1e5 a `--surface` #efe4d4 s jemnou texturou tahů štětkou, tmavé sekce o stupeň teplejší a měkčí. Nahrazuje odstíny z „Krémová plocha“ (2026-12-19) a zrno přes stránku, krémový směr zůstává. Důvod: uživateli pozadí nesedělo, chtěl více „chic“ a příjemné. Konkrétní podobu navrhl Claude, čeká na posouzení uživatelem.
- **2026-12-26** — **Hlavní tlačítka v barvě sazí** (#1B1613, písmo kost #EFE4CF), v tmavých sekcích obráceně. Oranžový žár na tlačítka nepatří, zůstává jen v detailech (žárová linka, záře, podtržení, mapa, focus). Vědomě přepisuje oranžové hlavní tlačítko z „Výhně“ (2026-12-19). Zvažovaly se i třešňová #8E2A1C a rez #9A4A2A. Rozhodl uživatel („oranžová je přehnaná“).

- **2026-12-26** — **Intro animace při otevření webu**, 2 s, logo a „Umělecké kovářství / Jiří Učík“. Vědomá výjimka z pravidla „pohyb jen ve vyjmenovaných prvcích“ (doplněno do brief §2). Rozhodl uživatel.

- **2026-12-27** — **3D skládačka na O mně jen na počítači** (od 1024 px). Na tabletu a mobilu jsou kapitoly obyčejné řádky text + fotka, skládačku tam nevracet. Upřesňuje rozhodnutí z 2026-12-19. Rozhodl uživatel.

## Otevřené otázky

- **Občasné zaseknutí načítání na https://ucik-kovarstvi-web.vercel.app (zjištěno 2026-12-28, nevyřešeno).** V Chromu z počítače uživatele se část načtení zasekne: HTML dorazí, pak spojení HTTP/2 do cca 0,5 s přestane odpovídat a obrázky, písma a skripty visí. Naměřeno 2/30, 4/27 a 3/12 (Z dílny a Úvod), Kontakt 1/30. Cizí weby včetně jiného na `*.vercel.app` 0/30. Vercel nehlásí výpadek ani chyby běhu. Zda to dělala i verze z PR #3, nevíme (je za přihlášením). Další krok: vyzkoušet z jiné sítě a zařízení, pak případně podpora Vercelu. Vyřešit před krokem 16.

- **Ověřit v Collabimu „umělecké kovářství Litoměřice“** (hledanost, obtížnost) a porovnat s „kovářství Litoměřice“ a „umělecký kovář Litoměřice“. Do té doby je volba slova bez čísel.

- **Veřejná produkce `ucik-kovarstvi-web.vercel.app`** (zjištěno 2026-12-19): druhý Vercel projekt napojený na GitHub nasazuje `main` do produkce bez ochrany a bez noindex. Zapnout Vercel Authentication / odpojit Git / smazat projekt? Do rozhodnutí nesloučit PR #3.
Čeká na uživatele nebo klienta. Po zodpovězení smazat a odpověď přesunout do Rozhodnutí/changelogu.

- **Hřbitovní brána s německým nápisem, dvojramenný kříž a klika brány** (fotky od uživatele, 2026-12-28): vyrobil je pan Učík, nebo je opravoval či kopíroval podle originálu? Kde jsou a smíme místo uvést? Názvy ve `fotky-realizaci.ts` zatím popisují jen to, co je vidět.
- **Zdobený plot na kamenné podezdívce** (3 fotky z Facebooku, 2026-12-28): vyrobil ho pan Učík celý, nebo ho opravoval? A smíme uvést místo? Podle odpovědi upravit název ve `fotky-realizaci.ts`.

- **Rozhovor s panem Učíkem** podle `podklady/rozhovor-a-foceni.md` (34 otázek + focení). Bez odpovědí nejde texty webu dotáhnout na úroveň vzoru kovarstvi-noha.cz, ta stojí na faktech z dílny.

- **Reference zákazníků:** pan Učík dodá 3–5 skutečných referencí (slova zákazníka se souhlasem, jméno nebo iniciály, obec, zakázka). Bez nich sekce na Úvodu nemůže jít ven, ukazuje `[DOPLNÍ KLIENT]`.
- **Schválí uživatel vzhled „Výheň na světle“** (větev `redesign`, 2026-12-19)? Před commitem a nasazením na preview. Kobaltová verze leží v `git stash`, po schválení ji jde zahodit.
- **Výkon vs. nonce (DECISIONS 005), změřeno 2026-12-19:** A = nonce + dynamické renderování (dnes), B = statické stránky + hashe inline skriptů (patch `.claude/security/varianta-b-hashe.patch`), C = A + region funkcí `fra1` místo výchozího `iad1`. Lokálně A a B stejně rychlé (LCP mobil/slow 4G 0,6–1,7 s), na Vercelu stojí dynamické HTML ~130 ms navíc (první požadavek až ~300 ms), protože funkce běží ve Washingtonu. Doporučeno C. Rozhoduje uživatel, ověřit na preview.
- Rok začátku podnikání (1993?) a příběh pana Učíka pro stránku O mně. **Od 2026-12-19 hlavní podklad celého webu** (osobní směr): potřeba rozhovor s panem Učíkem a focení (on při práci, portrét, ruce, dílna, kroky postupu).
- Souhlasí pan Učík se zveřejněním svého portrétu (2026-12-28)? A má originál fotky ve větším rozlišení?
- Fotky ve vysoké kvalitě a ruční nákresy. Od 2026-12-28 jsou na webu fotky ze staré galerie a z Facebooku, 67 z nich má pod 800 px. Má klient originály ve vyšším rozlišení? Výměna = nahradit soubor se stejným jménem v `public/foto/realizace/`.
- **Rok 1993:** stávající web klienta (stránka „O kovářství Učík“) uvádí „na trhu kovařiny již od roku 1993“. Stačí to jako potvrzení, nebo počkat na pana Učíka?
- Úplný seznam starých URL pro přesměrování (zbylé kategorie fotogalerie, stránka „Naše služby“).
- Kdo spravuje doménu a DNS, posílá se z domény nějaký e-mail?
- Kontakt do `security.txt`.
- Nabízet i zámečnictví a kovovýrobu, jak je uvedeno v registrech? Rozhoduje i o klíčových slovech („zámečnictví Litoměřice“ jen se skutečnou službou). **Ověřeno v RŽP přes ARES 2026-12-13:** jediná živnost je „Kovářství, podkovářství“ (řemeslná, platná). Zámečnictví ani jiná živnost v RŽP není, takže zámečnictví se na webu nabízet nemůže, dokud si ho klient nenahlásí.
- Má klient Google Business Profile nebo záznam na Firmy.cz? Kdo k nim má přístup?
- Má stávající web na kovarstviucik.cz zpětné odkazy a návštěvnost (Search Console, Collabim)? Rozhoduje o ambicích klíčových slov a prioritě přesměrování.
- Hlavní konkurenti v regionu, pokud je uživatel zná (pro obtížnost ve fázi 0).
- Podklady k rozšíření textů kategorií (teď 80–120 slov, tenký obsah): materiál, povrchová úprava, typické rozměry, jak probíhá zaměření a montáž u daného typu výrobku. Jen od klienta.
- Přijímá pan Učík zákazníky v dílně (veřejná adresa v GBP), nebo jen jezdí za nimi (skrytá adresa + oblast působnosti)?

## Záměrně nehotové

Aby to budoucí session „neopravila“ jako chybu.

- **Místa určená panu Učíkovi** (rozhodl uživatel 2026-12-28, prázdné rámečky na webu už nejsou): portrét od uživatele mají `uvod-kovar-01`, `omne-portret-01` a `spolecne-zaver-portret-01` (výřezy jedné fotky v `public/foto/jiri-ucik/`, jen 640 px na šířku). Dočasně fotku dílny mají `uvod-hero-01`, `omne-zacatky-01`, `omne-remeslo-01`. Po focení se vymění za fotky pana Učíka (`podklady/rozhovor-a-foceni.md` §9). Fotkami výrobků je dál nenahrazovat. `omne-zacatky-01` ukazuje dnešní dílnu, ne začátky, alt text to nesmí tvrdit.
- **Reference na Úvodu jsou `[DOPLNÍ KLIENT]`** (`src/content/reference.ts`), protože klient žádné nedodal. Nevymýšlet.
- **Texty O mně, „slovo kováře“ na Výrobkách a věty k realizacím jsou `[DOPLNÍ KLIENT]` / prázdné**, protože chybí rozhovor s panem Učíkem (`podklady/rozhovor-a-foceni.md`). Nevymýšlet.
- **Rok 1993 se na webu nepoužívá**, dokud ho klient nepotvrdí.
- **HSTS bez `preload`.** Přidá se po měsíci bezproblémového provozu.
- **Slugy a názvy v `src/content/vyrobky.ts` jsou pracovní** (brief §3). Přepíšou se po fázi 0, struktura zůstane.
- **Mapa na Kontaktu je placeholder s odkazem na Mapy.com a `frame-src` je `'none'`.** Iframe se zapne vyplněním `mapa.embedSrc` v `src/content/kontakt.ts` (kód „Vložit mapu do stránek“ vygeneruje uživatel). Tím se CSP sama otevře pro `https://frame.mapy.cz https://mapy.com` (ověřeno 2026-10-05, frame.mapy.cz přesměrovává na mapy.com) a je to změna CSP → zápis do CSP-LOG.
- **`security.txt` nemá `Contact`**, tedy není platný. Kontakt dodá uživatel.
- **OG obrázek `public/og/og-vychozi.png` je bez fotky** (logo, obec, telefon, žárová linka). Po dodání fotek ho lze nahradit snímkem z dílny.
- **Přesměrování 301 v `next.config.ts` jsou jen pro 5 známých starých URL a míří na pracovní slugy.** Po fázi 0 zkontrolovat cíle, zbylé staré URL dodá uživatel.
- **Úvod ukazuje jen 4 ze 6 vybraných realizací a jen jednu fotku postupu a jeden portrét** (redesign 2026-12-19, jedna sekce na obrazovku). Sloty `uvod-kovar-02` a `uvod-postup-01/02/04/05` na úvodu nejsou, data v `src/content/` zůstávají.
- **Druhý „moment“ ze skillu (`picture-develops`) není použit**, potřebuje skutečné fotky. Doplní se po dodání fotek.
- **Title, H1 a meta description jsou kromě Úvodu pracovní** (z brief §3). Přepíšou se po fázi 0 v `src/content/`.
- **`LocalBusiness` nemá `sameAs` ani `AggregateRating`.** V `src/lib/seo.ts` jsou na místě TODO. `sameAs` až po vzniku GBP a Firmy.cz, hodnocení jen s reálnými recenzemi.
- **Fáze 3 se ostře nespouští** (Search Console, Bing, GBP, Firmy.cz, HSTS preload), dokud web neběží na doméně s finálními slugy. Podklady jsou v `memory/faze-3.md`.
- **`memory/keywords.md` má jen Úvod**, a to bez hledanosti a obtížnosti. Zbytek doplní fáze 0.

- **Obraz skládačky na O mně je zatím fotka dílny** (`omne.skladacka`), ne portrét. Po focení se vymění za portrét pana Učíka na výšku (deska 2:3, ořez na střed) a upraví se `sirka`/`vyska`. Pak zvážit, jestli portrét nahoře na stránce nezdvojuje obraz skládačky.

## Changelog

### 2026-12-28 — Vydání PR #4 (fotky, portrét, skládačka)
- **Co:** `redesign` sloučen do `main` (merge 571c2de), veřejná verze https://ucik-kovarstvi-web.vercel.app je aktuální.
- **Proč:** pokyn uživatele.
- **Ověřeno:** CI zelené, `npm audit` 0, hlavičky a noindex přítomné. Živě Chrome a WebKit (jádro Safari): stránky 200, fotky, lightbox, `tel:` a `mailto:` v pořádku, když se načtení nezasekne (viz Otevřené otázky). Neověřeno: Firefox, skutečný telefon.
- **Soubory:** `memory/memory.md`, `.claude/security/*`

### 2026-12-28 — Portrét pana Učíka na webu
- **Co:** portrét od uživatele nahradil dočasné fotky dílny na Úvodu (sekce Kovář), nahoře na O mně a v závěru „Ozvěte se“ na každé stránce. Dva výřezy bez sochy, která je na původní fotce, jinak beze změn obrazu. Nepoužité výřezy `dilna/kovarska-dilna-vyrez.jpg` a `dilna/ohen-ve-vyhni.jpg` smazány.
- **Proč:** pokyn uživatele.
- **Dopad:** první skutečný portrét na webu. Výřez má jen 640 × 800 px, na ostrých displejích je měkčí, chce to originál nebo focení. Na první obrazovce Úvodu zůstává výheň. CSP, hlavičky ani závislosti beze změny.
- **Ověřeno:** typecheck, lint, build; Chrome 1440, 820 a 390 px bez chyb. Neověřeno: Safari, Firefox, skutečný telefon. Nasazeno 2026-12-28 (PR #4).
- **Soubory:** `public/foto/jiri-ucik/*`, `src/content/{uvod,omne}.ts`, `podklady/rozhovor-a-foceni.md`

### 2026-12-28 — Fotky dílny do prázdných míst, brána a kříž do galerie
- **Co:** 12 fotek od uživatele. Výheň, dílna a voluty (8 souborů včetně výřezů v nové složce `public/foto/dilna/`) vyplnily 6 prázdných míst na Úvodu, O mně a v závěru každé stránky. V části Z dílny nahradily 2 ukázková místa 3 fotky (`ukazka` z typu `Realizace` zrušeno). Do galerie přibylo 5 fotek v Branách a plotech (hřbitovní brána, klika) a 4 v Zakázkách na přání (kříž). `PhotoSlot` a lightbox umí poměr 9:16, aby se fotky na výšku neořízly.
- **Proč:** pokyn uživatele (dát fotky do prázdných míst i do projektu). Přepisuje pravidlo, že tato místa zůstanou do focení prázdná.
- **Dopad:** na webu není žádný prázdný rámeček na fotku. Ze čtyř skoro stejných snímků brány jsou dva celé a dva jako detaily. Klika je oříznutá, aby nebyla vidět SPZ přívěsu. Bez metadat, CSP a `remotePatterns` beze změny.
- **Ověřeno:** typecheck, lint `src`, build; Chrome 1440, 820 a 390 px (Úvod, O mně, 3 části Realizací, Výrobky, Kontakt): 0 rozbitých obrázků, bez přetoku, konzole čistá, lightbox a „Chci podobné“ fungují. Neověřeno: Safari (lokálně nejde kvůli `upgrade-insecure-requests`), Firefox, skutečný telefon. Nasazeno 2026-12-28 (PR #4).
- **Soubory:** `public/foto/dilna/*`, `public/foto/realizace/{brany-a-ploty,zakazky-na-prani}/*`, `src/content/{uvod,omne,realizace,fotky-realizaci}.ts`, `src/components/photo-slot/PhotoSlot.tsx`, `src/components/galerie/Lightbox.tsx`, `podklady/rozhovor-a-foceni.md`

### 2026-12-28 — Fotky z facebookového profilu klienta
- **Co:** Z profilu Kovářství Jiří Učík na Facebooku prošlo porovnáním všech 61 veřejných fotek: 43 už na webu bylo, 1 je na Facebooku dvakrát, 17 bylo nových. Nové jsou v galerii (8 Brány a ploty, 2 Zábradlí, 3 Nábytek a interiér, 2 Zakázky na přání, 1 Krby, 1 Kování), kříž navíc i v části Z dílny. U 19 stávajících fotek je soubor nahrazen větší verzí z Facebooku se stejným jménem. Názvy popisují jen to, co je vidět, vzor ani místo se nedoplňovaly (na Facebooku u fotek není text).
- **Proč:** pokyn uživatele (přidat z Facebooku fotky, které v projektu chybí).
- **Dopad:** 347 souborů, 71 MB. Placeholdery v části Z dílny mají nově ID `-12` a `-13`. Na Facebooku není žádná fotka pana Učíka, rukou při práci ani dílny zvenku, všech 9 míst proto dál čeká na focení (fotkami výrobků se nevyplňují). CSP a `remotePatterns` beze změny, fotky jsou uložené lokálně bez metadat.
- **Soubory:** `public/foto/realizace/**`, `src/content/fotky-realizaci.ts`, `podklady/rozhovor-a-foceni.md`

### 2026-12-27 — O mně: 3D skládačka jen na počítači
- **Co:** pod 1024 px je scéna skládačky skrytá a kapitoly jsou řádky ve stejných sloupcích jako představení s portrétem (tablet text vlevo a fotka vpravo, mobil pod sebou). Dílna tam má vlastní fotku (`omne-dilna-01`), na počítači ji dál zastupuje složený obraz. Vzhled na počítači beze změny.
- **Proč:** na pokyn uživatele.
- **Dopad:** jen O mně. Na mobilu se fotky dílků nestahují a scroll skládačky se nepočítá. CSP, hlavičky ani závislosti beze změny.
- **Ověřeno:** typecheck, lint `src`, build; Chrome 1440, 1024, 1023, 820 a 390 px (bez přetoku, v konzoli jen známé `browsing-topics`), i přechod okna z 390 na 1440 px. Neověřeno: Safari, Firefox, skutečný telefon. Nasazeno 2026-12-28 (PR #4).
- **Soubory:** `src/components/skladacka/{SkladackaPribehu.tsx,SkladackaPribehu.module.css,PrubehSkladacky.tsx}`, `src/app/o-mne/page.tsx`, `web-project-brief.md`, `AGENTS.md`

### 2026-12-27 — Noindex na adresách *.vercel.app, sloučení PR #3 do main
- **Co:** `next.config.ts` posílá `X-Robots-Tag: noindex` jen pro hosty `*.vercel.app`. Pak sloučení PR #3 (`redesign` → `main`), tedy vydání aktuální verze na https://ucik-kovarstvi-web.vercel.app.
- **Proč:** rozhodl uživatel (chce všude jednu, nejnovější verzi). Web má placeholdery a `[DOPLNÍ KLIENT]`, proto zatím nemá být ve vyhledávačích.
- **Dopad:** na kovarstviucik.cz pravidlo neplatí, při spuštění se nic neodstraňuje. Adresa zůstává veřejná pro každého s odkazem. Není to krok 16, doména ani fáze 0 se nemění.
- **Ověřeno:** typecheck, lint, build, `npm audit` 0; lokálně podle hlavičky Host: `*.vercel.app` noindex, `kovarstviucik.cz` a `www` bez něj.
- **Výsledek:** PR #3 sloučen (merge fb7f535), produkce ověřena: 5 stránek, robots a sitemap 200, `/neexistuje` a `/.env` 404, bezpečnostní hlavičky, noindex, `tel:` a `mailto:` v HTML, konzole bez chyb kromě známého `browsing-topics`. Neověřeno: Safari, Firefox, skutečný telefon.
- **Soubory:** `next.config.ts`, `.claude/security/DECISIONS.md`

### 2026-12-27 — Push větve redesign a preview s představením na O mně
- **Co:** na pokyn uživatele commit f63f9b2 (představení na O mně, intro 3 s), push `redesign` na origin a preview přes dočasný worktree: https://kovarstvi-ucik-64unq8r94-sobotkakrystof5-pngs-projects.vercel.app. PR #3 nesloučen, produkce beze změny.
- **Ověřeno:** typecheck, lint `src`, build, gitleaks, `npm audit` 0; lokálně snímky O mně (1440 a 500 px) a Úvodu, konzole bez chyb kromě známého `browsing-topics`; preview stránky, robots a sitemap 200, `/neexistuje` a `/.env` 404, bezpečnostní hlavičky, noindex, bez přihlášení 302, `tel:` a `mailto:` v HTML.
- **Neověřeno:** Safari, Firefox, skutečný telefon, vzhled v prohlížeči přímo na preview.
- **Mimo commit:** kopie tří skillů v `.agents/skills/` (`copywriting-ucik`, `design-taste-frontend`, `emil-design-eng`), v repu už jsou v `.claude/skills/`.

### 2026-12-26 — Intro prodlouženo z 2 na 3 s
- **Co:** pomalejší tah znaku (1,5 s) a delší výdrž hotového loga s názvem, vstup hera se posunul (`--intro` 2560 ms, úklid 5500 ms).
- **Proč:** na pokyn uživatele. Přepisuje délku 2 s z téhož dne.
- **Dopad:** izolované. Při další změně délky srovnat časy v `Intro.module.css`, `--intro` v `globals.css` a `UKLID_MS` v `Intro.tsx`.
- **Soubory:** `src/components/intro/`, `src/app/globals.css`, `web-project-brief.md`

### 2026-12-26 — Push větve redesign a preview s intro animací
- **Co:** na pokyn uživatele commit 72a3fcd, push `redesign` na origin (2925c05..72a3fcd, včetně 7 starších commitů) a preview přes dočasný worktree: https://kovarstvi-ucik-ewh7iap04-sobotkakrystof5-pngs-projects.vercel.app. Rozdělané představení na O mně (jiná session) v něm není. PR #3 nesloučen, produkce beze změny.
- **Ověřeno:** lint, build, gitleaks, `npm audit` 0; preview stránky, robots a sitemap 200, `/neexistuje` a `/.env` 404, bezpečnostní hlavičky, noindex, bez přihlášení 302, intro, `tel:` a `mailto:` v HTML.
- **Neověřeno:** Safari, Firefox, skutečný telefon, vzhled v prohlížeči přímo na preview.

### 2026-12-26 — Intro animace při otevření webu
- **Co:** dvousekundové intro: kované U se vytáhne jedním tahem, vedle něj „Umělecké kovářství / Jiří Učík“, pod nimi žárová linka, plocha se rozplyne do stránky a teprve pak nastupuje hero. Klik, klávesa nebo scroll ho přeskočí.
- **Proč:** na pokyn uživatele.
- **Dopad:** hraje při každém načtení stránky (i přímý vstup na podstránku a obnovení), při navigaci uvnitř webu ne. Nic neukládá (žádné cookies ani sessionStorage, kvůli rozhodnutí „bez cookie lišty“). Vstup hera se posouvá proměnnou `--intro`. Při omezeném pohybu se nezobrazí. CSP a závislosti beze změny. Při změně loga znovu spustit `podklady/logo/generator/intro.mjs`.
- **Ověřeno:** typecheck, lint `src`, build; produkční build v Chrome 1440 a 375 px: 1991 ms, bez přetoku, bez JS skončí, přeskočení, omezený pohyb, návrat na Úvod bez opakování. Neověřeno: Safari, Firefox, skutečný telefon.
- **Zjištěno:** `npm run lint` padá na souborech skillu v `.agents/` (ne na webu), v `eslint.config` chybí výjimka.
- **Soubory:** `src/components/intro/`, `src/content/znak-intro.ts`, `podklady/logo/generator/intro.mjs`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/uvod.module.css`, `web-project-brief.md`, `AGENTS.md`

### 2026-12-26 — Preview: tlačítka v barvě sazí, O mně bez oblíbené zakázky
- **Co:** na pokyn uživatele commit 3084ed8 a preview z něj přes dočasný worktree: https://kovarstvi-ucik-dv0av6eqo-sobotkakrystof5-pngs-projects.vercel.app. Rozdělané změny jiné session (intro, představení na O mně) v něm nejsou. Větev není pushnutá, PR #3 nesloučen, produkce beze změny.
- **Ověřeno:** lint, build, gitleaks, `npm audit` 0; preview stránky, robots a sitemap 200, `/neexistuje` a `/.env` 404, bezpečnostní hlavičky, noindex, bez přihlášení 302, `tel:` a `mailto:` v HTML.
- **Neověřeno:** Safari, Firefox, skutečný telefon.

### 2026-12-26 — O mně: představení vedle portrétu
- **Co:** portrét zmenšen z 5 na 4 sloupce a přesunut doprava, vlevo nový text „Od vrat po svícen“ (co kove, zaměření a návrh zdarma, doprava a montáž). Na tabletu 7 + 5 sloupců, na mobilu nejdřív fotka, pak text.
- **Proč:** na pokyn uživatele, vedle portrétu bylo prázdno.
- **Dopad:** jen O mně. Text stojí na faktech z brief §1, bez životopisu a bez roku 1993. Příběh dál čeká v kapitolách jako `[DOPLNÍ KLIENT]`. Ověřeno: typecheck, lint, snímky 1440, 1100, 820 a 500 px. Neověřeno: build.
- **Soubory:** `src/content/omne.ts`, `src/app/o-mne/page.tsx`, `src/app/o-mne/o-mne.module.css`

### 2026-12-26 — O mně: zrušena kapitola „Zakázka, na kterou rád vzpomínám“
- **Co:** kapitola i její místo pro fotku `omne-zakazka-01` smazány. 3D skládačka má 4 dílky místo 5: pravý dílek (Jak přemýšlím o práci) je nově vysoký přes dva řádky, Dílna zůstává široká dole.
- **Proč:** na pokyn uživatele. Nevracet.
- **Dopad:** počet kapitol v `omne.kapitoly` + Dílna musí sedět s `DILKY`. Otázka 6 v rozhovoru zůstává jako možný podklad pro popisky realizací.
- **Soubory:** `src/content/omne.ts`, `src/components/skladacka/geometrie.ts`, `src/components/skladacka/SkladackaPribehu.tsx`, `podklady/rozhovor-a-foceni.md`

### 2026-12-26 — Tlačítka: saze místo oranžové
- **Co:** nové tokeny `--cta`, `--cta-hover`, `--cta-ink` (v `.tma` a `.surface-inv` obrácené) nahradily `--accent-hot` a `--accent-ink`. Platí pro hlavní tlačítka, mobilní lištu, aktivní filtr v Realizacích a „Přeskočit na obsah“. Vedlejší tlačítko má při najetí rámeček v barvě textu místo oranžového.
- **Proč:** na pokyn uživatele, oranžová byla přehnaná.
- **Dopad:** všechny stránky. Kontrast písma tlačítek 14,24:1. Brief §2 a `AGENTS.md` §4 srovnány. Bez bezpečnostních změn.
- **Soubory:** `src/styles/tokens.css`, `src/components/akce/Akce.module.css`, `src/components/akce/Akce.tsx`, `src/components/realizace/StrankaRealizaci.module.css`, `src/app/globals.css`, `web-project-brief.md`, `AGENTS.md`

### 2026-12-26 — Preview: vápenná omítka a SEO Úvodu
- **Co:** na pokyn uživatele commit 278fca3 a preview z něj přes dočasný worktree: https://kovarstvi-ucik-a8algelzd-sobotkakrystof5-pngs-projects.vercel.app. Větev není pushnutá, PR #3 nesloučen, produkce beze změny.
- **Ověřeno:** typecheck, lint, build, gitleaks, `npm audit` 0; preview stránky, robots a sitemap 200, `/neexistuje` a `/.env` 404, bezpečnostní hlavičky, noindex, bez přihlášení 302; `tel:`, `mailto:` a „Chci podobné“ v HTML; textura se načítá.
- **Neověřeno:** Safari, Firefox, vzhled v prohlížeči přímo na preview (lokálně ano: desktop, tablet, mobil).

### 2026-12-26 — Jméno Jiří Učík v H1 a title Úvodu
- **Co:** H1 „Jiří Učík, umělecké kovářství Litoměřice“, title „Jiří Učík | Umělecké kovářství Litoměřice“. Z podnadpisu hera vypuštěno „Jsem Jiří Učík“, aby se jméno neopakovalo.
- **Proč:** na pokyn uživatele, web je osobní značka.
- **Dopad:** přepisuje znění z předchozího záznamu téhož dne. Izolované na Úvod.
- **Soubory:** `src/content/uvod.ts`, `web-project-brief.md`

### 2026-12-26 — Pozadí: vápenná omítka místo ploché béžové
- **Co:** Světlejší a čistší krémová, pod obsahem bezešvá textura natřené omítky (počítaná skriptem, žádná fotka ani AI obrázek). Zrušeno zrno přes celou stránku (šedilo plochu i fotky). Podkovy v sekci Kovář překresleny na drobnou vlasovou linku. Tmavé plochy měkčí, záře výhně omezena na 30rem od spodní hrany (v „Jak pracuji“ se rozlévala do hněda). `themeColor` srovnán s plochou.
- **Proč:** pokyn uživatele: pozadí nesedí, má být více chic a příjemné.
- **Nefungovalo:** výrazné mraky v textuře (vypadaly jako skvrny), silné tahy štětin (škrábance), textura spolu s podkovami (dva vzory se bily).
- **Dopad:** všechny stránky, jen vzhled. CSP beze změny (lokální soubor). OG obrázek a `podklady/logo/index.html` mají starší odstíny.
- **Soubory:** `src/styles/tokens.css`, `src/app/globals.css`, `src/app/layout.tsx`, `public/textura/omitka.webp`, `podklady/pozadi/generator.mjs`, `web-project-brief.md`, `AGENTS.md`

### 2026-12-26 — SEO Úvodu na „umělecké kovářství Litoměřice“
- **Co:** Nové H1, title „Umělecké kovářství Litoměřice | Kovář Jiří Učík“ a description (dílna v Žitenicích, zaměření a návrh zdarma, kování, doprava i montáž, kraje a Praha; telefon se do ní nevešel). Původní H1 je první věta podnadpisu. Text „Kde pracuji“ jmenuje kraje. JSON-LD `LocalBusiness`: nový popis, `areaServed` = 3 kraje + 16 měst, `hasOfferCatalog` (6 skupin výrobků jako `Service`, zaměření a návrh za 0 Kč, doprava a montáž bez ceny). Na Úvodu nově `WebSite`.
- **Proč:** na pokyn uživatele. Skupiny nejsou `Product`, protože bez ceny a recenzí by je test Googlu hlásil jako chybu.
- **Dopad:** `LocalBusiness` je na všech stránkách. Ověřeno: typecheck, lint, HTML v dev serveru, snímky hera 1440 a 500 px. Neověřeno: Rich Results Test (web není na doméně), produkční build.
- **Soubory:** `src/content/uvod.ts`, `src/content/oblast.ts`, `src/lib/seo.ts`, `src/app/page.tsx`, `memory/keywords.md`, `memory/index.md`, `web-project-brief.md`

### 2026-12-26 — Z hera Úvodu odstraněna tři fakta
- **Co:** pod tlačítky v heru zmizel řádek „Dílna v Žitenicích u Litoměřic / Zaměření a návrh zdarma, kování, doprava i montáž / Ústecký, Liberecký a Středočeský kraj, Praha“ včetně dat a stylů.
- **Proč:** na pokyn uživatele.
- **Dopad:** místo dílny a montáž zůstávají v podnadpisu hera, kraje v sekci „Kde pracuji“, zaměření a návrh zdarma v kroku postupu a v hlavičce `/vyrobky`. Brief §2 a §4 srovnány.
- **Soubory:** `src/content/uvod.ts`, `src/app/page.tsx`, `src/app/uvod.module.css`, `web-project-brief.md`

### 2026-12-19 — Zjištění: veřejná produkce v druhém Vercel projektu, PR #3 nesloučen
- **Co:** PR #3 (`redesign` → `main`) otevřen, CI zelené, **nesloučen**. Vedle projektu `kovarstvi-ucik` (ruční `vercel deploy`, jen preview) existuje projekt `sobotkakrystof5-pngs-projects/ucik-kovarstvi-web` (založen 2026-10-13, napojený na GitHub): každý push dělá preview, každé sloučení do `main` **produkční deploy**. Poslední produkce z merge PR #2 (2026-12-19). https://ucik-kovarstvi-web.vercel.app vrací 200 **bez přihlášení a bez `x-robots-tag: noindex`**, robots.txt `Allow: /`, canonical `https://kovarstviucik.cz`. Web ve fázi návrhu (placeholdery, `[DOPLNÍ KLIENT]`) je tedy veřejně dostupný a indexovatelný; tvrzení „produkční deploy žádný“ v paměti neplatilo.
- **Proč nesloučeno:** sloučení by okamžitě publikovalo novou verzi na veřejnou adresu. Rozhodne uživatel (ochrana/odpojení projektu, nebo vědomě sloučit).
- **Neověřeno:** zda je adresa už v indexu Google, kdo projekt založil.

### 2026-12-19 — main sloučen do redesign (Next.js 16.5.3), nové preview
- **Co:** `origin/main` (PR #2, `next` 16.5.3, `eslint-config-next` ^16.5.3) sloučen do `redesign` (merge b905385, bez konfliktů, jen package.json a lock), `npm install`, push. Preview z čistého worktree: https://kovarstvi-ucik-al4d8bda8-sobotkakrystof5-pngs-projects.vercel.app. Větev `redesign` je 11 commitů před `main`, nic z ní od PR #1 v `main` není.
- **Ověřeno:** `npm audit --omit=dev` 0 zranitelností; typecheck, lint, build v čistém worktree; preview target preview, stránky 200, `/neexistuje` a `/.env` 404, 9 bezpečnostních hlaviček, `/_next/image` 200 image/jpeg.
- **Dopad:** běžící dev server jiné session může potřebovat restart (změněné `node_modules`).

### 2026-12-19 — Push větve redesign a preview „Výheň na světle“
- **Co:** na pokyn uživatele commit a27c026 (větší logo, zápisy jiné session), push `redesign` na origin (c6939f4..1fafc04), preview z commitu 1fafc04 přes dočasný worktree (rozdělané změny skládačky jiné session v pracovní složce do deploye nešly): https://kovarstvi-ucik-kne9ksrre-sobotkakrystof5-pngs-projects.vercel.app. Git integrace Vercelu preview po pushi nevytváří, nasazuje se ručně `vercel deploy`.
- **Ověřeno:** lint, build, gitleaks (3 commity, bez nálezu); `vercel inspect` → target preview; `/`, `/vyrobky`, `/realizace`, `/o-mne`, `/kontakt`, robots, sitemap 200, `/neexistuje` a `/.env` 404; CSP s nonce, HSTS, X-Frame-Options DENY, nosniff, Referrer/Permissions-Policy, COOP/CORP, noindex; `tel:`, `mailto:` a předvyplněné „Chci podobné“ v HTML; na úvodu žárové linky, reference a výzva postupu.
- **Neověřeno:** vzhled a animace v prohlížeči na preview (za Vercel Authentication), mobil, Safari. Větev `redesign` je dál na `next` 16.3.8 (oprava 16.5.3 jen v `main` přes PR #2), před produkcí sloučit `main`.

### 2026-12-19 — Copywriting podle metody kovarstvi-noha.cz (bez rozhovoru)
- **Co:** Texty skupin na `/vyrobky` začínají situací zákazníka a končí instrukcí, co poslat (u krbů a nábytku nově). Brány mají odstavec o povrchu (žárový/galvanický zinek, barva podle vzorníku). Jako důvěra z faktů přibyly jmenované restaurátorské zakázky (meč z litoměřické katovny, kříž na kostele v Litoměřicích, ručičky hodin v Lovosicích) na `/vyrobky`, v sekci Kovář na úvodu a na O mně. Hlavička `/vyrobky` uvádí zaměření a návrh zdarma a z čeho je cena. Úvod Kontaktu a závěr `/vyrobky` říkají, co poslat. Předvyplněný e-mail „Chci podobné“ má pole „Kam to má přijít“, „Přibližné rozměry“ a „Fotku místa přikládám“.
- **Proč:** pokyn uživatele aplikovat copywriting podle vzoru Noha. Použita jen fakta z brief §1 (starý web klienta), nic nového. Technické detaily (profily, spoje, kotvení, doby výroby), časté dotazy a rozhodovací pomůcky dál čekají na rozhovor (`podklady/rozhovor-a-foceni.md`).
- **Dopad:** texty a mailto, struktura beze změny. Typecheck a lint prošly, `/vyrobky` ověřeno v dev serveru. Vizuálně neprocházeno.
- **Soubory:** `src/content/vyrobky.ts`, `src/content/uvod.ts`, `src/content/omne.ts`, `src/content/kontakt.ts`, `src/app/vyrobky/page.tsx`, `src/app/kontakt/page.tsx`

### 2026-12-19 — 3D skládačka na O mně výraznější
- **Co:** Scéna skládačky je tmavý panel „u výhně“ (saze, záře žáru zespodu, rádius 20 px) v pravé polovině obsahu, bez rozmazání do stran. Deska je větší (max 40rem / 72 % panelu, start ve scale 0,84 místo 0,72), panel vyšší. Dílky leží na ponku těsně kolem desky (`DILKY.ponk` v `geometrie.ts`), takže nevylétají k okrajům stránky. Hrany dílků jsou ocelové a v letu se rozžhaví do žluta. Na mobilu panel s okraji a zaoblením místo přes celou šířku, deska 70 %. Ze stolu odebrán vzor podkov (na tmě nebyl vidět). Brief §2 doplněn o tento tmavý panel.
- **Proč:** uživatel skládačku ponechal, ale byla „moc mid a malá, nikdo si jí nevšimne“, a nechtěl, aby zasahovala až do stran.
- **Dopad:** jen O mně. Ověřeno: typecheck, lint, desktop 1280 px v prohlížeči ve všech fázích, konzole bez chyb. Neověřeno: mobil v prohlížeči (iframe blokuje X-Frame-Options, okno nejde zmenšit).
- **Soubory:** `src/components/skladacka/{SkladackaPribehu.tsx,SkladackaPribehu.module.css,geometrie.ts}`, `web-project-brief.md`

### 2026-12-19 — Větší logo a vyšší hlavička
- **Co:** hlavička `--nav` 72 → 96 px (mobil 56 → 64 px), název UČÍK 30 → 46 px (mobil 32 px). Popisek „umělecký kovář“ jen od 900 px, pod tím by se s tlačítky nevešel. `Wordmark` dává `<img>` atributy width/height v zobrazené velikosti místo přirozených 2698×960.
- **Proč:** uživatel chtěl, aby logo v hlavičce mělo váhu („klidně navbar natáhni“). Na jeho screenshotu (Safari, dev) se nenačetl CSS modul loga a SVG vyskočilo přes celé hero; atributy tomu teď brání.
- **Dopad:** vše, co počítá s `--nav` (scroll-padding, sticky skládačka, hero na úvodu, kotvy), se posune automaticky. Desktop ověřen v Chromu, tablet a mobil jen výpočtem šířek (okno prohlížeče nešlo zmenšit).
- **Soubory:** `src/styles/tokens.css`, `src/components/layout/Wordmark.tsx`, `src/components/layout/Wordmark.module.css`

### 2026-12-19 — Logo potvrzeno jako schválené
- **Co:** Z otevřených otázek briefu (§11) odebráno „Finální SVG logo“. Brief §2, CLAUDE.md §4 a rozhodnutí v memory.md už schválení uváděly (zapsala session s logem).
- **Proč:** uživatel znovu potvrdil, že je logo schválené.
- **Dopad:** izolované, jen dokumentace.
- **Soubory:** `web-project-brief.md`

### 2026-12-19 — Odstraněny všechny eyebrows
- **Co:** Smazány poslední štítky nad nadpisy: „Chyba 404“ na stránce 404 a „Dílek X z 5“ nad kapitolami 3D skládačky na O mně. Zrušena nepoužívaná globální třída `.stitek` a `.cislo` ve skládačce. Prop `stitek` v `HlavickaStranky` zůstává (slouží drobečkům, nad H1 se nezobrazuje).
- **Proč:** pokyn uživatele „odstraň z webu veškeré eyebrows“. Web je nemá používat vůbec.
- **Dopad:** pořadí kapitol skládačky už není napsané textem, ukazuje ho jen 3D scéna. Typecheck a lint prošly.
- **Soubory:** `src/app/not-found.tsx`, `src/app/not-found.module.css`, `src/app/globals.css`, `src/components/skladacka/SkladackaPribehu.tsx`, `src/components/skladacka/SkladackaPribehu.module.css`, `web-project-brief.md` §4 (eyebrows mezi nepřebíranými prvky skillu), `AGENTS.md`

### 2026-12-19 — Preview se 3D skládačkou
- **Co:** Build prošel, nasazeno `vercel deploy` jako preview (ověřeno `vercel inspect`): https://kovarstvi-ucik-bofu7mxgi-sobotkakrystof5-pngs-projects.vercel.app, commit 92b6681. Review a audit bez nových nálezů (AUDIT-LOG).
- **Neověřeno:** skládačka na skutečném telefonu a v Safari. Preview je za Vercel Authentication.
- **Dopad:** izolované.

### 2026-12-19 — Preview s fotkami ze starého webu
- Nasazen commit d76339d na preview https://kovarstvi-ucik-oq2xzs9qm-sobotkakrystof5-pngs-projects.vercel.app.
- Hlavičky, routy, fotky, `tel:`/`mailto:` a „Chci podobné“ ověřeny přes `vercel curl`, zápis v `.claude/security/AUDIT-LOG.md`. Patch varianty B (hashe) nenasazen, čeká na rozhodnutí uživatele.

### 2026-12-19 — Kontrola nákresů v sekci Jak pracuji, popisky z dat
- **Co:** Popisky pod obrázky kroků už nejsou napevno („Ruční nákres“ / „V dílně“), berou `popis` z `postup.ts` (první písmeno velké přes `::first-letter`). Důvod: souběžná session doplnila skutečné fotky a u kroku 2 je na místě „dílny“ nákres mříže se zámkem, u kroku 5 namontovaná brána, takže pevný popisek lhal.
- **Ověřeno:** typecheck, lint, build; Playwright v Chrome 1440 px a 390 px (kroky 1–3): nákresy se zobrazují, na desktopu u textu a vedle lepicího panelu, na mobilu dva sloupce; bez vodorovného přetékání, bez duplicitních id, menu bez Jak pracuji, `/jak-pracuji` vrací 404, sitemap ji neobsahuje, v konzoli jen známé varování `browsing-topics`.
- **Neověřeno:** tablet (768 px), kroky 4–5 vizuálně.
- **Soubory:** `src/app/page.tsx`, `src/app/uvod.module.css`

### 2026-12-19 — O mně jako 3D skládačka příběhu
- **Co:** Kapitoly O mně (4 kapitoly + Dílna) jsou nově sekce se skládačkou: vlevo text kapitol, vpravo přilepená 3D scéna (na mobilu nahoře přes celou šířku). Pět železných dílků leží rozházených na ponku se vzorem podkov, při scrollování se dílek kapitoly zvedne, cestou se otočí lícem nahoru, hrany mu prohřeje žár, zapadne do desky. Po Dílně se ponk srovná čelem a dílky dají jednu fotku (zatím restaurování kříže v dílně). Pod scénou lišta průběhu ve škále žáru, u kapitol štítek „Dílek N z 5“.
- **Technika:** čisté CSS 3D (perspektiva, preserve-3d, clip-path s tvary dílků z `geometrie.ts`), žádná knihovna. Celá animace se odvozuje z jedné proměnné `--p`, kterou zapisuje `PrubehSkladacky`. Bez JS a při `prefers-reduced-motion` je obraz složený a ponk stojí. Fotka se do všech dílků bere přes `getImageProps`, stáhne se jednou. Text kapitol zůstává HTML, scéna je `aria-hidden`.
- **Proč:** pokyn uživatele. Vybral CSS 3D místo Three.js (rychlost na mobilu), skládání při scrollu a obraz „teď dílna, po focení portrét“.
- **Dopad:** výjimka z designu (pohyb jen ve 3 prvcích), viz Rozhodnutí. Dílna už nemá vlastní fotku v kapitole, je to obraz skládačky. Fotky kapitol zůstávají pod textem. CSP, hlavičky ani závislosti beze změny. Ověřeno: typecheck, lint, konzole bez chyb, desktop 1280 px a mobil 390 px (bez horizontálního scrollu).
- **Soubory:** `src/components/skladacka/{geometrie.ts,PrubehSkladacky.tsx,SkladackaPribehu.tsx,SkladackaPribehu.module.css}`, `src/app/o-mne/{page.tsx,o-mne.module.css}`, `src/content/omne.ts`

### 2026-12-19 — Logo nasazeno do webu
- **Co:** `Wordmark` místo textu ukazuje logo: v hlavičce `public/brand/logo-nazev.svg` (30 px, vedle „umělecký kovář“, pod 640 px jen logo), v patičce `public/brand/logo-svetle.svg`. `brand.ts` přepsán na cesty a rozměry. Favicona `src/app/icon.svg` = znak na sazích. Nový OG obrázek (logo, obec, žárová linka, telefon). Světlé varianty loga sjednoceny s krémovou paletou (#E8E4DF → #EFE4CF), i v `podklady/logo/` a generátoru.
- **Proč:** uživatel logo schválil.
- **Ověřeno:** typecheck a lint bez chyb; dev server: Úvod a Kontakt na 1440 px (hlavička, patička), SVG se servíruje 200 image/svg+xml, CSP beze změny (`img-src 'self'`), v konzoli jen dřívější varování (`browsing-topics`, preload CSS).
- **Neověřeno:** mobil v prohlížeči (headless Chrome nejde zúžit pod ~500 px), build.
- **Dopad:** všechny stránky (hlavička, patička), sdílení na sítích, záložka prohlížeče. CLAUDE.md §4 a AGENTS.md aktualizovány.
- **Soubory:** `src/components/layout/Wordmark.{tsx,module.css}`, `src/content/brand.ts`, `src/app/icon.svg`, `public/brand/*`, `public/og/og-vychozi.png`, `podklady/logo/*`, `CLAUDE.md`, `AGENTS.md`, `web-project-brief.md`

### 2026-12-19 — Návrh loga
- **Co:** Navrženo logo z podkladů klienta: znak kované U (jeho kaligrafie jména se smyčkou a kuličkou, jeho voluty z mříží, rovný čtyřhran z branek), nápis kované U + ČÍK v Albert Sans 400, drobné řádky JIŘÍ / UMĚLECKÉ KOVÁŘSTVÍ v Albert Sans 500. Vzniklo 8 SVG (písmo převedené na křivky), generátor a prezentace pro klienta.
- **Zkoušeno a zamítnuto (nezkoušet znovu):** U ohnuté z tyče se žárem v ohybu (čte se jako magnet), zúžené konce nohou (rohy), oko mříže s objímkami (DNA, cívka), U ze dvou prutů sepnutých objímkou (Y, vidlička, sifon s trubkovou sponou), J + rovný prut = u (instalatérské trubky), zkrut (vrták), oranžová kulička ve volutě (ptačí hlava s okem).
- **Proč:** výslovný pokyn uživatele.
- **Dopad:** web zatím beze změny. Po schválení výměna wordmarku, favicony a OG obrázku. Brief §2 a CLAUDE.md §4 („logo sám nekresli“) jsou tím zastaralé.
- **Soubory:** `podklady/logo/*`

Nejnovější nahoře.

### 2026-12-19 — Next.js 16.5.3 (PR #2)
- **Co:** `next` 16.3.8 → 16.5.3 (připnuto), `eslint-config-next` ^16.5.3, `npm audit fix` pro semver. Upgrade v samostatném worktree (větev `upgrade-next` z `origin/main`), aby nenarušil rozdělanou práci na `redesign`. PR #2.
- **Proč:** kritické zranitelnosti v next 16.3.8 (RCE v Image Optimization API), CI `dependencies` padal od 2026-11-30.
- **Ověřeno:** audit 0 zranitelností, lint, typecheck, build, produkční server (stránky, hlavičky, CSP s nonce, obrázky), prohlížeč bez chyb, CI na PR zelené.
- **Dopad:** lokální větev `redesign` je dál na 16.3.8, dokud se do ní nesloučí `main` a neproběhne `npm install` (pak restart dev serveru).

### 2026-12-19 — PR #1 sloučen do main
- **Co:** větev `redesign` (commity 5cffbee redesign + Výrobky na jedné stránce, dddd5d8 fotky a texty) pushnuta a sloučena do `main` přes PR #1 (merge commit dd18904). Větev `redesign` zůstává. Necommitnuté změny souběžné session (mj. `next.config.ts`) v PR nejsou.
- **CI:** kontrola `dependencies` padá, ale ne kvůli PR (na `main` padá od 2026-11-30): `next` 16.3.8 má kritické zranitelnosti (mj. RCE v Image Optimization API, GHSA-2464-fhr4-w9xw), oprava v next 16.5.3. Před nasazením na produkci nutné povýšit. Vercel preview prošel.
- **Neověřeno:** mobil v prohlížeči, Vercel preview vizuálně.

### 2026-12-19 — Preview s logem
- **Co:** Produkční build prošel (17 stránek). Nasazeno `vercel deploy` (preview, ne produkce): https://kovarstvi-ucik-r1zjlsb8t-sobotkakrystof5-pngs-projects.vercel.app. Logo, favicona a OG obrázek už byly v commitu 8279b94. Necommitnuté poznámky jiné session k měření výkonu (STATE.md, memory.md, `varianta-b-hashe.patch`) zůstaly mimo commit, deploy z pracovní složky je ale obsahuje (jen dokumentace, na web nemá vliv).
- **Ověřeno přes `vercel curl`:** `/`, `/kontakt`, `/vyrobky`, `/o-mne`, `/realizace` 200; `/brand/logo-*.svg`, `/icon.svg`, `/og/og-vychozi.png` 200 se správným typem; hlavičky CSP s nonce, HSTS, X-Frame-Options, `x-robots-tag: noindex`.
- **Neověřeno:** plný `web-security-audit` (záznam v AUDIT-LOG), vzhled na mobilu na preview. Větev `redesign` není pushnutá (2 commity napřed).
- **Dopad:** izolované.
- **Soubory:** `.claude/security/STATE.md`

### 2026-12-19 — Měření: nonce (A) vs. statické stránky s hashi (B)
- **Co:** V kopiích projektu ve scratchpadu postaveny obě varianty produkčním buildem a změřeny headless Chromem přes CDP (mobil 412 px, 150 ms RTT, 1,6 Mbit/s, CPU 4×, medián z 5). Pracovní složka beze změny, B uložená jako `.claude/security/varianta-b-hashe.patch`.
- **Zjištění:** (1) B podle dokumentace Next.js (`experimental.sri` + `script-src 'self'`) web rozbije: SRI pokryje jen externí skripty, inline `self.__next_f` zablokuje CSP, React nenaběhne (lightbox ani menu nefungují). (2) Funkční B potřebuje hashe inline skriptů: dvoukrokový build (`next build` → `scripts/csp-hashes.mjs` → `next build`), pevné `generateBuildId` (build ID je uvnitř inline skriptů), CSP jen na stránky. Ověřeno: deterministické, 16 hashů ze 14 stránek, všechny inline skripty pokryté, lightbox i klientská navigace fungují. (3) Lokálně A ≈ B: LCP `/` 0,82 vs 0,86–0,98 s, `/vyrobky` 0,63 vs 0,68 s, `/realizace` 1,71 vs 1,74–2,10 s (rozdíl je šum). (4) Vercel (preview `ow65pn70p`, říjen): funkce v `iad1`, dynamické HTML 285–476 ms od navázání spojení, statický soubor z CDN `fra1` 162–187 ms → dynamika stojí ~130 ms na stránku.
- **Proč:** pokyn uživatele „připrav obě varianty s čísly“. Adresa posledního preview ve STATE.md byla zastaralá (deploy smazán), opraveno.
- **Neověřeno:** C (region `fra1`) a obě varianty na Vercelu s novým designem, vyžaduje preview deploy. Lighthouse skóre (Lighthouse není nainstalovaný, měřeno vlastním skriptem, čísla nejsou přímo srovnatelná s dřívějším skóre 62).

### 2026-12-19 — Rychlejší načítání fotek
- **Co:** `next.config.ts`: v dev serveru jen WebP, AVIF jen v produkci; `images.minimumCacheTTL` 31 dní místo 4 h. Lightbox: `sizes` podle skutečné šířky fotky (`min(100vw, calc((100vh - 13rem) * poměr))`) místo `100vw`, na Retině už nechce 3840px variantu.
- **Proč:** uživatel hlásil pomalé načítání. Změřeno na dev serveru: stránky 60–200 ms, ale první požadavek na každou velikost fotky se kódoval do AVIF 0,2–1,3 s (WebP 4× rychleji). Z cache 2 ms.
- **Pozor:** při výměně fotky za soubor se stejným jménem vyprázdnit cache obrázků na Vercelu (jinak až 31 dní stará verze). Výkon produkce (Lighthouse 62) dál visí na otevřené otázce nonce/dynamické renderování.

### 2026-12-19 — Fotky klienta i do zbylých slotů mimo pana Učíka
- **Co:** Část „Z dílny“ má 10 skutečných fotek: restaurování kostelního kříže v dílně, ruční nákresy, kresby a vzorky výplní. Jsou to tytéž soubory jako u Zakázek na přání, záznamy jsou v `fotky-realizaci.ts` s `cast: 'z-dilny'`. Placeholdery „Výheň“, „Rozžhavené železo“, „Nářadí v dílně“, „Dílna v Žitenicích“ a další jsem zrušil, zůstala jen dvě místa s panem Učíkem (práce u kovadliny, kování voluty). Popis a meta části Z dílny odpovídají obsahu. Všech 5 fotek kroků postupu a nákresy 4–5 mají fotky (vzorky, nákresy, restaurování v dílně, namontovaná posuvná brána) s `popis` a `alt` podle toho, co skutečně ukazují. Slot `kontakt-dilna-01` u mapy ukazuje dílnu zevnitř (restaurování kříže), protože fotka dílny zvenku není. 4 sloty v O mně (`omne-nakres-01`, `omne-detail-01/02`, `omne-dilna-01`) doplnila podle mých hodnot souběžná session (její `omne.ts`).
- **Proč:** pokyn uživatele: použít fotky i tam, kde byl plánovaný jiný záběr, výjimkou jsou místa pro pana Učíka.
- **Dopad:** Placeholdery zůstávají jen u pana Učíka (hero, portrét na Úvodu, portrét v závěru, O mně: portrét, začátky, ruce) a u `omne-zakazka-01`, protože kterou zakázku má nejradši, ví jen on. `uvod-kovar-02` (ruce) je v datech, ale na Úvodu se nezobrazuje. Fotky 148/149 (restaurování kříže) jsou v galerii vícekrát: Zakázky, Z dílny, postup, Kontakt.
- **Ověřeno:** typecheck, lint, build; všechny `/_next/image` na Úvodu, Výrobcích, Realizacích, O mně a Kontaktu vrací 200.
- **Soubory:** `src/content/{fotky-realizaci,realizace,postup}.ts`, `src/app/kontakt/page.tsx`

### 2026-12-19 — Fotky a fakta ze stávajícího webu klienta
- **Co:** Ze starého webu kovarstviucik.cz staženo všech 334 fotek fotogalerie (16 galerií vč. stránkování), 4 přesné duplikáty vynechány. Zbylých 330 fotek jsem prošel na kontaktních arších a roztřídil podle toho, co skutečně ukazují. Šest bylo ve staré galerii zařazeno jinam: plůtek Otepy z mříží → Brány a ploty, dvířka udírny a pece z dýmníků → Dveře, dvířka, okna, garnýže z plastik → Regály, police, držáky. Fotky jsou zmenšené na max. 2000 px, bez EXIF/GPS, v `public/foto/realizace/<cast>/` (62 MB). Data jsou v novém `src/content/fotky-realizaci.ts` (název, kategorie, vzor, místo jen od klienta, poměr podle skutečné fotky). `realizace.ts` z nich staví realizace, „Z dílny“ zůstává 9 placeholderů. Fotky dostalo všech 16 boxů Výrobků, 11 vzorů bran, 3 dlaždice „Co vykovu“, 6 vybraných realizací na Úvodu a nákresy kroků 1–3 postupu. Typ `Pomer` umí i `3:4`. Lightbox u boxů bere skutečný poměr fotky a fotku boxu ani vzoru nezdvojuje. Fakta ze starého webu (zaměření a návrh zdarma, faktory ceny, žárový i galvanický zinek, barva podle vzorníku, záruka, spolupráce s architektem, renovace a restaurování, dobové vybavení, podrobný sortiment) jsou zapsaná v brief §1 a promítnutá do textů 6 skupin (`vyrobky.ts`), kroků 2, 4 a 5 (`postup.ts`, krok 4 už nemá `[DOPLNÍ KLIENT]`) a do fakt v heru (`uvod.ts`). Texty prošly `copywriting-ucik` a `humanize-text-cs`.
- **Proč:** pokyn uživatele: převzít informace, které na novém webu chybí, roztřídit fotky z fotogalerie a vložit je do projektu. Vědomě přepisuje rozhodnutí z 2026-10-05 „Fotky: jen PhotoSlot placeholdery“ (rozhodl uživatel, jde o vlastní fotky klienta, ne o fotobanky ani AI).
- **Dopad:** 73 fotek má delší stranu pod 800 px (stará galerie), v lightboxu na velkém monitoru budou měkké. Placeholdery zůstávají u hera Úvodu, portrétů, dílny, fotek postupu a části Z dílny. Repo naroste o 62 MB. Rok 1993 je i na starém webu klienta, na nový se zatím nedává (Otevřené otázky). Bez bezpečnostní změny: fotky jsou lokální, `remotePatterns` prázdné, CSP beze změny.
- **Ověřeno:** typecheck, lint i build bez chyb. Všech 11 stránek: každý `/_next/image` vrací 200. Lightbox na `/vyrobky` funguje, v konzoli žádné chyby.
- **Soubory:** `public/foto/realizace/**`, `src/content/{fotky-realizaci,realizace,vyrobky,postup,uvod}.ts`, `src/components/photo-slot/PhotoSlot.tsx`, `src/components/galerie/Lightbox.tsx`, `web-project-brief.md`

### 2026-12-19 — Osobní směr: kostra příběhu a hlasu pana Učíka
- **Co:** O mně přestavěno na příběh po kapitolách (Jak jsem začínal, Jak přemýšlím o práci, Návrh na papíře, Zakázka, na kterou rád vzpomínám, Dílna), střídá strany; data `omne.kapitoly`. Do závěru `ZavolejteMi` na všech stránkách přibyl malý portrét s podpisem „Jiří Učík, kovář“ (slot `spolecne-zaver-portret-01`). Na `/vyrobky` má každá ze 6 sekcí „slovo kováře“ (citát s podpisem, zatím `[DOPLNÍ KLIENT]`, data `slovaKovare` ve `vyrobky.ts`). Realizace a lightbox umí volitelné pole `slovo` (věta kováře k zakázce), zobrazí se jen když je vyplněné. Ruční nákresy zpět u kroků Jak pracuji na Úvodu (stejnou úpravu souběžně zapsala jiná session, platí její verze v `page.tsx`). Sloty `omne-detail-01/02/03`, `omne-nakres-01` a `omne-dilna-01` dostaly skutečné fotky ze starého webu (dílna = interiér s restaurovaným křížem, ne exteriér; exteriér dílny zůstává jen na Kontaktu). Do `podklady/rozhovor-a-foceni.md` doplněna sekce 8a (slova kováře ke skupinám a realizacím) a přesný seznam záběrů podle ID slotů.
- **Proč:** na pokyn uživatele, web má zákazníka provázet hlasem a tváří pana Učíka. Kreslený průvodce ani avatar záměrně ne (šablonovitost, výkon).
- **Dopad:** O mně, Výrobky, závěr všech stránek, lightbox. Rozhodnuto: `slovo` u realizací se bez textu nezobrazuje (jinak by `[DOPLNÍ KLIENT]` viselo u desítek fotek). Ověřeno: typecheck, lint, desktop v prohlížeči (O mně, závěr, Výrobky, postup), konzole bez chyb. Neověřeno: mobil v prohlížeči (okno nešlo zmenšit), build.
- **Soubory:** `src/content/{omne,vyrobky,realizace,fotky-realizaci}.ts`, `src/app/o-mne/*`, `src/components/stranka/ZavolejteMi.*`, `src/components/vyrobky/NabidkaVyrobku.*`, `src/components/galerie/{Lightbox.tsx,Galerie.module.css}`, `podklady/rozhovor-a-foceni.md`

### 2026-12-19 — Umístění delších textů výrobků
- **Co:** Rozhodnuto: delší texty a časté dotazy skupin patří do sekcí na `/vyrobky`, vlastní stránky až případně po fázi 0. Zapsáno do brief §4 a skillu `copywriting-ucik`, otevřená otázka smazána. Kód beze změny, texty čekají na odpovědi v `podklady/rozhovor-a-foceni.md`.
- **Proč:** na pokyn uživatele.
- **Dopad:** žádný na kód. Po fázi 0 se vrátit k otázce vlastních stránek pro nejhledanější skupiny.
- **Soubory:** `web-project-brief.md`, `.claude/skills/copywriting-ucik/SKILL.md`, `memory/memory.md`

### 2026-12-19 — Copywriting podle vzoru kovarstvi-noha.cz
- **Co:** Rozebrán celý web kovarstvi-noha.cz (úvod, 6 podstránek, 7 článků). Vznikl lokální skill `copywriting-ucik` (10 principů z reference, seznam zakázaného povrchu, hlas, postup, kostry podle typu textu, kontrolní seznam) a dotazník `podklady/rozhovor-a-foceni.md`, na který odkazoval `omne.ts`, ale chyběl. Skill zapsán do `AGENTS.md` §6 a DoD, vzor do brief §1. První běh na současné texty: bez nových faktů šlo uplatnit jen princip výzvy s instrukcí (závěr Úvodu, skupiny Brány a ploty, Mříže, Zábradlí). Audit ostatních textů: chybí řemeslné detaily, faktory ceny, časté dotazy a fakta pro O mně, všechno čeká na klienta.
- **Proč:** klient označil texty kovarstvi-noha.cz za příkladné. Reference má zároveň slabá místa (refrén klíčového slova, reklamní fráze, emoji, v článku o plotech zapomenutý vzorový kontakt `+420 123 456 789`, dvě různé obce dílny), proto metoda, ne kopie.
- **Ověřeno:** typecheck a lint bez chyb.
- **Dopad:** texty Úvodu a `/vyrobky` (o jednu větu na skupinu delší). Struktura, design a CSP beze změny. Otevřená otázka, kam s delšími texty výrobků.
- **Soubory:** `.claude/skills/copywriting-ucik/SKILL.md`, `podklady/rozhovor-a-foceni.md`, `src/content/uvod.ts`, `src/content/vyrobky.ts`, `AGENTS.md`, `web-project-brief.md`, `memory/index.md`

### 2026-12-19 — Ruční nákresy v sekci Jak pracuji na Úvodu
- **Co:** Ke každému z pěti kroků na Úvodu přibyl `PhotoSlot` s ručním nákresem (1:1, popisek „Ruční nákres“, id `uvod-postup-nakres-0N`). Desktop: nákres (max. 15rem) pod textem kroku, fotka z dílny zůstává v lepicím panelu vlevo. Mobil: nákres a fotka z dílny vedle sebe ve 2 sloupcích (dílna nově 1:1 s popiskem „V dílně“ místo 4:3). Třídy `.krokFoto` nahrazeny `.krokObrazy`, `.krokObraz`, `.krokPopisek`, `.krokDilna`. Brief §4 a tabulka fotek (Úvod: Jak pracuji 10 fotek) aktualizovány.
- **Ověřeno:** lint; typecheck bez chyb v dotčených souborech.
- **Neověřeno:** build a vizuál v prohlížeči. Typecheck i build teď shazuje rozpracovaná změna `src/content/realizace.ts` + nový `fotky-realizaci.ts` z jiné souběžné session (`fotkyRealizaci` není importované), do které jsem nesahal.
- **Proč:** pokyn uživatele po zrušení podstránky Jak pracuji; nákresy jsou podle brief §0 klíčový prvek originality.
- **Dopad:** sekce postupu na Úvodu je na desktopu o něco vyšší. Texty, SEO a CSP beze změny.
- **Soubory:** `src/app/page.tsx`, `src/app/uvod.module.css`, `src/content/postup.ts`, `web-project-brief.md`

### 2026-12-19 — Výrobky na jedné stránce s mřížkou boxů
- **Co:** `/vyrobky` přepsána na 6 sekcí (H2 + úvod vlevo, boxy vpravo po dvou, kotvy `#slug`) s 16 boxy a rozcestníkem nahoře. Klik na box otevře sdílený lightbox (nová `Lightbox.tsx` vytažená z `Galerie.tsx`, Galerie ji používá také). Smazány routy `/vyrobky/[skupina]` a `/vyrobky/[skupina]/[kategorie]` a komponenty `ObsahStranky`, `Rozcestnik`, `Vzory`. Menu bez rozbalování (Výrobky jsou běžná položka `hlavniMenu`), z mobilního menu zmizel seznam skupin. Z `vyrobky.ts` odstraněny SEO údaje skupin a kategorií, `dlazdice`, texty kategorií a fotky skupin s kategoriemi; přibyly `skupinaKotva()` a `sekceVyrobku()`. Odkazy na Úvodu a v Realizacích vedou na kotvy. Sitemap bez skupin a kategorií. Brief §3 a §4 a AGENTS.md upraveny.
- **Proč:** na pokyn uživatele, jednodušší web bez spousty podstránek a rozbalovacích menu.
- **Dopad:** build 17 stránek místo 40. Ověřeno: lint, build, desktop v prohlížeči, lightbox (šipky, Esc, návrat focusu), konzole bez chyb. Mobil jsem vizuálně neověřil (okno nešlo zúžit). Necommitnuté redesignové verze smazaných souborů zálohované mimo repo (scratchpad session).
- **Soubory:** `src/app/vyrobky/*`, `src/components/vyrobky/NabidkaVyrobku.*`, `src/components/galerie/{Galerie,Lightbox}.tsx`, `src/components/layout/{HlavniNavigace,MobilniMenu,Footer}*`, `src/content/{vyrobky,navigace,realizace}.ts`, `src/app/{page,sitemap}.ts(x)`, `src/components/realizace/StrankaRealizaci.tsx`, `web-project-brief.md`, `AGENTS.md`

### 2026-12-19 — Osobní směr: pan Učík v heru Úvodu
- **Co:** Hero slot `uvod-hero-01` přepsán z výhně na pana Učíka při práci (popis i alt), podnadpis hera ho představí jménem. Z prvního odstavce sekce Kovář vypuštěno opakované „Jsem Jiří Učík…“. Brief §0 a §4 upraveny.
- **Proč:** na pokyn uživatele, web má stát na jednom člověku a budit důvěru jeho tváří a příběhem.
- **Dopad:** jen Úvod. Fotka zůstává placeholderem do dodání; do seznamu focení přibývá „Učík při práci, tvář vidět“. Layout beze změny.
- **Soubory:** `src/content/uvod.ts`, `web-project-brief.md`

### 2026-12-19 — Zrušena podstránka Jak pracuji
- **Co:** Smazána routa `src/app/jak-pracuji/` (stránka + CSS modul). Odebrána z hlavního menu (`navigace.ts`, propisuje se do hlavičky, mobilního menu i patičky), ze `sitemap.ts` a z odkazu „Jak pracuji podrobně“ v sekci postupu na Úvodu. Komentáře v `postup.ts` upraveny. Brief §3 (mapa rout, menu), §4, tabulka fotek a §12 aktualizovány.
- **Ověřeno:** typecheck, lint, build (37 stránek, routa `/jak-pracuji` v buildu není).
- **Neověřeno:** vizuálně v prohlížeči (menu se 4 položkami na desktopu i mobilu).
- **Proč:** pokyn uživatele, obsah je duplicitní se sekcí na Úvodu.
- **Dopad:** o jednu stránku méně, menu má 4 položky + Zavolat. Ruční nákresy kroků se nezobrazují nikde (otevřená otázka). Bez přesměrování, web není na produkci.
- **Soubory:** `src/app/jak-pracuji/*` (smazáno), `src/content/navigace.ts`, `src/content/postup.ts`, `src/app/page.tsx`, `src/app/sitemap.ts`, `web-project-brief.md`

### 2026-12-19 — Krémová plocha
- **Co:** `tokens.css`: `--bg` #efeeeb → #f2e9d8, `--surface` #e4e1dc → #e6dac3 (první kolo #f3eee5/#e8e1d4 bylo uživateli málo), tmavé sekce a `.surface-inv` `--ink` #e8e4df → #efe4cf, `--muted` #a39b93 → #a99f91 (i `--inv-*` a linky ve tmě). `globals.css`: barva hřebíků ve vzoru podkov sladěna s novou `--surface`. Hlavička komentáře v tokenech přepsána.
- **Ověřeno:** kontrasty WCAG (ink/bg 14,88:1, muted/bg 6,06:1, muted/surface 5,28:1, accent-text/bg 4,57:1, na surface 3,99:1, tam se ale používá jen jako rámeček `.todo-klient`; tlačítko 5,44:1; tma ink 14,90:1, muted 7,20:1); snímky úvodu a 404 na 1440 px.
- **Zjištěno mimo tuto změnu:** během práce zmizela routa `src/app/jak-pracuji` a položka v navigaci, měnily se `page.tsx`, `uvod.module.css`, `sitemap.ts` (16:41–16:53), zřejmě paralelní session. Uživatel 2026-12-19 potvrdil „nech tak“, stránka se neobnovuje.
- **Neověřeno:** mobil v prohlížeči (headless Chrome neumí 390 px okno), podstránky vizuálně, `themeColor` (#15110e) nechán beze změny.
- **Proč:** pokyn uživatele, chce do pozadí jemnou krémovost.
- **Dopad:** jen barvy. Struktura, texty, SEO a CSP beze změny.
- **Soubory:** `src/styles/tokens.css`, `src/app/globals.css`, `web-project-brief.md` §2 (paleta, tmavé sekce, kontrasty), `CLAUDE.md` §4 (na pokyn uživatele „brief“)

### 2026-12-19 — „Výheň na světle“, nový Úvod s realizacemi, referencemi a průchodem postupem
- **Co:** Tokeny přepnuty na světlý základ (vápno, popel, saze, `--accent-text`) a třídu `.tma`, která lokálně přepíše tokeny na tmavé (sdílí hodnoty se `.surface-inv`). Úvod přestavěn: hero s žárovou linkou, která se po načtení rozžhaví, a třemi fakty; 6 realizací hned pod herem (s názvem části galerie); nová sekce referencí (`src/content/reference.ts`, prázdná místa); „Jak pracuji“ jako tmavá sekce s novou komponentou `PrubehPostupu` (lepicí fotka kroku, lišta průběhu ve škále žáru, ztlumení neaktivních kroků, výzva k zavolání). Závěr `ZavolejteMi` tmavý se září na všech stránkách. Placeholdery mají záři jen v tmavých sekcích, hlavičky podstránek zase bez záře. `.vyhen` používá `overflow: clip` (s `hidden` nefungoval `position: sticky`). OG obrázek a `themeColor` světlé. Brief §2 a §4, `CLAUDE.md` §4, `AGENTS.md` aktualizovány.
- **Ověřeno:** typecheck, lint, build; Playwright 1440 px (úvod po obrazovkách včetně průchodu postupem, kontakt) a 390 px (úvod): bez přetékání, v konzoli jen známé `browsing-topics`.
- **Neověřeno:** lightbox a mobilní menu vizuálně, Safari a Firefox, Lighthouse, klávesnice.
- **Zkusilo se a nefungovalo:** `prettier` bez konfigurace přepsal uvozovky a zalomení (projekt nemá `.prettierrc`); vráceno, na tento projekt prettier bez parametrů nespouštět.
- **Proč:** pokyn uživatele: světlé minimalistické pozadí, realizace a reference hned na úvodu, příjemné animace postupu.
- **Dopad:** Úvod a závěry všech stránek. Routy, SEO a CSP beze změny (`PrubehPostupu` je běžná klientská komponenta v bundlu, nonce/strict-dynamic ji pustí).
- **Soubory:** `src/styles/tokens.css`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/uvod.module.css`, `src/app/layout.tsx`, `src/content/{uvod,reference}.ts`, `src/components/pohyb/PrubehPostupu.tsx`, `src/components/photo-slot/PhotoSlot.module.css`, `src/components/stranka/{ZavolejteMi.tsx,HlavickaStranky.*}`, `src/components/uvod/MapaOblasti.module.css`, `src/components/layout/Header.module.css`, `public/og/og-vychozi.png`, `web-project-brief.md`, `CLAUDE.md`, `AGENTS.md`

### 2026-12-19 — Styl „Výheň“ místo kobaltu na písku
- **Co:** Nová paleta v `tokens.css` (saze, okuj, popel, oranžový žár, škála žáru `--zar-*`). V `globals.css` přibyly `.vyhen` (záře zespodu, jádro doutná), `.vyhen-tlumena` (hlavičky podstránek, rozplyne se před spodní hranou), `.zar-linka` (rozžhaví se při scrollu), `.odhal` (odhalení při scrollu), `.zar-cislo`, zrno přes stránku, `color-scheme: dark`. Úvod: záře v heru, žárové linky mezi sekcemi, odhalování, čísla kroků ve škále žáru. Tlačítka v žáru (vedlejší jako vlasový rámeček), placeholdery se září u dna, poloprůhledná hlavička s rozmazáním, závěr se září, patička se žárovou hranou, mapa krajů v temně červené, aktivní filtr realizací v žáru. Slovo „vydržet“ zůstává v barvě textu, žár nese jen podtržení (pravidlo 01). Favicona, `themeColor` a OG obrázek přebarveny. Brief §2, `CLAUDE.md` §4 a `AGENTS.md` aktualizovány.
- **Ověřeno:** typecheck, lint, build bez chyb; Playwright 1440 px (úvod, výrobky, skupina, realizace) a 390 px (úvod): bez vodorovného přetékání, v konzoli jen známé varování `browsing-topics`. Kontrasty viz brief §2.
- **Neověřeno:** lightbox a mobilní menu vizuálně, Safari a Firefox (Firefox nemá `animation-timeline`, ukáže obsah bez odhalování), Lighthouse (zrno a `backdrop-filter` mohou na slabém mobilu stát výkon), ruční test klávesnice, skener `slop_scan.py` (v pluginu chybí).
- **Proč:** pokyn uživatele: modrá a pozadí působily jako AI slop, chce styl ohně s gradienty, minimalisticky.
- **Dopad:** jen vzhled. Struktura, routy, texty, SEO a CSP beze změny (zrno je SVG v data URI, `img-src data:` už povolené).
- **Soubory:** `src/styles/tokens.css`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/uvod.module.css`, `src/app/layout.tsx`, `src/app/icon.svg`, `public/og/og-vychozi.png`, `src/components/{akce,photo-slot,pohyb,uvod,realizace,galerie}/*`, `src/components/layout/{Header.module.css,Footer.tsx,Footer.module.css,MobilniMenu.module.css}`, `src/components/stranka/{ZavolejteMi,HlavickaStranky}.*`, `web-project-brief.md`, `CLAUDE.md`, `AGENTS.md`

### 2026-12-19 — Redesign celého webu podle design-taste-frontend
- **Co:** Přepsán celý vzhled na větvi `redesign`. Nové `tokens.css`, `globals.css` (mřížka `.wrap`/`.grid`, `.screen`, `.surface-inv`, `.vzor-podkovy`, vstup hera), `fonts.ts` (jen Albert Sans). Přestylovány všechny komponenty a stránky: hlavička, mega menu, mobilní menu a lišta, patička (kobaltová), tlačítka (tónová), PhotoSlot, hlavička stránky, drobečky, závěr `ZavolejteMi` (velký telefon), úvod (7 sekcí), výrobky, skupiny a kategorie, rozcestník, vzory, realizace s filtrem, galerie a lightbox, Jak pracuji, O mně, Kontakt, 404, mapa oblastí. Nová komponenta `pohyb/Zvyrazneni`. Smazány `vzornik/`, `voluta/`, `prechod/`, `uvod/Jiskry`. Favicon a OG obrázek předělány (podkova + text). Brief §2, `CLAUDE.md` §4 a `AGENTS.md` aktualizovány.
- **Ověřeno:** typecheck, lint a build bez chyb; Playwright na 1440 / 820 / 390 px na 8 stránkách: žádné chyby konzole ani porušení CSP, žádné vodorovné přetékání, načítají se jen 2 soubory Albert Sans. Kontrasty viz brief §2. Grep zakázaných písem a Google CDN prázdný.
- **Neověřeno:** skripty skillu (`check.mjs`, gate), Lighthouse, ruční test klávesnice a lightboxu, Safari. Konzole hlásí `Permissions-Policy: browsing-topics` jako neznámou funkci (stávající hlavička, beze změny).
- **Proč:** pokyn uživatele „aplikuj a podle pravidel uprav celý projekt“.
- **Soubory:** `src/styles/tokens.css`, `src/app/**`, `src/components/**`, `public/og/og-vychozi.png`, `web-project-brief.md`, `CLAUDE.md`, `AGENTS.md`, `memory/memory.md`

### 2026-12-19 — Skilly taste a Emil v projektu, podkovy jako vzor
- **Co:** Do `.claude/skills/` zkopírovány `design-taste-frontend` (bez `assets/photos`, fotky z fotobank jsou v projektu zakázané) a `emil-design-eng`. `AGENTS.md` §6 doplněn o oba skilly a jejich omezení. Zkušební `start.mjs deal --page service` vytvořil `.taste-skill/` a vylosoval paletu „Cobalt on sand“ (#e6dbc7 / #062b8a) a písma Albert Sans, Instrument Serif/Sans, Manrope (poslední dvě zakazuje `typografie-bez-ai-slopu`). Nic z toho zatím není použito.
- **Rozhodnutí uživatele:** směry A–C z 2026-12-12 zamítnuty. Světlá plocha s **jemným opakovaným vzorem podkov na pozadí**. Pan Učík **koně nepodkovává**, podkova je jen výtvarný motiv řemesla, ne nabízená služba (živnost „Kovářství, podkovářství“ v RŽP přesto má, ověřeno v ARES 2026-12-13).
- **Dopad:** riziko vzoru: snadno působí jako tapeta nebo klipart, musí být velmi tlumený a vlastní kresby. `next dev` sám dopisuje do `AGENTS.md` blok `nextjs-agent-rules`, je to neškodné.
- **Soubory:** `.claude/skills/design-taste-frontend/`, `.claude/skills/emil-design-eng/`, `.taste-skill/`, `AGENTS.md`, `memory/memory.md`

### 2026-12-12 — Audit vzhledu a tři směry redesignu (zatím bez změny kódu)
- **Co:** Ruční audit podle `anti-ai-slop-web` (skener `slop_scan.py` ani `references/` nejsou v synchronizovaném pluginu, jen `SKILL.md`). Nálezy: zakázaná písma (Fraunces, Source Sans 3), Cinzel s prostrkanými verzálkami jako „wannabe premium“ (pravidlo 04), krémová, uhlová a měděná paleta (pravidlo 06), kurzívní štítky nad nadpisy, zářící gradientní pruhy a záře při hoveru (pravidla 03 a 09). V pořádku: kompozice podle obsahu, bez emoji, bento, vymyšlených referencí a pomlček v textech. Po rozhovoru podle `typografie-bez-ai-slopu` vznikl vzorník tří směrů na skutečných textech webu (`/private/tmp/claude-501/s/384460888855/scratchpad/vzornik-smery.html`, dočasné umístění, dá se vygenerovat znovu). U finalistů ověřeno: latin-ext v metadatech Google Fonts, licence OFL v repozitáři google/fonts, vizuální test diakritiky, kontrasty WCAG (A: červená #B3261E 5,7:1 na papíře, na tmavé ploše jen 4,46:1, tam se nepoužije; B: základní nátěr #8A3A22 6,3:1, na černé #D07A55 5,4:1; C: ocel #9A9D9B 6,7:1). Vyřazeno: Grenze Gotisch (nečitelné gotické verzálky), Grenze (úzká na text).
- **Proč:** pokyn uživatele: současný vzhled je AI slop, překopat vizuál a písma podle skillů.
- **Dopad:** V kódu zatím nic. Do složky doinstalovány závislosti (`npm ci`, `node_modules` chyběly). Čeká se na výběr směru.
- **Soubory:** `memory/memory.md`
### 2026-10-25 — „vykuji“ nahrazeno „vykovu“
- **Co:** Ve všech textech (`src/`) a v `web-project-brief.md` nahrazeno „vykuji/Vykuji“ za „vykovu/Vykovu“ (hero „Vykovu Vám bránu, která vydrží generace.“, nadpisy „Co vykovu“, „Co všechno vykovu“ a věty v `vyrobky.ts`, `page.tsx`, `StrankaRealizaci.tsx`). Obrácení předchozí změny z 2026-10-24.
- **Proč:** na pokyn uživatele.
- **Dopad:** tvar „vykovu“ je platný, jen méně běžný než „vykuji“ a působí trochu archaicky/nářečně. SEO `title`/`description` se netýká.
- **Soubory:** `src/content/{uvod,vyrobky}.ts`, `src/app/{page,vyrobky/page,vzornik/page}.tsx`, `src/app/uvod.module.css`, `src/components/realizace/StrankaRealizaci.tsx`, `web-project-brief.md`

### 2026-10-24 — „vykovám“ nahrazeno spisovným „vykuji“
- **Co:** Ve všech textech (`src/`) a v `web-project-brief.md` nahrazeno „vykovám/Vykovám“ za „vykuji/Vykuji“, včetně hero nadpisu („Vykuji Vám bránu, která vydrží generace.“) a nadpisů „Co vykuji“, „Co všechno vykuji“. Identifikátor `coVykovam` v kódu zůstal.
- **Proč:** na pokyn uživatele; „vykovu“ není správný tvar, uživatel zvolil „vykuji“.
- **Dopad:** hero a nadpisy mají formálnější tón než dřív; starší záznamy changelogu níže citují původní znění. SEO `title`/`description` se netýká.
- **Soubory:** `src/content/uvod.ts`, `src/content/vyrobky.ts`, `src/app/page.tsx`, `src/app/vyrobky/page.tsx`, `src/app/vzornik/page.tsx`, `src/app/uvod.module.css`, `web-project-brief.md`

### 2026-10-22 — Texty webu: plynulejší věty místo úsečných útržků
- **Co:** Viditelné texty přepsány do prostšího, souvislého stylu (celé věty se spojkami místo útržků typu „Na stůl i na zeď.“). Dotčeno: Úvod (dlaždice, Jak pracuji, Kovář, Kde pracuji), krátké i delší popisy všech skupin a kategorií, pět kroků postupu, O mně (Dílna), úvody Kontaktu a Výrobků, text u Vzorů, úvody částí Realizací („Najdete tu …“). Obsah a fakta beze změny, nic nepřibylo.
- **Proč:** na pokyn uživatele, vzor stylu dodal uživatel (cizí text z jiné dílny, převzat byl jen styl, ne fakta ani věty).
- **Dopad:** SEO `title` a `description` záměrně nedotčeny, jsou pracovní a přepíšou se po fázi 0. Hero nadpis „Vykovám Vám bránu, která vydrží generace.“ zůstal (tón schválený klientem v briefu). Typecheck a lint prošly. Texty zatím neprošly `humanize-text-cs`.
- **Soubory:** `src/content/{uvod,vyrobky,postup,omne,realizace}.ts`, `src/app/{page,kontakt/page,vyrobky/page}.tsx`, `src/components/vyrobky/Vzory.tsx`

### 2026-10-13 — Úvod, „Kde pracuji“: mapa ČR po krajích + rozbalovací seznam
- **Co:** Mapka regionu s řekami nahrazena SVG mapou ČR po krajích podle vzoru od uživatele. Zvýrazněné (uhel) jsou kraje, kam patří města z oblasti: Ústecký, Liberecký, Středočeský + Praha. Tečky měst, dílna s popiskem a vodicí čárou. Vlevo rozbalovací seznam (`<details>`, bez JS) se třemi skupinami a městy. Rozbalený, zaměřený nebo najetý kraj se na mapě rozsvítí mědí (CSS `:has`). Města v `oblast.ts` mají pole `kraj`, přibyly `skupinyKraju` a `mestaSkupiny`. Hranice krajů z Natural Earth 1:10m Admin 1 (public domain), předpočítané do `kraje-cr.ts` (~23 kB, server component, žádný požadavek za běhu, CSP beze změny).
- **Proč:** na pokyn uživatele (design podle dodaného obrázku).
- **Dopad:** Barvy podle „Světla výhně“ (uhel/měď, ne zelená ze vzoru), bez vlnovky a nadtitulku ze vzoru (jediný ornament je voluta). Na mobilu jsou názvy krajů na mapě skryté, seznam je hned pod ní. Zvýrazněný celý kraj ukazuje víc území než výčet měst (např. Liberecký kraj = jen Česká Lípa); konkrétní města jsou v seznamu. Brief §4 bod 6 upraven. `areaServed` beze změny. Typecheck a lint prošly, ověřeno v Chrome na 390, 500 a 1440 px, konzole bez chyb, bez vodorovného přetoku.
- **Soubory:** `src/components/uvod/MapaOblasti.tsx`, `src/components/uvod/MapaOblasti.module.css`, `src/components/uvod/kraje-cr.ts` (nový), `src/content/oblast.ts`, `src/app/page.tsx`, `src/app/uvod.module.css`, `web-project-brief.md`

### 2026-10-06 — Příprava fáze 3 bez spuštění (`seo-new-site-audit`)
- **Co:** SEO audit lokálního produkčního buildu (33 URL ze sitemapy). Bez duplicitních title a description, všude canonical, OG, jeden H1, `LocalBusiness` a `BreadcrumbList`, žádný odkaz mimo sitemapu. Doplněn zpětný odkaz z části Realizací na stejnojmennou skupinu Výrobků („Co všechno vykovám: …“, kromě „Z dílny“), dřív vedl odkaz jen jedním směrem. Do `localBusinessLd` přidány TODO pro `sameAs` a `AggregateRating`. Vznikl checklist `memory/faze-3.md` pro kroky 17–19.
- **Proč:** pokyn uživatele začít fází 3. Fáze 3 předpokládá spuštěný web a podle rozhodnutí z 2026-10-05 se po spuštění slugy nemění, proto uživatel zvolil přípravu bez spuštění. Fáze 0 a krok 16 zůstávají před ostrou fází 3.
- **Dopad:** Nálezy, které kód nevyřeší: tenký obsah kategorií (80–120 slov, chybí podklady od klienta) a dynamické renderování všech stránek (otevřené rozhodnutí o nonce). Blog podle skillu se nepřidává, brief ho nemá (změna struktury). `sitemap.ts` bez `lastModified` záměrně, plošné datum buildu by signál znehodnotilo. Typecheck, lint i build prošly.
- **Soubory:** `src/components/realizace/StrankaRealizaci.tsx`, `src/components/realizace/StrankaRealizaci.module.css`, `src/lib/seo.ts`, `memory/faze-3.md`, `memory/index.md`

### 2026-10-06 — Fáze 2, kroky 14–15: review, Vercel projekt, preview
- **Co:** Krok 14: `web-security-review` celého kódu bez nálezu, `npm audit` (produkce 0), gitleaks (doinstalován přes Homebrew) nad soubory pro git čistý. Krok 15: založen Vercel projekt `sobotkakrystof5-pngs-projects/kovarstvi-ucik` (osobní scope), přidán `.vercelignore` (na Vercel nejdou `memory/`, `.claude/`, `.github/`, `CLAUDE.md`, `AGENTS.md`, brief). Preview: `https://kovarstvi-ucik-keiqdhbup-sobotkakrystof5-pngs-projects.vercel.app` (za Vercel Authentication, `x-robots-tag: noindex`). Opraven `security-check.sh` (projektová kopie i skill): na macOS chybí `timeout`, takže TLS testy hlásily falešné výsledky; teď fallback na `gtimeout` nebo běh bez limitu.
- **Proč:** pokyn uživatele „pokračuj fází dvě“.
- **Dopad:** **Chyba a náprava:** první `vercel deploy --target=preview` nového projektu Vercel přesto nasadil do Production a `kovarstvi-ucik.vercel.app` byl asi 15 minut veřejně dostupný bez ochrany a bez noindex. Deploy byl smazán (`vercel remove`), adresa vrací 404. Příště: u nového projektu nejdřív `vercel link`, pak deploy, a vždy ověřit `vercel inspect` → target. Doména klienta se nepřepínala. Krok 16 (produkce) čeká na fázi 0, úplný seznam starých URL a správce DNS.
- **Výsledek auditu preview:** `security-check.sh` 29 OK / 4 varování (DNS `vercel.app`) / 0 chyb; 66 kontrol v prohlížeči bez chyb; Lighthouse mobil: přístupnost 96–100 → po opravě kontrastu odkazu na mapu (`Mapa.module.css`) 100, best practices 100, výkon 62 Úvod / 80 kategorie a Kontakt / 96 Realizace. LCP je otevřené rozhodnutí (Otevřené otázky). `label-content-name-mismatch` u galerie je jen artefakt placeholderů.
- **Soubory:** `.vercelignore`, `.vercel/` (ignorováno), `.claude/security/security-check.sh`, `.claude/skills/web-security-audit/scripts/security-check.sh`, `.claude/security/AUDIT-LOG.md`, `.claude/security/CSP-LOG.md`, `.claude/security/STATE.md`, `src/components/kontakt/Mapa.module.css`

### 2026-10-06 — Dohnání paměti: fáze 1, kroky 6–13 (session z 2026-10-05)
- **Co:** Zápis práce minulé session, která spadla (výpadek API) těsně před zápisem do paměti. Rekonstruováno z časů souborů a přepisu session. Krok 6: `src/content/typy.ts`, `vyrobky.ts` (6 skupin, 16 kategorií, pracovní slugy), `realizace.ts` (11 realizací se `src: null`, 7 částí galerie), `postup.ts`, `omne.ts`, `oblast.ts`, `uvod.ts`, `src/lib/seo.ts`. Krok 7: Úvod s jiskrami (`Jiskry`, reduced motion přes `useSyncExternalStore`) a SVG mapkou oblasti (`MapaOblasti`). Krok 8: `/vyrobky`, `/vyrobky/[skupina]`, `/vyrobky/[skupina]/[kategorie]` (`Rozcestnik`, `Vzory`, `ObsahStranky`). Krok 9: `/realizace` a `/realizace/[cast]` (filtr jako odkazy se sdílitelnou URL), `Galerie` s lightboxem (šipky, Esc, swipe, vrácení focusu, „Chci podobné“ přes `mailtoPodobne`). Krok 10: `/jak-pracuji`, `/o-mne` (texty `[DOPLNÍ KLIENT]`), `/kontakt` s `Mapa` (placeholder, viz Záměrně nehotové). Sdílené: `HlavickaStranky`, `Drobecky` (+ BreadcrumbList), `ZavolejteMi`, `JsonLd`. Krok 11: metadata přes `metadataStranky`, JSON-LD, `sitemap.ts`, `robots.ts` (zakazuje `/vzornik`), 5 přesměrování 301 v `next.config.ts`, favicona `icon.svg`, OG obrázek (vyrenderovaný z `/vzornik/og`). Krok 12: texty prošly kontrolou `humanize-text-cs`. Krok 13: kontrola všech rout.
- **Proč:** pokyn uživatele 2026-10-05 („keyword research až na konci, pokračuj“).
- **Dopad:** `lint`, `typecheck` a `build` (40 stránek) prošly; 66 kontrol v headless Chrome (33 stránek × mobil a desktop) bez chyb konzole, bez porušení CSP, bez chybných požadavků a bez přetoku. Efektivní CSP se nezměnila (v1), jen `security.ts` umí podmíněně otevřít `frame-src` pro Mapy.com. Přibyla hlavička `X-DNS-Prefetch-Control: off`. Activity.log zachytil jen část změn (hook loguje Edit/Write, ne Bash).
- **Soubory:** `src/content/*`, `src/lib/seo.ts`, `src/lib/security.ts`, `src/app/**`, `src/components/{galerie,kontakt,realizace,stranka,uvod,vyrobky}/*`, `next.config.ts`, `public/og/og-vychozi.png`

### 2026-10-05 — Keyword research přesunut na konec
- **Co:** Fáze 0 se dělá až po krocích 6–13, před spuštěním.
- **Proč:** na pokyn uživatele.
- **Dopad:** vědomě přepisuje rozhodnutí z 2026-10-05 o pořadí. SEO údaje stránek jsou pracovní a po fázi 0 se přepíšou.
- **Soubory:** `memory/memory.md`

### 2026-10-05 — Fáze 1, kroky 1–5: projekt, bezpečnost, tokeny, layout, komponenty
- **Co:** `git init` ve složce projektu, Next.js 16.3.8 + React 19.3 + TypeScript 5.9.3 + ESLint 9 (flat config) založeny ručně (create-next-app odmítá neprázdnou složku). Bezpečnost: `src/lib/security.ts`, `src/proxy.ts` (CSP s nonce, enforcing), hlavičky v `next.config.ts`, `.gitignore`, `public/.well-known/security.txt`, `.github/workflows/security.yml`, `.claude/security/` (STATE, DECISIONS 001–005, CSP-LOG v1, AUDIT-LOG, `security-check.sh`). Tokeny `src/styles/tokens.css`, globální styly, fonty přes `next/font` (Fraunces s osami opsz a SOFT, Source Sans 3, Cinzel, vše latin-ext). Layout: hlavička s rozbalovacími Výrobky, mobilní menu (`<dialog>`), spodní lišta Zavolat | Napsat, patička s chladnoucím přechodem. Komponenty: `PhotoSlot`, voluta (generovaná logaritmická spirála se žhavým bodem), `Akce` s rozžhavením, `ChladnouciPrechod` (CSS scroll-driven animace). Data: `src/content/kontakt.ts`, `vyrobky.ts` (pracovní slugy), `navigace.ts`, `brand.ts` (slot pro logo).
- **Proč:** na pokyn uživatele („začni s implementací“), v pořadí podle rozhodnutí z 2026-10-05.
- **Dopad:** ověřeno `tsc`, `eslint`, `next build` a headless Chrome na 1440 a 375 px: produkční CSP bez porušení, bez vodorovného přetoku, dropdown (klik, Esc vrací focus) a mobilní dialog fungují. `npm audit`: produkce 0, dev 5× high v `eslint-config-next`. Varování o cizím `package-lock.json` v domovské složce řeší `turbopack.root`. Otevřené k výkonu: 8 preloadů fontů (latin + latin-ext, kurzíva Fraunces), řešit při Lighthouse v kroku 15.
- **Soubory:** `package.json`, `tsconfig.json`, `eslint.config.mjs`, `next.config.ts`, `.gitignore`, `src/**`, `public/.well-known/security.txt`, `.github/workflows/security.yml`, `.claude/security/*`, `AGENTS.md`, `memory/index.md`

### 2026-10-05 — Rozhodnutí: CSS Modules a pořadí fází
- **Co:** Uživatel zvolil CSS Modules místo Tailwindu a pořadí „fáze 1 kroky 1–5, pak fáze 0“. Otázka Tailwind/CSS Modules smazána z Otevřených otázek.
- **Proč:** rozhodnutí uživatele.
- **Dopad:** vědomá odchylka od pořadí v brief §12, viz Klíčová rozhodnutí.
- **Soubory:** `memory/memory.md`

### 2026-10-05 — Brief přepsán do fází, AGENTS.md srovnán
- **Co:** Paralelní session `ucik-web-cd` upravila `web-project-brief.md`: úvod (skilly, brief má přednost), §3 pracovní slugy, §4 omezení `craftsman-site-layout`, §7 bezpečnostní skilly, §8 klíčová slova a kroky po spuštění, §11 čtyři nové otázky, §12 fáze 0–3, odkazy na `CLAUDE.md` §5 nahrazeny `memory/memory.md`. Podle toho upraven `AGENTS.md` §3 (git), §4 (slugy, `keywords.md`), §5 (přehled fází), §8 (DoD).
- **Proč:** sladění dokumentů se zadáním.
- **Dopad:** otázka „vlastní git repo“ vyřešena briefem (fáze 1, krok 1), rozpor brief vs. `CLAUDE.md` §5 odstraněn. Přibyl budoucí soubor `memory/keywords.md`.
- **Soubory:** `web-project-brief.md`, `AGENTS.md`, `memory/memory.md`, `memory/index.md`

### 2026-10-05 — Založení paměťového systému
- **Co:** Vytvořeny `memory/index.md`, `memory/pravidla.md`, `memory/memory.md`, `memory/activity.log` a PostToolUse hook v `.claude/settings.json`, který při každém Edit/Write zapisuje do `activity.log`. `AGENTS.md` naplněn technickými fakty z briefu, přehledem 14 skillů s omezeními pro tento projekt, bezpečnostními pravidly, popisem `.claude/security/` a Definition of Done.
- **Proč:** na pokyn uživatele („připrav kompletní memory system na základě claude.md, promptu, agents.md a skills“).
- **Dopad:** `CLAUDE.md` §0 už pořadí čtení paměti obsahuje, beze změny. `.claude/security/` vědomě nevytvořena (viz Záměrně nehotové).
- **Soubory:** `AGENTS.md`, `memory/*`, `.claude/settings.json`

### 2026-10-05 — Zadání, CLAUDE.md a skilly (paralelní session)
- **Co:** Do `.claude/skills/` zkopírováno 14 skillů z `~/Documents/claude skills`. `web-project-brief.md` obnoven ze zálohy VS Code (úplný brief). `CLAUDE.md` přepsán: §0 pořadí čtení, §5 odkazuje na `memory/memory.md`, §6 pravidlo „brief má přednost před skills“, §7 bezpečnostní skilly.
- **Proč:** příprava projektu, provedla souběžná session `ucik-web-cd`.
- **Dopad:** odkazy na zadání vedou na `web-project-brief.md` (dřív `PROJECT-BRIEF.md`).
- **Soubory:** `CLAUDE.md`, `web-project-brief.md`, `.claude/skills/*`
