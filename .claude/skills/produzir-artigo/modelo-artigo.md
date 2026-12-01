---
# MODELO: nada abaixo foi conferido no app. Substitua cada [colchete] pelo que a TELA do app mostra
# (procedimento no SKILL.md) e preencha verifiedAt com a data da conferência.
title: "Como [fazer a tarefa]"
description: "[A solução em uma frase, começando pelo que fazer.] [Um detalhe útil.]"
# Caixa "Resumo" (o rótulo vem do site): a ação primeiro, depois onde fica e se é gratuito ou Apoiador. Até ~300 caracteres. **negrito** vale.
resumo: "[Toque em **[botão]** para …. É gratuito / é do plano Apoiador.]"
pubDate: AAAA-MM-DD
verifiedAt: AAAA-MM-DD
tags: ["[id de src/config/tags.mjs, assunto principal primeiro]", "[outro id, no máximo 3]"]
draft: false
# Capa: rode `npm run capa -- <slug>`; ele escreve cover e coverAlt aqui sozinho.
# Ícone opcional (senão a primeira tag reconhecida escolhe): coverIcon: "arrow-up-down"
# Chamada final (a UTM entra sozinha). Rótulo de ação específico; /hinarios se o recurso fica dentro de um hino.
cta:
  text: "[Convite curto para ver na prática.]"
  label: "[Ação específica]"
  url: "https://hinoteca.com.br/[rota]"
---

[Primeiro parágrafo: o problema do leitor e, em uma frase, em quais hinários funciona (Hinário 5 CCB, Hinos Avulsos CCB e Harpa Cristã).]

## [Fazendo a tarefa]

1. [Passo com o **nome exato do botão** em negrito.]
2. [Passo.]
3. [Passo.]

<!-- Passo a passo SEMPRE leva screenshot (npm run tela). A legenda fica na linha logo abaixo, em itálico: -->
![[O que a tela mostra e o que está destacado, com 40+ caracteres]](../../assets/telas/<slug>-<nome>.png)
*`1` [Primeiro destaque] `2` [Segundo destaque]*  <!-- um número entre crases por destaque da imagem -->

## [Se o Android e o iPhone diferem, uma seção para cada]

[Só se diferirem.]

<!-- Não escreva "Precisa de ajuda?": a seção (suporte + Central de Ajuda) vem do site. -->
