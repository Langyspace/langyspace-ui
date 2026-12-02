# Questions em cor de destaque e duas colunas

A referência destas capturas é a prévia anterior do PR, no commit
`cb2fd4ed5e8ad95f4492098c5486bd1a2f851fd8`. O comparativo principal do PR também
preserva imagens da base original para mostrar a correção de espaçamento junto
com os ajustes posteriores.

A correção usa a cor de destaque de `SlidePage` no título compartilhado das
perguntas. Conferimos a página 15 de **First day**, a escuta de **Developer
English · Study** e o diálogo com perguntas de **B1.01**. O título da página 15
acompanha o destaque do tema escuro e do tema claro.

Na página 15, o celular e as perguntas ficam visíveis juntos a 1280, 390 e
320 px. Conferimos os estados inicial, dica e exemplo nessas larguras e a
transcrição expandida a 390 px. Os controles de reprodução e velocidade ficam
visíveis, e a transcrição continua com rolagem nativa dentro do celular. O teste
em Chromium cobre o título compartilhado, as duas colunas no contêiner estreito,
o nome da professora e a abertura da transcrição.

[Medições de cor, largura e visibilidade](measurements.json)
