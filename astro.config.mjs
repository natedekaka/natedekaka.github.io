// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Site is a GitHub Pages *project* site:
// https://natedekaka.github.io/informatika.github.io/
export default defineConfig({
  site: 'https://natedekaka.github.io',
  base: '/informatika.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
