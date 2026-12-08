# 02 — Batch 1: launch ke 12 tools (bane hue)

> **Seedhi baat**
> - Ye 12 tools ban chuke hain (Website 2.0, `npm run verify` pass). Launch day par ye 12 + `/`, `/tools/` + 5 trust pages = **19 URLs ek saath** jayenge (`05_CLAUDE_REVIEW.md` build order #6).
> - Har tool ke pages abhi limits ke andar hain: 3–4 FAQ, ~780–1,080 prose words, ~37–43 KB HTML (limits: ≤ 4 FAQ, ≤ 1,200 words, ≤ 150 KB).
> - **2026-12-06 update:** sab 12 pages optimize ho gaye — naye titles/H1, sourced FAQs, sources dobara khol ke check kiye (`docs/CHANGELOG.md`, `docs/REVIEW_LOG.md`). Neeche "Title abhi" ab naya title hai. Bacha hua kaam: dirt slug ka faisla + owner review.
> - Neeche ke chhote changes launch se **pehle** karo. Launch ke baad har aisa change "significant edit" ban jata hai (updated date + change note).
> - Data: 3.0 Semrush US export (Dec 2026) + 2.0 / 1.0 files (Semrush US, Oct–Nov 2026). Same keyword dono me ho to **3.0 ka number** liya. Format: `keyword` (volume · KD); "· 2.0" = number 2.0/1.0 file se. Poori keyword list: `05_ALL_KEYWORDS_BY_PAGE.md`.

## 1. Launch se pehle (is order me)

1. **Domain + brand final karo.** Abhi brand placeholder "FieldGrid Calculators" hai aur `SITE_URL` / `OWNER_EMAIL` `.invalid` placeholders hain. `npm run verify:release` inhe block karega (`05_CLAUDE_REVIEW.md` owner decisions 1–2).
2. **Dirt slug ka faisla:** `/fill-dirt-calculator/` ya `/dirt-calculator/` (neeche tool 4). Launch se pehle free; baad me 301.
3. ✅ **4 chhote naam-badlav — ho gaye (2026-12-06):** rafter (pitch focus hataya), shingle (exact "Shingle Calculator"), stone ("Tonnage" hataya), linear foot (heading "How to Calculate Linear Feet (and from Square Feet)"). Optional wale bhi ho gaye: concrete weight FAQ, cubic-yard bucket FAQ.
4. **Owner review:** har page poora padho, har source kholo, `docs/REVIEW_LOG.md` me evidence ke saath tick karo (`05_CLAUDE_REVIEW.md` owner decision 3).
5. `npm run verify:release` pass.
6. **Deploy → Day-1 checks** (Gov §2 Phase 1): bina slash wale URL par 301, `sitemap.xml` me exactly 19 URLs, GSC me sitemap submit, 3 URLs inspect, Lighthouse.
7. **Week 1–2: 0 naye pages.** GSC me dekho: indexed ≥ 15/19 (Batch 2 ki shart), `fill dirt calculator` vs `dirt calculator` impressions, `asphalt calculator` vs `bitumen calculator`.

> Title tip: title = core + " — Brand". Brand final hone ke baad poora title ≈ ≤ 60 chars rakho (MUST_DO B10). Isliye neeche diye title examples chhote rakhe hain.

## 2. Summary

| # | URL | Main keyword | 3.0 kws | Total | Safe | +2.0 | Launch se pehle |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | `/concrete-calculator/` | `concrete slab calculator` (14,800 · KD 22) | 292 | 208,350 | 60,790 | +1 | ✅ ho gaya (weight FAQ bhi) |
| 2 | `/asphalt-calculator/` | `asphalt calculator` (22,200 · KD 14) | 83 | 97,220 | 47,270 | – | ✅ ho gaya |
| 3 | `/cubic-yard-calculator/` | `cubic yard calculator` (22,200 · KD 16) | 68 | 183,760 | 81,000 | +1 | ✅ ho gaya (bucket FAQ bhi) |
| 4 | `/fill-dirt-calculator/` | `dirt calculator` (12,100 · KD 5) | 26 | 68,710 | 43,490 | +1 | **slug decide karo: dirt vs fill dirt** (baaki ho gaya) |
| 5 | `/sand-calculator/` | `sand calculator` (8,100 · KD 9) | 3 | 10,480 | 10,480 | +1 | ✅ ho gaya |
| 6 | `/stone-calculator/` | `gravel calculator` (33,100 · KD 23) | 17 | 82,920 | 47,520 | – | ✅ 'Tonnage' hataya |
| 7 | `/brick-calculator/` | `brick calculator` (5,400 · KD 11) | 3 | 12,200 | 7,800 | +4 | ✅ ho gaya |
| 8 | `/rebar-calculator/` | `rebar calculator` (4,400 · KD 23) | 2 | 8,800 | 4,400 | +1 | ✅ ho gaya |
| 9 | `/rafter-calculator/` | `rafter calculator` (4,400 · KD 11) | 2 | 8,000 | 8,000 | – | ✅ 'Pitch' focus hataya |
| 10 | `/stud-calculator/` | `wall stud calculator` (2,400 · KD 11) | 2 | 4,800 | 4,800 | +2 | ✅ koi change nahi tha; sources saaf kiye |
| 11 | `/shingle-roof-calculator/` | `shingle calculator` (4,400 · KD 1) | 67 | 40,660 | 21,940 | +5 | ✅ exact 'Shingle Calculator' |
| 12 | `/linear-foot-calculator/` | `linear foot calculator` (3,600 · KD 10) | 8 | 19,800 | 11,700 | +4 | ✅ method heading badla |

Batch 1 ki kul safe demand (page-wise jod): **349,190** searches / month (US).

## 3. Har tool

### 1. Concrete Calculator — `/concrete-calculator/`

- **Title abhi:** Concrete Slab Calculator & Bag Count (pehle: Concrete Volume & Bag Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Concrete Slab Calculator: Cubic Yards & Bags', weight FAQ (FHWA 140–155 lb/ft³)
- **Numbers:** 3.0: **292** keywords · total 208,350 · safe demand **60,790** · 2.0/1.0 se +1 (2,400)
- **Main keywords:** `concrete slab calculator` (14,800 · KD 22), `calculator concrete yards` (8,100 · KD 28), `concrete volume calculator` (3,600 · KD 0), `how much concrete do i need` (5,400 · KD 29)

**Checks**

- `how many bags of concrete in a yard` (2,400 · KD 2): page par 'Pre-Mix Bag Yields per Cubic Yard (QUIKRETE No. 1101)' table pehle se hai — kuch nahi karna.
- ✅ (2026-12-06 FAQ me add) — `how much does a yard of concrete weigh` (2,900 · KD 3): FHWA 140–155 lb/ft³ → 3,780–4,185 lb per yd³; default 150 lb/ft³ × 27 = 4,050 lb (density editable; `fhwa-concrete-density` sources.ts me hai).
- Truck capacity (`how many yards of concrete in a truck` (1,000 · KD 16)): bina source koi number nahi. Page ka short-load note + 'apne supplier se poochho' kaafi hai.
- Price wale keywords (per-yard price, truck cost) Batch 2 ke Slab Cost page ke hain. Is page par sirf existing optional cost box (empty default) rahe.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| figure concrete for slab | 22,200 | 5 | $0.82 | FOLD | 3.0 | ⛔PV |  |
| concrete slab calculator | 14,800 | 22 | $0.82 | FOLD | 3.0 |  |  |
| calculator concrete yards | 8,100 | 28 | $0.54 | BUILT | 3.0 |  |  |
| figuring yards of concrete | 8,100 | 7 | $0.54 | BUILT | 3.0 | ⛔PV |  |
| concrete pad calculator | 5,400 | 29 | $0.82 | FOLD | 3.0 |  |  |
| concrete yard calculator | 5,400 | 29 | $0.54 | BUILT | 3.0 |  |  |
| how much concrete do i need | 5,400 | 29 | $0.35 | BUILT | 3.0 |  |  |
| concrete calculator yards | 3,600 | 0 | $0.54 | BUILT | 3.0 |  |  |
| concrete volume calculator | 3,600 | 0 | $0.59 | BUILT | 3.0 |  |  |
| how to estimate concrete yards | 3,600 | 23 | $0.24 | BUILT | 3.0 |  |  |

### 2. Asphalt Calculator — `/asphalt-calculator/`

- **Title abhi:** Asphalt Calculator: Tons & Millings (pehle: Asphalt Tonnage & Bitumen Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Asphalt Calculator: Tonnage, Millings & Binder'; HMA default 148 PCF (Asphalt Institute)
- **Numbers:** 3.0: **83** keywords · total 97,220 · safe demand **47,270**
- **Main keywords:** `asphalt calculator` (22,200 · KD 14), `asphalt tonnage calculator` (1,000 · KD 11), `pavement calculator` (1,600 · KD 12), `asphalt millings calculator` (880 · KD 2)

**Checks**

- Millings (RAP) subtitle aur FAQ me pehle se hai — `asphalt millings calculator` (880 · KD 2) isi page ka keyword. Batch 3 ka 'Asphalt Millings' guide yahin link karega (doosra calculator nahi).
- `asphalt driveway cost` (6,600 · KD 29): optional cost box (user $/ton × tons) pehle se hai. Text me koi average price nahi.
- `how long does asphalt take to dry` (1,300 · KD 4): FAQ sirf tab jab free source khule (state DOT / asphalt association) aur page par 4 se kam FAQ hon; warna skip.
- `bitumen calculator` (18,100 · KD 7) 3.0 me ⛔PV (phantom volume) hai — H1 me 'Bitumen' rehne do, par is number par plan mat banao.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| asphalt calculator | 22,200 | 14 | $1.07 | BUILT | 3.0 |  |  |
| bitumen calculator | 18,100 | 7 | $1.07 | BUILT | 3.0 | ⛔PV |  |
| figuring asphalt | 8,100 | 18 | $1.07 | BUILT | 3.0 | ⛔PV |  |
| asphalt driveway cost | 6,600 | 29 | $3.5 | FOLD | 3.0 |  | user price only |
| asphalt driveway cost calculator | 2,400 | 25 | $2.8 | FOLD | 3.0 |  | user price only |
| driveway paving cost asphalt | 1,600 | 23 | $3.79 | FOLD | 3.0 |  | user price only |
| pavement calculator | 1,600 | 12 | $0.6 | BUILT | 3.0 |  |  |
| asphalt cost per square foot | 1,300 | 22 | $3.18 | FOLD | 3.0 |  | user price only |
| cost of asphalt driveway | 1,300 | 16 | $3.76 | FOLD | 3.0 |  | user price only |
| how long does asphalt take to dry | 1,300 | 4 | $0.0 | FOLD | 3.0 |  |  |

### 3. Cubic Yard Calculator — `/cubic-yard-calculator/`

- **Title abhi:** Cubic Yard Calculator: Volume & Bags (pehle: Cubic Yard Bulk Volume Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Cubic Yard Calculator for Mulch, Soil & Compost', bucket FAQ (≈ 40 per yd³)
- **Numbers:** 3.0: **68** keywords · total 183,760 · safe demand **81,000** · 2.0/1.0 se +1 (2,900)
- **Main keywords:** `cubic yard calculator` (22,200 · KD 16), `cubic feet to cubic yards` (18,100 · KD 20), `yardage calculator` (4,400 · KD 15), `calculate cubic yards` (3,600 · KD 0)

**Checks**

- 1 yd³ = 27 ft³ aur 13.5 / 9 mulch bags (2 / 3 ft³) page par pehle se hain — `how many cubic feet in a cubic yard` (22,200 · KD 26) aur `how many bags of mulch in a yard` (2,900 · KD 10) cover.
- ✅ (2026-12-06 FAQ + checklist me add) (dirt cluster se shift hue keywords): 201.97 gal ÷ 5 ≈ 40 five-gallon buckets per yd³ (`how many 5 gallon buckets in a cubic yard` (590 · KD 22)). Wheelbarrow size alag-alag hota hai — number mat do.
- `compost calculator` (2,900 · KD 11 · 2.0) (2.0) isi page ka material choice hai — alag page nahi.
- Topsoil/dirt wale keywords Dirt page ke liye chhodo (cannibalization).

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| cubic yard calculator | 22,200 | 16 | $0.04 | BUILT | 3.0 |  |  |
| how many cubic feet in a cubic yard | 22,200 | 26 | $0.82 | FOLD | 3.0 |  |  |
| cubic feet and cubic yards | 18,100 | 27 | $0.0 | FOLD | 3.0 |  |  |
| cubic feet to cubic yards | 18,100 | 20 | $0.0 | FOLD | 3.0 |  |  |
| how many cubic feet in a yard | 8,100 | 20 | $0.82 | FOLD | 3.0 |  |  |
| cubic ft to cubic yards | 5,400 | 26 | $0.0 | FOLD | 3.0 |  |  |
| yard to cubic foot | 4,400 | 27 | $0.0 | FOLD | 3.0 |  |  |
| yardage calculator | 4,400 | 15 | $0.03 | FOLD | 3.0 |  |  |
| calculate cubic yards | 3,600 | 0 | $0.04 | BUILT | 3.0 |  |  |
| how many cu ft in a yard of mulch | 3,600 | 21 | $0.93 | FOLD | 3.0 |  |  |

### 4. Dirt / Fill Dirt Calculator — `/fill-dirt-calculator/`

- **Title abhi:** Fill Dirt Calculator: Yards & Tons (pehle: Fill Dirt & Compaction Calculator)
- **Launch se pehle:** **slug decide karo: dirt vs fill dirt** (title/H1/FAQ 2026-12-06 ko ho gaye)
- **Numbers:** 3.0: **26** keywords · total 68,710 · safe demand **43,490** · 2.0/1.0 se +1 (1,300)
- **Main keywords:** `dirt calculator` (12,100 · KD 5), `soil calculator` (18,100 · KD 24), `topsoil calculator` (8,100 · KD 13), `fill dirt calculator` (2,900 · KD 0)

**Checks**

- **Launch se pehle slug decide karo:** `/fill-dirt-calculator/` ya `/dirt-calculator/`? 3.0 data: `dirt calculator` (12,100 · KD 5) vs `fill dirt calculator` (2,900 · KD 0); poore soil cluster me fill dirt chhota hissa hai. `PENDING_TASKS.md` (line 18 + 47) aur `05_CLAUDE_REVIEW.md` item 5 wala incognito SERP check karo: agar dono SERPs me same tarah ke dirt/soil volume calculators hain to `/dirt-calculator/`. Change ke liye 4 edits: `src/pages/fill-dirt-calculator.astro` ka naam, `src/data/routes.ts` ka path, `src/data/catalog.ts` ka slug/path/relatedSlugs, aur `src/config/site.ts` ka `FILL_DIRT_SLUG` (ye constant akela kisi page me use nahi hota). Launch se pehle badalna free hai; launch ke baad 301 lagana padega.
- Agar `/dirt-calculator/` chuna: title/H1 e.g. 'Dirt Calculator (Fill Dirt & Topsoil)'. `soil calculator` (18,100 · KD 24) ka SERP gardening-heavy ho sakta hai — isliye 'dirt' primary, soil secondary.
- `how much is a yard of dirt` (2,900 · KD 13): optional cost box (user $/yd³) pehle se hai — koi average nahi.
- `how many cubic yards in a dump truck` (1,600 · KD 14): truck-capacity input (empty default) + FAQ pehle se hai — kuch nahi karna.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| soil calculator | 18,100 | 24 | $0.4 | BUILT | 3.0 |  |  |
| dirt calculator | 12,100 | 5 | $0.4 | BUILT | 3.0 |  |  |
| topsoil calculator | 8,100 | 13 | $0.93 | BUILT | 3.0 |  |  |
| garden bed dirt calculator | 4,400 | 26 | $0.47 | BUILT | 3.0 |  |  |
| top soil calculator | 3,600 | 9 | $0.93 | BUILT | 3.0 |  |  |
| fill dirt calculator | 2,900 | 0 | $0.57 | BUILT | 3.0 |  |  |
| how much is a yard of dirt | 2,900 | 13 | $1.33 | FOLD | 3.0 |  | user price only |
| how many cubic yards in a dump truck | 1,600 | 14 | $0.0 | FOLD | 3.0 |  |  |
| how much is a yard of soil | 1,600 | 18 | $1.33 | FOLD | 3.0 |  | user price only |
| estimate dirt yardage | 1,300 | 12 |  | FOLD | 2.0/01 |  |  |

### 5. Sand Calculator — `/sand-calculator/`

- **Title abhi:** Sand Calculator: Yards, Tons & Bags (pehle: Sand, Bedding & Polymeric Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Sand Calculator: Paver Bedding & Polymeric Sand'
- **Numbers:** 3.0: **3** keywords · total 10,480 · safe demand **10,480** · 2.0/1.0 se +1 (6,600)
- **Main keywords:** `sand calculator` (8,100 · KD 9), `paver sand calculator` (1,900 · KD 13), `sand estimator` (6,600 · KD 8 · 2.0)

**Checks**

- `paver sand calculator` (1,900 · KD 13) isi page par rahega (H1 me 'Paver Bedding' pehle se); Batch 2 ka Paver Calculator sirf pavers + base karega (overlap nahi).
- `how much is a yard of sand` (480 · KD 2) (dirt cluster se shift): optional cost box pehle se hai — kuch nahi karna.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| sand calculator | 8,100 | 9 | $0.02 | BUILT | 3.0 |  |  |
| sand estimator | 6,600 | 8 |  | FOLD | 2.0/01 |  |  |
| paver sand calculator | 1,900 | 13 | $0.38 | FOLD | 3.0 |  |  |
| how much is a yard of sand | 480 | 2 | $0.83 | FOLD | 3.0 |  | sand = Sand page; user price only |

### 6. Stone & Gravel Calculator — `/stone-calculator/`

- **Title abhi:** Stone & Gravel Calculator by the Ton (pehle: Stone & Gravel Tonnage Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Stone & Gravel Calculator (Tons & Yards)'
- **Numbers:** 3.0: **17** keywords · total 82,920 · safe demand **47,520**
- **Main keywords:** `gravel calculator` (33,100 · KD 23), `stone calculator` (12,100 · KD 18), `rock calculator` (9,900 · KD 14), `pea gravel calculator` (4,400 · KD 15)

**Checks**

- **Alag gravel page nahi banega** (governance ka 'gravel conditional' ab final: no). `gravel calculator` (33,100 · KD 23) is page ka sabse bada keyword hai, par title/H1 me exact phrase nahi. Title 'Stone & Gravel Tonnage Calculator' → 'Stone & Gravel Calculator'; H1 'Stone & Crushed Gravel Tonnage Calculator' → e.g. 'Stone & Gravel Calculator (Tons & Yards)'. Slug `/stone-calculator/` hi rahe.
- Presets: `pea gravel calculator` (4,400 · KD 15), `crusher run calculator` (1,000 · KD 2) (crusher run pehle se hai), crushed concrete (`crushed concrete calculator` (720 · KD 8)) — naya preset sirf density source khulne par; warna custom density input.
- `river rock calculator` (4,400 · KD 4) par ⚠️V flag hai (volume verify karo) — conservative maano.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| gravel calculator | 33,100 | 23 | $0.92 | BUILT | 3.0 |  |  |
| stone calculator | 12,100 | 18 | $0.64 | BUILT | 3.0 |  |  |
| rock calculator | 9,900 | 14 | $0.64 | BUILT | 3.0 |  |  |
| crushed concrete | 4,400 | 9 | $1.71 | FOLD | 3.0 |  |  |
| pea gravel calculator | 4,400 | 15 | $0.47 | BUILT | 3.0 |  |  |
| river rock calculator | 4,400 | 4 | $0.0 | BUILT | 3.0 | ⚠️V |  |
| crushed stone calculator | 1,900 | 18 | $0.32 | BUILT | 3.0 |  |  |
| landscape rock calculator | 1,900 | 13 | $0.37 | BUILT | 3.0 |  |  |
| crushed concrete driveway | 1,600 | 5 | $2.46 | FOLD | 3.0 |  |  |
| aggregate calculator | 1,300 | 6 | $0.64 | BUILT | 3.0 |  |  |

### 7. Brick Calculator — `/brick-calculator/`

- **Title abhi:** Brick Calculator with Mortar Bags (pehle: Brick & Mortar Wall Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Brick Calculator: Bricks per Wall & Mortar Bags'
- **Numbers:** 3.0: **3** keywords · total 12,200 · safe demand **7,800** · 2.0/1.0 se +4 (7,280)
- **Main keywords:** `brick calculator` (5,400 · KD 11), `mortar calculator` (2,400 · KD 15), `how many bricks per square foot` (2,900 · KD 12 · 2.0), `how many bricks do i need` (1,600 · KD 8 · 2.0)

**Checks**

- H1 'Brick Calculator: Bricks per Wall & Mortar Bags' me mortar hai aur tool mortar bags deta hai — `mortar calculator` (2,400 · KD 15) isi page par; alag page nahi (2.0 blacklist bhi yahi kehti hai).
- `how many bricks per square foot` (2,900 · KD 12 · 2.0) (2.0): page par calculator ka 6.857 per ft² aur BIA Tech Note 10 Table 4 ka 675 per 100 ft² (6.75) dono hain, farq ka reason footnote me — kuch nahi karna.
- `how long does it take for mortar to dry` (880 · KD 6 · 2.0) (2.0): FAQ sirf manufacturer source ke saath, aur total FAQ ≤ 4.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| brick calculator | 5,400 | 11 | $2.63 | BUILT | 3.0 |  |  |
| calculator bricks | 4,400 | 17 | $2.63 | BUILT | 3.0 |  |  |
| how many bricks per square foot | 2,900 | 12 |  | FOLD | 2.0/01 |  |  |
| mortar calculator | 2,400 | 15 | $1.24 | FOLD | 3.0 |  |  |
| brick wall calculator | 1,900 | 14 |  | FOLD | 2.0/01 |  |  |
| how many bricks do i need | 1,600 | 8 |  | FOLD | 2.0/01 |  |  |
| how long does it take for mortar to dry | 880 | 6 |  | FOLD | 2.0/01 |  | FAQ only with source |

### 8. Rebar Calculator — `/rebar-calculator/`

- **Title abhi:** Rebar Calculator: Grid Bars & Weight (pehle: Rebar Grid & Steel Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 same; weights ab Caltrans Table 13.1.1 se
- **Numbers:** 3.0: **2** keywords · total 8,800 · safe demand **4,400** · 2.0/1.0 se +1 (1,900)
- **Main keywords:** `rebar calculator` (4,400 · KD 23), `reinforcement steel calculator` (4,400 · KD 15), `concrete reinforcement` (1,900 · KD 9 · 2.0)

**Checks**

- H1 'Rebar Grid & Reinforcement Steel Calculator' — `reinforcement steel calculator` (4,400 · KD 15) pehle se cover (1.0 SERP: 4 junk slots + AS 21–28 supplier sites).
- Safety note (MUST_DO B5): bar size/spacing engineer ya local code se — ✅ page ke limitations me hai (2026-12-06): "Bar size, spacing, concrete cover, steel grade and lap-splice length come from your structural drawings or a licensed engineer…". Owner review me ek baar padh lena.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| rebar calculator | 4,400 | 23 | $0.69 | BUILT | 3.0 |  |  |
| reinforcement steel calculator | 4,400 | 15 | $0.69 | BUILT | 3.0 |  |  |
| concrete reinforcement | 1,900 | 9 | $3.35 | FOLD | 2.0/01 |  |  |

### 9. Rafter Calculator — `/rafter-calculator/`

- **Title abhi:** Rafter Calculator: Length & Cuts (pehle: Roof Rafter & Pitch Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Rafter Length Calculator for Gable & Shed Roofs', table 'Rafter Length Factor by Roof Pitch'
- **Numbers:** 3.0: **2** keywords · total 8,000 · safe demand **8,000**
- **Main keywords:** `rafter calculator` (4,400 · KD 11), `rafter length calculator` (3,600 · KD 13)

**Checks**

- Batch 2 (week 5) me alag Roof Pitch Calculator aayega (`roof pitch calculator` (12,100 · KD 22), `roof pitch chart` (2,400 · KD 9)). Pehle title 'Roof Rafter & Pitch Calculator', H1 'Common Roof Rafter & Pitch Calculator' aur table 'Roof Pitch & Slope Chart (1/12 through 12/12)' teeno pitch target karte the — ✅ 2026-12-06 ko teeno rafter-focused kar diye, taki baad me dono pages na takrayein.
- Launch se pehle: title e.g. 'Rafter Calculator: Length & Cuts', H1 se 'Pitch' hatao, table heading rafter-focused (e.g. 'Rafter Length Factor by Pitch'). Pitch input aur table data rehne do — sirf naam badlo. Pitch page aane par dono ek-dusre ko link karein.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| rafter calculator | 4,400 | 11 | $2.38 | BUILT | 3.0 |  |  |
| rafter length calculator | 3,600 | 13 | $2.59 | BUILT | 3.0 |  |  |

### 10. Stud Calculator — `/stud-calculator/`

- **Title abhi:** Wall Stud & Framing Calculator
- **Launch se pehle:** ✅ koi change nahi (2026-12-06: sources NIST PS 20 tak saaf kiye)
- **Numbers:** 3.0: **2** keywords · total 4,800 · safe demand **4,800** · 2.0/1.0 se +2 (4,190)
- **Main keywords:** `wall stud calculator` (2,400 · KD 11), `framing calculator` (2,400 · KD 3), `stud calculator` (3,600 · KD 13 · 2.0)

**Checks**

- `framing calculator` (2,400 · KD 3) aur `stud calculator` (3,600 · KD 13 · 2.0) (2.0) — title/H1 'Wall Stud & Framing…' theek hai. Koi change nahi.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| stud calculator | 3,600 | 13 | $2.99 | FOLD | 2.0/01 |  |  |
| framing calculator | 2,400 | 3 | $2.75 | FOLD | 3.0 |  |  |
| wall stud calculator | 2,400 | 11 | $2.49 | BUILT | 3.0 |  |  |
| framing cost calculator | 590 | 11 |  | FOLD | 2.0/01 |  | user price only |

### 11. Shingle Calculator — `/shingle-roof-calculator/`

- **Title abhi:** Shingle Calculator: Squares, Bundles (pehle: Shingle Roof & Bundle Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — H1 'Shingle Calculator: Roof Squares & Bundles'
- **Numbers:** 3.0: **67** keywords · total 40,660 · safe demand **21,940** · 2.0/1.0 se +5 (9,700)
- **Main keywords:** `shingle calculator` (4,400 · KD 1), `roof shingle calculator` (2,400 · KD 30), `roofing square` (2,900 · KD 24), `how many bundles of shingles in a square` (2,400 · KD 6 · 2.0)

**Checks**

- `shingle calculator` (4,400 · KD 1) (KD 1) is cluster ka sabse aasaan bada keyword hai (3.0 me roof-pitch cluster ke andar chhupa tha). Title/H1 'Shingle Roof & Bundle Calculator' → e.g. 'Shingle Calculator: Squares & Bundles'.
- `what is a roofing square` (880 · KD 16): FAQ ('100 sq ft roofing square') pehle se hai — kuch nahi karna.
- Bundle weight (`how much does a bundle of shingles weigh` (2,400 · KD 11 · 2.0), 2.0) sirf manufacturer spec se; warna mat likho.
- Roof replacement cost wale keywords skip kiye gaye (cost guide) — page par average price mat likho.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| shingle calculator | 4,400 | 1 | $2.79 | FOLD | 3.0 |  | 3.0 ne roof-pitch cluster me rakha tha |
| how many shingles in a bundle | 2,900 | 10 |  | FOLD | 2.0/01 |  |  |
| roofing square | 2,900 | 24 | $3.32 | FOLD | 3.0 |  |  |
| how many bundles of shingles in a square | 2,400 | 6 |  | FOLD | 2.0/01 |  |  |
| how much does a bundle of shingles weigh | 2,400 | 11 |  | FOLD | 2.0/01 |  | manufacturer spec only |
| roof shingle calculator | 2,400 | 30 | $2.79 | BUILT | 3.0 |  |  |
| roof square footage calculator | 2,400 | 17 | $3.02 | FOLD | 3.0 |  |  |
| roofing square calculator | 1,900 | 27 | $0.0 | FOLD | 3.0 |  |  |
| shingle roof cost | 1,900 | 18 | $5.23 | FOLD | 3.0 |  | user price only |
| shingle roof calculator | 1,300 | 10 | $2.15 | BUILT | 3.0 |  |  |

### 12. Linear Foot Calculator — `/linear-foot-calculator/`

- **Title abhi:** Linear Foot Calculator: Sq Ft to LF (pehle: Linear Foot & Width Calculator)
- **Launch se pehle:** ✅ ho gaya (2026-12-06) — method heading 'How to Calculate Linear Feet (and from Square Feet)'
- **Numbers:** 3.0: **8** keywords · total 19,800 · safe demand **11,700** · 2.0/1.0 se +4 (11,100)
- **Main keywords:** `linear foot calculator` (3,600 · KD 10), `how to calculate linear feet` (4,400 · KD 8), `linear feet calculator` (4,400 · KD 16), `linear foot` (6,600 · KD 12 · 2.0)

**Checks**

- `how to calculate linear feet` (4,400 · KD 8) is page ka main cluster hai. ✅ 2026-12-06: method heading 'Dressed Lumber Width Standard & Conversion Math' → 'How to Calculate Linear Feet (and from Square Feet)', aur "How do you calculate linear feet?" FAQ add.
- Sq ft ↔ linear ft (`sq ft to linear ft calculator` (1,600 · KD 10)) aur baseboard (`baseboard calculator` (1,300 · KD 16)) isi page ke modes hain — alag page nahi.
- H2 'Linear Foot vs. Square Foot vs. Board Foot' — Board Foot page (B2 week 8) aane par usse link karo.

**Top 10 keywords**

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| linear foot | 6,600 | 12 |  | FOLD | 2.0/01 |  |  |
| how to calculate linear feet | 4,400 | 8 | $1.24 | BUILT | 3.0 |  |  |
| linear feet calculator | 4,400 | 16 | $2.17 | BUILT | 3.0 |  |  |
| linear foot calculator | 3,600 | 10 | $0.0 | BUILT | 3.0 |  |  |
| square feet to linear feet | 1,900 | 11 |  | FOLD | 2.0/01 |  |  |
| how do you calculate linear feet | 1,600 | 19 | $2.04 | BUILT | 3.0 |  |  |
| sq ft to linear ft calculator | 1,600 | 10 | $0.0 | FOLD | 3.0 |  |  |
| square feet to linear feet calculator | 1,600 | 15 | $0.0 | FOLD | 3.0 |  |  |
| baseboard calculator | 1,300 | 16 | $0.54 | FOLD | 3.0 |  |  |
| calculate linear feet | 1,300 | 19 | $1.27 | FOLD | 3.0 |  |  |
