# 03 — Roadmap: Batch 2 → Batch 4 (aur Track W, Hold)

> **Seedhi baat**
> - Launch (B1, 19 URLs) ke baad yahi order. Har hafte max 2 naye pages; har page se pehle `01_GOOGLE_POLICY_RULES.md` §1 ka gate.
> - Har page ke brief me: main keywords, numbers, kya banana hai (value-add), SERP evidence, candidate sources, risk / gate. Poori keyword list: `05_ALL_KEYWORDS_BY_PAGE.md`.
> - Sources "candidate" hain — jab tak khol kar verify na ho, constant code me nahi (AGENTS.md, `05_CLAUDE_REVIEW.md` rule #5).
> - Data: 3.0 Semrush US export (Dec 2026) + 2.0 / 1.0 files (Semrush US, Oct–Nov 2026). Same keyword dono me ho to **3.0 ka number** liya. Format: `keyword` (volume · KD); "· 2.0" = number 2.0/1.0 file se.

## 1. Har hafte ke rules

- Week 1–2: 0 naye pages. Batch 2 tabhi jab GSC me indexed ≥ 15/19.
- Har hafte max 2 pages, alag-alag din (jaise Mon + Thu), ≥ 48 ghante gap. Info page max 1 per week.
- Gate fail (SERP sirf giants / rental, value gap nahi, source nahi) → page skip ya defer, list ka agla page lo. Slot khaali chhodna bhi theek hai — jaldi kabhi nahi.
- Week 9–10 aur week 20: review, 0 naye pages.
- Har page ke saath: `docs/serp-checks/<slug>.md`, opened sources (`sources.ts`), unit tests, REVIEW_LOG, CHANGELOG.

## 2. Week-by-week

| Week | Page 1 | Page 2 | Note |
|---|---|---|---|
| 1–2 | — | — | Freeze. GSC monitoring; indexed ≥ 15/19 chahiye |
| 3 | Square Footage Calculator | Concrete Block (CMU) Calculator | Batch 2 |
| 4 | Drywall Calculator | Concrete Slab Cost Calculator | Batch 2 |
| 5 | Tons to Cubic Yards Calculator | Roof Pitch Calculator | Batch 2 |
| 6 | Fence Calculator | Paint Calculator | Batch 2 |
| 7 | Deck Calculator | Paver Calculator (gate) | Batch 2 |
| 8 | Retaining Wall Calculator (gate) | Board Foot Calculator | Batch 2 |
| 9 | — | — | Review pause (§4) |
| 10 | — | — | Review pause (§4) |
| 11 | Flooring Calculator | Tile Calculator | Batch 3 |
| 12 | Insulation Calculator | Siding Calculator | Batch 3 |
| 13 | Feet and Inches Calculator | Metal Roof Calculator | Batch 3 |
| 14 | Dumpster Size Calculator (gate) | Gutter Calculator | Batch 3 |
| 15 | Soffit & Fascia Calculator | Cement vs Concrete (guide) *(info)* | Batch 3 |
| 16 | Deck & Fence Stain Calculator | Asphalt Millings (guide) *(info)* | Batch 3 |
| 17 | Wire Gauge (Voltage Drop) Calculator | Concrete vs Asphalt Driveway (guide + comparison) *(info)* | Batch 3 |
| 18 | Pipe Volume Calculator | Concrete Cure Time Calculator | Batch 3 |
| 19 | Sod Calculator | — | Batch 3 |
| 20 | — | — | Review (§6) |
| 21+ | Batch 4 (optional) | | GSC data se chuno; ≥ 80% indexed + impressions badh rahe → max 3 / 7 din |

## 3. Batch 2 (week 3–8)

### Week 3 · Square Footage Calculator — `/square-footage-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `square footage calculator` (60,500 · KD 19), `square foot calculator` (40,500 · KD 29), `sqft calculator` (27,100 · KD 0), `how to calculate square feet` (22,200 · KD 22) |
| Numbers | 3.0: **50** keywords · total 283,790 · safe demand **136,940** |
| Kya banana hai | Sabse bada cluster. Multi-room + shapes (rectangle, L, circle, triangle, trapezoid) + cutouts + waste %; output ft², m², yd², acres (`acre calculator` (4,400 · KD 10) aur sq-yard sawal isi page par). Flooring, tile, paint, drywall, paver isi page se link honge. |
| SERP evidence | 1.0 SERP (`sqft calculator`): 4 strong (CalculatorSoup, Calculator.net, TheCalculatorSite, Omni) + 3–4 weak/0-RD pages. 1.0 verdict: 'big upside, slow climb'. |
| Sources (candidate — kholo, verify karo) | Sirf geometry; unit factors NIST se (`nist-hb44-units`, sources.ts me pehle se). |
| Risk / gate | Top par giants — ranking dheere aayegi. Isliye sabse pehle (week 3) banao taaki time mile. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| square footage calculator | 60,500 | 19 | $1.23 | NEW | 3.0 |  |  |
| square foot calculator | 40,500 | 29 | $1.23 | NEW | 3.0 |  |  |
| sq ft calculator | 27,100 | 29 | $1.23 | NEW | 3.0 |  |  |
| sqft calculator | 27,100 | 0 | $1.23 | NEW | 3.0 |  |  |
| how to calculate square feet | 22,200 | 22 | $0.28 | NEW | 3.0 |  |  |
| calculate square feet | 12,100 | 17 | $1.23 | NEW | 3.0 |  |  |
| calculate square footage | 6,600 | 24 | $1.23 | NEW | 3.0 |  |  |
| calculate area | 5,400 | 13 | $0.64 | NEW | 3.0 |  |  |

### Week 3 · Concrete Block (CMU) Calculator — `/concrete-block-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `concrete block calculator` (6,600 · KD 1), `cinder block calculator` (4,400 · KD 14), `cmu block calculator` (2,400 · KD 15), `how much does concrete block weight` (6,600 · KD 7) |
| Numbers | 3.0: **36** keywords · total 52,680 · safe demand **35,220** |
| Kya banana hai | Block count (8×8×16, 6×8×16, 12×8×16, 4×8×16), openings, corners, mortar bags, core-fill grout yd³, optional rebar. Weight + dimension table isi page par (`how much does concrete block weight` (6,600 · KD 7), `concrete block dimensions` (4,400 · KD 22)) — alag pages nahi. Slug `concrete-block` (3.0: `concrete block calculator` (6,600 · KD 1) > `cinder block calculator` (4,400 · KD 14)); 'cinder block' H1/intro me. |
| SERP evidence | 1.0 Domain AS (`cinder block calculator`): 6/10 weak (AS ≤ 20). 1.0 RD view: 3 strong pages — 'KD 0 se tougher'. |
| Sources (candidate — kholo, verify karo) | NCMA TEK notes (CMU sizes, weights) — open & verify · QUIKRETE mortar yield (`quikrete-mortar-1102`, pehle se). |
| Risk / gate | Pallet count manufacturer-wise alag → empty user input. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| concrete block calculator | 6,600 | 1 | $0.98 | NEW | 3.0 |  |  |
| how much does concrete block weight | 6,600 | 7 | $0.0 | FOLD | 3.0 |  |  |
| cinder block calculator | 4,400 | 14 | $0.98 | NEW | 3.0 |  |  |
| concrete block dimensions | 4,400 | 22 | $0.25 | FOLD | 3.0 |  |  |
| cmu block calculator | 2,400 | 15 | $0.98 | NEW | 3.0 |  |  |
| how much does a concrete block weigh | 2,400 | 18 | $0.0 | FOLD | 3.0 |  |  |
| concrete solid blocks 4x8x16 | 1,900 | 15 | $0.0 | FOLD | 3.0 | ⛔PV |  |
| cost of concrete blocks | 1,900 | 19 | $0.1 | FOLD | 3.0 |  | user price only |

### Week 4 · Drywall Calculator — `/drywall-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `drywall calculator` (12,100 · KD 3), `drywall mud calculator` (1,600 · KD 21), `figuring drywall` (2,400 · KD 13 · 2.0) |
| Numbers | 3.0: **2** keywords · total 13,700 · safe demand **12,100** · 2.0/1.0 se +1 (2,400) |
| Kya banana hai | Sheet optimizer 4×8 / 4×9 / 4×10 / 4×12 (vertical/horizontal), openings minus, ceiling, mud, tape, screws, corner bead. Stud + paint pages se link. |
| SERP evidence | Batch-2 SERP (13 Nov 2026): Semrush KD 41, par top 10 me 4 chhoti sites (AS 7–9: boqestimations, drywallcalculators.org, danthedrywallman, toolwick) + YouTube #1; Home Depot #2. 3.0 export KD 3 dikhata hai — data conflict, SERP par bharosa karo. |
| Sources (candidate — kholo, verify karo) | USG / Gypsum Association install docs (fastener spacing, joint-compound coverage) — open & verify. |
| Risk / gate | Mud/tape coverage manufacturer-wise — editable defaults, source ke saath. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| drywall calculator | 12,100 | 3 | $0.5 | NEW | 3.0 |  |  |
| figuring drywall | 2,400 | 13 |  | FOLD | 2.0/02 |  |  |
| drywall mud calculator | 1,600 | 21 | $0.34 | FOLD | 3.0 |  |  |

### Week 4 · Concrete Slab Cost Calculator — `/concrete-slab-cost-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `concrete slab cost calculator` (8,100 · KD 23), `how much is a yard of concrete` (8,100 · KD 27), `concrete price per yard` (6,600 · KD 11), `concrete slab cost` (6,600 · KD 17) |
| Numbers | 3.0: **132** keywords · total 158,100 · safe demand **71,200** |
| Kya banana hai | 3.0 ka sabse bada concrete cost cluster yahin fold hai. Sirf user-entered prices: ready-mix $/yd³, short-load/delivery fee, bag price (bags vs truck comparison), rebar/mesh, base gravel, forms, finishing/stamped $/ft². Output: total + per ft² + per yd³. Patio/driveway/floor = project-type input. |
| SERP evidence | 1.0 (`concrete slab cost calculator`): 2 strong, 2 mid, 6 weak (RD). Batch-2 (`cost of concrete per yard`): zyada-tar mid (AS 21–49). |
| Sources (candidate — kholo, verify karo) | Koi price default nahi (AGENTS.md). Volume concrete engine se (sources pehle se). |
| Risk / gate | Searchers 'price per yard' ka number chahte hain — hum invent nahi karenge. 'Quote kaise lo' checklist do. Price range sirf free, dated public source khol kar text me; input phir bhi empty. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| concrete slab cost calculator | 8,100 | 23 | $2.22 | NEW | 3.0 |  | user price only |
| how much is a yard of concrete | 8,100 | 27 | $1.65 | FOLD | 3.0 |  | user price only |
| concrete price per yard | 6,600 | 11 | $1.76 | FOLD | 3.0 |  | user price only |
| concrete slab cost | 6,600 | 17 | $3.1 | NEW | 3.0 |  | user price only |
| concrete cost per yard | 5,400 | 19 | $1.76 | FOLD | 3.0 |  | user price only |
| how much is concrete per yard | 5,400 | 26 | $1.53 | FOLD | 3.0 |  | user price only |
| concrete driveway cost | 4,400 | 29 | $3.78 | FOLD | 3.0 |  | user price only |
| concrete pad cost | 4,400 | 30 | $3.1 | NEW | 3.0 |  | user price only |

### Week 5 · Tons to Cubic Yards Calculator — `/tons-to-cubic-yards-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `how many yards in a ton` (2,900 · KD 2), `convert tons to cubic yards` (2,400 · KD 5), `yards to tons calculator` (2,400 · KD 1), `cubic yards to tons` (2,400 · KD 15) |
| Numbers | 3.0: **42** keywords · total 52,310 · safe demand **15,950** |
| Kya banana hai | Do-taraf converter (tons ↔ yd³) material presets ke saath (gravel, sand, topsoil, mulch, asphalt, concrete) — Batch-1 ki sourced densities reuse. 'How much does a yard of X weigh' wale sawal isi page ki table answer karegi. |
| SERP evidence | 1.0: 0 strong (RD ≥ 50), 8 weak. Batch-2 Domain AS: 3 weak / 3 mid / 3 big. |
| Sources (candidate — kholo, verify karo) | `wsdot-pavement-manual`, `fhwa-*`, `quikrete-*` (sources.ts me pehle se). |
| Risk / gate | NEVER A7: 'tons of gravel to yards' jaise alag URLs kabhi nahi — sab presets ek page par. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| how many yards in a ton | 2,900 | 2 | $0.11 | NEW | 3.0 |  |  |
| conversion of tons to cubic yards | 2,400 | 6 | $0.0 | NEW | 3.0 |  |  |
| convert tons to cubic yards | 2,400 | 5 | $0.0 | NEW | 3.0 |  |  |
| cubic yards to tons | 2,400 | 15 | $0.0 | NEW | 3.0 |  |  |
| yard to tonne conversion | 2,400 | 20 | $0.0 | NEW | 3.0 |  |  |
| yards to tons calculator | 2,400 | 1 | $0.0 | NEW | 3.0 |  |  |
| how many cubic yards in a ton | 1,900 | 8 | $0.0 | NEW | 3.0 |  |  |
| how much does a yard of dirt weigh | 1,900 | 16 | $0.0 | NEW | 3.0 |  |  |

### Week 5 · Roof Pitch Calculator — `/roof-pitch-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `roof pitch calculator` (12,100 · KD 22), `how to calculate roof pitch` (4,400 · KD 19), `roof pitch chart` (2,400 · KD 9), `6/12 roof slope` (1,600 · KD 12) |
| Numbers | 3.0: **50** keywords · total 75,150 · safe demand **15,480** · 2.0/1.0 se +5 (19,700) |
| Kya banana hai | Rise/run → x/12, degrees, % slope (ulta bhi); pitch multiplier; pitch chart; shingles ke liye minimum slope (manufacturer source). Rafter + shingle pages ke saath roofing cluster. |
| SERP evidence | Is keyword ka snapshot nahi — build se pehle check. Related `rafter length calculator` (1.0): 0 giants, 6/10 open. |
| Sources (candidate — kholo, verify karo) | Geometry; minimum-slope note manufacturer install guide se (`owens-corning-duration` jaisa source). |
| Risk / gate | Rafter page se overlap — rafter = length, pitch page = pitch/angle. Cross-link karo, GSC me cannibalization dekho. `rise over run` (14,800 · KD 23 · 2.0) (2.0) ka head math-students wala hai — target mat karo. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| rise over run | 14,800 | 23 | $0.27 | FOLD | 2.0/02 |  | head is math-heavy; don't target |
| roof pitch calculator | 12,100 | 22 | $1.06 | NEW | 3.0 |  |  |
| roof gradient | 9,900 | 13 | $2.5 | NEW | 3.0 | ⛔PV |  |
| figuring roof angles | 6,600 | 15 | $1.06 | NEW | 3.0 | ⛔PV |  |
| how to calculate roof pitch | 4,400 | 19 | $0.49 | NEW | 3.0 |  |  |
| roof pitches | 4,400 | 23 | $2.5 | NEW | 3.0 |  |  |
| roof slope calculator | 3,600 | 25 | $1.5 | NEW | 3.0 |  |  |
| how do you calculate pitch of a roof | 2,400 | 18 | $0.49 | NEW | 3.0 |  |  |

### Week 6 · Fence Calculator — `/fence-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `fence calculator` (8,100 · KD 8), `picket fence calculator` (1,900 · KD 16), `fence cost calculator` (1,600 · KD 21), `fence post concrete calculator` (1,000 · KD 9) |
| Numbers | 3.0: **14** keywords · total 18,900 · safe demand **16,440** · 2.0/1.0 se +1 (2,400) |
| Kya banana hai | Posts, rails, pickets/panels (privacy, picket, board-on-board), gates, post depth, concrete bags per post. Prices user input → `fence cost calculator` (1,600 · KD 21) bhi cover. |
| SERP evidence | 1.0 (`fence cost calculator`): 0 strong, 3 mid, 7 weak (RD). Home Depot #1; twosonsfencing (AS 11), esticube (AS 9). |
| Sources (candidate — kholo, verify karo) | Fence manufacturer install guides · QUIKRETE post-setting data — open & verify. |
| Risk / gate | Post depth = local frost line → code/local note. 'Fence cost per foot' averages nahi. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| fence calculator | 8,100 | 8 | $2.29 | NEW | 3.0 |  |  |
| how much does a fence cost | 2,400 | 10 | $2.13 | FOLD | 2.0/02 |  | user prices only, no averages |
| picket fence calculator | 1,900 | 16 | $2.44 | FOLD | 3.0 |  |  |
| fence cost calculator | 1,600 | 21 | $1.83 | FOLD | 3.0 |  | user price only |
| fence post depth calculator | 1,600 | 3 | $0.0 | FOLD | 3.0 |  |  |
| cost to install fence calculator | 1,000 | 18 | $2.1 | FOLD | 3.0 |  | user price only |
| fence post concrete calculator | 1,000 | 9 | $0.08 | FOLD | 3.0 |  |  |
| how much concrete per fence post | 1,000 | 18 | $0.24 | FOLD | 3.0 |  |  |

### Week 6 · Paint Calculator — `/paint-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `exterior paint calculator` (1,300 · KD 16), `how much paint do i need` (9,900 · KD 22 · 2.0), `interior paint cost calculator` (1,300 · KD 12 · 2.0), `paint cost calculator` (590 · KD 0 · 2.0) |
| Numbers | 3.0: **1** keywords · total 1,300 · safe demand **1,300** · 2.0/1.0 se +5 (14,270) |
| Kya banana hai | Walls + ceiling + trim, openings minus, coats, primer; coverage label se (editable). Gallons + quarts. Labour rate sirf user input (default empty). |
| SERP evidence | 1.0 (`paint cost calculator`): 9/10 weak (max RD 4) — 1.0 set ka sabse weak SERP. Head `paint calculator` kisi export me nahi — build se pehle Semrush me volume check. |
| Sources (candidate — kholo, verify karo) | Paint manufacturer technical data sheets (coverage ft²/gal) — open & verify. |
| Risk / gate | kkctools paint page me unsourced labour rates the (NEVER B3) — wo galti nahi. `paint coverage calculator` (1,600 · KD 18 · 2.0) ka volume unverified (1.0 final list ke mutabik source data me nahi tha). |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| how much paint do i need | 9,900 | 22 | $1.80 | FOLD | 1.0 |  |  |
| paint coverage calculator | 1,600 | 18 | $2.10 | FOLD | 1.0 | ⚠️unverified | ⚠️ unverified: 1.0 final list says not in source export |
| exterior paint calculator | 1,300 | 16 | $0.52 | NEW | 3.0 |  |  |
| interior paint cost calculator | 1,300 | 12 | $3.50 | FOLD | 1.0 |  | user prices only |
| how much paint to paint a room | 880 | 8 | $0.45 | FOLD | 1.0 |  |  |
| paint cost calculator | 590 | 0 | $1.47 | FOLD | 1.0 |  | user price only |

### Week 7 · Deck Calculator — `/deck-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `deck calculator` (6,600 · KD 11), `deck board calculator` (6,600 · KD 12), `decking calculator` (3,600 · KD 29), `deck materials` (4,400 · KD 12 · 2.0) |
| Numbers | 3.0: **6** keywords · total 20,100 · safe demand **7,600** · 2.0/1.0 se +2 (8,000) |
| Kya banana hai | Boards (5.5" + 1/8" gap), joists 12/16" OC, beams, footings, screws/hidden fasteners, railing balusters (4" sphere rule); optional user prices → material cost. `deck estimator` (3,600 · KD 13 · 2.0) (2.0) bhi yahi page. |
| SERP evidence | 1.0 (`deck estimator`): 2 strong, 5 mid, 3 weak — brand-heavy (Trex, TimberTech, Lowe's). |
| Sources (candidate — kholo, verify karo) | AWC DCA 6 (free) — spans, footings · IRC guard/baluster rule (ICC free read) — open & verify. |
| Risk / gate | Span/structural numbers sirf source se; warna user input + 'local code / engineer' note. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| deck board calculator | 6,600 | 12 | $1.67 | NEW | 3.0 |  |  |
| deck calculator | 6,600 | 11 | $1.67 | NEW | 3.0 |  |  |
| deck materials | 4,400 | 12 |  | FOLD | 2.0/02 |  |  |
| deck estimator | 3,600 | 13 | $1.72 | FOLD | 2.0/02 |  |  |
| decking calculator | 3,600 | 29 | $1.67 | NEW | 3.0 |  |  |
| deck railing spindle spacing calculator | 1,300 | 21 | $3.35 | FOLD | 3.0 |  |  |
| baluster calculator | 1,000 | 23 | $4.3 | FOLD | 3.0 |  |  |
| baluster spacing calculator | 1,000 | 16 | $3.0 | FOLD | 3.0 |  |  |

### Week 7 · Paver Calculator — `/paver-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `paver base calculator` (1,900 · KD 15) |
| Numbers | 3.0: **1** keywords · total 1,900 · safe demand **1,900** |
| Kya banana hai | Patio area + pattern waste → pavers; base gravel 4"/6"; bedding sand 1"; edge restraint. Paver sand Sand page par hi rahega. |
| SERP evidence | Batch-2 (`paver sand calculator`): 3 weak / 4 mid / 3 big. Head `paver calculator` kisi export me nahi. |
| Sources (candidate — kholo, verify karo) | ICPI / paver manufacturer install guides (base depth) — open & verify. |
| Risk / gate | **Gate:** data chhota hai. Build se pehle Semrush me `paver calculator` ka volume dekho; < 1,000 ho to Batch 3 ka Insulation pehle le aao. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| paver base calculator | 1,900 | 15 | $0.54 | NEW | 3.0 |  | paver base = Paver page, sand = Sand page |

### Week 8 · Retaining Wall Calculator — `/retaining-wall-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `retaining wall calculator` (1,600 · KD 17) |
| Numbers | 3.0: **1** keywords · total 1,600 · safe demand **1,600** |
| Kya banana hai | Courses, blocks, caps, buried course, drainage stone + perforated pipe, base gravel. Block + stone pages ke saath hardscape cluster. |
| SERP evidence | Snapshot nahi — build se pehle check. |
| Sources (candidate — kholo, verify karo) | Retaining-wall block manufacturer install guides (max unreinforced height, base depth) — open & verify. |
| Risk / gate | Height limit ke upar 'engineer' note. **Gate:** sirf 1 keyword ka data — SERP/volume check; kamzor ho to Siding se swap. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| retaining wall calculator | 1,600 | 17 | $2.51 | NEW | 3.0 |  |  |

### Week 8 · Board Foot Calculator — `/board-foot-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `board feet calculator` (18,100 · KD 21), `board foot calculator` (18,100 · KD 24), `how to calculate board feet` (5,400 · KD 8), `lumber calculator` (1,300 · KD 17) |
| Numbers | 3.0: **12** keywords · total 58,600 · safe demand **15,300** |
| Kya banana hai | L × W × T ÷ 144, multiple pieces, nominal vs actual (NIST PS 20), price per board foot. Stud, rafter, linear-foot ke saath lumber cluster. Governance ne isse Phase 3 (workshop) me rakha tha — 3.0 data (bada volume, construction lumber intent) ki wajah se Batch 2 me. |
| SERP evidence | Snapshot nahi — check (Omni/Calculator.net + woodworking sites expected). |
| Sources (candidate — kholo, verify karo) | USDA FPL Wood Handbook (board-foot definition) — open & verify · `nist-ps20-lumber` (pehle se). |
| Risk / gate | KD 21–24 — SERP check ke baad hi. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| board feet calculator | 18,100 | 21 | $0.01 | NEW | 3.0 |  |  |
| board foot calculator | 18,100 | 24 | $0.01 | NEW | 3.0 |  |  |
| bd ft calculator | 5,400 | 19 | $0.01 | NEW | 3.0 |  |  |
| how to calculate board feet | 5,400 | 8 | $0.03 | NEW | 3.0 |  |  |
| board ft calculator | 1,600 | 20 | $0.04 | NEW | 3.0 |  |  |
| calculating board feet | 1,600 | 9 | $0.27 | NEW | 3.0 |  |  |
| how to calculate board foot | 1,600 | 21 | $0.03 | NEW | 3.0 |  |  |
| how to calculate board foot measure | 1,600 | 23 | $0.33 | NEW | 3.0 |  |  |

## 4. Week 9–10: review (0 naye pages)

- GSC: B1 + B2 ke kitne pages indexed? Target ≥ 80%. Kam ho to Batch 3 roko; pehle quality theek karo (thin sections, titles, internal links).
- Cannibalization: rafter ↔ roof pitch, concrete ↔ slab cost, cubic yard ↔ dirt ↔ tons-to-yards, shingle ↔ roof pitch — ek query par do pages to title / H1 / links se alag karo.
- Asli GSC queries se FAQ sudharo (max 4), sirf wo sawaal jo page par answer nahi.
- Paver / retaining wall gate fail hue the? To Batch 3 se Insulation / Siding pehle aa chuke honge — list adjust karo.
- Core update chal raha ho to template / site-wide change nahi (NEVER E4).

## 5. Batch 3 (week 11–19)

### Week 11 · Flooring Calculator — `/flooring-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `flooring calculator` (3,600 · KD 18), `square foot calculator for flooring` (1,600 · KD 15), `laminate flooring calculator` (1,300 · KD 5), `laminate flooring installation cost calculator` (1,900 · KD 14) |
| Numbers | 3.0: **29** keywords · total 27,100 · safe demand **17,030** · 2.0/1.0 se +1 (4,400) |
| Kya banana hai | Room area + pattern waste → boxes (box coverage = user input), underlayment rolls, transitions; carpet mode (12-ft roll width). Laminate, vinyl plank, hardwood, carpet = material input, alag pages nahi. Price/labour sirf user input. |
| SERP evidence | Batch-2 (`laminate flooring calculator`): 2 weak, 4 mid, 4 big. |
| Sources (candidate — kholo, verify karo) | Box coverage = user input (packaging). Waste % ka source kholo, warna editable. |
| Risk / gate | Underlayment wale 3 keywords ⛔PV (phantom) — count mat karo. Install-labour averages nahi. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| carpet cost per square foot | 4,400 | 27 | $1.63 | FOLD | 2.0/02 |  | carpet mode, user price only |
| underlayment for laminate flooring | 4,400 | 18 | $0.56 | FOLD | 3.0 |  |  |
| flooring calculator | 3,600 | 18 | $1.13 | NEW | 3.0 |  |  |
| 1 mm hardwood floor underlayment | 2,900 | 22 | $0.0 | FOLD | 3.0 | ⛔PV |  |
| black underlayment for hardwood flooring | 2,900 | 6 | $0.0 | FOLD | 3.0 | ⛔PV |  |
| laminate flooring installation cost calculator | 1,900 | 14 | $2.61 | FOLD | 3.0 |  | user price only |
| square foot calculator for flooring | 1,600 | 15 | $1.46 | NEW | 3.0 |  |  |
| how to choose the best underlayment for floors | 1,300 | 12 | $0.0 | FOLD | 3.0 | ⛔PV |  |

### Week 11 · Tile Calculator — `/tile-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `tile calculator` (9,900 · KD 24), `how many tiles do i need` (4,400 · KD 15 · 2.0), `tile estimator` (1,600 · KD 28), `tile sq ft calculator` (1,000 · KD 4 · 2.0) |
| Numbers | 3.0: **52** keywords · total 32,840 · safe demand **12,110** · 2.0/1.0 se +2 (5,400) |
| Kya banana hai | Tile size + grout joint + pattern waste → tiles, boxes, thinset bags, grout lbs; trowel-size table (`what size trowel for 12x24 floor tile` (590 · KD 6)). Cost sirf user price/ft². |
| SERP evidence | Batch-2 (`tile installation cost per square foot`): 2 weak, 2 mid, 4 big. 2.0: `tile sq ft calculator` (1,000 · KD 4 · 2.0) KD 4. |
| Sources (candidate — kholo, verify karo) | Thinset/grout manufacturer coverage charts (MAPEI, Custom Building Products) — open & verify. |
| Risk / gate | Bathroom/shower remodel cost queries target nahi (cost guide). |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| tile calculator | 9,900 | 24 | $0.98 | NEW | 3.0 |  |  |
| how many tiles do i need | 4,400 | 15 |  | FOLD | 2.0/02 |  |  |
| laying tile price per square foot | 2,900 | 6 | $3.14 | FOLD | 3.0 |  | user price only |
| tile estimator | 1,600 | 28 | $5.66 | NEW | 3.0 |  |  |
| tile installation cost per square foot | 1,600 | 14 | $3.12 | FOLD | 3.0 |  | user price only |
| cost of tile flooring and installation | 1,300 | 28 | $4.64 | FOLD | 3.0 |  | user price only |
| cost of tile work | 1,300 | 27 | $4.64 | FOLD | 3.0 |  | user price only |
| cost to install tile floor | 1,300 | 30 | $4.64 | FOLD | 3.0 |  | user price only |

### Week 12 · Insulation Calculator — `/insulation-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `insulation calculator` (3,600 · KD 8), `blown in insulation calculator` (1,900 · KD 17), `attic insulation calculator` (1,600 · KD 0) |
| Numbers | 3.0: **3** keywords · total 7,100 · safe demand **7,100** |
| Kya banana hai | Climate zone → recommended R-value; batts vs blown-in; existing depth; bags = manufacturer coverage chart (editable). |
| SERP evidence | Snapshot nahi — check. |
| Sources (candidate — kholo, verify karo) | energy.gov R-value recommendations · manufacturer bag-coverage charts — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| insulation calculator | 3,600 | 8 | $1.47 | NEW | 3.0 |  |  |
| blown in insulation calculator | 1,900 | 17 | $1.18 | FOLD | 3.0 |  |  |
| attic insulation calculator | 1,600 | 0 | $1.48 | FOLD | 3.0 |  |  |

### Week 12 · Siding Calculator — `/siding-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `siding calculator` (5,400 · KD 16), `board and batten calculator` (4,400 · KD 14), `vinyl siding calculator` (2,400 · KD 25) |
| Numbers | 3.0: **3** keywords · total 12,200 · safe demand **9,800** |
| Kya banana hai | Wall area − openings + gables → squares; starter, J-channel, corners; board & batten spacing mode. |
| SERP evidence | Batch-2 (`board and batten calculator`): 3 weak / 3 mid / 3 big. |
| Sources (candidate — kholo, verify karo) | Vinyl Siding Institute installation manual · manufacturer guides — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| siding calculator | 5,400 | 16 | $2.69 | NEW | 3.0 |  |  |
| board and batten calculator | 4,400 | 14 | $0.0 | NEW | 3.0 |  |  |
| vinyl siding calculator | 2,400 | 25 | $2.86 | FOLD | 3.0 |  |  |

### Week 13 · Feet and Inches Calculator — `/feet-and-inches-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `feet and inches calculator` (12,100 · KD 14), `foot and inches calculator` (4,400 · KD 16), `decimal to inches calculator` (1,600 · KD 7), `fraction to decimal chart` (8,100 · KD 15 · 2.0) |
| Numbers | 3.0: **8** keywords · total 37,300 · safe demand **15,000** · 2.0/1.0 se +1 (8,100) |
| Kya banana hai | Tape-measure math: feet-inches-fractions (1/16") add/subtract/multiply/divide; decimal ↔ fraction inch; inch-fraction → decimal chart (`fraction to decimal chart` (8,100 · KD 15 · 2.0), 2.0 workshop crossover). Har construction tool ke saath kaam aata hai. |
| SERP evidence | Snapshot nahi — check (Inch Calculator / Calculator.net expected). 2.0: fraction chart SERP me metal suppliers + giants + pages.dev clones. |
| Sources (candidate — kholo, verify karo) | Sirf math. |
| Risk / gate | 3.0 me ye 'units' niche me tha — sirf construction measurement helper banao, unit-converter grid nahi (NEVER A7). |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| feet and inches calculator | 12,100 | 14 | $0.48 | NEW | 3.0 |  |  |
| feet inches calculator | 9,900 | 30 | $0.48 | NEW | 3.0 |  |  |
| fraction to decimal chart | 8,100 | 15 | $1.30 | FOLD | 2.0/02 |  | inch-fraction chart section |
| feet inch calculator | 5,400 | 26 | $0.48 | NEW | 3.0 |  |  |
| foot and inches calculator | 4,400 | 16 | $0.48 | NEW | 3.0 |  |  |
| decimal to inches calculator | 1,600 | 7 | $0.0 | FOLD | 3.0 |  |  |
| convert inches to decimal inches calculator | 1,300 | 16 | $0.0 | FOLD | 3.0 |  |  |
| decimals into inches calculator | 1,300 | 25 | $0.0 | FOLD | 3.0 |  |  |

### Week 13 · Metal Roof Calculator — `/metal-roof-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `metal roof cost calculator` (1,900 · KD 1), `metal roof calculator` (1,600 · KD 19), `cost calculator for metal roofing` (1,000 · KD 23), `metal roof cost` (9,900 · KD 30) |
| Numbers | 3.0: **20** keywords · total 33,910 · safe demand **7,280** |
| Kya banana hai | Panels (coverage width), length per slope, screws (manufacturer pattern), trims/closures; user price → cost. |
| SERP evidence | Batch-2 (`metal roof cost calculator`): 3 weak / 4 mid / 3 big. |
| Sources (candidate — kholo, verify karo) | Metal-panel manufacturer install guides (coverage width, screw pattern) — open & verify. |
| Risk / gate | Cluster ka bada hissa cost-guide hai (`metal roof cost` (9,900 · KD 30)) — wahan rank ki ummeed kam; calculator keywords target karo. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| metal roof cost | 9,900 | 30 | $5.26 | NEW | 3.0 |  | user price only |
| metal roofing prices | 4,400 | 22 | $5.26 | NEW | 3.0 |  | user price only |
| metal roofing cost | 3,600 | 28 | $5.42 | NEW | 3.0 |  | user price only |
| standing seam metal roof cost | 2,900 | 29 | $4.62 | NEW | 3.0 |  | user price only |
| cost of metal roof | 2,400 | 25 | $5.26 | NEW | 3.0 |  | user price only |
| how much does a metal roof cost | 2,400 | 19 | $4.77 | NEW | 3.0 |  | user price only |
| metal roof cost calculator | 1,900 | 1 | $4.3 | NEW | 3.0 |  | user price only |
| metal roof calculator | 1,600 | 19 | $3.07 | NEW | 3.0 |  |  |

### Week 14 · Dumpster Size Calculator — `/dumpster-size-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `20 yard dumpster` (12,100 · KD 7), `30 yard dumpster` (8,100 · KD 18), `20 yard dumpster dimensions` (1,600 · KD 21), `how big is a 10 yard dumpster` (1,300 · KD 19) |
| Numbers | 3.0: **26** keywords · total 62,340 · safe demand **58,140** |
| Kya banana hai | Debris volume (room cleanout, roof tear-off squares, concrete demo) → yd³ + approx tons → kaunsa size (10/15/20/30/40 yd), weight-limit warning. Dimensions editable (hauler-wise alag). |
| SERP evidence | Snapshot nahi — rental companies ka commercial SERP ho sakta hai. |
| Sources (candidate — kholo, verify karo) | EPA Volume-to-Weight Conversion Factors · 2–3 hauler dimension pages (dated) — open & verify. |
| Risk / gate | **Gate:** agar top 10 me sirf rental/local pages hain to skip karo aur agla page lo. 'Rental / near me' keywords target nahi. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| 20 yard dumpster | 12,100 | 7 | $3.27 | NEW | 3.0 |  |  |
| 30 yard dumpster | 8,100 | 18 | $3.73 | NEW | 3.0 |  |  |
| 40 yard dumpster | 5,400 | 16 | $4.02 | NEW | 3.0 |  |  |
| 2 yard dumpster | 4,400 | 18 | $4.75 | NEW | 3.0 |  |  |
| 4 yard dumpster | 3,600 | 18 | $4.99 | NEW | 3.0 |  |  |
| 8 yard dumpster | 2,900 | 19 | $4.67 | NEW | 3.0 |  |  |
| 10 cubic yard dumpster | 2,400 | 18 | $3.33 | NEW | 3.0 |  |  |
| 12 yard dumpster | 2,400 | 4 | $3.09 | NEW | 3.0 |  |  |

### Week 14 · Gutter Calculator — `/gutter-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `gutter installation cost calculator` (1,900 · KD 13) |
| Numbers | 3.0: **1** keywords · total 1,900 · safe demand **1,900** |
| Kya banana hai | Eave lengths → gutter LF, downspouts (roof area se), hangers, end caps, elbows; user prices. |
| SERP evidence | Snapshot nahi — check. CPC bahut high = contractor lead-gen competition ho sakta hai. |
| Sources (candidate — kholo, verify karo) | Gutter manufacturer guides (hanger spacing, downspout capacity) — open & verify. |
| Risk / gate | Installation-cost averages nahi. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| gutter installation cost calculator | 1,900 | 13 | $7.84 | NEW | 3.0 |  | user price only |

### Week 15 · Soffit & Fascia Calculator — `/soffit-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `soffit calculator` (1,600 · KD 1) |
| Numbers | 3.0: **1** keywords · total 1,600 · safe demand **1,600** |
| Kya banana hai | Eave length × overhang → soffit panels; fascia LF; vented soffit for attic ventilation. |
| SERP evidence | Snapshot nahi — check. |
| Sources (candidate — kholo, verify karo) | Manufacturer specs · IRC attic-ventilation ratio (ICC free read) — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| soffit calculator | 1,600 | 1 | $4.28 | NEW | 3.0 |  |  |

### Week 15 · Cement vs Concrete (guide) — `/cement-vs-concrete/` (Info page)

| | |
|---|---|
| Main keywords | `cement vs concrete` (12,100 · KD 24), `concrete vs cement` (9,900 · KD 16), `difference between concrete and cement` (3,600 · KD 16), `what is concrete made of` (3,600 · KD 23) |
| Numbers | 3.0: **19** keywords · total 49,060 · safe demand **21,380** |
| Kya banana hai | Data-led guide: fark, mix-ratio table, strength ranges (sourced), kab kya use karein — Concrete + Mix calculators se link. Info page (max 1 per week). |
| SERP evidence | Snapshot nahi — AI Overview + brands expected. |
| Sources (candidate — kholo, verify karo) | PCA (cement.org) pages — open & verify. |
| Risk / gate | Agar SERP me sirf dictionary/brands + AI Overview ho to skip. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| cement vs concrete | 12,100 | 24 | $0.64 | INFO | 3.0 |  |  |
| concrete vs cement | 9,900 | 16 | $0.64 | INFO | 3.0 |  |  |
| difference between concrete and cement | 3,600 | 16 | $0.01 | INFO | 3.0 |  |  |
| what is concrete made of | 3,600 | 23 | $0.02 | INFO | 3.0 |  |  |
| concrete is made of what | 2,900 | 15 | $0.02 | FOLD | 3.0 |  |  |
| difference between cement and concrete | 2,900 | 23 | $0.01 | INFO | 3.0 |  |  |
| what is concrete | 2,400 | 30 | $0.01 | FOLD | 3.0 |  |  |
| what is cement | 1,900 | 29 | $0.06 | FOLD | 3.0 |  |  |

### Week 16 · Deck & Fence Stain Calculator — `/stain-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `stain calculator deck` (1,300 · KD 20), `fence stain calculator` (880 · KD 9 · 2.0), `deck stain calculator` (720 · KD 14 · 2.0) |
| Numbers | 3.0: **1** keywords · total 1,300 · safe demand **1,300** · 2.0/1.0 se +2 (1,600) |
| Kya banana hai | Deck/fence area (dono sides, picket style), coats, coverage label se → gallons. Deck + fence ek hi page (1.0 me 2 alag pages socha tha — wo NEVER A7 variant hota). |
| SERP evidence | 1.0: deck/fence stain — 0 giants, 7/10 open. |
| Sources (candidate — kholo, verify karo) | Stain manufacturer TDS — open & verify. |
| Risk / gate | Chhota volume — support tool. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| stain calculator deck | 1,300 | 20 | $0.62 | NEW | 3.0 |  |  |
| fence stain calculator | 880 | 9 | $0.73 | FOLD | 2.0/02 |  |  |
| deck stain calculator | 720 | 14 | $0.63 | FOLD | 2.0/02 |  |  |

### Week 16 · Asphalt Millings (guide) — `/asphalt-millings/` (Info page)

| | |
|---|---|
| Main keywords | `asphalt millings` (5,400 · KD 7), `asphalt millings driveway` (3,600 · KD 6), `recycled asphalt` (1,900 · KD 19), `crushed asphalt` (1,600 · KD 5) |
| Numbers | 3.0: **33** keywords · total 29,140 · safe demand **25,420** |
| Kya banana hai | RAP kya hai, driveway depth, coverage per ton (density se), compaction — quantity ke liye Asphalt Calculator ka millings preset (doosra calculator nahi). |
| SERP evidence | Snapshot nahi — check. KD 5–7, CPC ~$3.7. |
| Sources (candidate — kholo, verify karo) | FHWA RAP pages — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| asphalt millings | 5,400 | 7 | $3.72 | INFO | 3.0 |  |  |
| asphalt millings driveway | 3,600 | 6 | $3.59 | INFO | 3.0 |  |  |
| recycled asphalt | 1,900 | 19 | $3.82 | INFO | 3.0 |  |  |
| crushed asphalt | 1,600 | 5 | $3.97 | INFO | 3.0 |  |  |
| recycled asphalt driveway | 1,300 | 6 | $3.55 | INFO | 3.0 |  |  |
| asphalt grindings driveway | 1,000 | 7 | $3.39 | INFO | 3.0 |  |  |
| asphalt millings driveway installation | 1,000 | 16 | $5.17 | INFO | 3.0 |  |  |
| asphalt recycling | 1,000 | 9 | $3.95 | INFO | 3.0 |  |  |

### Week 17 · Wire Gauge (Voltage Drop) Calculator — `/wire-gauge-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `wire gauge calculator` (5,400 · KD 6), `wire size calculator` (5,400 · KD 14), `size electrical wire calculator` (5,400 · KD 16), `wire gauge length calculator` (1,600 · KD 14) |
| Numbers | 3.0: **4** keywords · total 17,800 · safe demand **7,000** |
| Kya banana hai | Voltage drop by AWG, length, load (copper/aluminium); chosen % drop ke liye minimum AWG. Ampacity ke liye NEC/local code + electrician note. |
| SERP evidence | Batch-2 (`wire gauge calculator`): 4 weak (AS 6–11), 5 mid, 1 big. |
| Sources (candidate — kholo, verify karo) | AWG definition formula · copper/aluminium resistivity (NIST) — open & verify. |
| Risk / gate | Electrical = safety → strong limits note (MUST_DO B5). |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| size electrical wire calculator | 5,400 | 16 | $0.47 | NEW | 3.0 |  |  |
| wire gauge calculator | 5,400 | 6 | $0.47 | NEW | 3.0 |  |  |
| wire size calculator | 5,400 | 14 | $0.47 | NEW | 3.0 |  |  |
| wire gauge length calculator | 1,600 | 14 | $0.36 | FOLD | 3.0 |  |  |

### Week 17 · Concrete vs Asphalt Driveway (guide + comparison) — `/concrete-vs-asphalt-driveway/` (Info page)

| | |
|---|---|
| Main keywords | `asphalt vs concrete` (2,400 · KD 23), `concrete vs asphalt driveway` (1,600 · KD 18), `is asphalt cheaper than concrete` (1,600 · KD 2) |
| Numbers | 3.0: **33** keywords · total 21,010 · safe demand **9,820** |
| Kya banana hai | User-input prices se side-by-side cost; lifespan/maintenance sirf sourced numbers ke saath. |
| SERP evidence | Snapshot nahi — check. |
| Sources (candidate — kholo, verify karo) | Lifespan source (InterNACHI / NAHB life-expectancy) — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| asphalt vs concrete | 2,400 | 23 | $0.99 | INFO | 3.0 |  |  |
| concrete vs asphalt driveway | 1,600 | 18 | $1.11 | INFO | 3.0 |  |  |
| is asphalt cheaper than concrete | 1,600 | 2 | $1.84 | INFO | 3.0 |  | user price only |
| concrete driveway versus asphalt | 1,300 | 21 | $1.22 | INFO | 3.0 |  |  |
| concrete driveway vs asphalt driveway | 1,000 | 20 | $1.06 | INFO | 3.0 |  |  |
| concrete vs asphalt | 1,000 | 28 | $0.7 | INFO | 3.0 |  |  |
| asphalt driveway versus concrete | 720 | 16 | $1.04 | INFO | 3.0 |  |  |
| asphalt or concrete driveway | 720 | 24 | $1.04 | INFO | 3.0 |  |  |

### Week 18 · Pipe Volume Calculator — `/pipe-volume-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `pipe volume calculator` (3,600 · KD 9), `tube volume calculator` (1,600 · KD 12) |
| Numbers | 3.0: **2** keywords · total 5,200 · safe demand **5,200** |
| Kya banana hai | Pipe ID by type/size (PVC Sch 40/80, copper, PEX) → gallons per foot, total gallons, water weight. |
| SERP evidence | Batch-2 (`tube volume calculator`): 3 weak / 2 mid / 3 big. kkctools par 204 GSC impressions the (2.0). |
| Sources (candidate — kholo, verify karo) | Pipe manufacturer dimension tables · NIST conversions — open & verify. |
| Risk / gate | — |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| pipe volume calculator | 3,600 | 9 | $0.0 | NEW | 3.0 |  |  |
| tube volume calculator | 1,600 | 12 | $0.0 | FOLD | 3.0 |  |  |

### Week 18 · Concrete Cure Time Calculator — `/concrete-cure-time-calculator/` (Tool + guide)

| | |
|---|---|
| Main keywords | `how long does concrete take to dry` (5,400 · KD 20), `how long does concrete take to cure` (3,600 · KD 16), `concrete cure time` (1,600 · KD 20), `can you pour concrete in the rain` (1,300 · KD 26) |
| Numbers | 3.0: **45** keywords · total 38,790 · safe demand **24,750** |
| Kya banana hai | Pour date + temperature → walk / drive / full-strength milestone dates; cold/hot-weather notes. |
| SERP evidence | Snapshot nahi — check. |
| Sources (candidate — kholo, verify karo) | NRMCA CIP sheets (curing, cold weather) · PCA · QUIKRETE product data — open & verify. |
| Risk / gate | Milestones sirf source se, 'approx' label ke saath. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| how long does concrete take to dry | 5,400 | 20 | $0.78 | NEW | 3.0 |  |  |
| how long does concrete take to cure | 3,600 | 16 | $0.97 | NEW | 3.0 |  |  |
| how long does it take for concrete to dry | 3,600 | 14 | $0.78 | NEW | 3.0 |  |  |
| how long does it take for concrete to cure | 2,400 | 12 | $0.97 | NEW | 3.0 |  |  |
| how long for concrete to cure | 2,400 | 16 | $0.91 | NEW | 3.0 |  |  |
| how long does it take concrete to dry | 1,900 | 15 | $0.78 | NEW | 3.0 |  |  |
| concrete cure time | 1,600 | 20 | $0.99 | NEW | 3.0 |  |  |
| how long for concrete to dry | 1,600 | 30 | $0.8 | NEW | 3.0 |  |  |

### Week 19 · Sod Calculator — `/sod-calculator/` (Tool)

| | |
|---|---|
| Main keywords | `sod calculator` (6,600 · KD 24) |
| Numbers | 3.0: **1** keywords · total 6,600 · safe demand **0** |
| Kya banana hai | Area → ft² → rolls/pallets (pallet coverage = user input); waste. |
| SERP evidence | Snapshot nahi — KD 24. |
| Sources (candidate — kholo, verify karo) | Supplier pallet coverage = user input. |
| Risk / gate | KD 24 → safe demand 0. SERP weak na mile to Batch 4 me Grass Seed ke saath. |

Top 8 keywords:

| Keyword | Vol | KD | CPC | Action | From | Flags | Note |
|---|---:|---:|---:|---|---|---|---|
| sod calculator | 6,600 | 24 | $1.87 | NEW | 3.0 |  |  |

## 6. Week 20: review

- Week 9–10 wale saare checks.
- Batch 4 kaise chunein: jis cluster me GSC impressions aa rahe hain usi ka agla page (roofing pages chal rahe → roof lifespan / metal vs shingles; concrete → mix ratio).
- Indexed ≥ 80% aur impressions badh rahe → week 21 se max 3 per 7 din; warna 2 hi.

## 7. Batch 4 (week 21+, optional — GSC data se)

Week sirf suggested order hai. Har page par wahi gate.

| Week | Page | Type | Main keywords | 3.0 kws | Total | Safe | Note |
|---|---|---|---|---:|---:|---:|---|
| 21+ | How Long Does a Roof Last (guide) `/roof-lifespan/` | Info | `how long does a roof last` (6,600 · KD 21), `how long does a metal roof last` (2,400 · KD 7), `asphalt shingle roof lifespan` (1,900 · KD 13) | 52 | 36,500 | 19,900 | Material-wise lifespan table + install year → remaining-life range. **Risk:** Tabhi jab roofing pages GSC me impressions laa rahe hon. **Sources:** InterNACHI life-expectancy chart — open & verify. |
| 21+ | Concrete Mix Ratio Calculator `/concrete-mix-ratio-calculator/` | Tool | `concrete mix calculator` (1,900 · KD 0) | 8 | 4,100 | 2,140 | Site-mix cement / sand / gravel / water for a volume (1:2:3, 1:2:4). **Risk:** Brand naam (Sakrete ™) title me nahi. **Sources:** PCA / university extension publications — open & verify. |
| 22+ | Metal Roof vs Shingles (guide) `/metal-roof-vs-shingles/` | Info | `metal roof vs shingles` (4,400 · KD 25), `roofing cost metal vs shingle` (3,600 · KD 7) | 38 | 37,330 | 14,630 | User-price cost comparison + sourced lifespans. **Sources:** Manufacturer data / InterNACHI — open & verify. |
| 22+ | Hip vs Gable Roof (guide) `/hip-vs-gable-roof/` | Info | `hip roof vs gable roof` (5,400 · KD 13), `gable vs hip roof` (4,400 · KD 15) | 10 | 26,110 | 8,400 | Area/material difference roof-pitch math ke saath. **Sources:** Geometry. |
| 23+ | TPO / Flat Roof Membranes (guide) `/tpo-roofing/` | Info | `tpo roofing` (27,100 · KD 20), `epdm roofing` (9,900 · KD 24), `pvc roofing` (6,600 · KD 18) | 17 | 54,040 | 37,660 | Flat-roof membranes guide + roll/adhesive quantity mini-calculator. CPC high par manufacturer SERP. **Risk:** Manufacturer-heavy SERP — check pehle. **Sources:** Membrane manufacturer install guides — open & verify. |
| 23+ | Grass Seed Calculator `/grass-seed-calculator/` | Tool | `grass seed calculator` (3,600 · KD 16) | 1 | 3,600 | 3,600 | Seeding rate label/extension tables se (editable). **Sources:** University extension seeding-rate tables — open & verify. |
| 24+ | Pool & Pond Volume Calculator `/pool-volume-calculator/` | Tool | `pool volume calculator` (12,100 · KD 0), `pond volume calculator` (1,600 · KD 10) | 8 | 24,900 | 19,200 | Pool/pond shapes → gallons (excavation yd³ ke liye Cubic Yard page link). KD 0 — par construction se thoda door. Pool chemistry (salt, shock) kabhi nahi. **Risk:** Sirf tab jab core pages GSC me chal rahe hon. **Sources:** Geometry + NIST gallons. |
| 24+ | Recessed Lighting Calculator `/recessed-lighting-calculator/` | Tool | `recessed lighting calculator` (4,400 · KD 20), `can light calculator` (1,600 · KD 15) | 3 | 7,600 | 7,600 | Ceiling size → can count + spacing. **Sources:** Lighting manufacturer layout guides — open & verify. |
| 25+ | AC BTU / HVAC Sizing Calculator `/ac-btu-calculator/` | Tool | `ac btu calculator` (2,400 · KD 8), `hvac load calculation` (1,300 · KD 6), `duct size calculator` (1,000 · KD 5) | 10 | 14,100 | 7,000 | Room size → BTU / tonnage. MEP group me jayega (wire gauge, pipe volume ke saath) — isliye naya topic category nahi banega. **Risk:** Manual J ka daava nahi — 'estimate' label. **Sources:** ENERGY STAR room-AC sizing chart — open & verify. |
| 25+ | Epoxy Floor Coating Calculator `/epoxy-floor-calculator/` | Tool | `epoxy garage floor cost` (3,600 · KD 24), `epoxy flooring cost` (2,400 · KD 20) | 17 | 16,490 | 6,520 | Gallons per ft² (TDS) + user price; cost-guide numbers nahi. **Risk:** Cluster cost-guide intent hai — sirf user price. **Sources:** Coating manufacturer TDS — open & verify. |
| 26+ | Wainscoting Calculator `/wainscoting-calculator/` | Tool | `wainscoting calculator` (1,300 · KD 18) | 1 | 1,300 | 1,300 | Panel/trim layout. **Sources:** Geometry. |
| 26+ | Construction Estimate Sheet `/construction-estimate-sheet/` | Tool | `construction estimate template` (1,900 · KD 12 · 2.0) | 0 | 0 | 0 | Printable/CSV estimate sheet jo hamare calculators ki quantities + user prices jodta hai. **Risk:** Sirf ≥ 20 tools live hone ke baad; SERP me SaaS template sites ho sakti hain — check pehle. **Sources:** — |

### Track W — workshop tools (month 6+, owner decision)

Construction se door; `/tools/` me alag "Shop & Fabrication" group (Gov §2 Phase 3) aur **naya topic category** (max 1 per quarter). Pehle construction site ke 20+ tools stable hon.

| Page | Main keywords | 3.0 kws | Total | +2.0 | SERP (2.0) | Kya |
|---|---|---:|---:|---:|---|---|
| Epoxy Resin Calculator `/epoxy-resin-calculator/` | `epoxy resin table` (2,900 · KD 15 · 2.0), `epoxy calculator` (2,400 · KD 13 · 2.0), `resin calculator` (1,600 · KD 19), `epoxy resin calculator` (1,300 · KD 5) | 2 | 2,900 | +2 | 2.0 competitor file: `epoxy resin table` — 0 giants (pages.dev micro-sites, Squarespace blogs). | River table / pour volume → resin litres/gallons; mix ratio = product input. |
| 3D Print Cost Calculator `/3d-print-cost-calculator/` | `3d print cost calculator` (2,400 · KD 19) | 1 | 2,400 | – | 2.0 competitor file: sirf 1 giant (Omni) + Prusa blog etc. | Filament grams × price + electricity + machine time. |
| Speeds & Feeds (SFM ↔ RPM) Calculator `/speeds-and-feeds-calculator/` | `feeds and speeds calculator` (1,300 · KD 22 · 2.0), `sfm calculator` (1,300 · KD 6) | 1 | 1,300 | +1 | 2.0 competitor files: SFM — sirf 1 giant (Omni); feeds & speeds — Omni, calctool + toolmakers. | SFM ↔ RPM, chip load → feed rate. |
| Stepper Motor Steps/mm Calculator `/stepper-steps-calculator/` | `stepper motor calculator` (720 · KD 14 · 2.0) | 0 | 0 | +1 | 2.0 competitor file: 0 giants. | Steps/rev × microstepping ÷ (pitch × teeth). |
| Pulley Ratio & Belt Speed Calculator `/pulley-ratio-calculator/` | `pulley ratio calculator` (480 · KD 5 · 2.0) | 0 | 0 | +1 | 2.0 competitor file: firgelliauto, calctool, blocklayer, Omni. | Diameter ratio → RPM, belt speed, belt length. |

### Hold — Stair Stringer Calculator `/stair-stringer-calculator/`

- **Keywords:** `stair stringer calculator` (8,100 · KD 20), `stairs calculator` (4,400 · KD 16), `deck stair calculator` (2,400 · KD 8)
- **Numbers:** 3.0: **9** keywords · total 25,370 · safe demand **16,890**
- **Kyun hold:** 1.0/2.0 hold list: code liability (rise/run/headroom rules). 6 mahine baad fresh SERP + IRC stair rules (ICC free read) ke saath dobara socho. Code galat hua to safety issue.
- **Source:** IRC stairs section — open & verify.

## 8. Jo alag page nahi banenge (conditional)

- **Mulch:** Cubic Yard page me mulch bags (2 / 3 ft³) pehle se hain. `mulch calculator` head data me nahi. Alag page tabhi socho jab GSC me cubic-yard page ko mulch queries par achhe impressions aayen **aur** SERP check pass ho — Batch 4 me.
- **Gravel:** Stone page hi `gravel calculator` (33,100 · KD 23) target karega (title / H1 me 'Gravel', `02` file). Alag page = cannibalization. Slug change (`/gravel-calculator/`) bhi nahi — sirf GSC data ke baad, 301 ke saath.
- **Alag variant pages** ("tons of gravel to yards", "concrete calculator for patio", "laminate flooring calculator") kabhi nahi — ye keywords existing page ke inputs / presets / modes se target honge (NEVER A7).

## 9. Governance 04 ke plan se kya badla

`kkctools-website-2.0/04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md` ki Batch 2 queue aur Phase 3 list 3.0 data se pehle bani thi. Rules (cadence, SERP protocol, exclusions, ads, gates) wahi hain; sirf **kya / kab** badla:

| Governance 04 | Final | Kyun |
|---|---|---|
| 13 `/drywall-calculator/` | B2 week 4 | Same |
| 14 `/paint-calculator/` | B2 week 6 | Same. Head `paint calculator` ka volume data me nahi — build se pehle check |
| 15 `/concrete-slab-cost-calculator/` | B2 week 4 | Same. 3.0 ka sabse bada concrete cost cluster isi page par |
| 16 `/cinder-block-calculator/` | `/concrete-block-calculator/`, B2 week 3 | 3.0: `concrete block calculator` (6,600 · KD 1) > `cinder block calculator` (4,400 · KD 14). 'Cinder block' H1/intro me |
| 17 `/paver-calculator/` | B2 week 7 (gate) | Data chhota — volume check pehle |
| 18 `/mulch-calculator/` (conditional) | Abhi page nahi — Cubic Yard page | Head data me nahi; GSC-conditional (§8) |
| 19 `/gravel-calculator/` (conditional) | Page nahi — Stone page | Cannibalization; Stone page title/H1 me 'Gravel' (02 file) |
| 20 `/retaining-wall-calculator/` | B2 week 8 (gate) | Same; sirf 1 keyword ka data — check pehle |
| 21 `/deck-calculator/` | B2 week 7 | Same |
| 22 `/fence-calculator/` | B2 week 6 | Same |
| 23 `/square-footage-calculator/` | B2 week 3 (sabse pehle) | Sabse bada cluster, top par giants → jitna jaldi utna behtar |
| — (naya) | `/tons-to-cubic-yards-calculator/`, B2 week 5 | 3.0 + 2.0 data; Batch-1 ki sourced densities reuse |
| — (naya) | `/roof-pitch-calculator/`, B2 week 5 | 3.0 roof-pitch cluster bada; rafter page = length, pitch page = angle |
| Phase 3: Board Foot (week 11+) | B2 week 8 | Lumber estimate (framing, deck) = construction core; 3.0 volume bada |
| Phase 3: Tile / Flooring (week 11+) | B3 week 11 | Same timing |
| Phase 3: Epoxy, 3D print, CNC (week 11+) | Track W, month 6+, owner decision | Construction se door; naya topic category — pehle core strong ho |

## 10. `/tools/` groups aur naye topic categories

Launch par 4 groups (`src/data/catalog.ts`). Naye pages inme jud jayenge. **Naya topic category** (MUST_DO A4: max 1 per quarter) sirf do baar aata hai: MEP (week 17, quarter 2) aur Shop & Fabrication (Track W, month 6+). Group naam suggested hain — final UI ke waqt.

| Group | Launch | Batch 2 | Batch 3 | Batch 4 / later |
|---|---|---|---|---|
| Earthwork, Soil & Aggregates | cubic yard, dirt, sand, stone | tons-to-cubic-yards | dumpster size, sod | grass seed, pool volume |
| Concrete & Asphalt | concrete, asphalt | slab cost | cure time, cement vs concrete*, asphalt millings*, concrete vs asphalt* | mix ratio |
| Brick & Rebar Reinforcement (baad me naam: Masonry & Hardscape) | brick, rebar | concrete block, paver, retaining wall | — | — |
| Wall Framing, Roofs & Lumber | rafter, stud, shingle, linear foot | roof pitch, deck, fence, board foot | metal roof, gutter, soffit, siding | roof lifespan*, metal vs shingles*, hip vs gable*, TPO* |
| Finishes & Interior (naya group) | — | drywall, paint | flooring, tile, insulation, stain | recessed lighting, epoxy floor, wainscoting |
| Measurement & Layout (naya group) | — | square footage | feet and inches | construction estimate sheet |
| **MEP — electrical / plumbing / HVAC (naya topic category)** | — | — | wire gauge (week 17), pipe volume | AC BTU |
| **Shop & Fabrication (naya topic category, Track W)** | — | — | — | month 6+: epoxy resin, 3D print, speeds & feeds, stepper, pulley |

\* = info page.

**Hub pages** (jaise `/concrete-asphalt/`): sirf jab group me ≥ 5 live tools hon, aur Batch 3 se pehle nahi (`02_SITE_MAP_AND_19_LAUNCH_PAGES.md`). Hub bhi ek naya page hai — hafte ka slot lega, isliye Batch 4 me ya kisi skip hue slot me.

**Info pages ka URL pattern** (top-level `/cement-vs-concrete/` ya `/guides/…`) pehle info page (week 15) se pehle decide karo; baad me badla to 301.
