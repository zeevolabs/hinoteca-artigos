import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod do sitemap lido do frontmatter dos posts — vale para posts futuros sem manutenção.
const dir = new URL('./src/content/blog/', import.meta.url);
const field = (file, key) =>
  readFileSync(new URL(file, dir), 'utf8').match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1]?.trim();
const posts = readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.replace(/\.md$/, ''), draft: field(f, 'draft') === 'true', date: field(f, 'updatedDate') ?? field(f, 'pubDate') }))
  .filter((p) => !p.draft);
const latest = posts.map((p) => p.date).filter(Boolean).sort().at(-1);

// Subdomínio dedicado dos artigos (GitHub Pages + CNAME em public/CNAME).
export default defineConfig({
  site: 'https://artigos.hinoteca.com.br',
  integrations: [
    sitemap({
      serialize: (item) => {
        const m = item.url.match(/^https:\/\/artigos\.hinoteca\.com\.br\/([^/]+)\/$/);
        const date = posts.find((p) => p.id === m?.[1])?.date ?? latest;
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
