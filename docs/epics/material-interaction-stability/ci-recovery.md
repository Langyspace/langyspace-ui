# Recuperação do CI da biblioteca

O [CI da main](https://github.com/Langyspace/langyspace-ui/actions/runs/47079347629) reproduziu as falhas do [CI do PR #124](https://github.com/Langyspace/langyspace-ui/actions/runs/47087854876). O Teacher #254 usa o artefato neutro da fonte `4db2c4a887cc15944ab84a078c214118040a14e6`. A revisão `c3a038a4babe86d7bc11fc04ce5e1f5c77e98f37` passou nos checks do Teacher e na [publicação de teste em staging](https://github.com/Langyspace/langyspace-teacher/actions/runs/47087469760). Margarida aprovou explicitamente a revisão visual em 3 de dezembro. As correções de CI seguem na biblioteca, sobre a `main`, para preservar o artefato que ela revisou.

## Primeira etapa

- Medir os contêineres das barras no teste de composição. A seleção anterior também encontrava os rótulos internos e testava a altura de um deles no lugar da segunda série. A verificação de layout preserva as duas alturas esperadas.
- Usar a capa existente do Frontend na prévia fora do catálogo. Antes, a ausência da entrada no catálogo interrompia a montagem das 13 stories. Depois, todas as stories passaram. As capturas em 1366 × 768 e 390 × 700 mostram o mesmo ponto de entrada.
- Dar a cada transcrição seu próprio nome acessível no chat com mais de um áudio, mantendo o texto exibido e a associação ao controle. Identificar a lacuna gráfica com uma função que permite o nome acessível. Os cenários focados em Chromium e sete testes unitários de transcrição passaram.
- Resolver seis diagnósticos da auditoria com os contratos compartilhados de tema, geometria e som, tipos do player e classificação das animações finitas que respeitam movimento reduzido. O snapshot manteve 185 valores e 313 tipos públicos. As alterações da etapa afetam a abertura da prévia Frontend e as convenções de acessibilidade dos exercícios.

## Gates que ainda impedem a promoção

1. Resolver as oito sobrescritas de receitas de `Button` e `IconButton` e os oito imports de estilos privados. Validar o SlideDeck, os dispositivos e os exercícios por variante antes de publicar uma revisão visual desses componentes.
2. Corrigir as outras falhas de Storybook, incluindo contraste, controles aninhados e expectativas de interação desatualizadas. Rodar cobertura depois de desbloquear essa etapa e conferir a auditoria de layout completa depois do teste de composição.
3. Medir a contribuição dos componentes para os bundles e reduzir os maiores crescimentos, preservando as exportações. O bundle integral no PR mediu 469.178 bytes brutos e 121.420 bytes gzip, ante limites de 320.000 e 72.500. A main mediu 469.255 e 121.446 bytes. Há também excesso nos bundles de ações, campos, moléculas, calendário, quiz e flashcards. O CI mantém os limites atuais.
4. Com os gates aprovados, promover o Teacher pelo workflow de staging e confirmar o manifesto servido em produção. A prévia de artes do PR #253 usou o staging compartilhado depois da revisão do #254. Conferir novamente a fila e os SHAs antes de promover.
