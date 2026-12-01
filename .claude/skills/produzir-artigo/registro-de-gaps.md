# Registro de gaps da skill

Atrito encontrado ao usar a skill de verdade (primeiro artigo real: `como-mudar-o-tom-de-um-hino`, 2026-12-01),
e o que foi feito. Acrescente uma linha a cada uso que revelar um problema.

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 1 | O `modelo-artigo.md` descrevia uma interface que **não existe** ("botão Tom no topo da página"); e a skill dizia "confira no app" sem dizer **como** (o código espalha rótulos e a composição real só aparece na tela). Seguir o modelo teria publicado passos falsos. | Alta | Modelo reescrito só com `[colchetes]`; seção **"Conferir o recurso no app (procedimento)"** no SKILL.md (subir o app, viewport de celular, ler `aria-label`, testar sem login, conferir cada hinário). | Corrigido |
| 2 | Nada registrava **quando** o texto foi conferido no app, nem avisava quando faltava. | Média | Campo `verifiedAt` no esquema (não aparece na página) e aviso do `npm run checar` quando falta. | Corrigido |
| 3 | A conferência **muda o estado do app** no navegador (tom, tema, favoritos) e a skill não mandava desfazer. | Baixa | Passo 6 do procedimento + item do checklist. | Corrigido |
| 4 | `npm run capa -- <slug> --forcar` deixava o **`coverAlt` velho** ao trocar de ícone (alt dizia "medidor" com ícone de nota). | Média | O gerador atualiza o alt que ele mesmo gerou; alt escrito à mão é preservado. Testado. | Corrigido |
| 5 | A escolha do ícone dependia da **ordem das tags** sem avisar; o autor não sabia por que saiu aquele ícone. | Baixa | Gerador imprime o motivo (`coverIcon`, `tag "tom"` ou padrão); regra da ordem no SKILL.md. | Corrigido |
| 6 | Sem orientação para o **CTA**: rótulo repetindo o "Ver hinários" do cabeçalho; dúvida entre linkar a rota do recurso ou um hino. | Baixa | Regra no SKILL.md: rótulo de ação específico; recurso dentro de hino aponta para `/hinarios` (paridade entre hinários). | Corrigido |
| 7 | A caixa **"Em poucas palavras"** recomendada pelo especialista ainda é só um parágrafo de abertura (não há componente). | Baixa | Caixa de resumo `> **Em poucas palavras:** …` estilizada como cartão claro com barra ocre; obrigatória em passo a passo (o verificador avisa sem ela); no artigo real e no modelo. | Corrigido (rodada 3) |
| 8 | O verificador não confere **fatos**, só regras de marca; a verdade depende do procedimento humano/agente. | Inerente | `verifiedAt` torna a conferência explícita. | Aceito |
| 9 | O `capa` escreve `cover`/`coverAlt` no **fim** do frontmatter (depois de blocos como `cta:`). Válido, só menos arrumado. | Cosmética | O `capa` escreve `cover`/`coverAlt` logo depois de `pubDate`, antes de blocos como `cta:`. Testado em post novo. | Corrigido (rodada 3) |
| 10 | Pós-publicação (Inspeção de URL no Search Console) é manual. | Baixa | Já listado no fluxo; não há como automatizar daqui. | Aceito |
| 11 | **Nada validava o endereço (slug) do artigo.** Testado: `Como Usar Afinação.md` virava `/como-usar-afinação/` (acento), `dica_do_tom` (underline) e um nome com data e 83 caracteres passaram sem aviso. O endereço é permanente (GitHub Pages não faz redirecionamento). | Média | O build falha com endereço fora do padrão e sugere o corrigido (`src/lib/links.ts` + `[slug].astro`); o `npm run checar` dá ERRO de formato e avisa de data, tamanho e número de palavras; regra no SKILL.md e no checklist. Mesmo guarda na Ajuda. | Corrigido |

## Rodada 2 — screenshots estilizados nos tutoriais (2026-12-01)

