// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Isi domain lewat env saat build: SITE_URL=https://domain-anda.com npm run build
// Tanpa SITE_URL, canonical & sitemap tidak dibuat (agar tidak menunjuk domain yang salah).
const site = process.env.SITE_URL?.replace(/\/+$/, '') || undefined;

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: site ? [sitemap()] : [],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
