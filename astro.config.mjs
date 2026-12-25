// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://firhanram.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
