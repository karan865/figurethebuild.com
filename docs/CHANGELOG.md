# CHANGELOG — Website 2.0

All SEO-relevant, architectural, route, formula, source, and deployment configuration changes are recorded here with date and evidence.

## 2026-12-08 — Production Domain & Brand Configuration (`figurethebuild.com`)
- Updated `src/config/site.ts` from temporary `.invalid` / `FieldGrid Calculators` defaults to `BRAND_NAME = 'Figure The Build'`, `SITE_URL = 'https://figurethebuild.com'`, `OWNER_EMAIL = 'contact@figurethebuild.com'`, and `LAUNCH_DATE = '2026-12-08'`.
- Updated `src/components/astro/Header.astro` wordmark to `Figure The Build` with responsive single-line header sizing (`clamp(0.95rem, 2.8vw, 1.12rem)`).
- Updated `docs/REVIEW_LOG.md` Part 1 config table (`[ ] Pending` sign-off in Part 2 remains unchanged until owner personally inspects live/built pages and sources).

## 2026-12-08 — Modern UI Redesign & Metric UX Fixes (not yet deployed)

**Visual Design System Upgrade (`tokens.css`, `global.css`, Astro shells & Preact UI)**
- Replaced flat slate surfaces with the violet-indigo-blue-emerald theme (`#f8f7fe` light canvas / `#0b0a17` dark canvas, pastel radial mesh gradients, `20px` card radius, `--shadow-xs/sm/md/strip/cta`, `--ease-spring` transitions).
- Added `.card-interactive` cards with phase `--hue` tint surfaces, `4px` gradient top strips, `-4px` hover lift, `.icon-tile` rounded-square duotone badges (`public/icons/sprite.svg` & `public/favicon.svg`), and diagonal sheen sweep on `.btn-cta`.
- Upgraded `Header.astro` into a `68px` frosted-glass sticky bar (`backdrop-filter: blur(12px)`) with animated nav underlines and mobile menu drawer, and `Footer.astro` into a `#14112e` indigo footer with a `4px` rainbow top bar.
- Redesigned `/`, `/tools/`, `ToolLayout.astro`, `ReadingLayout.astro`, `WorkedExample.astro`, `MethodAndSources.astro`, `FaqSection.astro`, `RelatedTools.astro`, `PageTrustFooter.astro`, `Breadcrumbs.astro`, `/about/`, `/contact/`, `/404.astro`, and `calc-ui.module.css` (`4px` rainbow-topped `heroResultCard`, gradient mode pill tabs, gradient Spec Matrix headers).

**Post-QA Visual & Metric Fixes**
- Removed conflicting `-webkit-backdrop-filter` order in `Header.astro` so LightningCSS preserves standard `backdrop-filter: blur(12px)` in production CSS.
- Adjusted `6/12 Pitch` & `#4 Rebar Grid` SVG text spacing inside `/` hero dashboard mockup to prevent right-edge clipping.
- Updated `RafterCalculator.tsx` so switching to `Metric (m / mm)` renders metric (`m`) labels across the SVG triangle, scale note, subline, Stock Buy Length, and step-proof breakdown (and switches cleanly back to `ft`).
- Centered `/404.html` card and eliminated the footer gap below `.blueprint-grid`.

**Verification & Browser QA**
- `npm run verify`: 0 errors, 0 warnings (`astro check` 97 files, strict `tsc`, `eslint`, `vitest run` 13 files / 48 tests, `check:no-network`, `astro build` 20 pages `10.2–47.6 KB`, `seo:audit`, `seo:guard`: `/` vs `/tools/` `0.169`, cross-tool body `0.240`, cross-tool 5-shingle `0.124`, tool prose `785–1,083` words).
- Chrome DevTools preview QA across Desktop (`1280×800`) and Mobile (`390×844`) in Light and Dark themes confirmed 0 console/page/network errors and clean interactivity.

## 2026-12-06 — Pre-Launch Source Audit & Batch-1 Page Optimization (not yet deployed)

**Sources (`src/data/sources.ts`)** — every URL re-opened and read; `checkedDate` `2026-12-06`; each `note` now quotes only what the document says (derived values say "derived").
- Removed `quikrete-play-sand`, `hud-structural-guide`, `fhwa-rebar-hif16026` (they did not support the values they were cited for).
- Added `quikrete-sand-gravel`, `caltrans-rebar-table` (Bridge Design Details Table 13.1.1), `owens-corning-duration-specs`.
- `fhwa-concrete-density` now points to FHWA-HIF-19-067 §2.2.2 (140–155 lb/ft³); `quikrete-powerloc-sand` relabelled as the 2011 jointing-sands news release.

