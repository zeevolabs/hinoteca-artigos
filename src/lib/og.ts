import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

// Imagem de pré-visualização (Open Graph) gerada no build — WhatsApp, Telegram,
// Slack etc. Mesma marca do app: fundo teal, barra dourada do logo, Young Serif
// só no nome. Artigos segue o sistema editorial: título em Young Serif.
const W = 1200;
const H = 630;
const TEAL = '#1E4A4E';
const PARCHMENT = '#FBF8F1';
const OCHRE = '#C89B3C';

const font = (pkg: string, file: string) =>
  readFileSync(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

const fonts = [
  { name: 'Young Serif', data: font('young-serif', 'young-serif-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];

const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public/icon-512.png')).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { ...extra, style: { display: 'flex', ...style }, children },
});

export type OgCard = {
  section: string;
  domain: string;
  title: string;
  kicker?: string;
  subtitle?: string;
  search?: string;
};

// Título menor quando é longo, para caber em 3 linhas sem cortar.
const titleSize = (t: string) => (t.length <= 28 ? 84 : t.length <= 48 ? 72 : t.length <= 76 ? 60 : 50);

export async function ogPng(card: OgCard): Promise<Buffer> {
  const soft = 'rgba(251,248,241,0.72)';

  const brand = h('div', { alignItems: 'center', gap: 20 }, [
    h('img', { borderRadius: 18 }, undefined, { src: logo, width: 76, height: 76 }),
    h('div', { fontFamily: 'Young Serif', fontSize: 46, color: PARCHMENT }, 'Hinoteca'),
    h('div', { width: 2, height: 40, background: 'rgba(251,248,241,0.35)' }, undefined),
    h('div', { fontSize: 30, color: soft }, card.section),
  ]);

  const body = h('div', { flexDirection: 'column', gap: 24, marginTop: 92 }, [
    h('div', { width: 110, height: 7, background: OCHRE, borderRadius: 4 }, undefined),
    card.kicker && h('div', { fontSize: 28, fontWeight: 600, color: OCHRE, letterSpacing: 2, textTransform: 'uppercase' }, card.kicker),
    h(
      'div',
      { fontFamily: 'Young Serif', fontWeight: 400, fontSize: titleSize(card.title), lineHeight: 1.12, color: PARCHMENT, lineClamp: 3 },
      card.title,
    ),
    card.subtitle && h('div', { fontSize: 34, lineHeight: 1.35, color: soft, maxWidth: 900, lineClamp: 2 }, card.subtitle),
    card.search &&
      h('div', { alignItems: 'center', gap: 20, background: PARCHMENT, borderRadius: 24, height: 96, padding: '0 36px', width: 820, marginTop: 8 }, [
        h(
          'svg',
          {},
          [
            { type: 'circle', props: { cx: 11, cy: 11, r: 8 } },
            { type: 'path', props: { d: 'm21 21-4.3-4.3' } },
          ],
          { width: 44, height: 44, viewBox: '0 0 24 24', fill: 'none', stroke: TEAL, strokeWidth: 2, strokeLinecap: 'round' },
        ),
        h('div', { fontSize: 34, color: '#646b78' }, card.search),
      ]),
  ].filter(Boolean));

  const footer = h('div', { position: 'absolute', left: 80, bottom: 64, fontSize: 28, color: soft }, card.domain);

  const root = h(
    'div',
    { boxSizing: 'border-box', width: W, height: H, flexDirection: 'column', padding: '64px 80px', background: TEAL, fontFamily: 'Inter' },
    [brand, body, footer],
  );

  const svg = await satori(root as never, { width: W, height: H, fonts });
  return new Resvg(svg).render().asPng();
}
