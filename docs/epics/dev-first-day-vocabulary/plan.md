# DEV.01 · Vocabulário e prática no primeiro dia

Pedido da Margarida em 1º de dezembro de 2026. Impacto renderizado direto. Base para comparação `4b8b78194f5aa657c397ab0bf6894335f772963b`.

1. Registrar a cena e as seis escolhas atuais em 1366 × 768 e 390 × 844. Incluir um exemplo aberto e uma escolha respondida.
2. Implementar os modos de ponto persistente e palavra desde o início no `SceneExplorer`. Manter a abertura do exemplo, o áudio e o foco ao fechar.
3. Aplicar palavras visíveis na cena da DEV.01 e reformular as seis perguntas para avaliar o inglês das situações apresentadas. Preservar os IDs e usar a mesma largura para o título e a área da escolha.
4. Conferir os seis pares termo/exemplo/áudio, a resposta de cada questão, a largura do título, a geometria dos rótulos e as capturas comparáveis. Abrir PR visual para revisão humana.

A terceira página é a cena na apresentação da professora, que inclui a retomada do dever. A mesma cena ocupa a segunda página na apresentação que abre diretamente após a capa. A sequência é identificada pelos IDs `toolkit` e `s_choice_*` em ambos os modos.

## Gabarito e vínculo com a cena

| Página | Termo    | Habilidade                            | Evidência que decide a resposta                                                                                            |
| ------ | -------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 5      | access   | Completar um pedido de permissão      | A pessoa não consegue abrir o projeto. _Access_ completa o pedido e nomeia a permissão representada pelo cadeado aberto.   |
| 6      | task     | Identificar uma instrução de trabalho | Kim pede que a pessoa prepare a tela de login primeiro. É uma tarefa atribuída, como o cartão na cena.                     |
| 7      | update   | Escolher como informar andamento      | A pessoa precisa informar o status da tela de login. Dizer que ela está pronta para revisão responde à pergunta.           |
| 8      | deadline | Interpretar um prazo                  | _The deadline is Friday_ estipula quando o trabalho precisa estar pronto, assim como a data marcada na cena.               |
| 9      | feedback | Responder a uma sugestão              | Kim pede um botão mais fácil de encontrar. A resposta agradece e diz o que vai mudar, como nos comentários sobre o esboço. |
| 10     | blocker  | Explicar o que impede o progresso     | O trabalho depende de poder abrir o projeto. A resposta menciona essa condição e a descreve como impedimento.              |

## Ilustrações

Cena gerada pelo ImageGen integrado a partir do [prompt da mesa](scene-prompt.txt). Original `exec-bfd1cdb6-f5b2-4178-9031-cf1fe4fcc727.png` com SHA-256 `11395387c55d084eae0400d9bb8cb5f3d228ce67fa10d7b0f45dd8709d6ff50d`. Exportação WebP sem recorte em 1672 × 941, SHA-256 `43584f293fc32253a9328245cfb9c5063228ddff9d6a7b2dd5335d2f616d2be6`. Prompts e hashes das escolhas ficam no [registro de mídia da lição](../../../stories/materials/DevFirstDay/choice-image-provenance.json).

## Verificação e estado da entrega

- Comparativos do leitor em 1366 × 768 e 390 × 844 na pasta `.github/evidence/dev-first-day-vocabulary`. Incluem a página 3 fechada e com exemplo, as páginas 5–10 e a página 5 após responder. A largura renderizada do cabeçalho da página 5 passou de 460 para 636 px a 1366 px, com uma linha no estado final. Os cabeçalhos, as imagens e as alternativas compartilham a coluna.
- O Chromium iniciou e repetiu os seis MP3 existentes nas duas larguras. Conferiu rótulos em uma linha, cena estável, foco devolvido à palavra ao fechar e tentativa incorreta seguida de acerto em cada exercício. Na revisão do balão, verificou que a seta aponta para cada rótulo, com o enunciado e as outras palavras visíveis nas duas larguras. Storybook confirmou a persistência visual do ponto e o retorno de foco por teclado nas duas larguras.
- Quatro testes focados passaram, incluindo a associação de palavra, exemplo e gravação, a descoberta por ponto e o contrato das imagens das escolhas. Declarações TypeScript e `check:api` passaram. Sete falhas em verificações antigas de geometria ou autoplay também se reproduziram na `main` da baseline.
- Entrega preparada para revisão visual humana. As gravações foram verificadas por reprodução no navegador. A escuta humana e a publicação nos portais ficam pendentes.
