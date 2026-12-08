# 01 — Google policy rules: har naye tool / page ke liye

> **Seedhi baat**
> - Ye file un rules ka **short, ek-jagah version** hai jo naya tool ya page banate waqt lagte hain. Poori baat aur Google ke quotes asli files me hain: `SEO-Docs/seo-safety-kkctools/01_NEVER_DO.md`, `02_MUST_DO.md`, `09_PUBLISH_GATE_CHECKLIST.md`, aur `SEO-Docs/kkctools-website-2.0/04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md` + `05_CLAUDE_REVIEW.md`.
> - Jahan do files me alag limit hai, yahan **sabse sakht** limit likhi hai. Example: FAQ — policy 5 tak allow karti hai, Website 2.0 guard 4 par fail karta hai → yahan **4**.
> - Har rule ke saath ID hai (NEVER A1, MUST_DO B6, G5, Gov §3). Asli file me usi ID se poori baat milegi. "Gov" = `kkctools-website-2.0/04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md`.
> - **Kaunsi file kis cheez par final:** build rules → `AGENTS.md` + `kkctools-website-2.0/05_CLAUDE_REVIEW.md` · policy → `seo-safety-kkctools/` · kya aur kab banana hai → ye folder (`03_ROADMAP_BATCH2_TO_BATCH4.md`).

---

## 1. Page banane se pehle (gate)

Ek bhi box khaali = page mat banao (ya agle slot par le jao).

```text
[ ] Slot khaali hai: is hafte ≤ 2 naye pages, aaj ≤ 1, pichhle page se ≥ 48 ghante   (§4)
[ ] Demand: 05_ALL_KEYWORDS_BY_PAGE se numbers copy karo; GSC data ho to woh bhi        MUST_DO A1
[ ] Incognito SERP check (US, logged-out) → docs/serp-checks/<slug>.md                  Gov §3
      - top 10 me kitne: tools / blogs / Home Depot-Lowe's / lead-gen forms / giants
      - 9 enterprise domains + AI answer jo poora jawab de de = skip ya defer
[ ] Top 3 tools desktop + mobile (375px) par chala kar dekho: ft↔m, waste, openings,
    multi-section jod, nominal vs actual                                                Gov §3
[ ] Value gap 1–3 lines: hamara tool top 3 se kya behtar karta hai                      MUST_DO A2, NEVER A5
[ ] Variant nahi hai (unit / material / room / city) — warna existing page me input     NEVER A7, MUST_DO A6
[ ] Cannibalization: primary keyword / H1 kisi live page se overlap nahi (routes.ts)     Gov §3
[ ] Sources pehle: har constant/default ka free https:// source khola, date likhi;
    kam se kam 2 primary sources (manufacturer / code / government)                     MUST_DO A5, Gov §3
[ ] Jis number ka source nahi mila → khaali user input; "typical" mat likho              NEVER B3
```

## 2. Har tool page me kya hona chahiye

