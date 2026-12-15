// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = process.env.SITE_URL ?? 'https://tomasriat.github.io';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-AR', en: 'en-US' } },
      filter: (page) => !page.includes('/demos/'),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  image: { responsiveStyles: true },
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
