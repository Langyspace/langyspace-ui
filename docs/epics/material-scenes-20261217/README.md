# Quatro cenas para revisão em sala

A base é `3ae69f5ca45d43d5088a5600d2430932491a0b0e` do UI. O manifesto do Teacher indicava `b27bd89cc3513f99edb882e3a55fb0e5d558ced7` em 17/12. Os quatro arquivos originais tinham os mesmos hashes nos dois ambientes.

| Aula  | Slide               | O que conferir                                                         | Estados em 1366 × 768 e 390 × 844 |
| ----- | ------------------- | ---------------------------------------------------------------------- | --------------------------------- |
| A1.09 | s_warmup_bank       | Cliente e caixa têm as mãos livres para a entrega do dinheiro          | Inicial e resposta correta        |
| A2.05 | s_choice_lift       | O motorista está voltado para a amiga na janela aberta do carro        | Inicial e resposta correta        |
| A2.09 | s_choice_change     | A bicicleta tem apoio e os dois adultos estão com os pés no chão       | Inicial e resposta correta        |
| C1.06 | s2, item C106-V81.0 | A mesma personagem compara as duas alternativas, com anatomia coerente | Inicial e primeiro item revelado  |

Comparar no leitor da biblioteca com o mesmo tema, escala e dados. Preservar todas as palavras, respostas, áudios e regiões. Para C1.06, confirmar igualdade de todos os pixels fora da primeira célula e dos vínculos de dever. Sem essa garantia a prancha fica fora da revisão.

## Preparação das quatro cenas

As imagens vieram da ferramenta integrada image_gen com o prompt literal Langy v1.8 e a descrição de cada cena. Os [originais](originals/) ficam na mesma pasta desta revisão. Os prompts completos, caminhos e hashes estão nos arquivos de origem de [A1.09](../../../stories/materials/Course/a1-09-choice-image-provenance.json), [A2.05](../../../stories/materials/Course/a2-05-choice-image-provenance.json), [A2.09](../../../stories/materials/Course/a2-09-choice-image-provenance.json) e no campo `replacement` de [C1.06](../../../stories/materials/Course/image-provenance173.json).

- Em A1.09, a funcionária atende em balcão aberto. As duas mãos que participam da troca estão visíveis e separadas.
- Em A2.05, o motorista apoia o braço na janela. A porta encobre o volante e só o encosto do banco fica atrás dele.
- Em A2.09, os dois adultos estão em lados opostos da bicicleta. É possível ver os quatro sapatos, o descanso e as duas rodas sobre a calçada. A área livre de céu no canto superior esquerdo recebe o marcador 5/6 sem cobrir as pessoas.
- Em C1.06, Ana compara o custo de morar perto do trabalho com o deslocamento de quem mora longe. Os prédios e as moedas se apoiam na mesa. Os braços ficam abaixo da mesa.

Os três quadros de múltipla escolha passaram de 1536 × 1024 para 1200 × 800 com `cwebp -resize 1200 800 -q 93 -m 6`. Todos conservam o quadro completo e a proporção original.

## Conferência do vocabulário e das referências

A primeira janela da prancha C1.06 começa em (3, 3) e mede 505 × 505. A nova ilustração quadrada passou de 1254 × 1254 para 505 × 505. O empacotamento usa a janela exata do cartão e mantém as demais regiões nas coordenadas originais. A comparação RGBA após decodificação por dwebp confirmou a igualdade dos 1.317.839 pixels fora dessa janela e a igualdade dos 255.025 pixels da janela com a cópia preparada para os cartões. O WebP sem perdas da prancha passou de 242.354 para 1.231.404 bytes. Esse é o custo de preservar os demais quadros sem outra compressão com perdas.

O recorte [c1-06/0](../../../stories/materials/Practice/native-scenes173.provenance.json) também alimenta o cartão `course124-c106-v81-0` de B2.03 (7º), B2.11 (7º) e C1.07 (16º). As três pistas dizem “The cheaper flat is farther from work. It's ___ between cost and convenience.” A maquete representa a mesma escolha de custo e distância. Cada conjunto usa o mesmo arquivo WebP de 505 × 505 e mantém o identificador, o exemplo, a tradução, a pista escrita e os áudios. Os demais recortes preservam suas imagens.

Abri os três cartões no celular simulado da página de dever no leitor em desktop. A frente mostra apenas a frase com uma lacuna, pois o cartão não ativa `imageSupportsPrompt`. Ao virar, aparece “This is a trade-off between cost and flexibility”. O vínculo da mídia foi atualizado sem acrescentar ilustração à pista escrita.

## Evidências e validação

A [comparação no leitor da biblioteca](../../../.github/evidence/material-scenes-20261217/) tem 16 pares nas dimensões e nos estados da tabela. A captura usa Chromium com tema escuro, zoom padrão, animações desativadas, dados locais e a mesma seleção antes e depois. A árvore Git de `stories/materials` passou de `ad96036b7030595958be189ac1561cde066c4bd4` para `80170528dcd46af9f6bb07e6c68e5035253db844`. A alteração posterior da base em `a76a0192` afeta apenas documentação.

Os cinco testes de `ClassroomChoices`, `FlashcardsMinimum124` e `HomeworkMedia131` passaram. O leitor abriu as quatro páginas nos dois tamanhos, exibiu as três alternativas, mostrou a seleção correta e revelou o exemplo do primeiro item de vocabulário.

Esta revisão cobre o código da biblioteca e aguarda aceite visual. A adoção nos portais, o envio do arquivo de flashcards ao armazenamento e a validação do conteúdo publicado ficam para a etapa de lançamento.
