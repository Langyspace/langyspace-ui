# DEV.01 · Vocabulário e prática no primeiro dia

Pedido da Margarida em 1º de dezembro de 2026. Impacto renderizado direto. Base para comparação `4b8b78194f5aa657c397ab0bf6894335f772963b`.

1. Registrar a cena e as seis escolhas atuais em 1366 × 768 e 390 × 844. Incluir um exemplo aberto e uma escolha respondida.
2. Implementar os modos de ponto persistente e palavra desde o início no `SceneExplorer`. Manter a abertura do exemplo, o áudio e o foco ao fechar.
3. Aplicar palavras visíveis na cena da DEV.01 e reformular as seis perguntas para avaliar o inglês das situações apresentadas. Preservar os IDs e usar a mesma largura para o título e a área da escolha.
4. Conferir os seis pares termo/exemplo/áudio, a resposta de cada questão, a largura do título, a geometria dos rótulos e as capturas comparáveis. Abrir PR visual para revisão humana.

Na apresentação da professora, a cena fica na página 3, as seis escolhas nas páginas 4–9 e a primeira conversa na página 10. As escolhas entram imediatamente após a atividade de vocabulário. A mesma cena ocupa a segunda página na apresentação que abre diretamente após a capa. A sequência é identificada pelos IDs `toolkit` e `s_choice_*` em ambos os modos.

## Gabarito e vínculo com a cena

Cada pergunta aparece no título branco. O subtítulo orienta a professora a buscar evidência na imagem. As alternativas vêm abaixo da ilustração.

| Página | Termo    | Pista que decide a resposta                                                                     | Gabarito                                 |
| ------ | -------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 4      | access   | O cadeado está fechado na tela do projeto.                                                      | _She needs access to open the project._  |
| 5      | task     | A checklist está ao lado do esboço de login, que a desenvolvedora aponta.                       | _Design the sign-in screen._             |
| 6      | update   | Duas marcações de conclusão e uma etapa em aberto aparecem na mensagem.                         | _Two steps are done. One is still open._ |
| 7      | deadline | Uma bandeira marca uma única data do calendário, repetindo a referência da cena de vocabulário. | _The deadline for the work._             |
| 8      | feedback | A colega aponta o campo ao lado do aviso de revisão na tela.                                    | _Feedback on the sign-in screen._        |
| 9      | blocker  | O sinal de parada separa a primeira etapa concluída da seguinte.                                | _A blocker is stopping the next step._   |

## Ilustrações

Cena gerada pelo ImageGen integrado a partir do [prompt da mesa](scene-prompt.txt). Original `exec-bfd1cdb6-f5b2-4178-9031-cf1fe4fcc727.png` com SHA-256 `11395387c55d084eae0400d9bb8cb5f3d228ce67fa10d7b0f45dd8709d6ff50d`. Exportação WebP sem recorte em 1672 × 941, SHA-256 `43584f293fc32253a9328245cfb9c5063228ddff9d6a7b2dd5335d2f616d2be6`. Prompts e hashes das escolhas ficam no [registro de mídia da lição](../../../stories/materials/DevFirstDay/choice-image-provenance.json).

## Verificação e estado da entrega

- Comparativos do leitor em 1366 × 768 e 390 × 844 na pasta `.github/evidence/dev-first-day-vocabulary`. Incluem a página 3 fechada e com exemplo, as seis escolhas e a primeira conversa, além da primeira escolha após responder. No leitor, avançar da cena abre as seis escolhas nas páginas 4–9 antes da primeira conversa na 10. As seis perguntas ficam em uma linha a 1366 px e se distinguem do subtítulo menor e cinza nas duas larguras. Título, imagem e alternativas compartilham a coluna.
- O Chromium iniciou e repetiu os seis MP3 existentes nas duas larguras. Conferiu rótulos em uma linha, cena estável, foco devolvido à palavra ao fechar e tentativa incorreta seguida de acerto em cada exercício. Na revisão do balão, verificou que a seta aponta para cada rótulo, com o enunciado e as outras palavras visíveis nas duas larguras. Storybook confirmou a persistência visual do ponto e o retorno de foco por teclado nas duas larguras.
- Quatro testes focados passaram, incluindo a associação de palavra, exemplo e gravação, a descoberta por ponto e o contrato das imagens das escolhas. Declarações TypeScript e `check:api` passaram. Sete falhas em verificações antigas de geometria ou autoplay também se reproduziram na `main` da baseline. Na revisão das perguntas, passaram os dois testes do catálogo, incluindo a verificação de título interrogativo, instrução separada e ausência de lacunas.
- Entrega preparada para revisão visual humana. As gravações foram verificadas por reprodução no navegador. A escuta humana e a publicação nos portais ficam pendentes.