| Cheez | Rule | ID |
|---|---|---|
| Tool sabse upar | Mobile par above the fold kaam kare. Login / popup nahi | MUST_DO B1 |
| Intro | 1–3 sentences: kya karta hai, kiske liye | B2 |
| How we calculate | Formula + har default + uska source link + "checked <date>". Jo value badalti hai wo editable | B3 |
| Worked example | Asli tool output se match; unit test ke saath | B4 |
| Limits / safety note | Paisa, structure, electrical, health ho to: tool kya nahi karta, kab professional se poochhein | B5 |
| FAQ | **0–4** (Website 2.0 guard). Sirf asli sawaal (GSC queries / People also ask) jo page par pehle se answer na ho. FAQPage JSON-LD = visible Q&A, 1:1 | B6, G1, G2, Gov §6 |
| Length | **≤ 1,200 words prose, koi minimum nahi.** Google ka koi preferred word count nahi | NEVER A3, Gov §6 |
| Filler nahi | "Benefits", "Why use our tool", "BLUF", generic tips wale headings nahi (guard h2/h3 check karta hai) | B7, Gov §4, §6 |
| Structure | Page ki zaroorat ke hisaab se. Sirf tool zone aur footer fixed; baaki sections optional aur reorder | NEVER A8, 05_CLAUDE_REVIEW #13 |
| Who made it | Sach likho: tool AI coding tools ki madad se bana, owner ne kya check kiya. Editorial policy ka link | B8, NEVER B1, B2 |
| Dates | Published + Last updated. "Updated" sirf significant change par, change note ke saath | B9, NEVER B4 |
| Title / meta | Imaandaar; poora title (brand ke saath) ≈ ≤ 60 chars. "Best", "#1", "Free!!!" nahi. AI-likha meta bhi human review | B10 |
| Related tools | 2–5 contextual links, descriptive anchor | B11 |
| Page weight | Built HTML **≤ 150 KB** | B12, Gov §6 |
| Feedback | "Spotted a wrong number" box, aur aaye feedback par kaam | B13 |
| Schema | WebApplication / SoftwareApplication; FAQPage sirf visible ho to; **AggregateRating / Review kabhi nahi**; HowTo / SearchAction nahi (Google ne ye rich results band kar diye) | C5, G3, 05_CLAUDE_REVIEW #9 |
| Banned claims | "#1", "most accurate", "100% accurate", "trusted by", "guaranteed accurate", "expert-approved" | G7, NEVER B6, B7 |

## 3. Prices aur numbers

- Saare supplier / material prices **khaali user input** se shuru hote hain. Koi city ya national average code me nahi (AGENTS.md, NEVER B3, Gov §4).
- "Cost" wale keywords (jaise per-yard price) ka jawab: user apna local quote daale → tool total nikale. Text me price range sirf tab, jab free aur dated public source khola ho. Input phir bhi khaali rahe.
- "typical", "average" ya "most people" ke saath koi number ho to usi section me source link (G8).
- Har constant `src/data/sources.ts` me: https URL + `checkedDate` (YYYY-MM-DD). Source nahi mila → editable input + `docs/REVIEW_LOG.md` me entry.
- Remodel / service cost guides (bathroom remodel, roof replacement, lawn mowing, fence cost per foot) **kabhi nahi** (Gov §4). Poori list `04_DO_NOT_BUILD.md` me.

## 4. Cadence (sab files ki sabse sakht limit)

| Kab | Limit | Kahan se |
|---|---|---|
| Launch day | 19 URLs ek saath (site ke pehle pages; cadence launch ke baad gini jaati hai) | 05_CLAUDE_REVIEW "Build order" #6 |
| Week 1–2 | **0 naye pages** (indexing freeze) | Gov §2 Phase 1 |
| Batch 2 unlock | GSC me indexed ≥ 15/19 | Gov §2 Phase 1 |
| Week 3 se | Max **2 naye indexable pages per week**, alag-alag din, ≥ 48 ghante gap | MUST_DO A4, Gov §2, G5 |
| Week 9–10 aur week 20 | Review pause — 0 naye pages | final plan (`03_ROADMAP_BATCH2_TO_BATCH4.md`) |
| Week 21+ | Indexed ≥ 80% aur impressions badh rahe → max 3 per 7 din; warna 2 hi | G5 |
| Info pages | Max 1 per week (week ke 2 slots me se), Batch 3 se | final plan |
| Naya topic category | Max 1 per quarter (jaise MEP = electrical/plumbing/HVAC, ya workshop). Construction ke andar `/tools/` ke groups naya category nahi | MUST_DO A4, NEVER A6 |
| Category hub page | Sirf jab us group me ≥ 5 live tools hon. Hub bhi naya page hai — ek slot lega | Gov §2, `02_SITE_MAP_AND_19_LAUNCH_PAGES.md` |

