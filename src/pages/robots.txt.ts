import type { APIRoute } from 'astro';
import { SITE_URL } from '@/config/site.ts';

// Generated from SITE_URL so the Sitemap line always matches the configured domain.
export const GET: APIRoute = () => {
  const sitemapUrl = `${SITE_URL.replace(/\/+$/, '')}/sitemap.xml`;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
