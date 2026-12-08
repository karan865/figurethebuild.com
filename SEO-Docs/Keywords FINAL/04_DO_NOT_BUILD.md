# 04 — Do not build (aur kyun)

> **Seedhi baat**
> - Ye 1,218 keywords data me the, par is site par inka page **nahi** banega. Har ek ka reason code hai.
> - Inme volume bada dikh sakta hai, par ya to intent galat hai (cost guide, how-to, local), ya risk hai (YMYL, structural), ya site ka topic nahi.
> - Har skipped keyword `data/construction_keywords_FINAL.csv` me hai (`final_action = SKIP`, `skip_reason`).

## 1. Reason codes

| Code | Matlab | Kyun nahi | Clusters | Keywords | Volume |
|---|---|---|---:|---:|---:|
| **COST** | Service / remodel cost guide | Average prices chahiye jo hum source nahi kar sakte; SERP par Angi / HomeGuide / Forbes jaise cost guides. Hum sirf material quantity + user-price tools banate hain (governance §4). | 29 | 181 | 186,400 |
| **HOWTO** | DIY how-to / cleaning / repair | First-hand experience wala content chahiye; calculator site ka kaam nahi; AI se likha to scaled/thin content risk (NEVER A2, A3). | 45 | 515 | 592,460 |
| **DEF** | Definition / trivia (no tool angle) | AI Overview + dictionary/brand pages jawab de dete hain; humara value-add nahi (MUST_DO A2). | 16 | 198 | 201,330 |
| **PRODUCT** | Product / brand browsing | Shopping / brand SERP (Home Depot, Amazon, manufacturer). | 8 | 131 | 168,980 |
| **VISUAL** | Ideas / colours / decor | Image / Pinterest / Houzz SERP; calculator ka kaam nahi. | 9 | 57 | 113,540 |
| **YMYL** | Money / insurance / tax / health | YMYL — naye site par trust risk. | 4 | 36 | 24,350 |
| **STRUCT** | Structural / code design | Engineering liability (trusses, joists, sheathing, load, basement cracks). | 4 | 31 | 52,170 |
| **LOCAL** | Rental / near-me (local) | Local pack + rental companies; online tool ka intent nahi. | 1 | 10 | 35,500 |
| **GIANT** | Giant / zero-click SERP | Google answer box + Calculator.net / Omni / Inch Calculator; 2.0 SERP me bhi hold. | 5 | 17 | 83,800 |
| **OFFNICHE** | Not construction | Moving, firewood, lawn care, pool chemicals, gardening, solar — site focus se bahar (NEVER A6). | 11 | 24 | 49,930 |
| **PHANTOM** | Inflated / junk volume | Semrush grouped/phantom volume ya junk query — asli demand nahi. | 3 | 18 | 20,140 |

Clusters = poore 3.0 clusters jo skip hue. Keywords / volume me neeche ke keyword-level aur 2.0 skips bhi gine hain.

## 2. Skip hue 3.0 clusters (reason-wise)

