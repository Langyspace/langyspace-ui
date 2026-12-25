import type { ScheduleCalendarEvent } from './ScheduleCalendar.types'

export interface WeekEventProps {
  event: ScheduleCalendarEvent
  /** First minute of the day on the grid. */
  rangeStart: number
  onOpen: (eventId: string) => void
}