Aplicada ao artigo `como-mudar-o-tom-de-um-hino` (2 telas) e ensaiada em outra tela (afinador, descartada).

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 12 | A skill não tinha **regra de screenshots**: tutorial saía só com texto. | Alta | Seção "Screenshots do app" + passo 5 do fluxo + item do checklist; `npm run checar` dá **ERRO** em lista numerada (2+ passos) sem imagem de `src/assets/telas/` (dispensa só com `semTelas: "motivo"`). Testado nos dois sentidos. | Corrigido |
| 13 | Não havia como **estilizar** a captura (imagem crua do app destoa da marca). | Alta | `npm run tela` (`scripts/estilizar-tela.mjs`): moldura de celular ou cartão recortado, sombra, fundo transparente, destaques numerados em ocre. | Corrigido |
| 14 | A ferramenta de captura **recusa salvar fora do repositório**. | Média | Capturas brutas em `capturas/` (no `.gitignore`); regra no SKILL.md. | Corrigido |
| 15 | O estado do app contamina a captura: tema escuro guardado, convite de criar conta, botões flutuantes. | Média | Procedimento fixa `localStorage['ccb-theme']='light'`, `sessionStorage['hymn-signup-banner-dismissed']`, sem login, viewport 390x844. | Corrigido |
| 16 | Páginas de hino **mostram a letra** sob os controles. | Alta | `--recorte` (cartão só com título e controles) ou painel aberto com fundo desfocado; regra de nunca mostrar a letra inteira. | Corrigido |
| 17 | Estilizador: **sombra cortada** na borda da imagem (margem curta). | Baixa | Margem de 40 unidades e sombra menor. | Corrigido |
| 18 | Estilizador: o **número do destaque cobria texto** da tela (título "Cristo, meu Mestre…", rótulo "Transpor por semitons"). | Média | Número no canto superior direito por padrão e canto escolhível por destaque (`te`, `td`, `be`, `bd`). | Corrigido |
| 19 | **Legenda não existe no Markdown**; o Astro 7 não aceita plugin próprio sem instalar a pilha `unified`. | Média | Convenção sem dependência: legenda em itálico na linha logo abaixo da imagem; CSS `p:has(> img)` a estiliza. Em navegador sem `:has()` degrada para imagem e texto empilhados. | Corrigido (limite anotado) |
| 20 | Verificador: **falso alerta de "sem legenda"** em imagens com legenda (a expressão engolia a quebra de linha). | Média | Expressão corrigida; testado com post com e sem legenda. | Corrigido |
| 21 | Verificador não barrava **imagem externa, arquivo inexistente nem alt curto**. | Média | ERRO para imagem fora de `src/assets/telas/`, arquivo inexistente e alt < 40 caracteres; aviso para falta de legenda e mais de 4 telas. | Corrigido |
| 22 | **Imagens preguiçosas aparecem em branco** em captura de página inteira e parecem falha. | Baixa | Nota no passo 6: rolar até a imagem para conferir. | Corrigido (orientação) |
| 23 | **Tela inteira é alta** (≈640px no celular) e empurra o texto. | Baixa | Orientação de usar `--recorte` quando só uma parte importa. | Corrigido (orientação) |
| 24 | O verificador não confere se os **números da legenda batem** com os destaques da imagem, nem se o texto da tela bate com o do app. | Inerente | **Números da legenda: automatizado.** O `npm run tela` registra quantos destaques a imagem tem (`<imagem>.json`) e o verificador dá ERRO se a legenda não citar todos ou citar um inexistente (testado: faltando, sobrando e estilo antigo). O texto da tela ainda se confere olhando a imagem. | Corrigido em parte (rodada 3) |
| 25 | Capturar depende do **navegador por MCP**; sem ele a skill não captura. | Baixa | Orientação de pedir a captura ao usuário **e** snippet `medir-caixas.js` que devolve as caixas dos destaques prontas para `--destaque` (menos atrito na captura). Sem navegador por MCP continua dependendo do usuário. | Melhorado; resto aceito |