### COST — Service / remodel cost guide

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| new roof cost | 40 | 51,520 | new roof cost (9,900 · KD 29) |
| hardwood floor resurfacing cost | 16 | 17,590 | hardwood floor resurfacing cost (6,600 · KD 17) |
| asphalt resurfacing | 21 | 15,390 | asphalt resurfacing (3,600 · KD 10) |
| roof leak repair cost | 16 | 10,310 | roof leak repair cost (2,400 · KD 9) |
| flat roof replacement | 2 | 6,300 | flat roof replacement (4,400 · KD 18) |
| concrete leveling cost | 7 | 5,320 | concrete leveling cost (2,900 · KD 4) |
| roofing labor cost per square | 6 | 5,140 | roofing labor cost per square (1,600 · KD 5) |
| cost of bathroom renovations calculator | 1 | 4,400 | cost of bathroom renovations calculator (4,400 · KD 19) |
| asphalt resurfacing driveway cost | 7 | 4,190 | asphalt resurfacing driveway cost (1,600 · KD 14) |
| solar roof tiles price | 3 | 4,010 | tesla solar roof cost (1,900 · KD 28) |
| roof inspection cost | 5 | 3,960 | roof inspection cost (2,400 · KD 13) |
| sealcoating asphalt driveway cost | 6 | 2,960 | sealcoating asphalt driveway cost (590 · KD 16) |
| cost to remodel bathroom calculator | 1 | 2,900 | cost to remodel bathroom calculator (2,900 · KD 6) |
| window cost calculator | 2 | 2,600 | window installation cost calculator (1,300 · KD 25) |
| home addition cost calculator | 1 | 2,400 | home addition cost calculator (2,400 · KD 11) |
| asphalt parking lot sealcoating | 6 | 2,260 | asphalt parking lot sealcoating (480 · KD 7) |
| slate roof cost | 2 | 2,160 | slate roof cost (1,900 · KD 20) |
| land survey cost calculator | 1 | 1,900 | land survey cost calculator (1,900 · KD 11) |
| window replacement cost calculator | 1 | 1,900 | window replacement cost calculator (1,900 · KD 14) |
| bath remodel cost calculator | 1 | 1,600 | bath remodel cost calculator (1,600 · KD 19) |
| kitchen remodel cost calculator | 1 | 1,600 | kitchen remodel cost calculator (1,600 · KD 22) |
| foundation repair cost calculator | 1 | 1,300 | foundation repair cost calculator (1,300 · KD 9) |
| house addition calculator | 1 | 1,300 | house addition calculator (1,300 · KD 11) |
| mold remediation cost calculator | 1 | 1,300 | mold remediation cost calculator (1,300 · KD 0) |
| concrete removal cost | 2 | 1,200 | concrete removal cost (720 · KD 12) |
| barndominium cost calculator | 1 | 1,000 | barndominium cost calculator (1,000 · KD 3) |
| drywall repair cost calculator | 1 | 1,000 | drywall repair cost calculator (1,000 · KD 22) |
| furnace replacement cost calculator | 1 | 1,000 | furnace replacement cost calculator (1,000 · KD 11) |
| how much to add a second floor to a house | 1 | 260 | how much to add a second floor to a house (260 · KD 15) |

