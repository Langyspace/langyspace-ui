# B1.04 · Must, might or can?

Base `b77f5d1bb45d62ea962ff1967ac839b6d95dc172`. Impacto visual direto. Revisão em `feat/b104-modais-20261215`. A versão candidata é o commit da branch que contém este registro e as capturas.

## Escopo e critérios de aceite

- Alterar somente a aula B1.04. Manter a capa padrão, revisão do dever, controles, navegação e encerramento da UI Library. Preservar a leitura sobre a mochila, o vídeo de deduções da BBC e os exercícios já cadastrados.
- Seguir o [roteiro](../../materials/planos-a1-c1/aulas/B1.04.md). Oito situações ilustradas, doze falas e quatro perguntas na viagem, quatorze falas com nove lacunas no trabalho, quinze perguntas pessoais e de dedução, com apoio oral.
- A tela de trabalho usa SlidePage, LearningDialogue e QuizOption. A aluna fala antes de clicar. O banco de palavras aceita as duas formas de proibição no item 8, com a mesma opção no replay da conversa. A professora também pode revelar uma lacuna diretamente.
- A explicação usa GrammarTable no formato de padrões da biblioteca. O botão de cada linha revela a resposta. Um clique no exemplo toca sua gravação. Os controles compartilhados revelam o próximo exemplo, todos ou desfazem a última revelação. Nenhum token, estilo, componente público ou comportamento padrão das outras aulas foi alterado.

## Evidências e validação

- Capturas do componente CourseLesson em Chromium, tema escuro, 1366 × 768 e 390 × 844, em `evidence/`. Os exemplos incluem as oito cenas, um erro e um acerto, gramática oculta e revelada, diálogo, compreensão, dicas, lacunas, resposta alternativa, prática pessoal e encerramento oral. Telas novas são identificadas no PR. A capa e a identificação do catálogo usam a mesma ilustração.
- Testes focados em B104Modals, B101Pronunciation e ReadingPassage, 10 casos aprovados. O teste de leitura simula o evento de rolagem e a geometria que o jsdom não fornece. Os sete arquivos TypeScript alterados foram verificados sem diagnósticos.
- Na prévia, a seta avançou da capa até a revisão. O exemplo de gramática tocou no primeiro clique e na repetição. O diálogo da viagem iniciou e a tradução abriu. As duas variantes da oitava lacuna tocaram na atividade e o slide permaneceu no lugar ao completar a sequência.
- Os 45 novos MP3 foram decodificados por inteiro. Hashes conferidos, duração entre 1,07 e 6,64 segundos, pico máximo de −0,31 dBFS. Os seis áudios do vocabulário são os originais. A proveniência dos áudios e das ilustrações está em `stories/materials/Course/b1-04-modals-*-provenance.json`.
- A revisão humana visual e de áudio continua pendente. Ouvir as gravações na aula e registrar os vínculos conforme o [guia de áudio](../../materials/audio-review.md) antes do export publicável. A reprodução externa do vídeo e a recepção da tela em uma chamada real continuam sem verificação. Sem alteração em contas, práticas salvas ou ambientes publicados.

## Revisão das ilustrações

Na primeira prévia, a capa usava 556 × 313 pixels de uma única imagem com nove cenas e cada exercício usava 465 × 310. Em 1920 × 1080, a aula ampliava esses recortes para 910 × 512 e 600 × 400.

A nova capa e as oito situações foram geradas individualmente com o [prompt oficial](../../materials/prompts/langy-illustration-v1.8.txt) e convertidas para WebP sem recorte nem redimensionamento. A capa tem 1672 × 941 pixels e as situações têm 1536 × 1024. O registro de imagens vincula cada página ao original, ao prompt e aos hashes. Permaneceram os seis objetos do vocabulário e todos os áudios.

Os seis testes focados do B1.04 passaram, incluindo a verificação de nove originais independentes. Em Chromium, as nove imagens carregaram sem ampliação ou transbordamento em 390 × 844, 1366 × 768 e 1920 × 1080. As capturas da capa e do aquecimento foram atualizadas nas duas larguras de revisão.
