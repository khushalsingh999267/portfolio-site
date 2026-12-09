// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://khushalsingh999267.github.io/portfolio-site/
export default defineConfig({
  site: 'https://khushalsingh999267.github.io',
  base: '/portfolio-site',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