### HOWTO — DIY how-to / cleaning / repair

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| how to clean floors naturally | 11 | 155,590 | how to clean cork flooring (49,500 · KD 9) |
| how to install carpet tiles | 34 | 31,600 | how to install carpet tiles (2,900 · KD 27) |
| how to clean terracotta tiles | 21 | 31,220 | how to clean terracotta tiles (9,900 · KD 15) |
| install roof shingles asphalt | 37 | 24,370 | install roof shingles asphalt (1,900 · KD 26) |
| how to remove paint from concrete | 19 | 24,070 | how to remove paint from concrete (3,600 · KD 24) |
| how to get oil stains out of concrete | 19 | 23,790 | how to remove oil stains from concrete (3,600 · KD 25) |
| how to drill into concrete | 13 | 19,420 | drill concrete with hammer drill (9,900 · KD 28) |
| concrete pitting | 9 | 18,690 | concrete pitting (5,400 · KD 10) |
| how do i lay hardwood flooring | 13 | 17,560 | how to install tile flooring (2,400 · KD 30) |
| driveway asphalt sealing | 24 | 15,970 | driveway asphalt sealing (2,400 · KD 30) |
| getting rid of ice dams on roof | 13 | 15,060 | getting rid of ice dams on roof (3,600 · KD 30) |
| laying asphalt driveway | 17 | 13,630 | laying asphalt driveway (4,400 · KD 14) |
| how to fix chipped tile | 7 | 12,670 | how to fix chipped tile (6,600 · KD 27) |
| can you paint tile | 11 | 11,170 | can you paint tile (2,900 · KD 27) |
| how to stain concrete | 13 | 10,730 | how to stain concrete (1,900 · KD 20) |
| hardwood floor scratch repair | 12 | 10,490 | hardwood floor scratch repair (2,900 · KD 17) |
| how to clean concrete | 12 | 10,490 | how to clean concrete (1,900 · KD 25) |
| can you tile over | 20 | 10,030 | can you tile over (1,300 · KD 13) |
| signs of roof damage | 14 | 8,840 | signs of roof damage (1,600 · KD 2) |
| how do i remove tiles | 8 | 8,610 | how do i remove tiles (2,400 · KD 22) |
| how thick should concrete forms be | 16 | 7,980 | how thick should concrete forms be (1,900 · KD 17) |
| how to repair a leaky roof | 13 | 7,820 | how to repair a leaky roof (1,600 · KD 29) |
| yard drainage | 2 | 7,800 | yard drainage (5,400 · KD 24) |
| how to remove rust stains from concrete | 9 | 7,770 | how to remove rust stains from concrete (1,300 · KD 7) |
| how to remove stains from concrete | 10 | 7,400 | how to remove stains from concrete (1,300 · KD 12) |
| how to level a yard | 7 | 7,270 | how to level a yard (2,900 · KD 26) |
| can you paint a metal roof | 12 | 6,580 | can you paint a metal roof (1,600 · KD 19) |
| asphalt on asphalt | 10 | 6,530 | asphalt on asphalt (3,600 · KD 9) |
| how to install metal roofing over shingles | 16 | 6,330 | how to install metal roofing over shingles (720 · KD 3) |
| how to cut laminate flooring | 10 | 6,220 | how to cut laminate flooring (1,300 · KD 24) |
| dry pour concrete | 7 | 6,190 | dry pour concrete (2,400 · KD 18) |
| asphalt maintenance | 8 | 5,610 | asphalt maintenance (1,900 · KD 6) |
| how to lay a concrete pad | 8 | 5,210 | how to lay a concrete pad (880 · KD 22) |
| how to get hydraulic fluid off asphalt | 12 | 4,480 | removing oil stains from asphalt (590 · KD 11) |
| how to build a shed roof | 11 | 4,240 | how to build a shed roof (590 · KD 25) |
| how to fix a squeaky floor | 2 | 2,600 | how to fix a squeaky floor (1,600 · KD 30) |
| roofing nails for drip edge | 3 | 2,120 | roofing nails for drip edge (1,600 · KD 23) |
| how to tile a bathroom floor | 2 | 2,020 | how to tile a bathroom floor (1,300 · KD 6) |
| how to concrete countertops | 4 | 1,910 | how to make concrete countertops (720 · KD 25) |
| can you put radiant floor heat under hardwood | 5 | 1,880 | can you put radiant floor heat under hardwood (590 · KD 4) |
| how do you remove carpet adhesive from concrete | 3 | 1,280 | how do you remove carpet adhesive from concrete (590 · KD 14) |
| cutting asphalt | 4 | 1,100 | cutting asphalt (320 · KD 12) |
| how to build a shed floor | 2 | 800 | how to build a shed floor (480 · KD 18) |
| can you lay asphalt in the rain | 2 | 580 | can you lay asphalt in the rain (320 · KD 9) |
| how to fix wood floor with water damage | 1 | 320 | how to fix wood floor with water damage (320 · KD 8) |

