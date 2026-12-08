import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import { SITE_URL } from '../src/config/site.ts';
import { ROUTES, getIndexableRoutes } from '../src/data/routes.ts';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const MAX_HTML_BYTES = 150 * 1024;
const MAX_TITLE_LEN = 65;

const errors = [];
const warnings = [];

function routeToHtmlPath(routePath) {
  if (routePath === '/') {
    return path.join(DIST_DIR, 'index.html');
  }
  if (routePath === '/404.html') {
    return path.join(DIST_DIR, '404.html');
  }
  const slug = routePath.replace(/^\/|\/$/g, '');
  return path.join(DIST_DIR, slug, 'index.html');
}

function expectedCanonical(routePath) {
  const base = SITE_URL.replace(/\/+$/, '');
  if (routePath === '/') return `${base}/`;
  return `${base}${routePath}`;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('seo:audit FAILED — dist/ directory does not exist. Run astro build first.');
  process.exit(1);
}

// 1. Check robots.txt
const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('Missing dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!/Sitemap:\s*https?:\/\/.+\/sitemap\.xml/i.test(robots)) {
    errors.push('dist/robots.txt is missing a valid Sitemap URL ending with /sitemap.xml');
  }
}

// 2. Check sitemap.xml
const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
const indexableRoutes = getIndexableRoutes();
if (!fs.existsSync(sitemapPath)) {
  errors.push('Missing dist/sitemap.xml');
} else {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const expectedLocs = indexableRoutes.map((r) => expectedCanonical(r.path));

  if (locs.length !== expectedLocs.length) {
    errors.push(`dist/sitemap.xml has ${locs.length} URLs; expected ${expectedLocs.length}`);
  }
  for (const loc of expectedLocs) {
    if (!locs.includes(loc)) {
      errors.push(`dist/sitemap.xml missing expected indexable URL: ${loc}`);
    }
  }
  for (const loc of locs) {
    if (loc.includes('404') || loc.includes('?')) {
      errors.push(`dist/sitemap.xml contains disallowed URL: ${loc}`);
    }
  }
}

// 3. Check 404.html
const notFoundPath = routeToHtmlPath('/404.html');
if (!fs.existsSync(notFoundPath)) {
  errors.push('Missing dist/404.html');
} else {
  const html404 = fs.readFileSync(notFoundPath, 'utf8');
  const $404 = cheerio.load(html404);
  const robots404 = ($404('meta[name="robots"]').attr('content') || '').toLowerCase();
  if (!robots404.includes('noindex')) {
    errors.push('dist/404.html must include robots noindex');
  }
  if ($404('astro-island').length > 0) {
    errors.push('dist/404.html must ship 0 framework JS islands');
  }
  if (Buffer.byteLength(html404, 'utf8') > MAX_HTML_BYTES) {
    errors.push(`dist/404.html exceeds 150 KB (${Buffer.byteLength(html404, 'utf8')} bytes)`);
  }
}

// 4. Audit every indexable route
for (const route of ROUTES.filter((r) => r.indexable)) {
  const htmlFile = routeToHtmlPath(route.path);
  if (!fs.existsSync(htmlFile)) {
    errors.push(`Missing built HTML for ${route.path} at ${path.relative(process.cwd(), htmlFile)}`);
    continue;
  }

  const rawHtml = fs.readFileSync(htmlFile, 'utf8');
  const bytes = Buffer.byteLength(rawHtml, 'utf8');
  if (bytes > MAX_HTML_BYTES) {
    errors.push(`${route.path}: HTML size ${(bytes / 1024).toFixed(1)} KB exceeds 150 KB limit`);
  }

  const $ = cheerio.load(rawHtml);

  const h1Count = $('h1').length;
  if (h1Count !== 1) {
    errors.push(`${route.path}: Expected exactly 1 <h1>, found ${h1Count}`);
  }

  const title = $('title').first().text().trim();
  if (!title) {
    errors.push(`${route.path}: Missing <title>`);
  } else if (title.length > MAX_TITLE_LEN) {
    errors.push(`${route.path}: <title> length ${title.length} > ${MAX_TITLE_LEN} chars ("${title}")`);
  }

  const desc = ($('meta[name="description"]').attr('content') || '').trim();
  if (!desc) {
    errors.push(`${route.path}: Missing <meta name="description">`);
  } else if (desc.length < 70 || desc.length > 165) {
    warnings.push(`${route.path}: meta description length ${desc.length} outside 70–165 chars`);
  }

  const canonical = ($('link[rel="canonical"]').attr('href') || '').trim();
  const wantCanonical = expectedCanonical(route.path);
  if (canonical !== wantCanonical) {
    errors.push(`${route.path}: canonical "${canonical}" !== expected "${wantCanonical}"`);
  }

  const robotsMeta = ($('meta[name="robots"]').attr('content') || '').toLowerCase();
  if (!robotsMeta.includes('index') || !robotsMeta.includes('follow') || robotsMeta.includes('noindex')) {
    errors.push(`${route.path}: invalid robots meta "${robotsMeta}"`);
  }

  if (route.type === 'trust' && $('astro-island').length > 0) {
    errors.push(`${route.path}: trust page must ship 0 Preact islands`);
  }
}

for (const w of warnings) {
  console.warn(`WARN:  ${w}`);
}

if (errors.length > 0) {
  console.error(`\nseo:audit FAILED with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  ERROR: ${e}`);
  }
  process.exit(1);
}

console.log(
  `seo:audit PASSED — ${indexableRoutes.length} indexable routes + /404.html verified (<= 150 KB, valid canonicals & sitemap).`,
);
