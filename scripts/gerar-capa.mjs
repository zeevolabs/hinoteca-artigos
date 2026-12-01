#!/usr/bin/env node
/**
 * Gera a capa 1200x630 de um artigo a partir do próprio artigo — sem arquivo de imagem de entrada.
 * Azulejo central com o ícone do assunto (traço da marca sobre pergaminho), marca-página ocre e
 * páginas empilhadas dos dois lados, sobre o teal da marca. Sem texto: o título é HTML na página.
 * Tudo no quadrado central de 630x630 (o recorte do WhatsApp na miniatura pequena); a mesma imagem
 * serve ao topo do post (celular, tablet, desktop) e ao compartilhamento.
 *
 * Uso:  npm run capa -- <slug> [--forcar] [--captura=<tela.png>]
 *   - ícone: campo `coverIcon` do post, ou o que as tags indicam (src/lib/cover-icons.mjs)
 *   - escreve `cover` e `coverAlt` no frontmatter do post, se ainda não existirem
 *   - --captura (opcional): em vez do azulejo, mostra uma captura de tela do app num celular
 * Saída: src/assets/capas/<slug>.png
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { ICONS, pickIconWithSource } from '../src/lib/cover-icons.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const forcar = args.includes('--forcar');
const captura = args.find((a) => a.startsWith('--captura='))?.slice('--captura='.length);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Uso: npm run capa -- <slug> [--forcar] [--captura=<tela.png>]');
  process.exit(2);
}

const postFile = join(ROOT, 'src/content/blog', `${slug}.md`);
if (!existsSync(postFile)) { console.error(`Não existe ${postFile}`); process.exit(2); }
const raw = readFileSync(postFile, 'utf8');
const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
if (!fmMatch) { console.error('Frontmatter ausente.'); process.exit(2); }
const fm = fmMatch[1];
const field = (k) => fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1]?.trim();
const tags = [...(fm.match(/^tags:\s*\[(.*)\]/m)?.[1] ?? '').matchAll(/"([^"]+)"|'([^']+)'/g)].map((m) => m[1] ?? m[2]);

const out = join(ROOT, 'src/assets/capas', `${slug}.png`);
if (existsSync(out) && !forcar) {
  console.error(`Já existe ${out}. Use --forcar para refazer.`);
  process.exit(1);
}

const W = 1200, H = 630;
const TEAL = '#1E4A4E', SOFT = '#2D6B6F', PARCHMENT = '#FBF8F1', OCHRE = '#C89B3C';
const dataUri = (buf, mime = 'image/png') => `data:${mime};base64,${buf.toString('base64')}`;
const h = (type, style, children, extra = {}) => ({ type, props: { ...extra, style: { display: 'flex', ...style }, children } });
const page = (left, top, rot, op) =>
  h('div', { position: 'absolute', left, top, width: 150, height: 200, borderRadius: 12, background: SOFT, opacity: op, transform: `rotate(${rot}deg)` });

// Centro da composição: azulejo com ícone, ou celular com captura de tela.
let center, iconKey, iconSource, alt;
if (captura) {
  const SW = 270, SH = 560, BZ = 12;
  const shot = await sharp(readFileSync(captura)).resize(SW * 2, SH * 2, { fit: 'cover', position: 'top' }).png().toBuffer();
  center = h('div', { position: 'absolute', left: (W - SW - 2 * BZ) / 2, top: (H - SH - 2 * BZ) / 2, width: SW + 2 * BZ, height: SH + 2 * BZ, borderRadius: 46, background: '#0f172a', padding: BZ, boxSizing: 'border-box' },
    h('img', { borderRadius: 34 }, undefined, { src: dataUri(shot), width: SW, height: SH }));
  alt = 'Tela do app Hinoteca no celular, na identidade visual da Hinoteca';
} else {
  ({ key: iconKey, source: iconSource } = pickIconWithSource(tags, field('coverIcon')));
  const icon = ICONS[iconKey];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="${TEAL}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icon.paths}</svg>`;
  const T = 300; // lado do azulejo
  center = h('div', { position: 'absolute', left: (W - T) / 2, top: (H - T) / 2, width: T, height: T },
    [
      h('div', { width: T, height: T, borderRadius: 64, background: PARCHMENT, alignItems: 'center', justifyContent: 'center' },
        h('img', {}, undefined, { src: dataUri(Buffer.from(svg), 'image/svg+xml'), width: 180, height: 180 })),
      // Marca-página ocre, como na capa da home dos Artigos.
      h('div', { position: 'absolute', right: 52, top: -6, width: 34, height: 78, background: OCHRE, borderRadius: 3 }),
    ]);
  alt = `Ilustração com ${icon.alt}, na identidade visual da Hinoteca`;
}

const logo = readFileSync(join(ROOT, 'public/icon-512.png'));
const font = readFileSync(join(ROOT, 'node_modules/@fontsource/inter/files/inter-latin-400-normal.woff'));
const root = h('div', { position: 'relative', width: W, height: H, background: TEAL, boxSizing: 'border-box' }, [
  page(130, 250, -8, 0.35), page(195, 272, -4, 0.6),
  page(925, 272, 4, 0.6), page(985, 250, 8, 0.35),
  h('img', { position: 'absolute', left: 80, top: 64, width: 56, height: 56, borderRadius: 14 }, undefined, { src: dataUri(logo), width: 56, height: 56 }),
  h('div', { position: 'absolute', left: 80, bottom: 70, width: 110, height: 7, borderRadius: 4, background: OCHRE }),
  center,
]);

const svg = await satori(root, { width: W, height: H, fonts: [{ name: 'Inter', data: font, weight: 400, style: 'normal' }] });
const png = new Resvg(svg).render().asPng();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);

// Liga a capa ao post: escreve o que falta e, ao refazer, atualiza o alt gerado antes (alt escrito à mão fica).
let novo = raw;
const add = [];
if (!/^cover:/m.test(fm)) add.push(`cover: ../../assets/capas/${slug}.png`);
if (!/^coverAlt:/m.test(fm)) add.push(`coverAlt: "${alt}"`);
else if (/^coverAlt:\s*"(Ilustração com|Tela do app Hinoteca)/m.test(fm)) novo = novo.replace(/^coverAlt:.*$/m, `coverAlt: "${alt}"`);
// Os campos entram logo depois de pubDate (junto dos campos simples, antes de blocos como `cta:`).
if (add.length) novo = novo.replace(/^pubDate:.*$/m, (l) => `${l}\n${add.join('\n')}`);
if (novo !== raw) writeFileSync(postFile, novo);
console.log(`✓ ${out}\n  1200x630, ${(png.length / 1024).toFixed(0)} KB${iconKey ? `, ícone: ${iconKey} (${iconSource})` : ', com captura de tela'}${add.length ? `\n  frontmatter: + ${add.map((a) => a.split(':')[0]).join(', ')}` : ''}`);