## Rodada 3 — legenda estilizada e itens em aberto (2026-12-01)

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 26 | A legenda era só texto pequeno centralizado; o "1." no começo parecia item de lista e não se ligava aos destaques da imagem. | Média | Legenda em cartão leve: texto em `--ink-soft`, largura de leitura e **números entre crases viram bolinhas ocres iguais às da imagem**. Conferido em celular, tablet e desktop. | Corrigido |
| 27 | Separador "·" entre itens da legenda ficava **sozinho no fim da linha** em tela estreita. | Baixa | Sem separador: o espaço antes de cada bolinha, no CSS, separa os itens. | Corrigido |
| 28 | O verificador exigia `verifiedAt` até em post **sem instrução de uso** (ruído no "Bem-vindo"). | Baixa | Só cobra quando o texto tem passos ou verbos de ação sobre a tela (toque, clique, abra, escolha, selecione). | Corrigido |
| 29 | Legendas do **estilo antigo** (`1.` sem crases) passariam despercebidas. | Baixa | O verificador dá ERRO ("não cita o(s) destaque(s)…") até migrar. | Corrigido |

## Rodada 4 — revisão de UX das telas, legenda e caixa de resumo (2026-12-01)

Parecer do agente de UX (aprovado com ajustes); itens aplicados no artigo real e no estilizador.

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 30 | **Anel ocre** com contraste ~2,4:1 sobre a tela clara (mínimo 3:1, WCAG 1.4.11) e fino. | Média | Anel de 4 unidades em ocre escuro `#A67C1F` (~3,8:1); número continua em `#C89B3C`. | Corrigido |
| 31 | Telas **pequenas demais** (340px): rótulo de 12px do app virava ~8,5px, ilegível para quem tem 60+. | Alta | Cartão com tela de 440 unidades e máximo de 520px; o painel passou a ser **cartão recortado**. | Corrigido |
| 32 | **Imagem do painel alta** (~637px no celular): imagem e legenda não cabiam juntas; metade era fundo desfocado. | Alta | Recorte a partir do topo da folha: altura caiu para ~448px; a skill passa a mandar preferir o cartão recortado. | Corrigido |
| 33 | **Alt de 150–170 caracteres** repetindo o que a legenda lista (leitor de tela lê os dois). | Média | Alt de ~75 caracteres (o quê + ação); verificador avisa acima de 125 e a skill manda não enumerar. | Corrigido |
| 34 | **Legenda corrida** (`1 … 2 … 3 …`): leitor de tela mistura os itens; itens sem pontuação. | Média | Um item por linha, com ponto (dois espaços no fim da linha = `<br>`), alinhados à esquerda; o verificador aceita legenda em várias linhas. Bolinhas alinhadas (conferido). | Corrigido |
| 35 | **Capa decorativa com alt** repetido para quem usa leitor de tela. | Baixa | `alt=""` na página quando a capa é gerada (ícone); o `coverAlt` segue só no `og:image:alt`. | Corrigido |
| 36 | **Topo do celular pesado** (capa + título + resumo ≈ 500px antes do texto). | Média | Capa mais baixa no celular (`aspect-ratio 2.2:1`, ~159px), conservando logo e barra; no tablet/desktop mantém 1,91:1. | Corrigido |
| 37 | Estilizador: **sombra cortada** de novo ao reduzir a margem do cartão; número do destaque 1 cobria o rótulo do painel. | Baixa | Margem de 36 unidades e sombra menor; cantos dos números ajustados por destaque. | Corrigido |
| 38 | **Miniaturas na home** (UX: esperar ≥4 posts e capas diferenciadas; gerar capa para o post sem capa). | Baixa | O post sem capa foi despublicado (rodada 5); miniaturas esperam ~8 posts (lista > 1,5 tela no celular). | Adiado por regra |

## Rodada 5 — parecer do especialista em artigos (2026-12-01)

