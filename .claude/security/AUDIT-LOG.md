# Audity a incidenty

> Jen historie: audity, review, incidenty, rotace klíčů.

Formát:

```
## RRRR-MM-DD — audit | review | incident
Spouštěč:
Rozsah:
Výsledek:
Nálezy:
Opraveno:
Zůstává otevřené:
```

---

## 2026-10-05 — review (lokální, po založení baseline)
Spouštěč: fáze 1, krok 2.
Rozsah: `curl -I` proti `next start`, headless Chrome (CDP) na `/` a 404, desktop i mobil, konzole a síť.
Výsledek: všech 10 hlaviček z brief §7 přítomno, `X-Powered-By` chybí, CSP enforcing s nonce bez `unsafe-eval`. Žádné porušení CSP, žádná výjimka JS.
Nálezy: 404 jen na prefetch neexistujících stránek a `favicon.ico` (očekávané). `npm audit`: produkce 0, dev 5× high (`eslint-config-next` → micromatch).
Opraveno: nic, nebylo co.
Zůstává otevřené: `security-check.sh` a `web-security-audit` proti preview URL (fáze 2), kontakt v `security.txt`.

## 2026-10-06 — review (fáze 2, krok 14, celý kód)
Spouštěč: fáze 2, krok 14 (`web-security-review`).
Rozsah: celý `src/`, `next.config.ts`; útočná plocha: vstupy (`params`, `searchParams`, headers), HTML sinky, `process.env`, externí zdroje, `target="_blank"`, API routy a server actions. `npm audit`, gitleaks 8.30.1.
Výsledek: bez nálezu k opravě. Formuláře, API routy, server actions, cookies a tajemství nejsou. Dynamické routy (`/vyrobky/[skupina]`, `/vyrobky/[skupina]/[kategorie]`, `/realizace/[cast]`) mají `dynamicParams = false` a `notFound()`. Jediný `dangerouslySetInnerHTML` je JSON-LD ze statických dat s escapovaným `<`. `process.env` jen `NODE_ENV`. Jediný externí odkaz (Mapy.com) má `rel="noopener noreferrer"`. `mailtoPodobne` kóduje předmět i tělo přes `encodeURIComponent`.
Nálezy: `npm audit` produkce 0, dev 5× high (beze změny, `eslint-config-next` → micromatch). Gitleaks nad 144 soubory určenými do gitu: 0. Gitleaks nad celou složkou: 12 falešných nálezů v `.next/` (build výstup, ignorovaný gitem a Vercel CLI). Git historie zatím neexistuje (žádný commit).
Opraveno: nic, nebylo co. Do CSP-LOG doplněna poznámka k podmíněnému `frame-src` (efektivní CSP beze změny).
Zůstává otevřené: ověření hlaviček na preview URL (krok 15), kontakt v `security.txt`.

## 2026-10-06 — audit (fáze 2, krok 15, Vercel preview)
- Target: https://kovarstvi-ucik-keiqdhbup-sobotkakrystof5-pngs-projects.vercel.app (preview za Vercel Authentication, testováno s automation bypass tokenem), oprava kontrastu ověřena na `…-owkydjizm-…`.
- Result: `security-check.sh` 29 OK / 4 varování / 0 chyb. Varování jsou DNS (CAA, DNSSEC, SPF, DMARC) domény `vercel.app`, pro preview irelevantní, řeší se na kovarstviucik.cz před spuštěním. TLS 1.2 + 1.3, 1.0/1.1 odmítnuty, certifikát Google Trust Services do 2026-11-27. Všech 10 hlaviček z brief §7 přítomno, CSP enforcing s nonce, bez `unsafe-eval`, `x-robots-tag: noindex`, bez cookies.
- Prohlížeč: headless Chrome, 33 rout × 375 a 1440 px = 66 kontrol bez chyb konzole, bez porušení CSP, bez požadavků ≥ 400, bez vodorovného přetoku.
- Lighthouse (mobil, 5 typů stránek): přístupnost 96–100, best practices 100, výkon 62 (Úvod), 80 (kategorie, Kontakt), 96 (Realizace). SEO 58 jen kvůli `noindex` preview a robots.txt staženému bez bypassu (ručně ověřeno, robots.txt je správný).
- Findings: (1) odkaz na mapu na Kontaktu 3,91:1; (2) `label-content-name-mismatch` u tlačítek galerie, jen kvůli textu placeholderů; (3) LCP na mobilu 3,9–7,5 s v simulaci, TTFB měřený curlem 0,45–0,8 s (dynamické renderování kvůli nonce, DECISIONS 005); (4) skript `security-check.sh` na macOS hlásil falešné TLS výsledky (chybí `timeout`).
- Fixed: (1) `Mapa.module.css`, text odkazu v uhlu, měď jen v podtržení; (4) fallback na `gtimeout` / bez limitu.
- Left open: (2) zmizí s fotkami; (3) výkon Úvodu, rozhodnutí na uživateli (nonce vs. statické renderování), preloady fontů; Safari a ruční průchod klávesnicí na preview; `security.txt` Contact.

