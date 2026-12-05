# Centralização dos slides com perguntas

## Diagnóstico

Na página 9 do material de desenvolvedor, em 1366 × 768, a área medida antes de abrir perguntas era de 565 px, com 318 px de diálogo visível. Em 735 × 775, a mesma reserva chegou a 840 px e o deck reduziu a escala para 0,71. O ponto de partida desta revisão é o commit `f375cfd4`.

A medição compartilhada introduzida em `5f467974` dava altura a todas as traduções ocultas do diálogo enquanto media a maior resposta. A revisão `2ba7fcb6` passou a escolher um apoio por lista, mas a regra que expandia traduções continuou ativa. Em telas estreitas, a regra das abas também alinhava o conjunto ao topo.

## Decisão

- Centralizar o conjunto de título, atividade e perguntas nos slides com atividade e perguntas, inclusive na aba ativa do formato estreito.
- Medir apenas a maior dica ou resposta de cada lista visível. A própria grade determina se é a coluna de diálogo ou a de perguntas que dita a altura.
- Medir traduções quando forem abertas. A medição das conversas com apoio progressivo usa o próprio modo.
- Conferir o título, a referência e a escala com o apoio fechado e aberto. Conferir também o vídeo com perguntas e as duas abas em largura estreita.

A entrega desta etapa é uma prévia local para revisão visual.

## Validação local

| Resolução              | Altura medida antes | Altura medida agora | Escala antes | Escala agora |
| ---------------------- | ------------------: | ------------------: | -----------: | -----------: |
| 1366 × 768             |              565 px |              319 px |        0,989 |            1 |
| 1024 × 600             |              585 px |              319 px |        0,777 |            1 |
| 735 × 775              |              840 px |              574 px |        0,714 |        0,993 |
| 390 × 844 (`Activity`) |              848 px |              523 px |        0,762 |            1 |

Na página 9, abrir dica ou resposta preservou a posição do título e a escala em oito resoluções entre 320 × 720 e 1366 × 768. No formato com abas, cada aba centraliza o seu próprio conteúdo. Em formatos baixos ou estreitos, o deck ainda reduz a escala quando o conjunto com o apoio disponível excede a altura disponível.

A prática oral da página 10 também ficou centralizada na aba de perguntas em 390 × 844. Em _Watch and answer_, de _First day_, a abertura da resposta preservou título e escala em 1366 × 768 e 390 × 844, com o estado do player simulado para isolar o layout. A tradução do diálogo continuou disponível sob demanda. Os 31 testes locais de ajuste de slides e perguntas passaram.

## Evidências do PR

As capturas de **Antes** foram refeitas na `main` em `1a5a68f911180eb518065ff682ee407b93a19110`. As capturas de **Depois** usam a correção deste PR sobre a mesma base. As duas versões usam Chrome, tema escuro, o mesmo conteúdo e as mesmas dimensões da janela.

| Tela                                 | Resoluções                                   | Estados                                      |
| ------------------------------------ | -------------------------------------------- | -------------------------------------------- |
| Dev Tech Event · Guided conversation | 1366 × 768, 735 × 775, 580 × 525 e 390 × 844 | Diálogo, perguntas, dica e resposta          |
| Dev Tech Event · Speaking            | 390 × 844                                    | Atividade e perguntas                        |
| A1.03 · DialogueWithQuestions        | 1366 × 768 e 390 × 844                       | Diálogo e resposta                           |
| Dev First Day · Watch and answer     | 1366 × 768 e 390 × 844                       | Estado de vídeo indisponível e resposta      |
| Trial A1 · WarmUp                    | 1366 × 768 e 390 × 844                       | Estado inicial e primeiro modelo progressivo |

As 24 comparações foram capturadas em `.github/evidence/slide-question-sizing`. Os 31 testes locais passaram após atualizar a base. Nos cenários com dica, resposta ou modelo, o título se manteve no lugar e a escala foi preservada nas larguras capturadas.
