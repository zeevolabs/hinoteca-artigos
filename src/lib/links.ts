// Endereço do artigo = nome do arquivo. Padrão: minúsculas, números e hífens, sem acento, sem underline.
// É permanente (o GitHub Pages não faz redirecionamento): escolha com cuidado antes de publicar.
export const SLUG_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Reservados: viram rota do site (ex.: /og/home.png, /rss.xml, 404.html) e colidiriam com o post.
export const SLUG_RESERVADOS = ['home', 'og', 'rss', '404', 'index', 'sitemap', 'robots'];
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Link para o app com UTM: é como se mede, no Mixpanel do app, o que os artigos trazem.
export function appUrl(url: string, campaign: string, content: string): string {
  const u = new URL(url);
  u.searchParams.set('utm_source', 'artigos');
  u.searchParams.set('utm_medium', 'post');
  u.searchParams.set('utm_campaign', campaign);
  u.searchParams.set('utm_content', content);
  return u.href;
}
