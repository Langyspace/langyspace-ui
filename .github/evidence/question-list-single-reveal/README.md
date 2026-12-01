# Abertura única em Questions

1º de dezembro de 2026. A captura anterior usa `4b8b78194f5aa657c397ab0bf6894335f772963b`. A captura posterior corresponde à revisão que adiciona este registro. O PR aguarda revisão visual.

O ajuste usa o espaço do slide para acomodar a lista, que antes tinha rolagem própria. A composição de vídeo divide a largura disponível em duas colunas mais próximas e alinha ambas pelo topo. O slide mede a dica ou resposta de maior altura de cada lista para que abrir um card preserve a escala.

## Verificações

- A página 17 no Chromium manteve os quatro enunciados e a lâmpada visíveis com todos os cards fechados e após abrir as perguntas 3 e 4 em sequência. O painel tinha 70 px de conteúdo em rolagem a 1280 × 720 com os cards fechados. Após o ajuste, o excesso medido foi 0 px nos tamanhos da tabela.
- O texto renderizou a 18 px em 1280 × 720, 1280 × 620 e 390 × 844. Em 1024 × 620, a escala ficou em aproximadamente 16 px. O tema claro foi verificado em 1280 × 720. As capturas registram a interface durante o carregamento do vídeo. A execução do trecho não integrou a verificação de layout.
- Os testes da abertura exclusiva, do encaixe e dos sons de interação passaram. A integração da nova interação passou em `MaterialContent94.test.tsx`. Os outros três casos desse arquivo também falham na baseline.

## Comparações

| Antes | Depois |
| --- | --- |
| **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="before/dev-720-closed.png" alt="Antes" width="400"> | **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="after/dev-720-closed.png" alt="Depois" width="400"> |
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
