# Quadro dentro do laptop durante o redimensionamento

Referência anterior do PR em `6a5b92e04002d76f1483b283d28683aedaca1b04`.
Comparamos a página 16 de **First day** e outro quadro de dois status em
**Developer English · Study** no Storybook com Chromium.

Ao reduzir a janela de 900 para 860 px, o quadro **Ready / Blocked** passava
para duas linhas e o laptop crescia de 358 para 555 px. Com a correção, as duas
colunas ficam lado a lado e a altura passa de 354 para 337 px. A redução de
550 para 500 px também deixa de aumentar a altura do laptop.

Os dois status permaneceram lado a lado nas 26 larguras verificadas entre
320 e 1280 px. O teste de regressão cruza os dois pontos de mudança de
layout do quadro nos dois sentidos e verifica a altura e o conteúdo visível.
As capturas de **Give a useful work update** confirmaram o comportamento
já existente para o quadro de três status.

[Medições](measurements.json)
