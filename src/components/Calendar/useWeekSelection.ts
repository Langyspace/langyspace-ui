import { useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import {
  getNeighbourSlot,
  getScheduleSelection,
  isSelectableScheduleSlot,
} from './selection'
import type {
  ScheduleCalendarBodyProps,
  ScheduleCalendarSlot,
} from './ScheduleCalendar.types'

/** Selects a range of times by dragging or with Shift and the arrows. */
export function useWeekSelection({
  days,
  onSlotClick,
  onSlotSelection,
  slots,
}: Pick<
  ScheduleCalendarBodyProps,
  'days' | 'onSlotClick' | 'onSlotSelection' | 'slots'
>) {
  const [anchor, setAnchor] = useState<ScheduleCalendarSlot>()
  const [target, setTarget] = useState<ScheduleCalendarSlot>()
  const suppressClickRef = useRef(false)
  const buttonsRef = useRef(new Map<string, HTMLButtonElement>())
  const selected = useMemo(
    () => getScheduleSelection(days, slots, anchor, target),
    [anchor, days, slots, target],
  )
  const selectedIds = new Set(selected.map((slot) => slot.id))
  const reset = () => {
    setAnchor(undefined)
    setTarget(undefined)
  }
  const finish = (slot?: ScheduleCalendarSlot, pointer = false) => {
    if (!anchor) return
    const selection = getScheduleSelection(days, slots, anchor, slot ?? target)
    if (selection.length > 1) {
      suppressClickRef.current = pointer
      onSlotSelection?.(selection.map((item) => item.id))
    }
    reset()
  }
  const keyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    slot?: ScheduleCalendarSlot,
  ) => {
    suppressClickRef.current = false
    if (!slot) return
    if (event.key === 'Escape') {
      reset()

      return
    }
    if (anchor && event.key === 'Enter') {
      event.preventDefault()
      finish(slot)

      return
    }
    if (!event.shiftKey || !onSlotSelection || !event.key.startsWith('Arrow'))
      return
    const next = getNeighbourSlot(event.key, slot, { days, slots })
    if (!next) return
    event.preventDefault()
    if (!anchor && isSelectableScheduleSlot(slot)) setAnchor(slot)
    setTarget(next)
    buttonsRef.current.get(next.id)?.focus()
  }

  return {
    getSlotHandlers: (slot?: ScheduleCalendarSlot) => ({
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
        keyDown(event, slot)
      },
      onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
        suppressClickRef.current = false
        if (
          event.button === 0 &&
          event.pointerType !== 'touch' &&
          onSlotSelection &&
          isSelectableScheduleSlot(slot)
        ) {
          setAnchor(slot)
          setTarget(slot)
        }
      },
      onPointerEnter: () => {
        if (anchor && slot) setTarget(slot)
      },
      onPointerUp: () => {
        finish(slot, true)
      },
      onClick: () => {
        if (suppressClickRef.current) {
          suppressClickRef.current = false

          return
        }
        if (isSelectableScheduleSlot(slot)) onSlotClick?.(slot.id)
      },
    }),
    registerButton: (
      slot: ScheduleCalendarSlot | undefined,
      element: HTMLButtonElement | null,
    ) => {
      if (slot && element) buttonsRef.current.set(slot.id, element)
      else if (slot) buttonsRef.current.delete(slot.id)
    },
    reset,
    selectedIds,
  }
}
