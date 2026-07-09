// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // URL di produzione: usato per canonical, Open Graph e sitemap.
  site: 'https://acquaviva.example',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()]
  }
});