## 2026-12-19 — audit (preview s fotkami ze starého webu)
- Target: https://kovarstvi-ucik-oq2xzs9qm-sobotkakrystof5-pngs-projects.vercel.app (preview za Vercel Authentication, ověřeno přes `vercel curl` s automatickým bypassem; token se nikam neukládá), commit d76339d.
- Result: všech 10 hlaviček z brief §7 přítomno beze změny, CSP enforcing s nonce a `strict-dynamic`, bez `unsafe-eval`, bez wildcardů, `x-robots-tag: noindex`, bez cookies. Routy /, /vyrobky, /realizace, /realizace/[cast], /o-mne, /kontakt, robots.txt, sitemap.xml 200; /neexistuje, /.env, /.git/config 404. Fotky z `public/foto/realizace/` i přes `/_next/image` 200 image/jpeg. `tel:` a `mailto:` v HTML správně, „Chci podobné“ s předvyplněným předmětem i tělem.
- Findings: žádné nové. `security-check.sh` (TLS, DNS) tentokrát nespuštěn, doména i platforma beze změny od auditu 2026-10-06. Konzole a responzivita ověřeny na lokálním buildu, ne v prohlížeči na preview (vyžaduje přihlášení do Vercelu).
- Opraveno: nic. Necommitnutý `varianta-b-hashe.patch` (jiná session) nenasazen.

## 2026-12-19 — review + audit (preview se 3D skládačkou na O mně)
- Review (`web-security-review`): změny od dddd5d8 (skládačka `src/components/skladacka/*`, O mně, logo v hlavičce). Žádné nové vstupy, API, env proměnné, `dangerouslySetInnerHTML` ani externí skripty; logo statické SVG. Gitleaks: 9 commitů, bez nálezu.
- Target: https://kovarstvi-ucik-bofu7mxgi-sobotkakrystof5-pngs-projects.vercel.app (`vercel inspect` → target preview), commit 92b6681.
- Result: 10 hlaviček z brief §7 beze změny, CSP enforcing s nonce a `strict-dynamic`, `x-robots-tag: noindex`. /, /o-mne, /vyrobky, /realizace, /kontakt, robots.txt, sitemap.xml 200; /neexistuje, /.env, /.git/config 404. Na /o-mne všech 5 `clipPath` skládačky v HTML.
- Findings: žádné nové. Trvá: `next` 16.3.8 s kritickými zranitelnostmi (CI, oprava v 16.5.3), povýšit před produkcí.
- Opraveno: nic.

## 2026-12-19 — upgrade Next.js 16.5.3 (PR #2)
- Důvod: CI `dependencies` padal od 2026-11-30, `next` 16.3.8 měl kritické zranitelnosti (mj. RCE v Image Optimization API GHSA-2464-fhr4-w9xw) a `semver` středně závažnou.
- Změna: `next` 16.5.3 (připnuto), `eslint-config-next` ^16.5.3, `npm audit fix` pro semver. Větev `upgrade-next` z `origin/main`, PR #2. Kód beze změny.
- Ověřeno: `npm audit --omit=dev` 0 zranitelností, lint, typecheck, build. Lokální produkční server: stránky 200, /neexistuje 404, HSTS, X-Frame-Options, nosniff a CSP s nonce přítomné, `/_next/image` 200 image/jpeg. V prohlížeči hydratace bez chyb, lightbox funguje. CI na PR: dependencies, secrets a Vercel prošly.
- Opraveno: zranitelnosti `next` a `semver`.

## 2026-12-19 — audit (preview „Výheň na světle“, větší logo)
- Target: https://kovarstvi-ucik-kne9ksrre-sobotkakrystof5-pngs-projects.vercel.app (`vercel inspect` → target preview), commit 1fafc04 z čistého worktree.
- Review: gitleaks c6939f4..1fafc04 bez nálezu; změny jen CSS, logo a dokumentace, žádné nové vstupy, skripty ani hostname.
- Result: 10 hlaviček z brief §7 beze změny, CSP s nonce, `x-robots-tag: noindex`. Stránky 200, /neexistuje a /.env 404.
- Findings: žádné nové. Trvá: větev `redesign` na `next` 16.3.8 (kritické zranitelnosti), oprava 16.5.3 v `main`, sloučit před produkcí.
- Opraveno: nic.

