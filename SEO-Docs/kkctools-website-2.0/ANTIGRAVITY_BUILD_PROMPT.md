# Antigravity Master Prompt — Website 2.0 (Static Astro Build)

> **How to use this file:**
> 1. Open **`D:\1_programmins\new-construction-calculators`** as your workspace in Antigravity (New Window / New Chat).
> 2. Before starting, copy from `5.kkctools` into `D:\1_programmins\new-construction-calculators\SEO-Docs\`:
>    - `docs\kkctools-website-2.0\PENDING_TASKS.md` and this `ANTIGRAVITY_BUILD_PROMPT.md`
>    - `docs\seo-safety-kkctools\` (for `01_NEVER_DO.md`, `02_MUST_DO.md`, `09_PUBLISH_GATE_CHECKLIST.md`)
>    - Optional: `public\karan-kumar.webp` (copy to `public\images\founder.webp` when scaffolding if you want your photo on `/about/`)
> 3. Paste the prompt inside the `---` section below into your new Antigravity chat!

---

```markdown
You are building a brand-new, static construction & material calculator website from scratch in this workspace (`D:\1_programmins\new-construction-calculators`) using Windows PowerShell 5.1.

## 1. Read First (Mandatory Before Writing Any Code)

Read these specification files inside `SEO-Docs/`:
1. `SEO-Docs/kkctools-website-2.0/05_CLAUDE_REVIEW.md` (**AUTHORITATIVE — if anything in files 00–04 conflicts with this file, `05_CLAUDE_REVIEW.md` wins.**)
2. `SEO-Docs/kkctools-website-2.0/PENDING_TASKS.md` (temporary safe build defaults and owner pending checklist).
3. `SEO-Docs/kkctools-website-2.0/00_ASTRO_PROJECT_ARCHITECTURE.md`
4. `SEO-Docs/kkctools-website-2.0/01_DESIGN_SYSTEM_AND_COMPETITOR_UX.md`
5. `SEO-Docs/kkctools-website-2.0/02_SITE_MAP_AND_19_LAUNCH_PAGES.md`
6. `SEO-Docs/kkctools-website-2.0/03_BATCH1_12_TOOLS_ENGINEERING_SPECS.md`
7. `SEO-Docs/kkctools-website-2.0/04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md`
8. If present in `SEO-Docs/seo-safety-kkctools/`, also read `01_NEVER_DO.md`, `02_MUST_DO.md`, and `09_PUBLISH_GATE_CHECKLIST.md`.

Also consult `SEO-Docs/Keywords FINAL/` (`00_START_HERE.md`, `01_GOOGLE_POLICY_RULES.md`, the page's section in `03_ROADMAP_BATCH2_TO_BATCH4.md`, and its keywords in `05_ALL_KEYWORDS_BY_PAGE.md`) plus the SERP evidence in `SEO-Docs/keywords analysis/` when designing worked examples, supporting-keyword headings, and competitive UX differentiation — **never** copy prose, HTML, or CSS from any competitor or from the old `kkctools.com` website.

---

## 2. Non-Negotiable Architecture & Policy Rules

1. **Stack:** Latest stable **Astro (`output: 'static'`) + `@astrojs/preact` (`preact`)** + strict TypeScript + plain CSS (`tokens.css` + scoped CSS / CSS Modules) + self-hosted `@fontsource-variable` fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).
   - **No Tailwind**, no React runtime, no UI component frameworks, no remote Google Fonts CDN links, no backend, no database.
   - `astro.config.mjs`: `output: 'static'`, `trailingSlash: 'always'`, `build: { format: 'directory' }`, `integrations: [preact()]`, `compressHTML: true`.