### DEF — Definition / trivia (no tool angle)

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| blacktop | 32 | 38,310 | blacktop (12,100 · KD 25) |
| vinyl vs laminate flooring | 18 | 31,360 | pergo flooring vs vinyl (8,100 · KD 9) |
| hot mix asphalt | 35 | 25,090 | hot mix asphalt (5,400 · KD 25) |
| roof cricket | 23 | 19,920 | roof cricket (3,600 · KD 9) |
| types of wood flooring | 13 | 14,610 | types of wood flooring (2,900 · KD 20) |
| ceramic vs porcelain tile | 6 | 14,000 | ceramic vs porcelain tile (3,600 · KD 30) |
| what is lvp flooring | 10 | 13,400 | what is lvp flooring (6,600 · KD 15) |
| benefits of a new roof | 15 | 12,020 | roofing faq (1,900 · KD 7) |
| what is stamped concrete | 13 | 7,030 | what is stamped concrete (880 · KD 14) |
| concrete slump | 7 | 6,080 | concrete slump (2,900 · KD 21) |
| gross floor area | 4 | 5,770 | gross floor area (3,600 · KD 24) |
| how long does it take to replace a roof | 6 | 4,950 | roofing project timeline (1,600 · KD 6) |
| mezzanine floor | 2 | 2,990 | mezzanine floor (2,400 · KD 25) |
| tarmac vs asphalt | 6 | 2,330 | tarmac vs asphalt (590 · KD 19) |
| chip seal vs asphalt | 5 | 2,190 | chip seal vs asphalt (590 · KD 8) |
| how tall is a floor in a building | 2 | 800 | how tall is a floor in a building (480 · KD 23) |

### PRODUCT — Product / brand browsing

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| architectural asphalt shingles | 54 | 56,190 | architectural asphalt shingles (5,400 · KD 27) |
| waterproof laminate flooring | 4 | 44,790 | waterproof laminate flooring (14,800 · KD 25) |
| cold patch asphalt | 39 | 39,280 | cold patch asphalt (6,600 · KD 20) |
| floor registers | 3 | 9,260 | floor registers (5,400 · KD 24) |
| wall and floor measurement app | 8 | 5,500 | wall and floor measurement app (2,900 · KD 29) |
| heated floor mat | 4 | 5,450 | radiant floor heating systems (2,400 · KD 20) |
| best ice melt for concrete | 12 | 5,030 | best ice melt for concrete (1,300 · KD 28) |
| awc span calculator | 1 | 1,900 | awc span calculator (1,900 · KD 15) |

### VISUAL — Ideas / colours / decor

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| bathroom tile ideas | 16 | 42,170 | bathroom tile ideas (14,800 · KD 26) |
| patterns in tiles | 12 | 28,400 | patterns in tiles (5,400 · KD 7) |
| metal roof colors | 10 | 20,650 | roof shingle colors (5,400 · KD 27) |
| landscape design for small front yard | 7 | 16,400 | landscape design for small front yard (4,400 · KD 27) |
| should drapes touch the floor | 4 | 1,970 | should drapes touch the floor (1,000 · KD 12) |
| what color floor with oak cabinets | 4 | 1,420 | what colour sheets for a wood floor and ceiling (390 · KD 27) |
| ceiling fan size calculator | 1 | 1,000 | ceiling fan size calculator (1,000 · KD 26) |
| chandelier size calculator | 1 | 1,000 | chandelier size calculator (1,000 · KD 18) |
| what color grout to use with white tile | 2 | 530 | what color grout to use with white tile (320 · KD 19) |

### YMYL — Money / insurance / tax / health

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| roof insurance claim | 15 | 13,830 | roof insurance claim (2,400 · KD 5) |
| roof replacement financing | 10 | 5,970 | roof replacement financing (1,900 · KD 28) |
| what do asbestos floor tiles look like | 4 | 2,380 | what do asbestos floor tiles look like (720 · KD 12) |
| is a new roof tax deductible | 6 | 1,960 | is a new roof tax deductible (590 · KD 10) |

### STRUCT — Structural / code design

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| cracks in basement floor | 9 | 29,680 | cracks in basement floor (6,600 · KD 14) |
| floor joist | 6 | 15,020 | floor joist (9,900 · KD 22) |
| truss calculator | 7 | 4,880 | truss calculator (1,900 · KD 30) |
| what size plywood for roof | 6 | 1,640 | what thickness plywood for roof (320 · KD 19) |

### LOCAL — Rental / near-me (local)

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| 20 yard dumpster rental | 10 | 35,500 | 20 yard dumpster rental (9,900 · KD 16) |