Fatos do app conferidos na tela antes de escrever (tom salvo por hino em `ccb-hymn-prefs`; `capo 1` aplica o capotraste e mostra as cifras nas formas fáceis; botão ↺ "Voltar para o tom original" só aparece depois de mexer).

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 39 | Post **"Bem-vindo"** prometia assuntos que não existem (contra a regra de roteiro) e era a página com mais chance de "não indexada", confundindo o teste. | Alta | Arquivo apagado (histórico no git). Linha de apresentação na home no lugar. | Corrigido |
| 40 | Sem **página 404** da marca: `/bem-vindo/` cairia na 404 genérica. | Média | `src/pages/404.astro` (noindex) → `404.html`. | Corrigido |
| 41 | Tutorial **não dizia** se o tom fica salvo, o que o `capo 1` faz, o significado das cores das casas, nem como escolher o tom; legenda 1 não citava o capotraste; título de seção vago; só um hinário na caixa de resumo. | Alta | 8 ajustes no artigo, conferidos na tela (rodada 5). | Corrigido |
| 42 | **Sem "Leia também"**: o 2º post não se ligaria ao 1º. | Média | Bloco automático: até 3 outros posts, mais tags em comum primeiro e, no empate, mais recente; some com 1 post só. Testado (ordem, limite, rascunho excluído). | Corrigido |
| 43 | **Impressão**: o navegador não imprime fundos e o texto da caixa do CTA saía invisível. | Baixa | `@media print` esconde cabeçalho, CTA, compartilhar, Instagram, rodapé e capa. | Corrigido |
| 44 | **Slug reservado** (`home` sobrescreveria `/og/home.png`; também `og`, `rss`, `404`…). | Média | Erro no build (`SLUG_RESERVADOS`) e no verificador. Testado com `home`. | Corrigido |
| 45 | Botão do **cabeçalho** não dizia de qual artigo veio o clique. | Baixa | `utm_campaign` = slug da página (ou `home`). Conferido no HTML gerado. | Corrigido |
| 46 | Verificador sem avisos de leitura/medição. | Baixa | Avisos: frase >30 palavras, "clique", hinário único citado, link `hinoteca.com.br` sem `utm_`, `tags` vazias. Testado com post de propósito ruim. | Corrigido |
| 47 | Documentação: `MANUTENCAO.md` mandava captura recortada na capa; cabeçalho do `estilizar-tela.mjs` ensinava legenda no `title`. | Baixa | Ambos alinhados à convenção atual. | Corrigido |
| 48 | Skill sem regras de **escopo** (uma pergunta; fronteira com a Ajuda), **quando usar**, **estado salvo** e **alternar hinário**. | Média | Quatro regras novas em "Antes de escrever" e "Regras editoriais". | Corrigido |

Decididos **não fazer** (com motivo): anterior/próximo (ordem cronológica não serve a tutoriais), índice automático (textos de 300–700 palavras), tempo de leitura (ruído em 2–3 min), HowTo/FAQ (rich result aposentado), UTM no endereço do artigo para o Instagram (cria variantes de URL). Esperam gatilho: páginas de tag (uma tag com ≥5 posts), miniaturas na home (~8 posts).

## Rodada 6 — tags fechadas, miniaturas, busca, chips e paginação (2026-12-01)

Decisão do dono após parecer do UX e do especialista em artigos: recursos prontos e **dormentes**, que ligam sozinhos pelo número de posts.

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 49 | **Tags livres lidas de dois jeitos**: o ícone da capa normalizava acento/caixa e o "Leia também" comparava o texto exato (`violao` ≠ `violão`), sem aviso. | Alta | Lista fechada `src/config/tags.mjs` (id, nome, ícone) como fonte única; schema `z.enum`, 1–3 por post, sem repetição; verificador barra. Testado: tag fora da lista falha o build e o `checar`. Post atual migrado (`violão` → `violao`). | Corrigido |
| 50 | Lista da home só com texto (seca com poucos posts). | Média | Miniatura = a **própria capa** do artigo (azulejo da marca), 96×50 no celular e 160×84 a partir de 640px, `alt=""`, WebP responsivo, `lazy`; card inteiro clicável (link do título estendido). Sem capa, o texto ocupa a largura toda. | Corrigido |
| 51 | Sem busca. | Média | Campo único (56px, 18px, rótulo visível, botão Buscar), motor da Central (prefixo por termo; título 3, tag 2, descrição 1; sem acento/caixa); filtra a lista no lugar. **Aparece a partir de 4 posts** (`SEARCH_MIN`). Zero resultado repete o termo e oferece "Ver todos" e a Central. | Corrigido |
| 52 | Sem filtro por assunto. | Baixa | Chips (`button aria-pressed`, sem URL) só para tags com 2+ posts que não cobrem todos; barra com 2+ chips, máx. 6. Somam com o texto. | Corrigido |
| 53 | Lista longa. | Média | Paginação no cliente, 6 por página (`PAGE_SIZE`), só aparece com mais de 6 resultados; mesma barra em celular, tablet e desktop (botões de 48px); a lista completa fica no HTML (rastreável, funciona sem JS). Testado em 390, 820 e 1440: sem estouro lateral. | Corrigido |

