# PENDING_TASKS — Website 2.0 Owner Decisions & Pre-Deploy Checklist

> **Purpose:** Collects every decision and manual verification required from the owner **before** deploying Website 2.0 to production.
> **Why this file exists:** Keeps the Astro build moving immediately using safe, honest temporary defaults (zero fabricated facts, zero `TODO(owner)` inside rendered HTML, and zero unverified claims). Before deploying live, complete each section below and tick `[x]` with evidence.

---

## 1. Temporary Build Defaults Selected Now (Replace Before Live Deploy)

| Config Key (`src/config/site.ts`) | Temporary Build Value (Dev Only) | Safe Default Behavior During Build | Final Owner Action Needed Before Deploy |
|---|---|---|---|
| `REPO_NAME` | `new-construction-calculators` | Standalone Astro repo separate from `5.kkctools` | Keep or rename folder as desired |
| `BRAND_NAME` | `FieldGrid Calculators` *(working placeholder)* | Clean construction-focused name with **zero `"kkc"`** | Choose final brand name (avoid `kkc` / `kkctools`) |
| `SITE_URL` | `https://example-pending-domain.invalid` | `.invalid` TLD intentionally causes `seo-guard.mjs` to **fail release** until replaced with real live domain | Buy clean fresh domain (zero `kkc`), set real `https://...` URL |
| `OWNER_EMAIL` | `contact@example-pending-domain.invalid` | Intentionally flagged so old Gmail (`kkchub1@gmail.com`) is not cross-linked by mistake unless you want it | Provide real inbox you monitor (ideally `hello@<new-domain>`) |
| `FOUNDER_INSTAGRAM` | `""` *(omitted by default)* | Keeps new site footprint completely separate from `kkctools.com` | Set to `https://www.instagram.com/karankryadav3/` only if you want it shown |
| `SOURCE_VERIFICATION_MODE` | `'conservative'` *(honest baseline)* | `/about/` uses: *"Karan reads every page; numbers come from the listed sources"* (never over-claims!) | Upgrade to `'full-constant-audit'` ONLY after you personally open every URL & sign `REVIEW_LOG.md` |
| `FILL_DIRT_SLUG` | `/fill-dirt-calculator/` | Matches Batch-1 verified SERP (`fill dirt calculator`, 7/9 RD 0) | Run incognito SERP check on `dirt calculator` (12,100) vs `fill dirt calculator` before deploy. **Note (2026-12-06):** this constant is not used by any page. Switching needs 4 edits: rename `src/pages/fill-dirt-calculator.astro`, the path in `src/data/routes.ts`, slug/path/`relatedSlugs` in `src/data/catalog.ts`, and `FILL_DIRT_SLUG` |
| `LAUNCH_DATE` | `2026-12-05` | Used as published/updated date on all 19 pages and in `sitemap.xml` | Set to the real deploy date on deploy day |
| `GA_ID` & `ADS_ENABLED` | `""` and `false` | **Zero** trackers, scripts, cookies, or ad units at launch | Create fresh GA4 property after deploy; AdSense only after 4–6+ weeks healthy indexing |

> **Brand Name Ideas (Zero `"kkc"`):**
> - *FieldGrid Calculators*
> - *PlumbLine Calc*
> - *SiteSpec Calculators*
> - *GradeLine Tools*
> - *SlabSpan Calculators*

---

## 2. Pending Owner Tasks Checklist (Complete Before Going Live)

### A. Brand, Domain & Identity (`src/config/site.ts`)
- [ ] **Pick & register new domain** (completely separate from `kkctools.com`, zero `"kkc"` in domain or brand).
- [ ] **Decide `BRAND_NAME`** and update `src/config/site.ts` + header SVG logo label. Tool titles are built for a brand of up to 21 characters (title ≤ 60 chars); a longer brand needs shorter title prefixes in `src/data/routes.ts`.
- [ ] **Provide working `OWNER_EMAIL`** (one you actively read; used on `/contact/` and `/about/`).
- [ ] **Decide on `FOUNDER_INSTAGRAM`:** Keep hidden (`""`) OR include `https://www.instagram.com/karankryadav3/`.
- [ ] **Confirm founder photo:** Copy cropped `founder.webp` into `public/images/founder.webp` (or decide whether to omit photo on this domain).