### GIANT — Giant / zero-click SERP

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| cubic feet calculator | 8 | 51,100 | cubic feet calculator (22,200 · KD 28) |
| calculate volume | 2 | 12,000 | calculate volume (6,600 · KD 1) |
| how to calculate cubic inches | 2 | 3,500 | how to calculate cubic inches (1,900 · KD 24) |
| cuft calculator | 1 | 1,600 | cuft calculator (1,600 · KD 25) |
| btu calculator to kw | 1 | 1,000 | btu calculator to kw (1,000 · KD 25) |

### OFFNICHE — Not construction

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| lime for your yard | 6 | 9,830 | lime for your yard (6,600 · KD 18) |
| firewood calculator cord | 4 | 5,800 | firewood calculator cord (1,900 · KD 20) |
| moving cost calculator | 1 | 5,400 | moving cost calculator (5,400 · KD 2) |
| potting mix calculator | 2 | 3,500 | potting mix calculator (1,900 · KD 21) |
| pool shock calculator | 2 | 2,600 | pool shock calculator (1,300 · KD 11) |
| fertilizer calculator | 1 | 1,900 | fertilizer calculator (1,900 · KD 18) |
| moving calculator | 1 | 1,900 | moving calculator (1,900 · KD 8) |
| plant calculator | 1 | 1,600 | plant calculator (1,600 · KD 18) |
| mobile home moving cost calculator | 1 | 1,300 | mobile home moving cost calculator (1,300 · KD 13) |
| pine straw calculator | 1 | 1,300 | pine straw calculator (1,300 · KD 0) |
| tree value calculator | 1 | 1,300 | tree value calculator (1,300 · KD 11) |

### PHANTOM — Inflated / junk volume

| 3.0 cluster | Keywords | Volume | Sabse bada keyword |
|---|---:|---:|---|
| how to read a floor plan | 11 | 10,530 | how to read a floor plan for a house (4,400 · KD 2) |
| what is the lightest tile material | 4 | 5,360 | standard weight of 600x600mm ceramic tile box packaging (2,900 · KD 0) |
| how to calculate building materials for a site | 1 | 3,600 | how to calculate building materials for a site (3,600 · KD 10) |

## 3. Rakhe gaye clusters ke andar skip kiye keywords

Cluster ka page ban raha hai, par ye keywords us page ka intent nahi (cost guide, how-to, product, structural).