Testado com 8 posts temporários (removidos): prefixo, tag sem acento, caixa alta, dois termos, zero resultado, limpar, chip, chip + texto, página 2 e retorno à ordem por data. Com 1 post nada disso aparece. **Ainda não existe:** página `/tag/x/` indexável (gatilho: 5+ posts na tag e introdução escrita) e Pagefind (só passando de ~60 posts).

## Rodada 7 — textos fixos dos componentes (2026-12-01)

Pedido do dono: o rótulo "Em poucas palavras" (componente repetido em N artigos) deve ser curto e humano; analisar os textos fixos semelhantes. Pareceres do branding e do usuário-alvo (leitor de 45–70 anos no celular).

| # | Gap | Gravidade | Correção | Estado |
|---|---|---|---|---|
| 54 | Rótulo **"Em poucas palavras:"** digitado em 6 lugares (artigo, CSS, verificador, 3 docs) e frágil: o CSS pintava como resumo qualquer citação que começasse com negrito; leitor de tela anunciava como citação. | Alta | Campo `resumo:` no frontmatter; o site desenha `<aside aria-labelledby>` com o rótulo **"Resumo"** (branding e dono; o usuário-alvo preferia "Resumindo:" só por emendar na frase, o que deixa de valer com rótulo em título). Texto escapado (só `**negrito**`), testado com `<script>`. CSS próprio `.resumo`. Verificador: erro se digitado no corpo, aviso sem `resumo:` em passo a passo. | Corrigido |
| 55 | **Resumo longo**: ação só na 3ª linha do celular (6 linhas). | Média | Ação primeiro; hinários vão para o 1º parágrafo; 4 linhas. | Corrigido |
| 56 | Seção final "Se algo não funcionar" **idêntica em todo artigo e digitada à mão**. | Média | Vem do site como "Precisa de ajuda?" ("Mande um e-mail para… ou veja as respostas na Central de Ajuda"); verificador avisa se o autor escrever a sua. | Corrigido |
| 57 | **CTA padrão** contraditório ("escolha um hino" + botão "Ver hinários", igual ao cabeçalho). | Média | "Quer ver na prática?" + "Escolher um hino". | Corrigido |
| 58 | Três nomes para a mesma lista ("Voltar aos artigos", "Ver os artigos", "Ver todos os artigos") e "Voltar" enganava quem chega pelo Google. | Baixa | "Todos os artigos" (link, seta escondida do leitor de tela) e "Ver todos os artigos" (botão da 404 e da busca, sem seta). | Corrigido |
| 59 | Microcopy: "Acompanhe" (a rede diz "Seguir"); chip "Offline" (anglicismo); busca vazia misturava infinitivo e imperativo; 404 culpava o leitor ("digitado errado"); erro de cópia sem aviso ao leitor de tela; nota da home com "conferidos no próprio app" (soa de sistema) e longa. | Baixa | "Siga a Hinoteca no Instagram"; "Sem internet"; "Veja todos os artigos ou procure…"; "O endereço pode ter mudado."; erro anunciado no `aria-live` ("Não conseguimos copiar o link"); nota "Feitos pela equipe da Hinoteca. Algum problema no app? Veja a Central de Ajuda."; placeholder da busca com contraste; setas da paginação escondidas do leitor de tela. | Corrigido |
| 60 | Skill sem regras para **textos de componente**. | Média | Seção "Textos fixos do site" (11 regras: comprimento, verbos, uma ação um nome, culpa do site, palavra do app, neutro entre hinários, teste com o leitor). | Corrigido |

Divergências decididas: "Link copiado" fica curto (o usuário-alvo queria "É só colar na conversa"); "Escreva para" virou "Mande um e-mail para" (usuário-alvo: parte do público não usa e-mail). A nota da home deixou de dizer "conferidos": a conferência continua registrada em `verifiedAt` (não aparece na página).

