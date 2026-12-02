# A1.02 em uma coluna

O commit [73f2415c](https://github.com/Langyspace/langyspace-ui/commit/73f2415c5c25019ecd6c482986956357747cbdd4) ativou duas colunas no A1.02. O commit [82b8239c](https://github.com/Langyspace/langyspace-ui/commit/82b8239c5d6d424def01aba51b480ee665286ebb) reforçou a tipografia e fixou a posição das respostas à esquerda. O teste de layout passou a exigir essa disposição ao compartilhar a tela. Esta revisão adota o layout de uma coluna no renderer das práticas ilustradas e testa a geometria depois do ajuste de escala do slide.

As capturas de antes usam a revisão `cecefd9f0dd50f8d0e7a56a67bc25b13c2a48ee1`. As de depois usam o código versionado junto a elas. Cada par registra o mesmo slide e estado no modo escuro, a 1366 × 768, 390 × 844 ou 844 × 390. O primeiro exercício inclui tentativa errada e resposta correta no desktop.

Na página 7 a 1366 × 768, o texto das respostas passa de 45 px para 28 px e a primeira linha passa de 114 px para 49 px. Em retrato as respostas medem 16 px. Em paisagem a 844 × 390, a escala aplicada pelo deck mantém a atividade inteira visível e o texto mede cerca de 10 px.

O teste existente cobre nove slides em seis dimensões e a interação do quiz incorporado ao dever. Ele exige título alinhado, arte visível completa e do mesmo tamanho das respostas, uma alternativa por linha e distância dos botões do rodapé.
