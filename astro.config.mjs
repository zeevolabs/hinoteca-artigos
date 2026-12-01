import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Subdomínio dedicado do blog (GitHub Pages + CNAME em public/CNAME).
export default defineConfig({
  site: 'https://blog.hinoteca.com.br',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
