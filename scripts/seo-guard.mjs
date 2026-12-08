import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import {
  BRAND_NAME,
  FOUNDER,
  LAUNCH_DATE,
  OWNER_EMAIL,
  SITE_URL,
  hasPendingPlaceholders,
} from '../src/config/site.ts';
import { ROUTES, getIndexableRoutes } from '../src/data/routes.ts';
import { SOURCES } from '../src/data/sources.ts';

const isReleaseMode = process.argv.includes('--release');
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SRC_DIR = path.resolve(process.cwd(), 'src');

const errors = [];
const warnings = [];
const notices = [];

const BANNED_PHRASES = [
  { label: '#1', regex: /(?<![a-z0-9])#1(?![0-9])/i },
  { label: 'most accurate', regex: /\bmost accurate\b/i },
  { label: '100% accurate', regex: /\b100%\s*accurate\b/i },
  { label: 'trusted by', regex: /\btrusted by\b/i },
  { label: 'guaranteed accurate', regex: /\bguaranteed accurate\b/i },
  { label: 'expert-approved', regex: /\bexpert[- ]approved\b/i },
];

const BANNED_HEADING_REGEX = /\b(benefits|bluf|bottom line up front|why use)\b/i;

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'were',
  'your', 'you', 'can', 'use', 'used', 'using', 'into', 'when', 'than', 'then',
  'per', 'each', 'all', 'any', 'not', 'but', 'have', 'has', 'had', 'will',
  'one', 'two', 'more', 'most', 'only', 'also', 'such', 'how', 'what', 'why',
  'which', 'where', 'before', 'after', 'over', 'under', 'both', 'about',
]);

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function tokenizeProse(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function jaccardSimilarity(tokensA, tokensB) {
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function routeToHtmlPath(routePath) {
  if (routePath === '/') return path.join(DIST_DIR, 'index.html');
  if (routePath === '/404.html') return path.join(DIST_DIR, '404.html');
  return path.join(DIST_DIR, routePath.replace(/^\/|\/$/g, ''), 'index.html');
}

function extractMainProse($, excludeZoneFChrome = false) {
  const clone = $('main').clone();
  clone.find('[data-calc-workspace], svg, script, style, [data-tool-breadcrumbs]').remove();
  if (excludeZoneFChrome) {
    clone.find('.trust-footer, .related-tools-block, .sources-box').remove();
  }
  return normalizeText(clone.text());
}

function makeShingles(tokens, n = 5) {
  const out = [];
  for (let i = 0; i <= tokens.length - n; i += 1) {
    out.push(tokens.slice(i, i + n).join(' '));
  }
  return out;
}

function collectJsonLdObjects($) {
  const objects = [];
  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).html();
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed['@graph'])) {
        objects.push(...parsed['@graph']);
      } else {
        objects.push(parsed);
      }
    } catch (err) {
      errors.push(`Invalid JSON-LD block: ${String(err)}`);
    }
  });
  return objects;
}

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.has(path.extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

// 1. Validate sources.ts URLs and checkedDate
for (const [id, src] of Object.entries(SOURCES)) {
  if (!src.url.startsWith('https://')) {
    errors.push(`[Sources] Source "${id}" must use an https:// URL (got "${src.url}")`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(src.checkedDate)) {
    errors.push(`[Sources] Source "${id}" has invalid checkedDate "${src.checkedDate}"`);
  }
}

// 2. Check for any kkc / kkctools leakage in src/
for (const srcFile of walkFiles(SRC_DIR, new Set(['.ts', '.tsx', '.astro', '.css']))) {
  const content = fs.readFileSync(srcFile, 'utf8');
  if (/\bkkctools\b/i.test(content) || /\bkkc\b/i.test(content)) {
    errors.push(`[G7] Forbidden "kkc"/"kkctools" reference in ${path.relative(process.cwd(), srcFile)}`);
  }
}

// 3. G5 Cadence Gate (Launch batch <= 19 on LAUNCH_DATE; strictly throttled afterwards)
const indexableRoutes = getIndexableRoutes();
const launchDayRoutes = indexableRoutes.filter((r) => r.published <= LAUNCH_DATE);
if (launchDayRoutes.length > 19) {
  errors.push(`[G5] Initial launch batch has ${launchDayRoutes.length} indexable routes (max 19 allowed).`);
}

const postLaunchRoutes = indexableRoutes
  .filter((r) => r.published > LAUNCH_DATE)
  .sort((a, b) => a.published.localeCompare(b.published));

const perDayCounts = new Map();
for (const route of postLaunchRoutes) {
  const count = (perDayCounts.get(route.published) || 0) + 1;
  perDayCounts.set(route.published, count);
  if (count > 2) {
    errors.push(`[G5] Post-launch day ${route.published} has ${count} new routes (max 2 per calendar day).`);
  }
}

for (let i = 0; i < postLaunchRoutes.length; i += 1) {
  const startMs = Date.parse(postLaunchRoutes[i].published);
  let windowCount = 0;
  for (let j = i; j < postLaunchRoutes.length; j += 1) {
    const endMs = Date.parse(postLaunchRoutes[j].published);
    const diffDays = (endMs - startMs) / (1000 * 60 * 60 * 24);
    if (diffDays <= 6) {
      windowCount += 1;
    }
  }
  if (windowCount > 3) {
    errors.push(
      `[G5] Rolling 7-day window starting ${postLaunchRoutes[i].published} has ${windowCount} routes (max 3 allowed).`,
    );
  }
}

// 4. G4 Sitemap lastmod sync
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
const sitemapXml = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapEntries = new Map();
for (const match of sitemapXml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  sitemapEntries.set(match[1].trim(), match[2].trim());
}

const proseTokensByPath = new Map();
const toolBodyTokensByPath = new Map();
const toolFullShinglesByPath = new Map();

// 5. Inspect every built HTML route
for (const route of ROUTES) {
  const htmlFile = routeToHtmlPath(route.path);
  if (!fs.existsSync(htmlFile)) continue;

  const rawHtml = fs.readFileSync(htmlFile, 'utf8');
  const $ = cheerio.load(rawHtml);

  // G7: No TODO(owner) or kkctools anywhere in rendered HTML
  if (rawHtml.includes('TODO(owner)')) {
    errors.push(`[G7] ${route.path}: Rendered HTML contains TODO(owner)`);
  }
  if (/\bkkctools\b/i.test(rawHtml) || /\bkkc\b/i.test(rawHtml)) {
    errors.push(`[G7] ${route.path}: Rendered HTML contains "kkc"/"kkctools"`);
  }

  // G4: Sitemap & updateNote check
  if (route.indexable) {
    const base = SITE_URL.replace(/\/+$/, '');
    const fullLoc = route.path === '/' ? `${base}/` : `${base}${route.path}`;
    const sitemapLastmod = sitemapEntries.get(fullLoc);
    if (sitemapLastmod !== route.updated) {
      errors.push(`[G4] ${route.path}: sitemap lastmod "${sitemapLastmod}" !== route.updated "${route.updated}"`);
    }
    if (route.updated !== route.published && !route.updateNote.trim()) {
      errors.push(`[G4] ${route.path}: updateNote is required when updated !== published`);
    }
  }

  // G3: Zero AggregateRating, Review, HowTo, SearchAction
  const ldObjects = collectJsonLdObjects($);
  for (const obj of ldObjects) {
    const serialized = JSON.stringify(obj);
    const typeVal = Array.isArray(obj['@type']) ? obj['@type'].join(',') : String(obj['@type'] || '');
    if (
      serialized.includes('AggregateRating') ||
      /\bReview\b/.test(typeVal) ||
      /\bHowTo\b/.test(typeVal) ||
      serialized.includes('SearchAction')
    ) {
      errors.push(`[G3] ${route.path}: Disallowed schema type detected (${typeVal})`);
    }
  }

  // G10: Organization & Founder Person schema match site.ts
  if (route.indexable) {
    const org = ldObjects.find((o) => o['@type'] === 'Organization');
    const person = ldObjects.find(
      (o) => o['@type'] === 'Person' && String(o['@id'] || '').endsWith('#founder'),
    );
    if (!org || org.name !== BRAND_NAME || org.url !== `${SITE_URL.replace(/\/+$/, '')}/`) {
      errors.push(`[G10] ${route.path}: Organization JSON-LD missing or does not match site.ts`);
    }
    if (!person || person.name !== FOUNDER.name || person.jobTitle !== FOUNDER.qualification) {
      errors.push(`[G10] ${route.path}: Founder Person JSON-LD missing or does not match site.ts`);
    }
  }

  // G1 & G2: FAQ counts and 1:1 visible <-> JSON-LD match
  const faqNodes = $('[data-faq-item]');
  const visibleFaqs = [];
  faqNodes.each((_, el) => {
    const q = normalizeText($(el).find('summary').first().text());
    const a = normalizeText($(el).find('[data-faq-answer]').first().text());
    visibleFaqs.push({ q, a });
  });

  if (route.type === 'tool') {
    if (visibleFaqs.length > 5) {
      errors.push(`[G1] ${route.path}: FAQ count ${visibleFaqs.length} exceeds hard max 5`);
    } else if (visibleFaqs.length > 4) {
      warnings.push(`[G1] ${route.path}: FAQ count ${visibleFaqs.length} exceeds recommended <= 4`);
    }
  }

  const faqSchema = ldObjects.find((o) => o['@type'] === 'FAQPage');
  const schemaEntities = Array.isArray(faqSchema?.mainEntity) ? faqSchema.mainEntity : [];
  if (visibleFaqs.length !== schemaEntities.length) {
    errors.push(
      `[G2] ${route.path}: Visible FAQ count (${visibleFaqs.length}) !== FAQPage JSON-LD count (${schemaEntities.length})`,
    );
  } else {
    for (let i = 0; i < visibleFaqs.length; i += 1) {
      const sq = normalizeText(String(schemaEntities[i]?.name || ''));
      const sa = normalizeText(String(schemaEntities[i]?.acceptedAnswer?.text || ''));
      if (sq !== visibleFaqs[i].q || sa !== visibleFaqs[i].a) {
        errors.push(`[G2] ${route.path}: FAQ item #${i + 1} visible text differs from JSON-LD`);
      }
    }
  }

  // G6 & G7 & G8: Prose extraction, word count <= 1200, headings, banned phrases
  const mainProse = extractMainProse($);
  const proseWords = mainProse ? mainProse.split(/\s+/).filter(Boolean) : [];
  if (route.type === 'tool' && proseWords.length > 1200) {
    errors.push(`[G6] ${route.path}: Tool prose ${proseWords.length} words exceeds 1,200 word limit`);
  }

  const checkText = `${$('title').text()} ${$('meta[name="description"]').attr('content') || ''} ${mainProse}`;
  for (const phrase of BANNED_PHRASES) {
    if (phrase.regex.test(checkText)) {
      errors.push(`[G7] ${route.path}: Banned hype phrase "${phrase.label}" found`);
    }
  }

  $('main h2, main h3').each((_, headingEl) => {
    const hText = normalizeText($(headingEl).text());
    if (BANNED_HEADING_REGEX.test(hText)) {
      errors.push(`[G7] ${route.path}: Banned skeleton heading "${hText}"`);
    }
  });

  // G8 unsourced typical/average number check
  $('main section').each((_, secEl) => {
    const secText = normalizeText($(secEl).text());
    if (/\b(typical|typically|average|most people)\b/i.test(secText) && /\d/.test(secText)) {
      const hasLink = $(secEl).find('a[href^="https://"]').length > 0;
      if (!hasLink) {
        warnings.push(
          `[G8] ${route.path}: Section uses typical/average + number without an external source link`,
        );
      }
    }
  });

  // G11: Visible updated date matches route.updated
  const updatedTimeEl = $('[data-route-updated]').first();
  if (updatedTimeEl.length > 0) {
    const dt = (updatedTimeEl.attr('datetime') || updatedTimeEl.text()).trim();
    if (dt !== route.updated) {
      errors.push(`[G11] ${route.path}: Visible updated date "${dt}" !== route.updated "${route.updated}"`);
    }
  }

  if (route.indexable) {
    const fullTokens = tokenizeProse(mainProse);
    proseTokensByPath.set(route.path, fullTokens);
    if (route.type === 'tool') {
      const bodyProse = extractMainProse($, true);
      toolBodyTokensByPath.set(route.path, tokenizeProse(bodyProse));
      toolFullShinglesByPath.set(route.path, makeShingles(fullTokens, 5));
    }
  }
}

// 6. G8 Jaccard Overlap checks
const homeTokens = proseTokensByPath.get('/') || [];
const toolsDirTokens = proseTokensByPath.get('/tools/') || [];
if (homeTokens.length > 0 && toolsDirTokens.length > 0) {
  const homeDirJaccard = jaccardSimilarity(homeTokens, toolsDirTokens);
  if (homeDirJaccard >= 0.25) {
    errors.push(`[G8] / vs /tools/ Jaccard word overlap is ${homeDirJaccard.toFixed(3)} (must be < 0.25)`);
  } else {
    notices.push(`Jaccard (/ vs /tools/): ${homeDirJaccard.toFixed(3)} (< 0.25 PASS)`);
  }
}

const toolPaths = ROUTES.filter((r) => r.type === 'tool').map((r) => r.path);
let maxToolJaccard = 0;
let maxToolPair = '';
let maxShingleJaccard = 0;
let maxShinglePair = '';
for (let i = 0; i < toolPaths.length; i += 1) {
  for (let j = i + 1; j < toolPaths.length; j += 1) {
    const tA = toolBodyTokensByPath.get(toolPaths[i]) || [];
    const tB = toolBodyTokensByPath.get(toolPaths[j]) || [];
    if (tA.length > 0 && tB.length > 0) {
      const score = jaccardSimilarity(tA, tB);
      if (score > maxToolJaccard) {
        maxToolJaccard = score;
        maxToolPair = `${toolPaths[i]} vs ${toolPaths[j]}`;
      }
      if (score >= 0.30) {
        errors.push(
          `[G8] Tool body overlap ${toolPaths[i]} vs ${toolPaths[j]} is ${score.toFixed(3)} (must be < 0.30)`,
        );
      }
    }

    const sA = toolFullShinglesByPath.get(toolPaths[i]) || [];
    const sB = toolFullShinglesByPath.get(toolPaths[j]) || [];
    if (sA.length > 0 && sB.length > 0) {
      const sScore = jaccardSimilarity(sA, sB);
      if (sScore > maxShingleJaccard) {
        maxShingleJaccard = sScore;
        maxShinglePair = `${toolPaths[i]} vs ${toolPaths[j]}`;
      }
      if (sScore >= 0.25) {
        errors.push(
          `[G8] Tool 5-shingle overlap ${toolPaths[i]} vs ${toolPaths[j]} is ${sScore.toFixed(3)} (must be < 0.25)`,
        );
      }
    }
  }
}
if (maxToolPair) {
  notices.push(
    `Max cross-tool body word Jaccard (${maxToolPair}): ${maxToolJaccard.toFixed(3)} (< 0.30 ${maxToolJaccard < 0.30 ? 'PASS' : 'FAIL'})`,
  );
}
if (maxShinglePair) {
  notices.push(
    `Max cross-tool 5-shingle Jaccard (${maxShinglePair}): ${maxShingleJaccard.toFixed(3)} (< 0.25 ${maxShingleJaccard < 0.25 ? 'PASS' : 'FAIL'})`,
  );
}

// 7. G9 Placeholder / Release Blockers
const robotsDist = fs.existsSync(path.join(DIST_DIR, 'robots.txt'))
  ? fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8')
  : '';
const hasInvalidPlaceholder =
  hasPendingPlaceholders() || robotsDist.includes('.invalid') || OWNER_EMAIL.includes('.invalid');

if (hasInvalidPlaceholder) {
  const msg = `[G9] Placeholder SITE_URL/OWNER_EMAIL (.invalid) active — configure real domain & email in src/config/site.ts before deploy (robots.txt and sitemap.xml are generated from SITE_URL).`;
  if (isReleaseMode) {
    errors.push(msg);
  } else {
    notices.push(`PRE-DEPLOY BLOCKER: ${msg}`);
  }
}

if (isReleaseMode) {
  const reviewLogPath = path.resolve(process.cwd(), 'docs/REVIEW_LOG.md');
  if (!fs.existsSync(reviewLogPath)) {
    errors.push('[G9] docs/REVIEW_LOG.md is missing');
  } else {
    const reviewLog = fs.readFileSync(reviewLogPath, 'utf8');
    if (reviewLog.includes('[ ] Pending')) {
      errors.push('[G9] docs/REVIEW_LOG.md still contains unsigned [ ] Pending owner reviews.');
    }
  }
}

for (const n of notices) {
  console.log(`INFO:  ${n}`);
}
for (const w of warnings) {
  console.warn(`WARN:  ${w}`);
}

if (errors.length > 0) {
  console.error(`\nseo:guard FAILED with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  ERROR: ${e}`);
  }
  process.exit(1);
}

console.log(`seo:guard PASSED (${isReleaseMode ? 'RELEASE MODE' : 'DEV MODE'}).`);
