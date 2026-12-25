import { CalendarWeekGrid } from './CalendarElements'
import { formatScheduleMinute, isSelectableScheduleSlot } from './selection'
import * as Styled from './ScheduleCalendar.styles'
import type { ScheduleCalendarBodyProps } from './ScheduleCalendar.types'
import { resolveScheduleCalendarLabels } from './scheduleCalendarLabels'
import { useWeekSelection } from './useWeekSelection'
import { WeekEvent } from './WeekEvent'

const defaultTimeRange = { startMinute: 480, endMinute: 1320 } as const

export function WeekView({
  days,
  events,
  labels,
  slots,
  timeRange = defaultTimeRange,
  onOpenEvent,
  onSlotClick,
  onSlotSelection,
}: ScheduleCalendarBodyProps) {
  const text = resolveScheduleCalendarLabels(labels)
  const times = Array.from(
    { length: Math.ceil((timeRange.endMinute - timeRange.startMinute) / 30) },
    (_, index) => timeRange.startMinute + index * 30,
  )
  const { getSlotHandlers, registerButton, reset, selectedIds } =
    useWeekSelection({ days, onSlotClick, onSlotSelection, slots })

  return (
    <CalendarWeekGrid onPointerLeave={reset} onPointerCancel={reset}>
      <Styled.Header />
      {days.map((day) => (
        <Styled.Header $today={day.today} key={day.id}>
          <Styled.Weekday>{day.shortLabel}</Styled.Weekday>
          <Styled.DayNumber aria-current={day.today ? 'date' : undefined}>
            {String(day.dayNumber).padStart(2, '0')}
            {day.today && <Styled.TodayDot />}
          </Styled.DayNumber>
        </Styled.Header>
      ))}
      <Styled.HourColumn aria-hidden="true">
        {times.map((minute) => (
          <Styled.Time key={minute}>{formatScheduleMinute(minute)}</Styled.Time>
        ))}
      </Styled.HourColumn>
      {days.map((day) => (
        <Styled.Column key={day.id}>
          {times.map((minute) => {
            const slot = slots.find(
              (item) =>
                item.dateKey === day.dateKey && item.startMinute === minute,
            )
            const interactive = isSelectableScheduleSlot(slot)

            return (
              <Styled.Slot
                key={minute}
                ref={(element) => {
                  registerButton(slot, element)
                }}
                tone={
                  slot?.state === 'available' || slot?.state === 'occupied'
                    ? 'neutral'
                    : 'muted'
                }
                selected={Boolean(slot && selectedIds.has(slot.id))}
                aria-pressed={Boolean(slot && selectedIds.has(slot.id))}
                aria-label={
                  slot?.label ??
                  text.unavailableSlot(
                    `${day.label} ${formatScheduleMinute(minute)}`,
                  )
                }
                aria-disabled={!interactive}
                tabIndex={interactive ? 0 : -1}
                title={slot?.label}
                data-calendar-slot-id={slot?.id}
                data-calendar-start-minute={minute}
                {...getSlotHandlers(slot)}
              />
            )
          })}
          {events
            .filter((event) => event.dateKey === day.dateKey)
            .map((event) => (
              <WeekEvent
                key={event.id}
                event={event}
                rangeStart={timeRange.startMinute}
                onOpen={onOpenEvent}
              />
            ))}
        </Styled.Column>
      ))}
    </CalendarWeekGrid>
  )
}
