import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ogPng } from '../../lib/og';

const DOMAIN = 'artigos.hinoteca.com.br';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return [
    { params: { slug: 'home' }, props: { card: { title: 'Artigos da Hinoteca', subtitle: 'Dicas para usar melhor o app.' } } },
    ...posts.map((p) => ({
      params: { slug: p.id },
      props: { card: { title: p.data.title, kicker: p.data.pubDate.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) } },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogPng({ section: 'Artigos', domain: DOMAIN, ...props.card });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
