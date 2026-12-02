# Espaçamento dos balões de diálogo

Comparação em Chromium no Storybook. A referência anterior é o commit
`4b8b78194f5aa657c397ab0bf6894335f772963b`. As capturas posteriores deste
primeiro conjunto correspondem à revisão `cb2fd4ed5e8ad95f4492098c5486bd1a2f851fd8`. O tema é o mesmo em cada par. A janela tem
1280 × 900 ou 390 × 844. Em 390 px, o slide 15 foi aberto na aba **Questions**.
Capturas idênticas usam o mesmo arquivo nas duas colunas do PR.

Na página 15 de **First day**, o intervalo medido no desktop passou de 114–123 px
nos estados inicial, dica e exemplo para 6 px nos três. Em **Get access to the
project**, passou de 75–91 px para 6 px. Em ambas as páginas, o intervalo no
celular ficou em 8 px. A ação de ajuda continuou no fim da coluna. **Daily**,
**Describe a problem** e a story **Footer reply support** cobrem diálogos
representativos com várias falas e na altura natural.

O teste de regressão mede uma conversa compacta com conteúdo curto e longo
antes e depois de esticar a coluna. As duas variantes falhavam na referência
anterior e passam com a correção. A variante com ajuda também verifica a
posição do botão no fim da coluna. A verificação das declarações do pacote
passou. [Medições](measurements.json)

A revisão de cor e responsividade tem [comparativos próprios](responsive/README.md).

O quadro **Ready / Blocked** da página 16 tem [comparativos de redimensionamento](laptop-board/README.md).

A revisão do seletor compacto tem [comparativos de alinhamento das abas](centered-tabs/README.md).

A [página 13 também mantém os três status lado a lado](daily-board/README.md).
