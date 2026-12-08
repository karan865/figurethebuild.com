# Publish Gate Checklist (Website 2.0)

> Before publishing any new route, changing formulas/sources, or deploying SEO-affecting code, verify every checkbox below and record evidence in `docs/REVIEW_LOG.md` and `docs/CHANGELOG.md`.

## 1. Pre-Build Tool Specification Gate (Batch 2+ / Future Tools)
- [ ] Weeks 1–2 post-launch freeze cleared (`>= 15/19` launch pages indexed in GSC).
- [ ] Cadence check: max `2–3` new indexable pages in any 7-day rolling window and max `2` per calendar day.
- [ ] Topic fits strict construction, earthwork, masonry, framing, or approved shop niche (`04_POST_LAUNCH_ROADMAP_AND_GOVERNANCE.md`).
- [ ] Live incognito US Google SERP check recorded in `docs/serp-checks/<slug>.md`.
- [ ] Value gap documented against Top 3 live competitors (unit conversion, multi-section support, missing parameters, live diagram).
- [ ] Zero cannibalization with existing routes in `src/data/routes.ts` (variants use tabs/inputs, never near-duplicate URLs).

## 2. Pre-Publish Page Gate
- [ ] Tool works above the fold on mobile (`390px`) with zero login, modal, or overlay ad.
- [ ] Intro is 1–3 clear sentences; total main prose `<= 1,200` words (no padding).
- [ ] Section headings fit this specific tool (zero `Benefits`, `BLUF`, `Why Use`, generic `Tips` headings).
- [ ] Every formula constant cites an opened `https://` reference in `src/data/sources.ts` (`checkedDate` logged); unsourced constants/prices stay editable or empty optional user inputs.
- [ ] Worked example in prose matches the exact pure TS engine output verified by a Vitest unit test.
- [ ] Structural/safety/code limits notice present where relevant.
- [ ] Visible `<details>` FAQs are `0–4` concise questions (`’` curly apostrophes) and match `FAQPage` JSON-LD 1:1.
- [ ] Attribution matches `SOURCE_VERIFICATION_MODE` truthfully and links to `/editorial-policy/`.
- [ ] Owner reviewed complete rendered page and signed `docs/REVIEW_LOG.md`.

## 3. Pre-Deploy Technical & Release Gate
- [ ] `SEO-Docs/kkctools-website-2.0/PENDING_TASKS.md` items complete (`BRAND_NAME`, `SITE_URL`, `OWNER_EMAIL`, live SERP check, `REVIEW_LOG.md`).
- [ ] `npm run verify:release` passes with `0` errors (`astro check`, `tsc --noEmit`, `eslint`, `vitest`, `check:no-network`, `astro build`, `seo:audit`, `seo:guard --release`).
- [ ] `dist/sitemap.xml` lists only canonical indexable trailing-slash URLs (`lastmod === route.updated`).
- [ ] Cloudflare custom domain 301 trailing-slash and `/index.html` redirect rules verified via `curl -I` (never `307`).
- [ ] Cloudflare Bot Fight Mode / AI Crawl Control verified not to block Googlebot (`GSC -> URL Inspection -> Test Live URL`).
