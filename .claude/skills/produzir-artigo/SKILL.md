---
name: produzir-artigo
description: Produz um artigo para o site Artigos da Hinoteca (artigos.hinoteca.com.br) do começo ao fim — conferência do recurso no app, texto no tom e nas regras da marca, frontmatter, capa 1200x630 gerada no molde da marca, chamada com UTM, validação do build e, se pedido, commit e push. Use ao escrever, revisar ou publicar um artigo/post.
when_to_use: Use quando o pedido for escrever, rascunhar, revisar, ilustrar com capa ou publicar um artigo, post ou dica para o site de Artigos da Hinoteca; ou criar a capa de um artigo existente.
allowed-tools: Read Grep Glob Bash Write Edit
---

# Produzir artigo — Artigos da Hinoteca

Site estático em Astro (`artigos.hinoteca.com.br`), publicado pelo GitHub Pages a cada push na `main`.
Os posts ficam em `src/content/blog/<slug>.md`; capas em `src/assets/capas/`. Detalhes técnicos dos
campos em `MANUTENCAO.md`.

## Antes de escrever

Se faltar, pergunte (uma vez, objetivo): **qual recurso ou dúvida o artigo resolve**, **em que tela/rota do app
ele fica**, **se é gratuito ou do plano Apoiador**, **quais hinários se aplicam** e **se há captura de tela** para
a capa. Não invente comportamento do app.

**Um artigo responde a uma pergunta.** O tema sai de dúvidas reais de suporte ou de buscas no Search Console, não
de uma lista de assuntos. Título e primeira seção já respondem a essa pergunta.

**Fronteira com a Central de Ajuda.** A Ajuda *resolve problema e configuração* (microfone não funciona, como
assinar); os Artigos *ensinam a usar e a tocar melhor* (mudar o tom, escolher capotraste). Antes de escrever,
veja os assuntos em `hinoteca-ajuda/src/config/topics.ts`: o mesmo assunto nos dois sites faz os subdomínios
disputarem a mesma busca. Se houver sobreposição, o artigo linka a Ajuda e não repete o passo a passo de reparo.

## Regras editoriais (valem sempre)

**Verdade primeiro.** Só afirme o que o app faz. O código sozinho não basta (a interface mostra rótulos e
composição que o código espalha em vários arquivos): **veja a tela**, como no procedimento abaixo, e registre
`verifiedAt` no post. Se a tela mudar depois, atualize o artigo, o `updatedDate` e o `verifiedAt`.

**Público.** Evangélicos brasileiros de várias denominações, muitos mais velhos, celular simples, às vezes com
pouca luz. Frases curtas, um passo por linha, nome do botão em **negrito**, sem jargão.

**Além dos botões, "quando usar".** Todo artigo de recurso ganha uma seção curta de *como escolher / quando usar*
(ex.: como escolher o tom pela voz), com 2 ou 3 frases. É o que dá motivo para a página existir além da interface.

**Mostre o resultado do toque.** Para cada botão citado, diga o que acontece e **se o estado fica salvo** (por
hino? neste aparelho?). Confira na tela, não no código.

**Alterne o hinário das capturas** entre artigos (Hinário 5 CCB, Avulsos, Harpa): usar sempre o mesmo sugere
preferência. Se um recurso é igual nos três, cite os três na caixa de resumo.

**Vocabulário.** Português literal: hino, culto, ensaio, visita, afinador, capotraste, tom. "A Hinoteca" (feminino).
Evite "tutorial", "guia", "FAQ", "hack", "dica de ouro". É celular: **toque**, não "clique".

