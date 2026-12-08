import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { SITE_URL } from './src/config/site.ts';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [preact()],
  compressHTML: true,
});