| Keyword | Vol | KD | Reason | 3.0 cluster | Note |
|---|---:|---:|---|---|---|
| drop ceiling tiles installation cost | 2,900 | 14 | COST | laying tile price per square foot | ceiling install cost |
| asphalt roof replacement cost | 1,900 | 23 | COST | shingle roof cost | roof replacement / coating cost guide |
| bathroom tile installation cost | 1,900 | 30 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| bathroom tile work cost | 1,900 | 16 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| cost for bathroom tile installation | 1,900 | 21 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| install tile shower cost | 1,600 | 19 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| metal roof quote | 1,600 | 22 | COST | metal roof cost | lead-gen quote intent |
| cost of walk in shower | 1,300 | 14 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| is concrete floors expensive | 1,000 | 28 | COST | flooring calculator | cost guide |
| what is the labor cost to install vinyl plank flooring | 720 | 15 | COST | what is the labor cost to install vinyl plank flooring | labour-cost guide |
| average cost of asphalt driveway | 590 | 13 | COST | asphalt driveway cost | average price = cost-guide intent |
| how much does a tile shower cost | 480 | 20 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much does it cost to tile a shower | 480 | 27 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| average price for asphalt driveway | 390 | 11 | COST | asphalt driveway cost | average price = cost-guide intent |
| how much would it cost to tile a shower | 390 | 19 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much to replace roof shingles | 320 | 21 | COST | shingle roof cost | roof replacement / coating cost guide |
| how much to tile a bathroom | 320 | 24 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| spray on roof coating for asphalt shingles cost | 320 | 20 | COST | shingle roof cost | roof replacement / coating cost guide |
| how much does it cost to tile shower | 260 | 22 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much does it cost to do a tile shower | 210 | 16 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much does it cost to tile a bathroom | 210 | 18 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much does shower tile cost | 210 | 12 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| how much to retile a bathroom | 210 | 21 | COST | laying tile price per square foot | bathroom/shower remodel cost |
| is concrete homogeneous or heterogeneous | 480 | 24 | DEF | cement vs concrete | school chemistry question |
| asphalt roof maintenance | 480 | 22 | HOWTO | how long does a roof last | how-to |
| how to melt ice without damaging concrete | 480 | 17 | HOWTO | can you pour concrete in the rain | de-icing how-to |
| asphalt shingle roof inspection | 260 | 7 | HOWTO | how long does a roof last | how-to |
| asphalt shingle roof maintenance | 260 | 18 | HOWTO | how long does a roof last | how-to |
| how to clean asphalt shingles | 260 | 20 | HOWTO | how long does a roof last | how-to |
| how to mix mortar for tile | 210 | 5 | HOWTO | what size trowel for 12x24 floor tile | how-to |
| how do you mix grout for tile | 170 | 28 | HOWTO | what size trowel for 12x24 floor tile | how-to |
| pool salt calculator | 8,100 | 18 | OFFNICHE | pool volume calculator | pool chemistry |
| how long do solar panels last on a roof | 4,400 | 21 | OFFNICHE | how long does a roof last | solar |
| how much to sell a 4x4 white tile | 390 | 12 | PHANTOM | laying tile price per square foot | junk query |
| how much is the tiles | 260 | 28 | PHANTOM | what size trowel for 12x24 floor tile | junk query |
| how much are concrete fence posts | 320 | 3 | PRODUCT | cost of concrete blocks | product price |
| how much are concrete lintels | 320 | 0 | PRODUCT | cost of concrete blocks | product price |
| how long does concrete sealant take to dry | 260 | 17 | PRODUCT | how long does concrete take to dry | product-specific dry time |
| how long does self leveling concrete take to dry | 260 | 15 | PRODUCT | how long does concrete take to dry | product-specific dry time |
| how long does it take concrete sealer to dry | 210 | 12 | PRODUCT | how long does concrete take to dry | product-specific dry time |
| how long does it take for concrete sealer to dry | 210 | 8 | PRODUCT | how long does concrete take to dry | product-specific dry time |
| how much snow can a roof hold | 480 | 1 | STRUCT | how much does a bundle of roof shingles weigh | roof load = structural |
| how much weight can a roof hold | 260 | 3 | STRUCT | how much does a bundle of roof shingles weigh | roof load = structural |
| how much weight can a concrete block hold | 210 | 11 | STRUCT | how much does concrete block weight | load = structural |
| how to determine age of roof for insurance | 210 | 0 | YMYL | how long does a roof last | insurance |

## 4. 2.0 / 1.0 ke faisle — final

