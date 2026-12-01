# Abertura única em Questions

1º de dezembro de 2026. A captura anterior usa `4b8b78194f5aa657c397ab0bf6894335f772963b`. A captura posterior corresponde à revisão que atualiza este registro. O PR aguarda revisão visual.

Cada card com dica mostra uma lâmpada ao lado direito do enunciado. Abrir uma dica ou resposta recolhe qualquer outra na mesma lista. O ajuste reserva espaço para o maior apoio individual. A composição de vídeo divide a largura disponível em duas colunas mais próximas e alinha ambas pelo topo.

## Verificações

- No Chromium, a página 17 mostrou os quatro enunciados sem rolagem nos tamanhos da tabela. Um clique abriu a quarta dica diretamente, com os outros cards fechados. A lâmpada ficou à direita do enunciado em todos os tamanhos testados. A dica e a resposta também foram verificadas por teclado nos testes focados.
- Em 1280 × 720 e 390 × 844, os enunciados renderizaram a 18 px. Em 1280 × 620, renderizaram a 17,8 px e em 1024 × 620 a 16,5 px. O tema claro foi verificado em 1280 × 720. As capturas registram a interface durante o carregamento do vídeo.
- Os testes da abertura exclusiva, do encaixe e dos sons de interação passaram. O teste do componente integrado aos materiais também passou. As falhas restantes em `MaterialContent94.test.tsx`, `ReadingPassage.test.tsx` e `VideoExcerpt.test.tsx` foram reproduzidas na baseline.

## Comparações

| Antes | Depois |
| --- | --- |
| **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="before/dev-720-closed.png" alt="Antes" width="400"> | **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="after/dev-720-closed.png" alt="Depois" width="400"> |
| **First day p. 17 · abrir a dica da pergunta 4 · 1280 × 720**<br><img src="before/dev-720-hint.png" alt="Antes" width="400"> | **First day p. 17 · abrir a dica da pergunta 4 · 1280 × 720**<br><img src="after/dev-720-hint.png" alt="Depois" width="400"> |
| **First day p. 17 · clique nas perguntas 3 e 4 · 1280 × 720**<br><img src="before/dev-720-open.png" alt="Antes" width="400"> | **First day p. 17 · clique nas perguntas 3 e 4 · 1280 × 720**<br><img src="after/dev-720-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tela baixa · 1280 × 620**<br><img src="before/dev-620-open.png" alt="Antes" width="400"> | **First day p. 17 · tela baixa · 1280 × 620**<br><img src="after/dev-620-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tela estreita e baixa · 1024 × 620**<br><img src="before/dev-1024-open.png" alt="Antes" width="400"> | **First day p. 17 · tela estreita e baixa · 1024 × 620**<br><img src="after/dev-1024-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tema claro · 1280 × 720**<br><img src="before/dev-light-open.png" alt="Antes" width="400"> | **First day p. 17 · tema claro · 1280 × 720**<br><img src="after/dev-light-open.png" alt="Depois" width="400"> |
| **First day p. 17 · Questions · 390 × 844**<br><img src="before/dev-mobile-open.png" alt="Antes" width="400"> | **First day p. 17 · Questions · 390 × 844**<br><img src="after/dev-mobile-open.png" alt="Depois" width="400"> |
| **QuestionList · padrão · 1280 × 720**<br><img src="before/question-list-default.png" alt="Antes" width="400"> | **QuestionList · padrão · 1280 × 720**<br><img src="after/question-list-default.png" alt="Depois" width="400"> |
| **QuestionList · pergunta longa · 1280 × 720**<br><img src="before/question-list-long.png" alt="Antes" width="400"> | **QuestionList · pergunta longa · 1280 × 720**<br><img src="after/question-list-long.png" alt="Depois" width="400"> |
| **QuestionList · pergunta longa no celular · 390 × 844**<br><img src="before/question-list-narrow.png" alt="Antes" width="400"> | **QuestionList · pergunta longa no celular · 390 × 844**<br><img src="after/question-list-narrow.png" alt="Depois" width="400"> |
| **QuestionList · ao lado do diálogo · 1280 × 720**<br><img src="before/question-list-dialogue.png" alt="Antes" width="400"> | **QuestionList · ao lado do diálogo · 1280 × 720**<br><img src="after/question-list-dialogue.png" alt="Depois" width="400"> |
| **QuestionList · seis perguntas · 1280 × 720**<br><img src="before/question-list-compact.png" alt="Antes" width="400"> | **QuestionList · seis perguntas · 1280 × 720**<br><img src="after/question-list-compact.png" alt="Depois" width="400"> |
