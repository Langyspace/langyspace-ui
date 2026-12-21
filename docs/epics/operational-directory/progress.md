# Revisão

A variante está implementada, com história e teste de comportamento. O teste de unidade de OperationalList passou em nove casos, além de seis casos do Avatar. A verificação de API conferiu a declaração gerada. Exemplos de desktop e celular usam nomes e contatos fictícios. A revisão visual da equipe acontecerá no consumidor.

A tabela que exige seleção em lote também usa a mesma apresentação por meio de OperationalIdentity. O atalho de teclado e a prévia vêm do componente de linha, sem uma nova implementação.

A revisão do painel de cobrança encontrou valores longos que comprimiam o rótulo até restar uma letra por linha. KeyValueList agora permite a passagem do valor inteiro para a próxima linha quando o par não cabe. O texto e os identificadores podem quebrar dentro da largura disponível. O modo material preserva sua apresentação.

## Calendário

Foram identificadas reticências em semana, mês e pesquisa. A primeira variante exibiu nomes curtos na largura normal, mas o fim de semana continuava fora da área visível ao lado da navegação. A segunda passou a distribuir as sete colunas dentro do painel. A terceira ajustou os tons das situações, o intervalo entre hora e tipo e a localização dos filtros no consumidor. Verificação com 11 larguras entre 320 e 1600 px, 14 testes focados e build de declarações.

Revisão de compatibilidade para o próximo lançamento menor. ScheduleCalendar recebe fitGrid opcional, e os eventos podem fornecer compactTitles. Os campos anteriores e as importações públicas permanecem disponíveis. Consumidores sem as duas opções mantêm o comportamento atual. O Admin usa uma cópia identificada pelo hash do pacote, sem lançamento público neste trabalho.