| 2.0 / 1.0 me kya tha | Final | Kyun |
|---|---|---|
| Lawn mowing cost calculator (2.0/02) | ❌ Skip | Lawn-care service pricing; Gov §4 exclusion list me naam se hai |
| Deck stain + fence stain (1.0 me 2 pages) | 1 page: Stain Calculator (B3 week 16) | 2 pages = near-duplicate variant (NEVER A7) |
| Tile + laminate calculators | Tile page + Flooring page (laminate = material mode) | Ek kaam = ek page; flooring ke materials alag URL nahi |
| Paver sand + paver base | Sand page (built) + Paver page (B2 week 7) | Sand page pehle se paver bedding karta hai |
| Compost calculator | Cubic Yard page ka material choice | Same volume math |
| Hardwood floor refinishing cost | ❌ Skip | Service cost guide — average prices chahiye |
| Fence cost | Fence page (user prices) | Material + user price; per-foot averages nahi |
| Metal roof cost | Metal Roof Calculator (B3 week 13) | Calculator keywords target; cost-guide heads me ummeed kam |
| Bathroom remodel cost | ❌ Skip | Remodel cost guide (Gov §4) |
| Deck cost | Deck page (optional user prices) | Material quantity + user price |
| Roof replacement cost calculator | ❌ Skip | Cost guide (Gov §4); 1.0 SERP me 5 strong pages |
| Carpet cost per square foot | Flooring page ka carpet mode (user price) | Average carpet price nahi denge |
| Cubic feet ↔ square feet, gallons ↔ cubic feet | ❌ Skip | Converter farms + answer box |
| Cubic inches / engine displacement | ❌ Skip | Giant SERP; construction nahi |
| Epoxy resin, 3D print cost, SFM, stepper, speeds & feeds, pulley | Track W (month 6+, owner decision) | Construction se door; naya topic category |
| Fraction → decimal chart | Feet-and-Inches page ka chart section | Inch fractions = construction measurement |
| Weight of water per gallon | ❌ Skip | Answer box (8.34 lb); Pipe Volume page water weight dikhayega |
| Slope / rise over run | Roof Pitch page | `rise over run` (14,800 · KD 23 · 2.0) ka head math-students wala — target nahi |
| Tank volume | ❌ Skip | Giant SERP |
| Mulch calculator (alag page) | Abhi page nahi — Cubic Yard page | Head data me nahi; GSC-conditional (`03` §8) |
| Gravel calculator (alag page) | Page nahi — Stone page | Cannibalization; Stone page title/H1 me 'Gravel' |
| Business / real-estate track | Is site par nahi | Alag niche (NEVER A6) → `keywords/niche-for-future/` |
| Construction estimate template | B4 (optional, ≥ 20 tools ke baad) | SaaS template SERP ho sakta hai |
| 2.0/03 Batch 8–9 (date/time, health, math) | Is site par nahi | Student site plan → `next-site-student/` |
| asphalt overlay cost (2.0/01: Asphalt page) | ❌ Skip | 3.0 me cost-guide cluster me hai; Asphalt page ka cost box user price se kaam kar deta hai |

### 2.0 / 1.0 keywords jo skip hue

| Keyword | Vol | KD | Reason | Source | Note |
|---|---:|---:|---|---|---|
| weight of water per gallon | 6,600 | 10 | GIANT | 2.0/02 | answer box (8.34 lb); pipe-volume page shows water weight |
| gallons to cubic feet | 4,400 | 15 | GIANT | 2.0/02 | converter farms + answer box |
| cubic feet to square feet | 3,600 | 23 | GIANT | 2.0/02 | 1.0 SERP 1 weak / 6 big |
| interior painting cost | 2,900 | 14 | COST | 1.0 | painting service cost guide |
| roof replacement cost calculator | 2,900 | 4 | COST | 2.0/02 | cost guide; 5 strong RD pages (1.0) |
| painting the inside of your home | 2,400 | 9 | HOWTO | 1.0 |  |
| paint room | 1,900 | 8 | HOWTO | 1.0 | vague / how-to intent |
| lawn mowing cost calculator | 1,000 | 3 | OFFNICHE | 2.0/02 | lawn-care service pricing; governance §4 exclusion |
| average cost to paint a room | 720 | 14 | COST | 1.0 | average price |

## 5. Hamesha ke liye bahar (Gov §4)

1. Non-construction verticals: loans, health / fitness (BMI, macros), naming / fun, general time / math trivia.
2. Unsourced contractor cost guides: remodel averages, roof replacement cost, lawn mowing cost, fence cost per foot.
3. Fake E-E-A-T / review markup: aggregateRating, fake user counts, "Reviewed by licensed engineer" jab sach na ho.
4. Thin hacks: noindex stubs sitemap me, ya simple tool ko filler se 2,000+ words tak kheenchna.
