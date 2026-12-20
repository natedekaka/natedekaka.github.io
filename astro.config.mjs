// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// User site: https://natedekaka.github.io/
export default defineConfig({
  site: 'https://natedekaka.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
