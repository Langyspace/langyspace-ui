# Estabilidade das interações nos materiais

Relatos da Sofia na revisão de 2 de dezembro. Impacto renderizado direto. A referência publicada pelo Teacher aponta para o mesmo commit que a base local, `b9a3b788332db4d51e004b7d4c769e45d8067d7d`.

## Escala e posição ao interagir

1. Reproduzir no Teacher a seleção nos quatro materiais. Comparar a escala, a posição do título e a altura das alternativas antes de selecionar, ao mostrar acerto ou erro e ao reiniciar a aula.
2. Reservar a largura da marca de correção em `QuizOption`. A escolha usa o mesmo controle no curso e nos materiais para desenvolvedores. O encaixe calcula corretamente a escala necessária após a altura mudar.
3. Reservar no DEV.06 o espaço das situações do exercício oral com o mesmo layout das bolhas. Conferir os roteiros com duas e três situações, a opção em foco e a reinicialização da ajuda.
4. Capturar a revisão em desktop e celular e abrir PR visual para a base `main`.

Em produção, B2.03 4/6 passou de 0,906 para 0,876 em 390 × 700. DEV.01 5/6 passou de 0,766 para 0,734 em 1366 × 768. No DEV.06 a terceira opção de _Name support you actually need_ passou de 0,800 para 0,765 no desktop. Em _Agree on your next step_, o título subiu de 185,1 para 143,9 px ao escolher _Renegotiate_. As legendas sobrepostas da simulação de chamada mantiveram escala e posição nas mesmas larguras.

## Alinhamento de mídia e perguntas

- A1.05, _Buy fruit at the market_ e _Place Kim’s order_. Os painéis compartilham a linha superior no desktop. Conferir a grade de referências com os quatro nomes completos e a apresentação no celular. Usar as variantes existentes.
- A2.03, _Watch and answer_. O vídeo e as perguntas começam no mesmo eixo vertical em 1366 × 768. As abas são verificadas em 390 px, inclusive na janela de 700 px de altura.
- A1.02, _Speaking practice_. A publicação atual já contém o empilhamento das alternativas. Conferir se há regressão residual de tamanho antes de incluir um ajuste específico.

## Integração

O PR #117 trabalha no cálculo de suporte de perguntas do deck. Esta frente mantém a correção de alternativas em `QuizOption` e a de situações na composição do exercício oral. A adoção do catálogo no Teacher deve usar um único manifesto de fonte aprovado com as revisões pertinentes.

## Resultado da validação

Chrome com o mesmo conteúdo em produção e na prévia local. As capturas usam o tema escuro, sem dados de alunas. O arquivo `manifest.json` do Teacher foi consultado antes e depois da investigação.

| Caso                                          | Produção de referência                                                                           | Revisão local                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| B2.03 · 4/6 · 390 × 700                       | Escala 0,906 → 0,876                                                                             | Escala 0,849 do início ao reinício                                                                             |
| DEV.01 · 5/6 · 1366 × 768                     | Escala 0,766 → 0,734                                                                             | Escala 0,734 do início ao reinício                                                                             |
| DEV.05 · seis telas, alternativa C            | Escala e posição estáveis nas três resoluções medidas                                            | Escala e posição estáveis nas seis telas                                                                       |
| DEV.06 · 2/6 · 1366 × 768                     | Escala 0,800 → 0,765                                                                             | Escala 0,765 do início ao reinício                                                                             |
| DEV.06 · Agree on your next step · 1366 × 768 | Título em y = 185,1 → 143,9 px                                                                   | Título em y = 108,2 px e escala 1 nas três situações e com apoio aberto                                        |
| A1.05 · duas atividades com a grade de frutas | As legendas inferiores ficam cortadas pela área rolável                                          | Os quatro nomes ficam visíveis junto das perguntas. Topos alinhados no desktop e conteúdo empilhado no celular |
| A2.03 · Watch and answer                      | Topos alinhados em 800, 1024 e 1366 px. Em 390 px, Video e Questions usam abas                   | Composição verificada. O teste observou o espaço do player e as abas, com o vídeo externo ainda carregando     |
| A1.02 · Speaking practice                     | Nome e número de telefone têm opções em coluna, com escala 1 nas duas resoluções móveis testadas | Mesmas medidas desses exercícios. Ajuste específico de A1.02 dispensado                                        |

As 30 combinações de exercício ilustrado e viewport mantiveram posição do título, largura da imagem e tamanho de cada alternativa antes e depois da seleção e do reinício. O teclado ativou as opções, o erro manteve o foco na alternativa e o acerto preservou o bloqueio nativo da rodada. No DEV.06, clicar no seletor conserva o foco nele e reinicia as ajudas. Cada aba mantém sua própria escala. Alternar situações, abrir a dica e revelar o modelo mantém posição e escala enquanto a aba está aberta.

O Playwright também executou a nova story _Stable Answer Feedback_ em 1366 × 768 e 390 × 700, com verificação da largura do texto, altura do botão, foco e reinício. O runner local Vitest/Storybook falhou ao importar o setup a partir das dependências compartilhadas do worktree. A story foi montada pelo Vite para a verificação no navegador.

A reserva da marca e a das falas mais longas são calculadas desde o primeiro estado. Em telas baixas, isso pode escolher antecipadamente uma escala menor, como no B2.03. A disposição da A1.05 usa a densidade compacta existente para que todas as frutas e perguntas permaneçam juntas.

As 62 linhas de revisão estão em `.github/evidence/material-interaction-stability`. A adoção do catálogo pelo Teacher aguarda a revisão humana das imagens desta versão. Produção segue no manifesto `b9a3b788`.
