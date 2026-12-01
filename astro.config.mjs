import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Subdomínio dedicado dos artigos (GitHub Pages + CNAME em public/CNAME).
export default defineConfig({
  site: 'https://artigos.hinoteca.com.br',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
