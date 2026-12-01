import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { ICON_KEYS } from './lib/cover-icons.mjs';
import { TAG_IDS, MAX_TAGS } from './config/tags.mjs';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        // Caixa "Resumo" no topo (o rótulo vem do site): a ação primeiro, depois onde fica, em quais hinários e se é gratuito.
        // **negrito** é aceito; fora isso, texto simples. O `description` continua sendo a frase de busca/compartilhamento.
        resumo: z.string().min(20).max(300).optional(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        author: z.string().default('Hinoteca'),
        // Lista fechada (src/config/tags.mjs): tag fora dela, repetida ou além do máximo quebra o build.
        tags: z.array(z.enum(TAG_IDS as [string, ...string[]])).min(1).max(MAX_TAGS),
        draft: z.boolean().default(false),
        // Capa opcional (src/assets/capas/): aparece no topo e vira a imagem de compartilhamento.
        // Sem capa, o post usa o cartão gerado no build (/og/<slug>.png).
        cover: image().optional(), // 1200x630: conferido ao gerar a página (aqui a imagem ainda não tem dimensões)
        coverAlt: z.string().min(10).optional(),
        // Data em que o texto foi conferido no app (rótulos e comportamento). Não aparece na página.
        verifiedAt: z.coerce.date().optional(),
        // Opt-out explícito de screenshots num passo a passo (motivo obrigatório); o verificador avisa.
        semTelas: z.string().min(10).optional(),
        // Ícone da capa gerada (npm run capa); sem ele, as tags escolhem. Chaves em src/lib/cover-icons.mjs.
        coverIcon: z.enum(ICON_KEYS as [string, ...string[]]).optional(),
        // Chamada final ligada ao assunto do post. Sem ela, vale a genérica (Ver hinários).
        cta: z.object({ text: z.string(), label: z.string(), url: z.string().url() }).optional(),
      })
      .refine((d) => new Set(d.tags).size === d.tags.length, { message: 'tag repetida', path: ['tags'] })
      .refine((d) => !d.cover || d.coverAlt, { message: 'cover exige coverAlt (texto alternativo)', path: ['coverAlt'] })
});

export const collections = { blog };
