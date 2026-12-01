#!/usr/bin/env node
/**
 * Confere as regras editoriais de um artigo (o build confere o esquema; isto confere a marca).
 * Uso: npm run checar [-- <slug>]      Sem slug, confere todos os posts. Sai com código 1 se houver ERRO; AVISO não falha.
 */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TAG_IDS, MAX_TAGS } from '../src/config/tags.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(ROOT, 'src/content/blog');
const only = process.argv[2];
const slugs = only ? [only] : readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
let falhou = false;
for (const slug of slugs) {
const file = join(dir, `${slug}.md`);
if (!existsSync(file)) { console.error(`Não existe ${file}`); process.exit(2); }

const raw = readFileSync(file, 'utf8');
const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
if (!m) { console.error('Frontmatter ausente.'); process.exit(2); }
const [, fm, body] = m;
const field = (k) => fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?`, 'm'))?.[1]?.trim();
const title = field('title') ?? '';
const description = field('description') ?? '';
const text = body.replace(/<!--[\s\S]*?-->/g, '');

const erros = [], avisos = [];

// Slugs reservados viram rota do site (ex.: /og/home.png) e colidiriam com o post.
if (['home', 'og', 'rss', '404', 'index', 'sitemap', 'robots'].includes(slug)) erros.push(`endereço reservado "${slug}": colide com uma rota do site`);

// Endereço (nome do arquivo): permanente, pois o GitHub Pages não faz redirecionamento.
const slugify = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) erros.push(`endereço "${slug}" fora do padrão (minúsculas, números e hífens; sem acento nem underline). Sugestão: ${slugify(slug)}`);
if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
if (/(^|-)20\d\d(-|$)/.test(slug)) avisos.push('data no endereço: evite (o artigo parece velho depois de atualizado e o endereço não muda)');
if (slug.length > 60) avisos.push(`endereço com ${slug.length} caracteres (prefira até ~60)`);
if (slug.split('-').length > 7) avisos.push(`endereço com ${slug.split('-').length} palavras (prefira 3 a 6, com o assunto principal)`);
if (slug.split('-').length < 2) avisos.push('endereço de uma palavra só: pouco descritivo');
}
const SUFIXO = ' — Artigos da Hinoteca'.length;

if (!title) erros.push('falta title');
if (title.length + SUFIXO > 60) avisos.push(`título com sufixo tem ${title.length + SUFIXO} caracteres (o Google corta perto de 60): ponha a ideia principal no começo`);
if (!description) erros.push('falta description');
if (description.length > 155) avisos.push(`description tem ${description.length} caracteres (máx. ~155)`);
if (description && title && description.toLowerCase().startsWith(title.toLowerCase().slice(0, 25))) avisos.push('description começa repetindo o título: comece pela solução');
if (!/^verifiedAt:/m.test(fm) && (/^\s*\d+\.\s/m.test(text) || /\b(toque|clique|abra|escolha|selecione)\b/i.test(text))) avisos.push('falta verifiedAt: registre a data em que os rótulos e o comportamento foram conferidos no app');
if (/^draft:\s*true/m.test(fm)) avisos.push('draft: true — o post não vai ao site');
if (/^cover:/m.test(fm) && !/^coverAlt:/m.test(fm)) erros.push('cover exige coverAlt');
if (/^cover:/m.test(fm)) {
  const cover = field('cover');
  if (cover && !existsSync(resolve(dirname(file), cover))) erros.push(`capa não encontrada: ${cover}`);
}

const PROIBIDOS = [
  [/\bem breve\b|\bnos próximos\b|\bpróximos artigos\b|roadmap|vem aí/i, 'promessa de conteúdo futuro ("em breve", roadmap)'],
  [/comunidade|\bfórum\b|\bcomentários?\b|pergunte aos irmãos/i, 'termo que promete interação ("comunidade", fórum, comentários)'],
  [/R\$\s?\d|\b\d+\s?reais\b/i, 'preço em reais (o valor muda; fale só "plano Apoiador")'],
  [/newsletter|assine nosso|toda semana|todo mês/i, 'promessa de frequência ou newsletter'],
  [/\b(o|no|do|ao|pelo)\s+Hinoteca\b/, 'marca no masculino: o correto é "a Hinoteca"'],
];
for (const [re, msg] of PROIBIDOS) if (re.test(`${title}\n${description}\n${text}`)) erros.push(msg);
if (/\b(tutorial|guia|FAQ)\b/i.test(`${title}\n${text}`)) avisos.push('prefira "como…" a "tutorial/guia/FAQ"');
if (/!\[[^\]]*\]\(https?:\/\/(images\.unsplash|.*shutterstock|.*istock)/i.test(text)) erros.push('imagem de banco de imagens');

// Passo a passo sobre o app exige screenshots (npm run tela). Lista numerada com 2+ itens = passo a passo.
const passos = (text.match(/^\s*\d+\.\s/gm) ?? []).length;
const imagens = [...text.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)[ \t]*(\n\*[^*]+\*)?/g)];
const telas = imagens.filter((m) => m[2].includes('/assets/telas/'));
const semTelas = field('semTelas');
if (passos >= 2 && !telas.length) {
  if (semTelas) avisos.push(`passo a passo sem screenshots, dispensado: "${semTelas}"`);
  else erros.push('passo a passo sem screenshots: capture o app e use `npm run tela` (ou justifique com semTelas no frontmatter)');
}
for (const [, alt, src, legenda] of imagens) {
  if (!src.includes('/assets/telas/')) { erros.push(`imagem fora de src/assets/telas/ (${src}): use \`npm run tela\` para estilizar as capturas do app`); continue; }
  if (!existsSync(resolve(dirname(file), src))) erros.push(`imagem não encontrada: ${src}`);
  if (alt.trim().length < 40) erros.push(`alt curto demais em ${src.split('/').pop()} (${alt.trim().length} caracteres): descreva o que a tela mostra e o que está destacado (mín. 40)`);
  if (alt.trim().length > 125) avisos.push(`alt longo em ${src.split('/').pop()} (${alt.trim().length} caracteres): prefira 80 a 125 e não repita o que a legenda já enumera`);
  if (!legenda) { avisos.push(`sem legenda em ${src.split('/').pop()}: ponha a legenda em itálico na linha logo abaixo da imagem (cite os números dos destaques)`); continue; }
  // Os números da legenda (entre crases, viram as bolinhas ocres) precisam bater com os destaques da imagem.
  const meta = resolve(dirname(file), src.replace(/\.png$/, '.json'));
  if (existsSync(meta)) {
    const { destaques, numerados } = JSON.parse(readFileSync(meta, 'utf8'));
    if (numerados) {
      const citados = [...legenda.matchAll(/`(\d+)`/g)].map((n) => Number(n[1]));
      const faltam = Array.from({ length: destaques }, (_, i) => i + 1).filter((n) => !citados.includes(n));
      const sobram = citados.filter((n) => n < 1 || n > destaques);
      if (faltam.length) erros.push(`legenda de ${src.split('/').pop()} não cita o(s) destaque(s) ${faltam.join(', ')}: escreva os números entre crases, ex.: \`1\` Barra de semitons`);
      if (sobram.length) erros.push(`legenda de ${src.split('/').pop()} cita destaque(s) que a imagem não tem: ${sobram.join(', ')} (a imagem tem ${destaques})`);
    }
  }
}
if (passos >= 2 && !/^resumo:/m.test(fm)) avisos.push('passo a passo sem `resumo:` no frontmatter (a ação primeiro; depois onde fica, em que hinários, gratuito ou Apoiador)');
if (/^>\s*\*\*(Em poucas palavras|Resumo):?\*\*/m.test(text)) erros.push('resumo digitado no corpo: use o campo `resumo:` do frontmatter (o rótulo vem do site)');
if (/^##\s+(Se algo não funcionar|Precisa de ajuda)/im.test(text)) avisos.push('a seção "Precisa de ajuda?" vem do site: remova a sua do texto');
if (telas.length > 4) avisos.push(`${telas.length} screenshots: prefira até 4 (peso e ritmo de leitura no celular)`);

// Avisos baratos de leitura e de medição (não travam a publicação).
const tagsFm = [...(fm.match(/^tags:\s*\[(.*)\]/m)?.[1] ?? '').matchAll(/"([^"]+)"|'([^']+)'/g)].map((m) => m[1] ?? m[2]);
if (!tagsFm.length) erros.push('sem tags: use de 1 a ' + MAX_TAGS + ' da lista em src/config/tags.mjs');
if (tagsFm.length > MAX_TAGS) erros.push(`${tagsFm.length} tags: o máximo é ${MAX_TAGS}`);
const fora = tagsFm.filter((t) => !TAG_IDS.includes(t));
if (fora.length) erros.push(`tag fora da lista: ${fora.join(', ')} (válidas: ${TAG_IDS.join(', ')}; minúsculo, sem acento)`);
const prosa = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>#]/g, ' ').replace(/^\s*\d+\.\s/gm, ' ');
const frasesLongas = prosa.split(/(?<=[.!?])\s+/).filter((f) => f.trim().split(/\s+/).length > 30);
if (frasesLongas.length) avisos.push(`${frasesLongas.length} frase(s) com mais de 30 palavras (público mais velho, celular): quebre em duas — ex.: "${frasesLongas[0].trim().slice(0, 60)}…"`);
if (/\b(clique|clicar|clicando|clicou)\b/i.test(text)) avisos.push('use "toque" em vez de "clique" (o app é usado no celular)');
const cita = { 'Hinário 5': /Hinário 5|Hinários? CCB(?! Avulsos)/i, Avulsos: /Avulsos/i, Harpa: /Harpa/i };
const citados = Object.entries(cita).filter(([, re]) => re.test(text)).map(([n]) => n);
if (citados.length && citados.length < 3 && !/três hinários/i.test(text)) avisos.push(`cita só ${citados.join(' e ')}: os três hinários (Hinário 5 CCB, Hinos Avulsos CCB, Harpa Cristã) entram com o mesmo peso`);
if ([...text.matchAll(/\]\((https:\/\/hinoteca\.com\.br[^)\s]*)\)/g)].some((m) => !m[1].includes('utm_'))) avisos.push('link para hinoteca.com.br no texto sem utm_: só o CTA recebe UTM, o resto some da medição');

const palavras = text.replace(/[#*_`>\[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;
if (palavras < 150) avisos.push(`texto curto (${palavras} palavras): serve de nota, rende pouco na busca`);
if (palavras > 900) avisos.push(`texto longo (${palavras} palavras) para um artigo de dica`);
const linhas = text.split('\n');
const longas = linhas.filter((l) => /^\s*[A-G][#b]?m?7?\b.*\s{2,}[A-G][#b]?m?7?\b/.test(l)).length;
if (longas >= 3) avisos.push('parece haver cifra/letra em bloco: linke a página do hino no app em vez de copiar');
if (!/hinoteca\.com\.br/.test(text) && !/^cta:/m.test(fm)) avisos.push('sem link para o app no texto nem cta: a chamada final genérica será usada');

console.log(`\n${slug} — ${title} (${palavras} palavras)`);
for (const e of erros) console.log(`  ERRO  ${e}`);
for (const a of avisos) console.log(`  aviso ${a}`);
if (!erros.length && !avisos.length) console.log('  tudo certo');
if (erros.length) falhou = true;
}
process.exit(falhou ? 1 : 0);