2. **Design System ("Drafting Table & Blueprint"):**
   - Brand-new light/dark blueprint palette from `01_DESIGN_SYSTEM_AND_COMPETITOR_UX.md` (Light `#F8FAFC` / `#1D4ED8` / `#B45309`, Dark `#0B1120` / `#60A5FA`).
   - Zero heavy image banners; lightweight geometric SVG icons (`<= 1 KB` icons / clean sprite) and 1 dynamic scaled blueprint SVG inside each calculator's Preact island.
   - Static pages (`/`, `/tools/`, `/about/`, `/editorial-policy/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/404.html`) ship **0 KB framework JS** (only `/`, `/tools/` search/filter can use tiny zero-bloat islands or progressive vanilla hydration `< 4 KB`).
3. **Strict Day-1 Launch Scope (Exact 19 Indexable URLs + `404.html`):**
   - `/` (Homepage — job-phase launchpad + `/` search jump, NOT a duplicate of `/tools/`)
   - `/tools/` (Tools Directory — technical Spec Matrix Table + unit/material filter; Jaccard prose similarity with `/` MUST be `< 0.25`)
   - **12 Batch-1 Tools (flat root slugs):**
     1. `/concrete-calculator/`
     2. `/asphalt-calculator/`
     3. `/cubic-yard-calculator/` (bulk volume — soil, mulch, gravel; does NOT overlap `/concrete-calculator/` bag math!)
     4. `/fill-dirt-calculator/` (default per `PENDING_TASKS.md`; owner checks live SERP before deploy)
     5. `/sand-calculator/`
     6. `/stone-calculator/`
     7. `/brick-calculator/`
     8. `/rebar-calculator/`
     9. `/rafter-calculator/`
     10. `/stud-calculator/`
     11. `/shingle-roof-calculator/`
     12. `/linear-foot-calculator/`
   - **5 Trust Pages:** `/about/`, `/editorial-policy/`, `/contact/`, `/privacy-policy/`, `/terms/`
   - **1 Utility Page:** `/404.html` (`noindex, follow`)
   - **DO NOT** create empty category hubs (`/concrete-calculators/`, `/blog/`, `/guides/`, `/tags/`), Batch-2 tools, finance/health/naming tools, or any cross-link mentioning `kkctools.com`!
4. **Apply `PENDING_TASKS.md` Temporary Safe Build Defaults (`src/config/site.ts`):**
   - `BRAND_NAME`: `'FieldGrid Calculators'` (zero `"kkc"` anywhere in the codebase!).
   - `SITE_URL`: `'https://example-pending-domain.invalid'`
   - `OWNER_EMAIL`: `'contact@example-pending-domain.invalid'`
   - `FOUNDER`: `{ name: 'Karan Kumar', role: 'Founder & developer', qualification: 'Senior software engineer', instagram: '' }` (keep Instagram empty by default; place `/images/founder.webp` only if provided/copied).
   - `GA_ID`: `''`, `ADS_ENABLED`: `false` (zero analytics or ad scripts at build).
   - **`/about/` Honesty Gate:** Use the conservative wording from `02` §3.1 (`"Karan Kumar writes the specification for each calculator. The code, tests and explanatory text are written with AI tools (Google Gemini via Antigravity, and Claude). Karan reads every page; numbers come from the listed sources."`) until `REVIEW_LOG.md` is personally checked & signed by the owner.
   - Never print `TODO(owner)` inside any rendered HTML page! Track pending items in `docs/REVIEW_LOG.md` / `PENDING_TASKS.md`.
