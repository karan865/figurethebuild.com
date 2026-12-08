# REVIEW_LOG — Source Verification & Human Page Sign-Off

> **Honesty Rule:** Never tick `[x]` (`Owner Verified`) unless the human owner has personally opened the cited reference URL, verified the constant/prose, and inspected the rendered page.
> **Agent Verification Rule:** Every source URL in `src/data/sources.ts` was opened and read by the agent on `2026-12-06` (the exact text checked is in each source's `note`, shown on the tool page). Status stays `Agent checked — pending owner verification` until you open each link yourself and sign off below.

---

## Part 1 — Owner Decisions & Active Mode (`src/config/site.ts`)

| Config / Policy Item | Current Value | Status | Notes |
|---|---|---|---|
| `BRAND_NAME` | `Figure The Build` | Configured (`2026-12-08`) | 16 characters — keeps every tool title ≤ 60 characters (`Prefix ≤ 36 — Figure The Build`). Must be ≤ 21 characters (`MUST_DO B10`) |
| `SITE_URL` | `https://figurethebuild.com` | Configured (`2026-12-08`) | Live domain configured; `robots.txt`, canonical tags, JSON-LD, and `sitemap.xml` are generated from it |
| `OWNER_EMAIL` | `khushbookaranyadav123@gmail.com` | Configured (`2026-12-08`) | Ensure email routing/inbox for `khushbookaranyadav123@gmail.com` is active before deploy |
| `LAUNCH_DATE` | `2026-12-08` | Configured (`2026-12-08`) | Sets published/updated date on all 19 pages and in the sitemap; update if deploy happens on a later date |
| `FILL_DIRT_SLUG` | `/fill-dirt-calculator/` | Owner decision pending | Constant is not used by any page. Switching to `/dirt-calculator/` needs 4 edits: rename `src/pages/fill-dirt-calculator.astro`, the path in `src/data/routes.ts`, slug/path/`relatedSlugs` in `src/data/catalog.ts`, and `FILL_DIRT_SLUG` |
| `FOUNDER` | `Karan Kumar` (`Founder & developer`, `Senior software engineer`) | Confirmed (`2026-12-03`) | Matches `05_CLAUDE_REVIEW.md` & `REVIEW_LOG` baseline |
| `FOUNDER_INSTAGRAM` | `""` (omitted) | Temporary safe default | Optional before deploy |
| `SOURCE_VERIFICATION_MODE` | `'conservative'` | Active honesty gate | Uses *"Karan reads every page; numbers come from the listed sources"* until owner signs Part 2 & Part 3 |
| `GA_ID` / `ADS_ENABLED` | `""` / `false` | Launch safe default | Zero analytics/ads on Day 1 |

---

## Part 2 — Launch Pages Review Table (19 Indexable Routes + 404)

Metrics from the `2026-12-08` post-redesign build. "Main prose" is counted the way `seo:guard` G6 counts it (calculator workspace removed); limit 1,200 words, ≤ 4 FAQs, ≤ 150 KB.

| Route | Built HTML | Main Prose | FAQs | Vitest Suite | Sources Status | Owner Sign-Off |
|---|---:|---:|---:|---|---|---|
| `/` | 38.8 KB | 467 words | 0 | N/A | N/A | [ ] Pending |
| `/tools/` | 31.8 KB | 384 words | 0 | N/A | N/A | [ ] Pending |
| `/concrete-calculator/` | 44.3 KB | 949 words | 4 | `concrete-engine.test.ts` (6 tests PASS) | Agent checked (`quikrete-1101`, `fhwa-concrete-density`) | [ ] Pending |
| `/asphalt-calculator/` | 44.0 KB | 856 words | 4 | `asphalt-engine.test.ts` (4 tests PASS) | Agent checked (`asphalt-institute-faq`, `fhwa-asphalt-pavement`) | [ ] Pending |
| `/cubic-yard-calculator/` | 41.3 KB | 798 words | 4 | `cubic-yard-engine.test.ts` (3 tests PASS) | Agent checked (`nist-hb44-units`) | [ ] Pending |
| `/fill-dirt-calculator/` | 41.9 KB | 785 words | 4 | `fill-dirt-engine.test.ts` (3 tests PASS) | Agent checked (`nist-hb44-units`) | [ ] Pending |
| `/sand-calculator/` | 42.5 KB | 903 words | 3 | `sand-engine.test.ts` (3 tests PASS) | Agent checked (`quikrete-powerloc-sand`, `quikrete-sand-gravel`, `nist-hb44-units`) | [ ] Pending |
| `/stone-calculator/` | 42.5 KB | 834 words | 3 | `stone-engine.test.ts` (3 tests PASS) | Agent checked (`wsdot-pavement-manual`, `nist-hb44-units`) | [ ] Pending |
| `/brick-calculator/` | 46.1 KB | 1,083 words | 3 | `brick-engine.test.ts` (2 tests PASS) | Agent checked (`bia-tech-note-10`, `quikrete-mortar-1102`) | [ ] Pending |
| `/rebar-calculator/` | 46.6 KB | 931 words | 3 | `rebar-engine.test.ts` (5 tests PASS) | Agent checked (`caltrans-rebar-table`) | [ ] Pending |
| `/rafter-calculator/` | 44.4 KB | 907 words | 3 | `rafter-engine.test.ts` (3 tests PASS) | Agent checked (`nist-ps20-lumber`) | [ ] Pending |
| `/stud-calculator/` | 42.9 KB | 954 words | 3 | `stud-engine.test.ts` (3 tests PASS) | Agent checked (`nist-ps20-lumber`) | [ ] Pending |
| `/shingle-roof-calculator/` | 47.6 KB | 978 words | 4 | `shingle-engine.test.ts` (5 tests PASS) | Agent checked (`owens-corning-duration-specs`, `owens-corning-duration`) | [ ] Pending |
| `/linear-foot-calculator/` | 42.2 KB | 984 words | 4 | `linear-foot-engine.test.ts` (3 tests PASS) | Agent checked (`nist-ps20-lumber`, `nist-hb44-units`) | [ ] Pending |
| `/about/` | 22.0 KB | 340 words | 0 | N/A | N/A | [ ] Pending |
| `/editorial-policy/` | 19.4 KB | 421 words | 0 | N/A | N/A | [ ] Pending |
| `/contact/` | 19.5 KB | 138 words | 0 | N/A | N/A | [ ] Pending |
| `/privacy-policy/` | 17.5 KB | 257 words | 0 | N/A | N/A | [ ] Pending |
| `/terms/` | 17.5 KB | 243 words | 0 | N/A | N/A | [ ] Pending |
| `/404.html` | 10.2 KB | 32 words | 0 | N/A | N/A | [ ] Pending |

`src/lib/units.test.ts` adds 5 more tests (48 in total).

---

## Part 3 — Engineering Constants, Free Source URLs & Editable Inputs Ledger

| Tool | Constant / Assumption | Value / Handling | Source ID (`src/data/sources.ts`) | Verification Status |
|---|---|---|---|---|
| Global (All 12) | Material prices (`$/yd³`, `$/ton`, `$/bag`, `$/bar`, `$/LF`) | Empty `""` optional user input | User-entered local quote | Policy verified (`05_CLAUDE_REVIEW.md`) |
| Concrete | Pre-mix 40/50/60/80 lb bag yields | `0.30 / 0.375 / 0.45 / 0.60 ft³` | `quikrete-1101` | Agent checked — pending owner verification |
| Concrete | Unit weight `150 lb/ft³` (editable) | Inside FHWA's 140–155 lb/ft³ normal-weight range | `fhwa-concrete-density` (FHWA-HIF-19-067 §2.2.2) | Agent checked — pending owner verification |
| Asphalt | HMA density `148 lb/ft³` (editable) | Asphalt Institute: "142 to 148 … Use 148 PCF"; FHWA 147 lb/ft³ example | `asphalt-institute-faq`, `fhwa-asphalt-pavement` | Agent checked — pending owner verification |
| Cubic Yard | `1 yd³ = 27 ft³ = 0.764555 m³`; `231 in³ = 1 gal` → `201.97 gal/yd³` | Exact conversions (gallons derived) | `nist-hb44-units` | Agent checked — pending owner verification |
| Fill Dirt | `27 ft³ = 1 yd³`, `m³` conversion | Exact conversions | `nist-hb44-units` | Agent checked — pending owner verification |
| Sand | PowerLoc `85–95` (regular) / `50–55` (tumbled) `ft²` per 50 lb bag | Editable coverage; 2011 release, check current bag | `quikrete-powerloc-sand` | Agent checked — pending owner verification |
| Sand | All-Purpose Sand (ASTM C33) vs Premium Play Sand guidance | Prose only, no numbers | `quikrete-sand-gravel` | Agent checked — pending owner verification |
| Stone | WSDOT Exhibit 620-1 unit weights (truck measure vs compacted) | Reference table + FAQ; presets stay editable | `wsdot-pavement-manual` | Agent checked — pending owner verification |
| Brick | BIA Table 4 counts (675 / 655 / 450 / 600 / 300 per 100 ft²), 5% brick + 15–25% mortar waste | Shown next to the calculator's own per-size counts | `bia-tech-note-10` | Agent checked — pending owner verification |
| Brick | Mortar: up to 37 bricks per 80 lb bag; 60 lb = 27.75 (scaled 37 × 60 ÷ 80) | 60 lb figure is derived, labelled as scaled | `quikrete-mortar-1102` | Agent checked — pending owner verification |
| Rebar | ASTM `#3–#8` weights (0.376 → 2.670 lb/ft) | Exact table values; kg/m converted | `caltrans-rebar-table` (Table 13.1.1) | Agent checked — pending owner verification |
| Rebar | Metric `8–25 mm` masses | Derived: π/4 × d² × 7,850 kg/m³ (density implied by Caltrans weights); unit-tested | `caltrans-rebar-table` | Agent checked — pending owner verification |
| Rafter & Stud | 2× dressed thickness `1-1/2 in` (ridge, plates); PS 20 §5.3 lengths | Geometry exact; member sizing left to local code | `nist-ps20-lumber` | Agent checked — pending owner verification |
| Shingle | OC Duration: 3 bundles = 98.4 ft² (32.8 ft²/bundle); low slope 2:12 to < 4:12 needs 2 underlayment layers or ice & water barrier; 160 mph rating needs starter on eaves + rakes | Default coverage `32.8`; double underlayment flag `2 ≤ pitch < 4`; starter on rakes default on | `owens-corning-duration-specs`, `owens-corning-duration` | Agent checked — pending owner verification |
| Linear Foot | Dressed widths `3.5 / 5.5 / 7.25 / 9.25 / 11.25 in`; board foot §2.2 | PS 20 Table 3 & §2.2 | `nist-ps20-lumber` | Agent checked — pending owner verification |

---

## Part 4 — Unverified Editable Presets (no opened source)

Every value below is shown as a starting value the user can change, and none is presented as a published figure. Replace one only after opening a free source, then add that source to `src/data/sources.ts`.

| Tool | Preset | Value | Where the user changes it |
|---|---|---|---|
| Concrete | Site-mix dry-to-wet bulk factor | `1.54` | "Dry-to-Wet Bulk Factor" field |
| Concrete | Cement sack volume (94 lb) | `1.0 ft³` | "Cement Sack Volume" field |
| Concrete | Metric bag yield | `0.014 m³` | "Metric Bag Yield (check bag label)" field |
| Asphalt | Warm mix / porous / millings densities | `142 / 125 / 110 lb/ft³` | Density field (preset notes say "starting value") |
| Asphalt | Binder share | `5%` | Binder % field |
| Fill Dirt | Soil presets (dry / damp / clay / topsoil / custom) | `2,000 / 2,400 / 2,800 / 1,800 / 2,200 lb/yd³` | Density field; notes say "Starting value, not a published figure" |
| Fill Dirt | Settling allowance | `15%` (chips 0/10/15/20) | Settling chips |
| Sand | Dry / damp / wet densities | `100 / 105 / 118.5 lb/ft³` | Moisture selector + custom density |
| Stone | Aggregate presets | #57 `1.40`, crusher run `1.50`, pea gravel `1.40`, river rock `1.35`, crushed granite `1.42`, DG `1.48`, rip rap `1.55`, lava `0.61` tons/yd³ | Density field; disclaimer says presets are starting values |
| Stone | Thin-layer flag | depth < 1.5 × preset stone size | Tool rule only (notice text, no number claimed as a standard) |
| Brick | UK brick size | `215 × 65 × 102.5 mm` | Custom size fields |
| Rebar | Lap multiple | `40d` | Lap multiple field (page calls it an illustration) |
| Stud | Precut stud lengths | `92-5/8 / 104-5/8 / 116-5/8 in` | Custom height mode; page says "check your supplier" |
| Stud | Assembly extras | `+2` corner, `+2` T-junction, `+4` per opening, `2` header boards per opening | Count inputs; page calls them the tool's counting rule |
| Rafter | Stock lengths | `8–24 ft` in 2 ft steps | Display only (PS 20 §5.3.1 allows 1 ft or 2 ft multiples) |
| Shingle | 3-tab / designer coverage | `33.33 / 25 ft²` per bundle | Coverage field (labels say "starting value") |
| Shingle | Starter / ridge cap / underlayment | `120.33 ft / 25 ft / 900 ft²` | Three coverage fields added `2026-12-06` |
| Linear Foot | 3-1/4 in flooring face, 12 in panel | `3.25 / 12 in` | Actual width field (label says "check product") |
