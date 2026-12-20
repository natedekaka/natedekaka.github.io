// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import youtubeEmbed from './src/plugins/youtube-embed.mjs';

// User site: https://natedekaka.github.io/
export default defineConfig({
  site: 'https://natedekaka.github.io',
  markdown: {
    processor: satteri({ hastPlugins: [youtubeEmbed] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
