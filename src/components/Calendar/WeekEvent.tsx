import * as Styled from './ScheduleCalendar.styles'
import type { WeekEventProps } from './WeekEvent.types'

/** A lesson placed on the week grid by its time and duration. */
export function WeekEvent({ event, rangeStart, onOpen }: WeekEventProps) {
  const height = (event.durationMinutes / 60) * 56 - 2

  return (
    <Styled.Event
      tone={event.tone ?? 'neutral'}
      $top={((event.startMinute - rangeStart) / 60) * 56}
      $height={height}
      aria-label={event.label}
      title={event.label}
      data-compact={event.durationMinutes <= 30}
      data-calendar-class-id={event.id}
      onClick={() => {
        onOpen(event.id)
      }}
    >
      <Styled.EventTime>{event.timeLabel}</Styled.EventTime>
      <Styled.EventName>{event.title}</Styled.EventName>
      {height > 50 && event.detail && (
        <Styled.EventDetail>{event.detail}</Styled.EventDetail>
      )}
    </Styled.Event>
  )
}
