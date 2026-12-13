import type { ScheduleCalendarEvent } from './ScheduleCalendar.types'

export interface EventTitleProps {
  event: ScheduleCalendarEvent
}

export interface FittedTitleProps {
  title: string
  alternatives: readonly string[]
}