## 2026-12-19 — audit (preview po sloučení main, Next.js 16.5.3)
- Target: https://kovarstvi-ucik-al4d8bda8-sobotkakrystof5-pngs-projects.vercel.app (target preview), merge b905385 z čistého worktree.
- Result: `npm audit --omit=dev` 0 zranitelností. Hlavičky z brief §7 beze změny, CSP s nonce, noindex. Stránky 200, /neexistuje a /.env 404, `/_next/image` 200.
- Findings: žádné. Zranitelnosti `next` 16.3.8 na `redesign` odstraněny.
- Opraveno: `next` 16.5.3 i na `redesign`.

## Incidenty

### 2026-10-06 — omylem veřejný produkční deploy
První `vercel deploy --target=preview` nového projektu Vercel nasadil jako Production, `kovarstvi-ucik.vercel.app` byl asi 15 minut veřejný bez ochrany a bez noindex (nehotový obsah, žádná tajemství). Deploy smazán `vercel remove`, adresa vrací 404. Prevence: u nového projektu nejdřív `vercel link`, po každém deployi `vercel inspect` → target.

## 2026-12-26 — review (před commitem a preview)
Spouštěč: nové pozadí „vápenná omítka“ a SEO Úvodu (JSON-LD).
Rozsah: změněné soubory, `dangerouslySetInnerHTML` (jen `JsonLd`, statická data, `<` escapované), `process.env`, tajemství, závislosti.
Výsledek: bez nálezu. `npm audit --omit=dev` 0 zranitelností. Gitleaks: 12 nálezů jen v ignorované `.next/` (dočasné klíče buildu), v repu nic.
Opraveno: nic, nebylo co. CSP, hlavičky ani závislosti beze změny.

## 2026-12-26 — audit (preview, tlačítka v barvě sazí)
- Target: https://kovarstvi-ucik-dv0av6eqo-sobotkakrystof5-pngs-projects.vercel.app (`vercel inspect` → target preview), commit 3084ed8 z čistého worktree.
- Review: gitleaks e5d8a0d..3084ed8 bez nálezu, `npm audit --omit=dev` 0. Změny jen CSS, texty a tvary dílků skládačky, žádné nové vstupy, skripty ani hostname.
- Result: hlavičky z brief §7 beze změny, CSP s nonce, `x-robots-tag: noindex`, bez přihlášení 302. Stránky 200, /neexistuje a /.env 404.
- Findings: žádné. Opraveno: nic.

## 2026-12-27 — audit (preview, představení na O mně, intro 3 s)
- Target: https://kovarstvi-ucik-64unq8r94-sobotkakrystof5-pngs-projects.vercel.app (`vercel inspect` → target preview), commit f63f9b2 z čistého worktree.
- Review: gitleaks 149382a..f63f9b2 bez nálezu, `npm audit --omit=dev` 0. Změny jen CSS, texty a časování intra, žádné nové vstupy, skripty ani hostname.
- Result: bezpečnostní hlavičky přítomné, CSP s nonce, `x-robots-tag: noindex`, bez přihlášení 302. Stránky 200, /neexistuje a /.env 404.
- Findings: žádné. Opraveno: nic.

## 2026-12-27 — audit (veřejná verze po sloučení PR #3)
- Target: https://ucik-kovarstvi-web.vercel.app, merge fb7f535. Hlavičky předtím ověřeny na preview commitu 96c3c07.
- Review: gitleaks a `npm audit --omit=dev` bez nálezu, CI zelené. Jediná změna hlaviček: `X-Robots-Tag: noindex` pro `*.vercel.app`.
- Result: 9/9 bezpečnostních hlaviček, CSP s nonce bez `unsafe-eval`, noindex 20/20 opakování. Stránky 200, /neexistuje a /.env 404.
- Findings: žádné. Plný `security-check.sh` (TLS, DNS) nespuštěn, patří ke kroku 16 na vlastní doméně.

## 2026-12-28 — kontrola (veřejná verze po sloučení PR #4)
- Target: https://ucik-kovarstvi-web.vercel.app, merge 571c2de.
- Review: `npm audit --omit=dev` 0, CI (dependencies, secrets) zelené, diff bez tajemství. Fotky bez metadat, CSP, hlavičky ani závislosti beze změny.
- Result: CSP s nonce, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy a noindex přítomné.
- Findings: žádné bezpečnostní. Provozní: občasné zaseknutí spojení HTTP/2, viz `memory/memory.md` Otevřené otázky. Plný `security-check.sh` nespuštěn.
