import type { APIRoute } from 'astro';
import { canonicalUrl } from '@/config/site.ts';
import { getIndexableRoutes } from '@/data/routes.ts';

export const GET: APIRoute = () => {
  const routes = getIndexableRoutes();
  const urlsXml = routes
    .map(
      (route) =>
        `  <url>\n    <loc>${canonicalUrl(route.path)}</loc>\n    <lastmod>${route.updated}</lastmod>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