**Nunca escrever:**
- "em breve", "novidades que virão", "no roadmap", promessa de frequência de publicação ou newsletter;
- "comunidade", fórum, comentários, "pergunte aos irmãos";
- **preço ou valor em reais** (o valor muda e aparece na página de assinatura e na loja); para o plano, diga só
  "plano Apoiador" e aponte a [página de assinatura](https://hinoteca.com.br/assinatura). Assinatura pelo app
  Android é pela Google Play; pelo site, cartão ou Pix — não prometa um canal que o build da loja pode não ter;
- **letra ou cifra completa de um hino** (compete com as páginas do app e tem risco de direitos): linke a página
  do hino no app;
- destaque a um hinário ou denominação sobre outro: Hinário 5 CCB, Hinos Avulsos CCB e Harpa Cristã entram com o
  mesmo peso. A Hinoteca é independente e não pertence a nenhuma denominação;
- foto de banco de imagens, imagem gerada por IA ou foto de culto na capa.

## Conferir o recurso no app (procedimento)

1. Suba o app: `cd ../hinoteca && npm run dev` (porta 5173). Rotas públicas, sem login: `/hinario-ccb/hinos/001`,
   `/harpa/hinos/<n>`, `/hinos-avulsos-ccb/hinos/<slug>`, `/afinador`, `/metronomo`, `/assinatura`.
2. Abra a rota no navegador em **viewport de celular** (≈390x844) e olhe a tela.
3. Leia os **rótulos exatos** pela acessibilidade, em vez de supor: no DevTools/console, liste
   `button` com `aria-label`/texto (ex.: o tom atual é um botão cujo rótulo é "Ajustar tom e capotraste (atual…)").
   Abra as folhas e painéis (clique de verdade) e anote os títulos e botões como aparecem.
4. Confirme **sem login** e **sem plano**: se funcionou deslogado, é gratuito; se pediu entrar ou mostrou o
   cadeado/paywall, é do plano Apoiador (ou exige conta) e o texto precisa dizer isso.
5. Confirme em **cada hinário** que o artigo cita (CCB, Harpa, Avulsos). Se algum difere, escreva a diferença.
6. **Desfaça** o que você mexeu no app durante o teste (tom, tema, favoritos): o estado fica salvo no navegador.
7. Registre `verifiedAt: AAAA-MM-DD` no frontmatter. O `npm run checar` avisa se faltar.

## Fluxo

1. **Conferir o recurso** no app (procedimento acima).
2. **Escrever** a partir de `modelo-artigo.md` (nesta pasta). Estrutura (em passo a passo, o resumo é **obrigatório**:
   o verificador avisa sem ele):
   - título que descreve o problema ou a tarefa ("Como mudar o tom de um hino"); o site acrescenta
     " — Artigos da Hinoteca" (22 caracteres), então mire em até ~38 caracteres para caber em ~60 no Google;
   - `description` de até 155 caracteres, **começando pela solução**, sem repetir o título;
   - **`resumo:` no frontmatter** (o site desenha a caixa "Resumo", cartão claro com barra ocre; o rótulo e a caixa vêm do
     template, nunca digite `> **Resumo:**` no corpo — o verificador barra). Até ~300 caracteres (3–4 linhas no celular),
     **a ação primeiro** ("Toque em **+** ou **−**…"), depois onde fica e se é gratuito ou do plano Apoiador. **Não repita
     o `description`** (que é a frase de busca). Os nomes dos três hinários entram no primeiro parágrafo do texto;
   - **não escreva** a seção "Precisa de ajuda?" (suporte + Central de Ajuda): ela é igual em todo artigo e vem do site;
   - passos numerados; se Android e iPhone diferem, uma seção para cada;
   - fim com o link para o recurso no app. 300 a 700 palavras bastam.
3. **Frontmatter** (arquivo `src/content/blog/<slug>.md`). **O slug é o endereço do artigo e é permanente** (o GitHub
   Pages não faz redirecionamento): minúsculas, números e hífens; **sem acento, underline, espaço nem data**;
   de 3 a 6 palavras, com o assunto principal primeiro (ex.: `como-mudar-o-tom-de-um-hino`, até ~60 caracteres).
   O build **falha** com endereço fora do padrão e o `npm run checar` sugere o corrigido. Os campos:
   `title`, `description`, `pubDate` (data real de hoje), `verifiedAt` (data da conferência no app), `tags`,
   `draft: false`; `updatedDate` só quando o conteúdo mudar de fato; `author` já vale "Hinoteca".
   **Tags: lista fechada** em `src/config/tags.mjs` (id minúsculo, sem acento, singular: `tom`, `capotraste`, `violao`…),
   de **1 a 3** por post; tag fora da lista, repetida ou a mais **quebra o build** e o `npm run checar`. Tag é
   funcionalidade ou instrumento do app, nunca hinário, denominação ou público. **A ordem importa**: a primeira
   escolhe o ícone da capa (ponha o assunto principal primeiro). Assunto novo: acrescente a linha em `tags.mjs`
   (e o ícone em `cover-icons.mjs`) *antes* de usar. As tags alimentam o "Leia também", a busca (como palavras-chave)
   e os chips da home, que ligam sozinhos pelo número de posts.
   Chamada final: `cta` com `text`, `label` e `url` (a UTM entra sozinha). O `label` é uma ação específica
   ("Escolher um hino", "Abrir o afinador"), não repete o "Ver hinários" do cabeçalho, e o `text` não repete o botão
   ("Quer mudar o tom de um hino agora?" + "Escolher um hino"). Sem `cta`, vale "Quer ver na prática?" + "Escolher um hino". Se o recurso fica dentro de
   um hino, aponte para `/hinarios` (paridade entre os hinários), nunca para um hino de um hinário só.
4. **Capa** (opcional, recomendada): `npm run capa -- <slug>` — veja abaixo.
5. **Screenshots do app** — **obrigatórios em tutorial e passo a passo** (veja a seção própria): capturar, estilizar com
   `npm run tela` e inserir no texto com alt e legenda.
6. **Validar**: primeiro `npm run checar -- <slug>` (ou `npm run checar` para todos; confere as regras da marca: promessa futura, "comunidade", preço,
   "o Hinoteca", título e descrição longos, capa sem `coverAlt`; sai com erro se houver ERRO). Depois `npm run build`: falha se
   a capa não for 1200x630, se faltar `coverAlt` ou campo obrigatório. O verificador dá **ERRO** em passo a passo sem
   screenshots, alt curto (< 40 caracteres), imagem que não vem de `src/assets/telas/` e arquivo inexistente.
   Depois confira em `dist/<slug>/index.html`: `<title>`, descrição, `og:image` (JPEG com capa; PNG do cartão sem
   capa), JSON-LD `BlogPosting`, link do CTA com `utm_`. Veja a página (`npm run dev` ou `npm run preview`) em
   largura de celular (≈412px): título, linha do autor, capa, texto, chamada, botões de compartilhar.
7. **Revisão** (opcional): se existir o agente `especialista-artigos-blog` ou `branding-specialist`, peça uma
   revisão curta do texto e da capa antes de publicar.
8. **Publicar só se o usuário pedir**: commit **como `zeevolabs <contact@zeevo.com.br>`** e **sem
   `Co-Authored-By` nem trailer de sessão** (`git -c user.name=zeevolabs -c user.email=contact@zeevo.com.br
   commit ...`), push na `main`, sem PR. O GitHub Actions publica sozinho; depois do deploy, peça a Inspeção de
   URL no Search Console para a página nova.

## Screenshots do app (obrigatórios em tutorial e passo a passo)

**Todo artigo que ensina a usar o app passo a passo leva screenshots.** O `npm run checar` dá ERRO se houver lista
numerada (2+ passos) sem nenhuma imagem de `src/assets/telas/`. Só se dispensa com `semTelas: "motivo"` no
frontmatter (por exemplo, o passo a passo acontece fora do app) — o verificador registra o aviso.

**Quantas e onde:** uma por momento-chave, não por passo; no máximo 4. Cada imagem entra logo depois do trecho que ela
ilustra, nunca antes do título. A capa do artigo continua sendo outra coisa (`npm run capa`). **Prefira sempre o cartão recortado**
(`--recorte`): a moldura de celular com tela inteira fica com ≈640px de altura no celular, o leitor não vê imagem e legenda
juntas e metade da tela costuma ser fundo sem informação. Recorte a partir de onde a parte útil começa (num painel, o
topo da folha). Use a moldura de celular só quando a tela inteira for o assunto.
Sem ferramenta de navegador à mão, peça ao usuário a captura bruta (celular, tema claro) e salve em `capturas/`.

**Estilo** (feito pelo `npm run tela`, nada de editar à mão): tela do app em **cartão recortado** (`--recorte`, o padrão
recomendado) ou em **moldura de celular** (tela inteira), sombra suave, fundo transparente que assenta no pergaminho da
página, e **destaques numerados**: anel ocre escuro (contraste ≥3:1 sobre a tela clara) e número em bolinha ocre. Aparecem
com até **520px** de largura (em celular ocupam a coluna toda).

**1. Preparar o app** (procedimento de conferência, com estes ajustes). No navegador de celular (≈390x844, escala 2):
- `localStorage.setItem('ccb-theme','light')` — as capturas saem sempre no **tema claro**, como o site;
- `sessionStorage.setItem('hymn-signup-banner-dismissed','true')` e recarregar — some o convite de criar conta;
- **sem login** (a captura não pode mostrar conta, e-mail, foto de perfil nem favoritos pessoais);
- abra o estado que o texto descreve (clique de verdade: painéis, folhas, menus).

**2. Medir os destaques.** Use o `evaluate_script` com o snippet **`medir-caixas.js`** (nesta pasta): troque a lista pelos
rótulos dos botões que o texto cita e ele devolve cada caixa em px CSS da viewport (o formato de `--destaque=x,y,w,h`) e a
caixa que une todas (`uniao`). Se o elemento estiver fora da tela, ele rola até lá; meça de novo antes de capturar.

**3. Capturar** com `take_screenshot` e `filePath` em **`capturas/<slug>-<nome>.png`** dentro deste repositório
(a pasta é ignorada pelo git; um caminho fora do repositório é recusado pela ferramenta). Não comite capturas brutas.

**4. Estilizar:**

```bash
npm run tela -- <slug> <nome> --destaque=x,y,w,h --destaque=x,y,w,h --numerar [--recorte=y0,y1]
```

- Sem `--recorte`: moldura de celular. Com `--recorte=y0,y1` (px CSS): corta a captura e usa o cartão.
- **Letra de hino:** nunca mostre a letra inteira. Em página de hino use `--recorte` para ficar só com o título e os
  controles, ou capture com um painel aberto (o fundo fica desfocado).
- Se o número do destaque cobrir texto da tela, troque o canto: `--destaque=x,y,w,h,bd` (`te`, `td` padrão, `be`, `bd`).
- **Olhe a imagem gerada** (`src/assets/telas/<slug>-<nome>.png`) antes de inserir.

**5. Inserir no texto** — a imagem e, **na linha logo abaixo, sem linha em branco**, a legenda em itálico:

```md
![Painel Tom, capotraste e escala aberto no celular, com três áreas numeradas](../../assets/telas/<slug>-<nome>.png)
*`1` Barra de semitons.  
`2` Casas do capotraste.  
`3` Restaurar o tom original.*
```
(No exemplo, as duas linhas do meio e a primeira terminam com dois espaços.)

- **Alt** entre **80 e 125 caracteres** (o verificador barra menos de 40 e avisa acima de 125): diga **o que é a tela e a ação**
  que ela ilustra ("Painel Tom, capotraste e escala aberto no celular, com três áreas numeradas"). **Não enumere** o que a legenda já
  lista: o leitor de tela lê o alt e depois a legenda.
- **Legenda:** cada número entre **crases** (`` `1` ``) vira a bolinha ocre igual à da imagem; **um item por linha**, terminando
  com ponto, a quebra de linha feita com **dois espaços no fim da linha** (e a legenda inteira entre `*`). Várias linhas ficam
  alinhadas à esquerda; uma legenda de uma linha só (um destaque) também vale. **O verificador confere**: dá ERRO se a legenda não citar todos os
  destaques da imagem (o `npm run tela` registra quantos são) ou citar um que não existe. Para uma imagem só com um
  destaque, `` `1` `` e a frase. O texto pode remeter aos números ("o botão 3 da imagem").
- Os nomes de botões e títulos do texto precisam bater com os da imagem.

**6. Desfazer** o que você mexeu no app (tom, tema, painel aberto) e conferir a página em 390, 820 e 1440px. As imagens
carregam só quando entram na tela (`loading="lazy"`): numa captura de página inteira elas aparecem em branco — role até
elas para conferir, em vez de achar que falharam.

## Capa

A capa serve ao mesmo tempo ao topo da página (celular, tablet e desktop) e ao compartilhamento (WhatsApp etc.),
então é **1200x630** com o essencial no **quadrado central de 630x630** (o recorte da miniatura pequena do
WhatsApp). Não leva texto: o título é HTML na página.

**Gerar é um comando só, sem arquivo de imagem:**

```bash
npm run capa -- <slug>
```

Ele lê o post e desenha a capa no sistema da marca: azulejo central com o **ícone do assunto** (traço teal sobre
pergaminho), marca-página ocre e páginas empilhadas translúcidas, sobre o teal. Também escreve `cover` e
`coverAlt` no frontmatter do post sozinho.

- **Ícone:** vem do campo opcional `coverIcon` do post ou, sem ele, da **primeira tag** (o `icon` dela em
  `src/config/tags.mjs`); sem ícone, vale o livro aberto. Ícones disponíveis: `src/lib/cover-icons.mjs`.
- **Refazer:** `npm run capa -- <slug> --forcar` (por exemplo, depois de trocar tags ou `coverIcon`).
- **Olhe a imagem gerada** (`src/assets/capas/<slug>.png`) antes de seguir.
- **Captura de tela (opcional):** se houver uma captura real do recurso e valer a pena mostrá-la, use
  `npm run capa -- <slug> --forcar --captura=<tela.png>` — ela entra num celular no centro. Sem a letra inteira de
  um hino. Não é o caminho padrão.
- **Texto alternativo:** o gerado descreve a ilustração. Se o post tiver capa com captura de tela, ajuste o
  `coverAlt` para dizer o que a tela mostra (mínimo de 10 caracteres; também vira o `og:image:alt`).
- Não crie capa à mão nem com foto de banco de imagens, imagem de IA ou foto de culto. Commite só a capa gerada.

## Checklist final

- [ ] Todo comportamento descrito foi conferido **vendo a tela** (procedimento), com os botões no nome exato;
      `verifiedAt` preenchido; estado do app desfeito.
- [ ] Nenhuma das proibições da seção "Nunca escrever".
- [ ] Endereço (slug) no padrão, curto e sem data — ele não muda depois de publicado.
- [ ] Título ≤ ~38 caracteres (ou ideia principal no começo); descrição ≤ 155 e começa pela solução.
- [ ] Hinários e denominações com paridade; nada de preço.
- [ ] Passo a passo com **screenshots estilizados** (`npm run tela`): alt ≥ 40 caracteres, legenda em itálico, destaques
      numerados, sem letra inteira de hino, sem dados pessoais, tema claro, capturas brutas fora do git.
- [ ] Capa 1200x630 com `coverAlt` — ou sem capa, sem erro de build.
- [ ] `cta` com rótulo de ação específico e rota certa; `npm run build` passou.
- [ ] Página vista em largura de celular.
- [ ] Commit/push só com pedido do usuário, autor `zeevolabs`, sem trailer.

## Textos fixos do site (componentes)

O que se repete em todo artigo **vem do template e não é digitado**: o rótulo "Resumo", a seção "Precisa de ajuda?", a chamada
padrão, "Leia também", compartilhar, Instagram. Para mudar um desses textos, mude **no template** (`src/pages/[slug].astro`,
`src/components/`, `src/pages/index.astro`), nunca artigo por artigo. Ao escrever ou revisar um texto de componente:

1. **Rótulo ou título fixo: até 3 palavras** (de preferência 1 ou 2); frase de apoio de uma linha (~60 caracteres no celular).
2. **Botão:** verbo no infinitivo + objeto curto ("Escolher um hino", "Copiar link"). **Frase corrida:** imperativo em "você"
   ("Veja", "Mande"). Nunca as duas formas na mesma frase.
3. **Uma ação, um nome.** O mesmo destino tem o mesmo texto no site todo (a lista é "Todos os artigos" / "Ver todos os artigos").
4. **Seta ← só quando a ação volta de fato**; esconda setas e símbolos do leitor de tela (`aria-hidden`).
5. **O botão não repete a frase ao lado nem o cabeçalho.**
6. **Erro e vazio: a culpa é do site** ("Não conseguimos copiar o link", nunca "você digitou errado") e **sempre uma saída**.
7. **Confirmação curta e específica** ("Link copiado"); sem "Sucesso!" nem exclamação.
8. **Palavra da tela do app, em português** ("Sem internet", não "Offline"); sem jargão de produto nem anglicismo.
9. **Nada de "em breve" nem "no roadmap".**
10. **Neutro entre hinários:** texto de componente não cita hinário; o nome oficial aparece só no corpo do artigo.
11. **Teste com o leitor:** evangélico de 45 a 70 anos, celular simples. Se soa "de sistema" ("conferidos no próprio app"), reescreva.

