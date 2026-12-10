# Documentação técnica — hinoteca-artigos

Site estático em [Astro](https://astro.build), publicado no GitHub Pages em
**artigos.hinoteca.com.br**. Não consome a cota da Vercel do app.

## Desenvolvimento

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run preview   # serve o build localmente
```

## Publicar um post

1. Crie um arquivo em `src/content/blog/meu-post.md` (o nome do arquivo é o **endereço** do artigo: minúsculas, números e
   hífens, sem acento, underline ou data; é permanente — o build recusa o que estiver fora do padrão) com o frontmatter:

   ```md
   ---
   title: "Título do post"
   description: "Resumo para SEO e para a listagem."
   pubDate: 2026-12-01
   tags: ["violão"]
   draft: false
   ---

   Conteúdo em Markdown...
   ```

2. Commit + push na branch `main`.
3. O GitHub Actions (`.github/workflows/deploy.yml`) builda e publica sozinho.

`draft: true` deixa o post fora do site e do RSS (útil para rascunhos).

A cada push na `main`, o workflow avisa o IndexNow (Bing) sobre os artigos alterados em
`src/content/blog/` (`scripts/indexnow-ping.mjs`). O Google não usa IndexNow: para ele valem o
sitemap e o Search Console, sempre com a URL terminada em `/`.

### Capa, chamada e compartilhamento (campos opcionais)

```md
cover: ../../assets/capas/mudar-tom.png      # 1200x630; `npm run capa -- <slug>` gera e preenche
coverAlt: "Tela do hino com o painel de mudar o tom aberto"   # obrigatório com a capa
cta:                                          # chamada final ligada ao assunto
  text: "Veja o afinador funcionando."
  label: "Abrir o afinador"
  url: "https://hinoteca.com.br/afinador"
```

- **Capa:** aparece no topo do post e vira a imagem de compartilhamento (JPEG 1200x630,
  `og:image` e `BlogPosting.image`). Precisa ter **1200x630** — outro tamanho quebra o build — e
  `coverAlt` (usado no `og:image:alt`; na página a capa gerada é decorativa, com `alt=""`).
  O padrão é a capa **gerada** (`npm run capa`): azulejo com o ícone do assunto. Sem capa, o post
  usa o cartão gerado no build (`/og/<slug>.png`). Capturas de tela vão **no corpo** do artigo
  (`npm run tela`), nunca a letra inteira de um hino; sem foto de banco de imagens nem foto de
  culto. Mantenha o essencial dentro do quadrado central de 630x630: o WhatsApp corta assim na
  miniatura pequena.
- **`cta`:** sem ele vale a chamada genérica ("Ver hinários"). O link ganha UTM sozinho
  (`utm_source=artigos&utm_medium=post&utm_campaign=<slug>&utm_content=cta`); é como se mede, no
  Mixpanel do app, o que os artigos trazem.
- **Datas** saem em UTC (o mesmo dia no build local e no do GitHub). O `updatedDate` aparece na
  página: atualize-o quando o conteúdo mudar de fato (por exemplo, a tela do app mudou).
- Todo post ganha, no fim, os botões **Enviar pelo WhatsApp** e **Copiar link**.
- `verifiedAt` (opcional no esquema, cobrado pelo `npm run checar`): data em que o texto foi conferido no app; não aparece na página.

### Skill de produção de artigos

`.claude/skills/produzir-artigo/` (para o Claude Code): guia o artigo do começo ao fim — conferência do recurso no
app, texto nas regras da marca, frontmatter, capa e validação. Comandos que ela usa:

- `npm run capa -- <slug>` — gera a capa 1200x630 a partir do próprio post (azulejo com o ícone do assunto, escolhido por `coverIcon` ou pelas tags) em `src/assets/capas/` e escreve `cover`/`coverAlt` no frontmatter. Opcional: `--captura=<tela.png>`.
- `npm run checar [-- <slug>]` — confere as regras editoriais (sem slug, todos os posts; sai com erro se violar alguma).
- `modelo-artigo.md` — esqueleto de post (exemplo de estrutura; o texto precisa ser conferido no app).
- `npm run tela -- <slug> <nome> --destaque=x,y,w,h --numerar [--recorte=y0,y1]` — estiliza a captura bruta (`capturas/`, ignorada
  pelo git) em `src/assets/telas/`: moldura de celular ou cartão recortado, sombra, fundo transparente e destaques numerados.
  No texto: `![alt](../../assets/telas/<slug>-<nome>.png)` e, na linha logo abaixo, a legenda em itálico com os números entre crases (viram bolinhas ocres; o verificador confere que batem com os destaques). **Passo a passo sobre o
  app sempre leva screenshots**: o `npm run checar` dá erro sem eles (dispensa só com `semTelas: "motivo"` no frontmatter).


## Branding

Os tokens de marca (cor `#1E4A4E`, fontes Young Serif + IBM Plex Sans) vivem em
`src/styles/brand.css`, espelhando o `src/index.css` do app. Ao mudar a marca no
app, replique aqui.

## Domínio

`public/CNAME` fixa `artigos.hinoteca.com.br`. No DNS, crie um CNAME
`artigos` → `zeevolabs.github.io`.

## Git — mensagens de commit

Nunca incluir `Co-Authored-By` nem trailer de sessão/post-message (ex.: link
`claude.ai/code/session_...`) nas mensagens de commit deste repositório.

## Imagem de compartilhamento (Open Graph)

Cada página tem a sua prévia (WhatsApp, Telegram, Slack…), gerada no build por
`src/lib/og.ts` + `src/pages/og/[slug].png.ts` (satori + resvg, fontes do
`@fontsource`). Artigo novo ganha a imagem sozinho, com o título dele; a home usa
`/og/home.png`. Não precisa subir imagem à mão.

- Formato 1200×630, ~40 KB. Títulos longos quebram em até 3 linhas.
- Quem já compartilhou o link antes vê a imagem antiga: o WhatsApp guarda a prévia
  em cache. Para testar uma URL já usada, acrescente `?v=2` ao link.
- Ícones dentro do texto dos artigos: qualquer `<svg>` em Markdown já sai em linha
  e no tamanho da fonte (`.prose svg` em `brand.css`); não precisa de classe. Figura grande: `class="figure"`.
