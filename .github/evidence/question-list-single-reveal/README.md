# Abertura única em Questions

1º de dezembro de 2026. A captura anterior usa `4b8b78194f5aa657c397ab0bf6894335f772963b`. As capturas de vídeo posteriores correspondem à revisão que atualiza este registro. O PR aguarda revisão visual.

Cada card de leitura, diálogo ou escuta com dica mostra uma lâmpada ao lado direito do enunciado. Abrir uma dica ou resposta recolhe qualquer outra na mesma lista. Nas páginas de vídeo, o card mostra um botão de reprodução quando a resposta tem um segundo confirmado. O enunciado continua revelando a resposta ou o exemplo.

## Segundos verificados

| Material | Pergunta 1 | Pergunta 2 | Pergunta 3 |
| --- | --- | --- | --- |
| First day · página 17 | 1:11 | 0:51 | 1:25 |
| B1.05 | 1:11 | 0:49 | Prática oral |

As marcações vêm das legendas temporizadas do [vídeo oficial](https://www.youtube.com/watch?v=fQcga26aoL8) e foram conferidas com a [transcrição do British Council](https://learnenglish.britishcouncil.org/free-resources/speaking/b1/agreeing-disagreeing). As perguntas abertas ficam com o exemplo revelável. Atividades de outros vídeos aguardam segundos verificados para mostrar o botão.

## Verificações

- O Chromium mostrou os quatro enunciados sem rolagem nos tamanhos da tabela. No celular, o clique mudou o painel para Video. A integração com um player de teste confirmou o segundo de início e o limite de 1:47 em cada botão. A área vazia do vídeo nas capturas corresponde ao player de teste ou ao carregamento na baseline.
- Os 16 testes focados de vídeo e QuestionList passaram, assim como a checagem da API. A auditoria histórica de vídeo também falha na baseline por uma divergência prévia de duração do recorte, 130 versus 132.

## Comparações

| Antes | Depois |
| --- | --- |
| **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="before/dev-720-closed.png" alt="Antes" width="400"> | **First day p. 17 · perguntas fechadas · 1280 × 720**<br><img src="after/dev-720-closed.png" alt="Depois" width="400"> |
| **First day p. 17 · clique nas perguntas 3 e 4 · 1280 × 720**<br><img src="before/dev-720-open.png" alt="Antes" width="400"> | **First day p. 17 · clique nas perguntas 3 e 4 · 1280 × 720**<br><img src="after/dev-720-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tela baixa · 1280 × 620**<br><img src="before/dev-620-open.png" alt="Antes" width="400"> | **First day p. 17 · tela baixa · 1280 × 620**<br><img src="after/dev-620-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tela estreita e baixa · 1024 × 620**<br><img src="before/dev-1024-open.png" alt="Antes" width="400"> | **First day p. 17 · tela estreita e baixa · 1024 × 620**<br><img src="after/dev-1024-open.png" alt="Depois" width="400"> |
| **First day p. 17 · tema claro · 1280 × 720**<br><img src="before/dev-light-open.png" alt="Antes" width="400"> | **First day p. 17 · tema claro · 1280 × 720**<br><img src="after/dev-light-open.png" alt="Depois" width="400"> |
| **First day p. 17 · Questions · 390 × 844**<br><img src="before/dev-mobile-open.png" alt="Antes" width="400"> | **First day p. 17 · Questions · 390 × 844**<br><img src="after/dev-mobile-open.png" alt="Depois" width="400"> |
| **B1.05 · segundos verificados · 1280 × 720**<br><img src="before/course-b105.png" alt="Antes" width="400"> | **B1.05 · segundos verificados · 1280 × 720**<br><img src="after/course-b105.png" alt="Depois" width="400"> |
| **A1.01 · vídeo sem segundos mapeados · 1280 × 720**<br><img src="before/course-a101.png" alt="Antes" width="400"> | **A1.01 · vídeo sem segundos mapeados · 1280 × 720**<br><img src="after/course-a101.png" alt="Depois" width="400"> |
| **QuestionList · padrão · 1280 × 720**<br><img src="before/question-list-default.png" alt="Antes" width="400"> | **QuestionList · padrão · 1280 × 720**<br><img src="after/question-list-default.png" alt="Depois" width="400"> |
| **QuestionList · pergunta longa · 1280 × 720**<br><img src="before/question-list-long.png" alt="Antes" width="400"> | **QuestionList · pergunta longa · 1280 × 720**<br><img src="after/question-list-long.png" alt="Depois" width="400"> |
| **QuestionList · pergunta longa no celular · 390 × 844**<br><img src="before/question-list-narrow.png" alt="Antes" width="400"> | **QuestionList · pergunta longa no celular · 390 × 844**<br><img src="after/question-list-narrow.png" alt="Depois" width="400"> |
| **QuestionList · ao lado do diálogo · 1280 × 720**<br><img src="before/question-list-dialogue.png" alt="Antes" width="400"> | **QuestionList · ao lado do diálogo · 1280 × 720**<br><img src="after/question-list-dialogue.png" alt="Depois" width="400"> |
| **QuestionList · seis perguntas · 1280 × 720**<br><img src="before/question-list-compact.png" alt="Antes" width="400"> | **QuestionList · seis perguntas · 1280 × 720**<br><img src="after/question-list-compact.png" alt="Depois" width="400"> |
