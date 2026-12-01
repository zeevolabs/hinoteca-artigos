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

1. Crie um arquivo em `src/content/blog/meu-post.md` com o frontmatter:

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
