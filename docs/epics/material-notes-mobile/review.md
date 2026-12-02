# Revisão de materiais no celular

O material aberto no celular serve para a professora consultar a aula antes de ministrá-la no laptop e para o aluno percorrer os materiais aos quais tem acesso. A apresentação em viewport compacto mantém a leitura e a navegação entre páginas. Notes e seleção de aluna aparecem no desktop do Teacher. A regra compartilhada trata como compacto um viewport de até 700 px ou com toque como ponteiro principal.

O seletor e o botão Notes usam a mesma regra. A implementação anterior do painel de Notes no celular foi retirada do material e do Teacher. O código de abrir Notes agora cuida apenas da janela do desktop. O rascunho continua disponível nessa janela e tem título e subtítulo que esclarecem o destino local. O contrato de título do editor é opcional.

## Validação

A comparação usa UI `74986d254453a595cf8ecfa571e55dddc6bc2af7` e Teacher `c47cf2d5a766b8a09d22d79a8a9df2e28a0ba5d0` na base. O ensaio usa os componentes reais da A1.01 e da A1.02, em um bundle local focado, com autenticação, agenda e armazenamento de aula simulados.

- A1.01 em Apresentar a 320 e 390 px e A1.02 no visualizador a 390 px. As capturas com o painel fechado mostram a remoção dos dois controles. A revisão avançou para a próxima página em cada caso e manteve a apresentação aberta.
- Mudança de 701 para 700 px e de volta a 701 em uma viewport com mouse. A cada mudança, ambos os controles acompanharam o layout. O tablet de toque a 820 px manteve a interface compacta.
- A renderização com audiência Student em viewport de toque abriu a A1.01 e avançou de página sem os controles Teacher. A liberação de materiais continua sob controle do portal do aluno.
- No desktop, a seleção ficou disponível, a janela Notes salvou na mesma aula e o rascunho de desktop reabriu o texto local. O editor não exibe a mensagem avulsa “Salvo na aula”.
- Oito testes focados de audiência, redimensionamento e Notes passaram. A declaração de tipos passou com o novo título opcional e o relatório de API reflete apenas essa adição.

## Integração

O artefato neutro coordenado do Teacher precisa incluir esta revisão da UI junto com o portal do PR Teacher #242. O bundle de teste serve às evidências dos fluxos. Os PRs dependem de aprovação visual.