5. **Apply ALL `05_CLAUDE_REVIEW.md` Technical & Formula Corrections:**
   - **Concrete Stairs Formula:** `volume = width * tread * riser * (n * (n + 1) / 2)` (NOT `riser * tread * n * width`), verified with unit tests.
   - **Wireframe & Example Math:** Match `05_CLAUDE_REVIEW.md` table exact numbers (e.g., UK brick `59.26 / m²`; Brick pallet size must be an empty optional user input — NOT hardcoded `500` without source; Rafter missing ridge subtraction makes rafter **too long**, Stud plates **add** `4.5"` to `92-5/8"` precut stud for `97-1/8"` framing fitting `96"` drywall).
   - **All Prices Optional User Inputs:** `pricePerUnit` starts empty `""` everywhere. Zero invented regional/national `$` numbers.
   - **Sources & Unverified Constants Rule (`05_CLAUDE_REVIEW.md` #14–#15):**
     - Do **NOT** invent fake URLs, fake `checkedDate`s, or cite paywalled ASTM/ACI/BS documents unless you actually open a free public reference page (such as public DOT/university/manufacturer PDFs/pages like QUIKRETE/SAKRETE/GAF/CRSI/BIA/NIST).
     - Where a verified free source URL has been opened and checked via real web search/fetch during build, log exact URL + `checkedDate` in `src/data/sources.ts` and record in `docs/REVIEW_LOG.md` (`Status: Agent checked — pending owner verification`).
     - Any candidate planning assumption that still lacks an opened free URL MUST stay **editable** (or optional user input) and clearly labeled in `docs/REVIEW_LOG.md` for owner check—never fabricate a source URL!
   - **Zero Retired Schema & Strict Schema Sync:**
     - **NO `HowTo`** schema, **NO `SearchAction`** schema, **NO `AggregateRating` / `Review`** schema.
     - Use `WebApplication`, `BreadcrumbList`, `Organization`, `Person` (`#founder`), `CollectionPage`, `AboutPage`, `ContactPage` as defined cleanly in `02`.
     - **FAQs:** `<= 4` concise Q&As per tool (`’` curly apostrophe), and `FAQPage` JSON-LD MUST be generated programmatically from the exact visible `<details>` Q&A list (`0` hidden schema items).
   - **Prose Budget & Anti-Template Variety:**
     - Tool pages: **maximum `1,200` words** of clean engineering prose (no minimum word floor — concise & dense beats padding!).
     - Only **Zone A** (interactive calculator + live scaled blueprint SVG + unit-converting inputs + share/copy/print/reset) and **Zone F** (sources + attribution + `<= 4` related links) have fixed positions; reorder & tailor Zones **B–E** naturally per tool so every page does NOT clone identical headings/skeletons.
     - **ZERO** banned heading skeletons (`Benefits`, `BLUF`, `Why Use Our Calculator`, `How to Use Step 1-2-3`, generic `Tips`).
     - Every built `.html` file MUST be **`<= 150 KB`**.

---

## 3. Exact Build Order (Execute Systematically, Do Not Skip Tests)

### Phase 0 — Clean Repo Init & Workspace Governance
1. Run `git init` in `D:\1_programmins\new-construction-calculators` (check `.gitignore` ignores `node_modules/`, `dist/`, `.astro/`, `.env*`, keeping `SEO-Docs/` or moving docs cleanly without polluting `dist/`).
2. Create repo-root `AGENTS.md` tailored strictly to this Astro + Preact static project (zero Next.js / Band Name references).
3. Create `docs/REVIEW_LOG.md`, `docs/CHANGELOG.md`, `docs/PUBLISH_GATE_CHECKLIST.md` (`00` §3).
4. Scaffold latest stable Astro + `@astrojs/preact` + `typescript` + `vitest` + `eslint` + `prettier` + `cheerio` + `wrangler` + `@fontsource-variable/*` fonts. Inspect actual installed `package.json` & `astro` docs/version (`tsconfig.json` strict).

### Phase 1 — Design System, Config & Automated Verification Pipeline (`npm run verify`)
Implement these scripts from **Commit #1** before writing page content:
- `scripts/check-no-network.mjs`: Fails on `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` in `src/lib/` or `src/components/islands/`.
- `scripts/seo-audit.mjs`: Checks every `dist/**/*.html` for exact 1 `<h1>`, `<title>` length (`<= 65`), meta description, canonical (`trailingSlash: 'always'`), valid `sitemap.xml` (exact `19` launch URLs, excluding `404.html`), `404.html` having `noindex`, HTML file size **`<= 150 KB`**.
- `scripts/seo-guard.mjs`:
  - `G1`: Tool FAQ count `<= 4` (max 5 error).
  - `G2`: `FAQPage` JSON-LD answers match visible `<details>` DOM 1:1.
  - `G3`: `0` `AggregateRating` / `Review` schemas, `0` `HowTo`, `0` `SearchAction`.
  - `G4`: `sitemap.xml` `<lastmod>` matches `route.updated`; `updateNote` required when `updated !== published`.
  - `G5`: Cadence gate (launch batch allows initial 19 URLs on launch day; any route added strictly after `LAUNCH_DATE` enforces max 3 new routes per 7 days and max 2 per day).
  - `G6`: Tool page prose word count `<= 1,200` words (**NO minimum!**).
  - `G7`: `0` banned hype phrases (`#1`, `most accurate`, `100% accurate`, `trusted by`, `expert-approved`) and `0` banned skeleton **headings** (`h2`/`h3` containing `Benefits`, `BLUF`, `Why use`) + `0` `TODO(owner)` / `kkctools` references.
  - `G8`: Jaccard word overlap: `/` vs `/tools/` `< 0.25`; tool vs tool `< 0.30`.
  - `G9`: Flag `.invalid` placeholder domain/email cleanly as a **PRE-DEPLOY RELEASE BLOCKER** in `npm run verify:release` while allowing `npm run verify` to pass engineering/build/SEO-structure checks cleanly during local development!
  - `G11`: Visible attribution `"Updated"` date matches `route.updated`.
- `scripts/verify.mjs` (`npm run verify`): runs `astro check` -> `tsc --noEmit` -> `eslint` -> `vitest run` -> `check:no-network` -> `astro build` -> `seo:audit` -> `seo:guard`.
- Add `wrangler.jsonc` (`assets: { directory: './dist', html_handling: 'auto-trailing-slash', not_found_handling: '404-page' }`) and `public/robots.txt`.

### Phase 2 — Shared Layouts & Preact Island Architecture
Build clean shared modules:
- `src/styles/tokens.css`, `src/styles/global.css` (Drafting Table light/dark + theme script avoiding flash + crisp `@media print` job-sheet stylesheet).
- `src/lib/units.ts` (`ceilSafe`, `toFt`, `toM`, live bidirectional conversion when toggling `US ↔ Metric`, float rounding guards) and `src/lib/storage.ts`.
- Layouts: `BaseLayout.astro`, `ToolLayout.astro` (Zone A fixed, flexible B–E slots, Zone F sources/attribution, inert `AdSlot.astro`), `ReadingLayout.astro`.
- Reusable Island Primitives (`src/components/islands/`): `CalcShell`, `ShapeTabs`, `UnitSwitch`, `DimensionRow`, `CostOptionalBox`, `BlueprintCanvas` (crisp dynamic SVG wrapper), `ResultHeroCard`, `ShareSpecActions` (Copy summary / Print Spec / URL Share `?s=...` / Reset), `SiteSearchJump` (`/` homepage jump), `ToolsDirectoryFilter` (`/tools/` matrix + filter).

### Phase 3 — Core 12 Mathematical Engines + Full Vitest Suites
Build `src/lib/engines/<tool>-engine.ts` + `<tool>-engine.test.ts` **one tool at a time**:
1. `concrete-engine.ts` (Slab, Footing, Column, Curb, Stairs [`n(n+1)/2`!], Multi-Section Sum, 40/50/60/80 lb & Metric 20/25/40 kg bags, Site-Mix optional).
2. `asphalt-engine.ts` (Multi-section, HMA/Warm Mix/Porous/Millings editable density, Bitumen binder % toggle, short tons + metric tonnes, 0.5-ton suggest).
3. `cubic-yard-engine.ts` (Bulk volume soil/mulch/gravel only: Rectangle, Circle/Annulus Tree Ring subtraction, Triangle, Direct converter, 2 & 3 cu ft bag helper, US Gal).
4. `fill-dirt-engine.ts` (Uniform & Sloped depth `(d1+d2)/2`, Trapezoid/Irregular, editable settling/compaction %, editable Truck Capacity, Fill Dirt / Topsoil presets).
5. `sand-engine.ts` (3 distinct modes: General/Sandbox volume + Paver 1" bedding + Polymeric joint sand sq ft lookup, Dry/Damp/Wet density).
6. `stone-engine.ts` (8 aggregate density presets incl. #57 vs Crusher Run vs Lava Rock + custom editable, coverage sq ft per ton, 0.5-ton round-up, 50 lb bags).
7. `brick-engine.ts` (9 BIA US sizes + UK metric `215×65×102.5 mm` [`59.26/m²`], `3/8"`/`1/2"` joint expansion, Multi-wall minus Doors/Windows, Single/Double Wythe, 60/80 lb mortar bags, empty optional Pallet Size input).
8. `rebar-engine.ts` (Slab grid double-mat toggle + Continuous footing w/ ties, exact `+1` closing bar, edge cover deduction, Stock length + Lap splice `40d` editable, US ASTM #3–#8 + Metric 8–25 mm weights).
9. `rafter-engine.ts` (Gable w/ half ridge deduction vs Shed, Pitch in X/12 / Degrees / % / Rise, main diagonal + eave tail overhang, Plumb/Seat square angles, even stock buy-length, IRC structural span disclaimer).
10. `stud-engine.ts` (Multi-wall lengths, `16"/24" OC` or `400/600 mm`, corners +2, T-walls +2, openings +4, headers, double/single top plates, exact integer waste math `ceil(subtotal * (100 + wastePct) / 100)`, precut lookup `92-5/8"` etc.).
11. `shingle-engine.ts` (Multi-plane area, pitch multiplier `Area * factor`, 3-tab/Architectural/Designer editable bundle yield, waste %, Ridge Cap + Starter Strip + Drip Edge + Underlayment rolls w/ lap).
12. `linear-foot-engine.ts` (Multi-unit length adder + stock board cut estimator, Sq Ft ↔ Linear Ft requiring explicit actual coverage width [`3.5"`, `5.5"`, `7.25"`, + optional deck gap!]).

Every tool test file MUST verify exact worked numbers from `05_CLAUDE_REVIEW.md` AND US ↔ Metric roundtrip equivalence AND edge cases (`0`, negative guard, float precision).

### Phase 4 — All 19 Pages, Dynamic Blueprint SVGs & Visual Verification
1. Build `/` (`Homepage`) and `/tools/` (`Directory` with Spec Matrix Table & interactive output filter), verifying Jaccard `< 0.25`.
2. Build all **5 Trust Pages** (`/about/`, `/editorial-policy/`, `/contact/`, `/privacy-policy/`, `/terms/`) + `/404.html`.
3. Build all **12 Tool Pages** + Preact interactive components (`*Calc.tsx`) with tool-specific scaled blueprint SVGs and concise, varied engineering sections (`<= 1,200` words, `2–4` sourced FAQs).
4. Record every test run, source check status, and build size in `docs/REVIEW_LOG.md`.

### Phase 5 — Final Verification
1. Run `npm run verify` in **PowerShell** — **EVERY step MUST pass (`0` errors, HTML `<= 150 KB`, `0` network calls, `0` banned headings/phrases)**.
2. Test `dist/` locally via preview/static server across desktop (`1280px`) and mobile (`390px`) in light & dark mode (check unit switch preserves typed values, Share URL loads cleanly, Print preview works, zero console errors).
3. Summarize cleanly what was built, exact `npm run verify` results, and remind the owner to complete `SEO-Docs/kkctools-website-2.0/PENDING_TASKS.md` (domain, email, opening & ticking sources in `REVIEW_LOG.md`, live SERP check on `fill dirt` vs `dirt`, Cloudflare 301 rule) before deploying live!
```