### B. Source Verification & Engineering Honesty (`src/data/sources.ts` & `docs/REVIEW_LOG.md`)

> **Agent status (2026-12-06):** the agent opened and read all 14 source URLs in `src/data/sources.ts`, dropped three that did not support their values (HUD guide, FHWA HIF-16-026, QUIKRETE play-sand page) and added Caltrans Table 13.1.1, the QUIKRETE Sand & Gravel sheet and the Owens Corning Duration spec page. Values with no opened source are listed in `docs/REVIEW_LOG.md` Part 4 and are editable starting values on every page. The owner boxes below are still yours to tick.
- [ ] **Open every free primary `https://` source URL** for all 12 Batch-1 calculators (`Concrete`, `Asphalt`, `Cubic Yard`, `Fill Dirt`, `Sand`, `Stone`, `Brick`, `Rebar`, `Rafter`, `Stud`, `Shingle Roof`, `Linear Foot`).
  - *Important Rule (`05_CLAUDE_REVIEW.md` #14):* Paywalled ASTM / ACI / BS standards must NOT be cited directly unless a free authoritative reference (e.g., CRSI rebar weight table, BIA Tech Notes, QUIKRETE/SAKRETE/GAF/Owens Corning published datasheets, NIST handbooks, Asphalt Institute public guides) is actually opened and verified.
- [ ] **Record exact `url` + `checkedDate`** in `src/data/sources.ts` for every formula constant (`lb/ft³`, bag yields, lap rules, pitch multipliers, stud precuts).
- [ ] **Handle unsourced candidates (`05_CLAUDE_REVIEW.md` #15):** If any density, millings range, polymeric joint sq ft coverage, or pallet count lacks an opened free source URL, ensure it stays an **empty/editable user input** rather than a hardcoded claim.
- [ ] **Tick every page row in `docs/REVIEW_LOG.md`**, then set `/about/` verification wording accordingly.

### C. Pre-Launch Live Google Incognito SERP Checks
- [ ] Check **`fill dirt calculator` vs `dirt calculator`** (US incognito Chrome): confirm whether `/fill-dirt-calculator/` stays or switches to `/dirt-calculator/` before initial launch & sitemap freeze.
- [ ] Quick sanity check Top-10 results for all 12 Batch-1 primary terms (verify no giant SERP intent flip since Nov 2026).

### D. Cloudflare Hosting, Redirects & Post-Deploy Verification
- [ ] **Connect custom domain** in Cloudflare Workers & Pages / Workers Static Assets (`wrangler.jsonc`).
- [ ] **Add Cloudflare Single/Bulk `301` Redirect Rule:** Redirect non-trailing-slash URLs (`/concrete-calculator`) -> trailing-slash canonical (`/concrete-calculator/`) with status **301** (never `307`).
- [ ] **Set `LAUNCH_DATE`** in `src/config/site.ts` to the deploy date.
- [ ] **Run `npm run verify` locally:** Ensure `0` errors across `astro check`, `vitest`, `check:no-network`, `seo:audit`, and `seo:guard`.
- [ ] **Run `npm run verify:release`:** blocks deploy while `.invalid` placeholders or `[ ] Pending` rows in `docs/REVIEW_LOG.md` remain. `robots.txt` and `sitemap.xml` are generated from `SITE_URL`, so no separate robots edit is needed.
- [ ] **Live Header Check (`curl -I`):** Verify `301` redirect, `200` on `/sitemap.xml` (exact `19` URLs) & `/robots.txt`, and `404` status on nonexistent test path.
- [ ] **Submit `sitemap.xml` in fresh Google Search Console property** (DO NOT link or mention `kkctools.com` anywhere on the site or DNS).

### E. Post-Launch Hold & Batch-2 Readiness
- [ ] **Days 1–14 Strict Freeze:** Add `0` new tools/URLs during Weeks 1–2; watch GSC indexing cleanly hit `>= 15 / 19`.
- [ ] **Weeks 3+ Only:** Unlock Batch-2 queue (`Drywall`, `Paint`, `Concrete Slab Cost`, `Cinder Block`, `Paver`, etc.) at max `2–3` tools/week (`<= 2` per day), doing a live incognito SERP check before building each tool.
