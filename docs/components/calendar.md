# Calendário e disponibilidade

A biblioteca apresenta datas/horários já preparados. Regras de agenda, fuso, disponibilidade e recorrência continuam nos produtos. Os componentes de grade são layout; não prometem o padrão ARIA grid e sua navegação completa.

## Composição recomendada

```tsx
import { ScheduleCalendar, type ScheduleCalendarProps } from '@langyspace/ui'

export function PreparedSchedule(props: ScheduleCalendarProps) {
  return <ScheduleCalendar {...props} />
}
```

O produto prepara days/events/slots e callbacks; a UI possui a anatomia privada de mês, semana e agenda compacta. Dias, números e eventos não são exports separados. AvailabilityCalendar continua independente: seleciona disponibilidade, em vez de apresentar uma agenda de aulas.

## AvailabilityCalendar

Seleção controlada de horários disponíveis.

Contrato: days, selectedSlotIds/onToggleSlot, label; helper/selectionLabel e status/action.

Cuidados: O produto calcula compatibilidade/fuso. Um slot indisponível exige motivo; se já estiver selecionado, continua removível. Container query de 56rem organiza dias sem colunas por projeto.

## CalendarControls

Comandos de navegação e identificação do período.

Contrato: label, previousLabel/nextLabel e onPrevious/onNext/onToday; children para legenda.

Cuidados: O produto calcula datas/fuso e fornece callbacks. Hoje é a copy comum atual; não criar flags mensais/semanais para regras de data.

## CalendarScroller

Área rolável e superfície do calendário.

Contrato: children e atributos/ref de div.

Cuidados: Contém as grades largas, preserva overscroll e limites do shell. O produto escolhe nome/tabulação se a região precisar de acesso direto por teclado.

## ScheduleCalendar

Com `fitGrid`, a semana e o mês distribuem as sete colunas na largura do painel. Para formatos estreitos, passe `compactTitles` no evento com alternativas da mais informativa à mais curta. O componente tenta primeiro `title` e reavalia quando a célula ou as fontes mudam. Mantenha `label` completo para leitores de tela e para consulta pelo ponteiro. Na agenda móvel, o título pode ocupar mais de uma linha.

Calendário composto com semana, mês e agenda compacta para telas estreitas. A navegação e os corpos são componentes React privados explícitos.

Contrato: view, days, events, slots, navigation e onOpenEvent; onSlotClick/onSlotSelection e timeRange quando há seleção de horários. Datas e IDs já vêm preparados pelo produto.

Cuidados: o produto mantém fuso, disponibilidade, regras de duração, consultas e persistência. A UI mantém expansão, foco e seleção por ponteiro/teclado. A agenda compacta usa os mesmos dados. Preserve eventos sobre o comando do dia, datas fora do mês, slot indisponível e seleção em intervalos de meia hora. O novo contrato entrou da entrega paralela de calendário já adotada no staging do Teacher; não substituir por cópias antigas ao atualizar a dependência.

## Consulta de dias em materiais

`CalendarMonthGrid density="compact"` ocupa a largura disponível com sete colunas; em contêiner estreito, usa duas colunas sem impor a largura mínima do calendário operacional. O padrão `regular` permanece inalterado. `CalendarDay presentation="vocabulary"` usa as cores do material, nome do dia como botão e `selected` exposto por aria-pressed. O consumidor fornece a ação de áudio em onOpen; a UI não sintetiza nem avalia a resposta. A104 usa os sete nomes e um exemplo curto com on, sem datas fictícias ou números adicionais.
