# AGENTS.md — Website 2.0 (Static Astro + Preact Construction Calculators)

## Workspace Rules
- **Authoritative Spec:** `SEO-Docs/kkctools-website-2.0/05_CLAUDE_REVIEW.md` overrides earlier notes in `00`–`04` if anything conflicts.
- **Safety Policies:** `SEO-Docs/seo-safety-kkctools/01_NEVER_DO.md`, `02_MUST_DO.md`, and `09_PUBLISH_GATE_CHECKLIST.md`.
- **Shell:** Always run commands in **Windows PowerShell 5.1** (use `;`, never `&&` or `||`).

## Architecture & Scope
- **Stack:** Astro (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`), `@astrojs/preact` (`preact`), strict TypeScript, plain CSS (`tokens.css`, `global.css`, scoped `<style>`, `.module.css`), and self-hosted `@fontsource-variable/*` fonts.
- **Forbidden Runtime Libraries / Network Calls:** No Tailwind, no React runtime, no remote CDN fonts/scripts, no `fetch`, `XMLHttpRequest`, `sendBeacon`, or `WebSocket` inside `src/lib/` or `src/components/islands/`.
- **Launch Scope:** Exact 19 indexable URLs (`/`, `/tools/`, 12 Batch-1 calculators, 5 trust pages) plus `/404.html` (`noindex, follow`) and `/sitemap.xml`. Zero empty category hubs, zero `/blog/`, zero non-construction verticals, zero cross-links or references to `kkctools.com`.
- **Anti-Fabrication Rule:** All supplier/material prices initialize to `""` (empty optional user input). Every constant/formula cites an opened free `https://` reference URL in `src/data/sources.ts`; any unverified constant stays editable or empty user input and is logged in `docs/REVIEW_LOG.md`.

## Mandatory Verification Commands
- Development & CI verification:
  `npm run verify`
  Runs `astro check` -> `tsc --noEmit` -> `eslint` -> `vitest run` -> `check:no-network` -> `astro build` -> `seo:audit` -> `seo:guard`.
- Pre-deploy production release gate:
  `npm run verify:release`
  Additionally blocks deployment if `.invalid` placeholder `SITE_URL` / `OWNER_EMAIL` remain or required release checks are incomplete.
