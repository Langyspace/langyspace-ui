import { styled } from 'styled-components'
import {
  CalendarTimeSlot,
  TimelineEvent,
  CalendarEvent,
} from './CalendarElements'
import {
  CalendarMonthGridRoot,
  CalendarWeekGridRoot,
} from './CalendarElements.styles'
import { Pressable } from '../Pressable'
import { theme } from '../../foundations/theme/theme'

export const Root = styled.section.withConfig({
  componentId: 'lsui-sc-schedule-calendar',
})`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  &[data-fit-grid] {
    container: schedule / inline-size;
    ${CalendarWeekGridRoot} {
      min-width: 0;
      grid-template-columns: 3.5rem repeat(7, minmax(0, 1fr));
    }
    ${CalendarMonthGridRoot} {
      min-width: 0;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      @container schedule (max-width: 58rem) {
        > div {
          padding-inline: ${theme.spacing[1]};
        }
      }
    }
  }
`

export const Desktop = styled.div`
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  @media (max-width: ${theme.breakpoints.mobileShell}) {
    display: none;
  }
`

export const Header = styled.div<{ $today?: boolean }>`
  position: sticky;
  top: 0;
  z-index: 2;
  padding: ${theme.spacing[3]} ${theme.spacing[2]};
  border-right: 1px solid ${theme.colors.border.subtle};
  border-bottom: 1px solid ${theme.colors.border.subtle};
  color: ${({ $today }) => ($today ? theme.semantic.foreground.brand : theme.colors.text.primary)};
  background: ${theme.colors.palette.white};
`

export const Weekday = styled.div`
  color: ${theme.colors.text.muted};
  font-family: ${"'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace"};
  font-size: 0.625rem;
  letter-spacing: 0.08em;
`

export const DayNumber = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing[1]};
  margin-top: ${theme.spacing[1]};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.bold};
`

export const TodayDot = styled.span`
  width: 0.375rem;
  height: 0.375rem;
  border-radius: ${theme.radius.pill};
  background: ${theme.colors.accent.primary};
`

export const HourColumn = styled.div`
  border-right: 1px solid ${theme.colors.border.subtle};
`

export const Time = styled.div`
  height: 1.75rem;
  box-sizing: border-box;
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  border-bottom: 1px solid ${theme.colors.border.subtle};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xs};
  font-variant-numeric: tabular-nums;
  &:nth-child(even) {
    color: ${theme.colors.text.muted};
  }
`

export const Column = styled.div`
  position: relative;
  border-right: 1px solid ${theme.colors.border.subtle};
  &:last-child {
    border-right: 0;
  }
`

export const Slot = styled(CalendarTimeSlot)`
  height: 1.75rem;
  min-height: 1.75rem;
  padding: 0;
  &:nth-child(odd) {
    border-bottom-style: dashed;
  }
  &:focus-visible {
    outline: 3px solid ${theme.semantic.foreground.brand};
    outline-offset: -3px;
  }
  &[aria-pressed='true'] {
    box-shadow: inset 0 0 0 2px ${theme.semantic.foreground.brand};
  }
`

export const Event = styled(TimelineEvent)<{
  $height: number
  $top: number
}>`
  &&&& {
    height: ${({ $height }) => $height}px;
    top: ${({ $top }) => $top}px;
  }
  box-sizing: border-box;
  min-height: 1.5rem;
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  line-height: 1.25;
  &:focus-visible {
    outline: 3px solid ${theme.semantic.foreground.brand};
    outline-offset: -3px;
  }
  [data-fit-grid] & {
    @container schedule (max-width: 58rem) {
      padding-inline: ${theme.spacing[1]};
      gap: 2px;
    }
  }
  &[data-compact='true'] {
    display: flex;
    align-items: center;
    gap: ${theme.spacing[1]};
    padding-top: 0;
    padding-bottom: 0;
  }
`

export const EventTime = styled.span`
  flex-shrink: 0;
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.bold};
  font-variant-numeric: tabular-nums;
`

export const EventName = styled.span`
  display: block;
  min-width: 0;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const EventDetail = styled.div`
  margin-top: ${theme.spacing[1]};
  font-size: ${theme.typography.fontSize.xs};
  opacity: 0.8;
`

export const MonthWeekdays = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(7.5rem, 1fr));
  min-width: 52.5rem;
  [data-fit-grid] & {
    min-width: 0;
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
  background: ${theme.colors.palette.neutral[200]};
`

export const MonthWeekday = styled.div`
  padding: ${theme.spacing[3]};
  border-right: 1px solid ${theme.colors.border.subtle};
  color: ${theme.colors.text.muted};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const MonthEvents = styled.div`
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: ${theme.spacing[1]};
  position: relative;
  pointer-events: none;
  > button {
    pointer-events: auto;
  }
`

export const Candidates = styled.span`
  position: absolute;
  width: 0;
  height: 0;
  visibility: hidden;
  overflow: hidden;
  pointer-events: none;
  > span {
    display: block;
    width: max-content;
    white-space: nowrap;
  }
`

export const MonthEvent = styled(CalendarEvent)`
  &[data-adaptive='true'] {
    border-inline-start: 3px solid ${theme.semantic.border.strong};
    row-gap: 2px;
    column-gap: ${theme.spacing[1]};
    padding: ${theme.spacing[1]} ${theme.spacing[2]};
    justify-items: start;
    color: ${theme.colors.text.primary};
    background: ${theme.colors.palette.neutral[200]};
    &[data-tone='success'] {
      border-inline-start-color: ${theme.semantic.status.success.indicator};
      color: ${theme.semantic.status.success.foreground};
      background: ${theme.semantic.status.success.background};
    }
    &[data-tone='muted'] {
      color: ${theme.colors.text.muted};
      border-inline-start-color: ${theme.colors.palette.neutral[500]};
      text-decoration: line-through;
    }
    @container schedule (max-width: 45rem) {
      padding-inline: ${theme.spacing[1]};
      column-gap: 4px;
    }
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    ${EventName} {
      grid-column: 1 / -1;
      justify-self: stretch;
      min-width: 0;
    }
    ${EventTime} {
      grid-column: 1;
    }
  }
  width: 100%;
  min-height: 1.5rem;
  overflow: hidden;
  &:focus-visible {
    outline: 3px solid ${theme.semantic.foreground.brand};
    outline-offset: 2px;
  }
`

export const Badge = styled.span`
  flex-shrink: 0;
  padding: 0 ${theme.spacing[1]};
  border: 1px solid currentColor;
  @container schedule (max-width: 45rem) {
    padding: 0;
    border: 0;
  }
  border-radius: ${'0.25rem'};
  font-size: 0.625rem;
  font-weight: ${theme.typography.fontWeight.semibold};
`

export const More = styled(Pressable)`
  align-self: flex-start;
  margin-top: ${theme.spacing[1]};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${theme.colors.text.muted};
  font-size: ${theme.typography.fontSize.xs};
`