**Formula / default changes (engines + islands)**
- Asphalt HMA default `145 → 148 lb/ft³` (Asphalt Institute: "Use 148 PCF"). Deviation from the `05_CLAUDE_REVIEW.md` benchmark, which used 145; that benchmark test now passes 145 explicitly and a new test covers 148 (12.333 t for 1,000 ft² at 2 in).
- Shingle: architectural default `33.33 → 32.8 ft²/bundle` (OC Duration 98.4 ft² per 3 bundles); double-underlayment flag `2 ≤ pitch ≤ 4 → 2 ≤ pitch < 4` (OC "2:12 to less than 4:12"); new "starter on eaves + rakes" option (default on, OC 160 mph rating note); starter, ridge-cap and underlayment coverages are now editable fields.
- Brick: 60 lb mortar yield `28 → 27.75` bricks (scaled from QUIKRETE's 37 per 80 lb).
- Concrete: cement sack volume is now an editable field (starting value 1.0 ft³); site-mix ratio labels no longer claim "structural/slab/footing" uses.
- Rebar: #8 `3.974 → 3.973 kg/m` (exact conversion of 2.670 lb/ft); metric masses documented as derived from 7,850 kg/m³.
- Linear foot: added nominal 10 in and 12 in width presets (PS 20 Table 3).
- Unverified presets relabelled as starting values; full list in `docs/REVIEW_LOG.md` Part 4.

**Pages & metadata (all 12 tool pages)**
- New titles (prefix ≤ 36 chars, full title ≤ 60): Concrete Slab Calculator & Bag Count · Asphalt Calculator: Tons & Millings · Cubic Yard Calculator: Volume & Bags · Fill Dirt Calculator: Yards & Tons · Sand Calculator: Yards, Tons & Bags · Stone & Gravel Calculator by the Ton · Brick Calculator with Mortar Bags · Rebar Calculator: Grid Bars & Weight · Rafter Calculator: Length & Cuts · Wall Stud & Framing Calculator (unchanged) · Shingle Calculator: Squares, Bundles · Linear Foot Calculator: Sq Ft to LF.
- New descriptions (132–162 chars), H1s, method headings (e.g. "How to Calculate Linear Feet (and from Square Feet)", "How to Calculate Rafter Length"), reference tables computed from engine data, sourced checklists, and FAQs rewritten so every number is sourced, arithmetic, or labelled a starting value (3–4 FAQs per page).
- Rafter page: pitch focus removed from title/H1/table ("Rafter Length Factor by Roof Pitch"); IRC notch-depth claim removed.
- `catalog.ts`: names "Stone & Gravel Calculator", "Shingle Calculator"; `standardLabel` values now name only opened sources.
- WebApplication JSON-LD `name` now uses the catalog tool name.
- Trust pages: HUD references removed (home, editorial policy, privacy); editorial policy now states that unverified presets are shown as editable starting values.

**Crawl files**
- `robots.txt` is now generated from `SITE_URL` by `src/pages/robots.txt.ts`; `public/robots.txt` removed. Output unchanged apart from the comment line: `User-agent: *`, `Allow: /`, `Sitemap: <SITE_URL>/sitemap.xml`.

**Verification** — `npm run verify` passes (48 Vitest tests; `seo:audit` 19 routes + 404; `seo:guard` max tool body Jaccard 0.240, max 5-shingle 0.124, `/` vs `/tools/` 0.172). Tool pages 36.6–42.8 KB, 781–1,079 prose words.

## 2026-12-05 — Initial Scaffold, Engines, and Full 19-Page Static Build
- Initialized clean standalone Astro (`7.4.14`) + Preact (`11.3.0`) static repository (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`).
- Configured `wrangler.jsonc` (`html_handling: 'auto-trailing-slash'`, `not_found_handling: '404-page'`) and `public/robots.txt`.
- Configured safe temporary defaults in `src/config/site.ts` (`FieldGrid Calculators`, `https://example-pending-domain.invalid`, `conservative` `/about/` disclosure, `GA_ID = ''`, `ADS_ENABLED = false`).
- Implemented all 12 pure TypeScript calculation engines and `units.ts` with 42 passing Vitest unit tests matching `05_CLAUDE_REVIEW.md` benchmarks (`Concrete`, `Asphalt`, `Cubic Yard`, `Fill Dirt`, `Sand`, `Stone`, `Brick`, `Rebar`, `Rafter`, `Stud`, `Shingle Roof`, `Linear Foot`).
- Resolved and logged 14 public `HTTP 200` primary reference URLs in `src/data/sources.ts` and `docs/REVIEW_LOG.md`.
- Built exact 19 indexable URLs (`/`, `/tools/`, 12 tools, 5 trust pages), `/404.html` (`noindex, follow`), and `/sitemap.xml` (27.1 KB home, 35–40 KB tool pages).
- Verified `npm run verify` passes with 0 errors across `astro check`, `tsc`, `eslint`, `vitest`, `check:no-network`, `astro build`, `seo:audit`, and `seo:guard` (Jaccard `/` vs `/tools/` = `0.171`, max tool body unigram Jaccard = `0.190`).

- 2026-12-08: Changed `OWNER_EMAIL` to `khushbookaranyadav123@gmail.com` (owner request).