Core update rollout ke dauraan site-wide structural change nahi (noindex batch, URL change, delete). Faisle rollout khatam hone ke 1 hafte baad, data dekh kar (NEVER E4, E5).

## 5. Kabhi nahi (short list)

| Area | Rule | ID |
|---|---|---|
| Scale | Ek saath bahut pages; AI se bina human review ke pages. Har page owner padhe → REVIEW_LOG | NEVER A1, A2, MUST_DO C9 |
| Content | Word count ke liye filler; 4 se zyada FAQ; "me too" tool; har page par same heading list; ek raat me poori site AI se rewrite | A3, A4, A5, A8, A9 |
| Focus | Non-construction tools is site par nahi (`04_DO_NOT_BUILD.md`) | A6, Gov §4 |
| Variants | "tons of gravel to yards", "concrete calculator for patio" jaise alag URLs — sab inputs / presets me | A7 |
| Trust | Fake author / credentials; AI use chhupana; bina source "typical" numbers; bina content change date badhana; invisible ya galat schema; rating / review schema; "#1" / "trusted by"; accuracy guarantee | B1–B7 |
| Technical | Googlebot block (Cloudflare Bot Fight Mode / AI-training toggle); permanent move par 302/307 (sirf 301); noindex / canonical / robots / redirect change bina CHANGELOG; heavy pages; cloaking; aggressive ads | C1–C6 |
| Links | Links khareedna / bechna / exchange; directory, bookmark, paste, link-in-bio links; apni sites ko aapas me link; widget / badge keyword links; guest-post link campaigns; automated links | D1–D6 |
| Domain | kkctools.com se link, redirect ya content copy; drop se bhaagne ke liye naya domain; expired domain | E1–E3, Gov §1 |
| Panic | Ghabra kar pages delete; "Request indexing" spam | E5, E6 |

## 6. Ads (AdSense)

- Launch par **0 ads** (`ADS_ENABLED = false`). Tab tak band jab tak 4–6+ hafte steady indexing (≥ 80%), clean Core Web Vitals aur asli impressions / clicks na hon (Gov §5).
- Uske baad bhi: tool area (inputs ↔ result) ke andar kabhi nahi, H1 ke upar kabhi nahi, max 2 units, sticky / anchor / interstitial nahi (Gov §5, NEVER C6).

## 7. Info pages (guides) — hamara rule

- Sirf **data-led** guide jo hamare kisi tool se jude: comparison table, sourced numbers, tool ka link. Example: cement vs concrete, asphalt millings, concrete vs asphalt driveway.
- DIY how-to / cleaning / repair guides nahi. Unme first-hand experience chahiye, aur AI se likhe to scaled-content risk hai (`04_DO_NOT_BUILD.md` → HOWTO).
- Max 1 per week, Batch 3 se. Same limits: ≤ 1,200 words, ≤ 4 FAQ, har number ka source.

## 8. Safety / YMYL

- Structure (rebar, rafters, deck, retaining wall), electrical (wire gauge) aur code wali cheezon par saaf limits note: "ye estimate hai; size / spacing engineer ya local code se confirm karo" (MUST_DO B5).
- Stairs (code liability) → HOLD. Trusses, joist spans, roof / block load → nahi banana.
- Insurance, tax, financing, health → nahi.

## 9. Publish aur edit

- **Naya page:** `09_PUBLISH_GATE_CHECKLIST.md` §2 copy karke tick karo. `npm run verify` pass; REVIEW_LOG entry (owner ne poora page padha, numbers check kiye); CHANGELOG entry; deploy ke baad GSC → URL Inspection → "Test live URL".
- **Purana page edit:** §3 checklist. Significant change (content, formula, defaults, sources, schema, links) → `updated` = aaj + change note. CSS / UI / refactor / typo → date mat chhuo.
- **Har hafte:** GSC check (`seo-safety-kkctools/07_MONITORING_AND_RESPONSE.md`, MUST_DO C10).
