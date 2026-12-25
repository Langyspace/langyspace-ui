import { getTabbableElements } from '../../internal/focus'

/** Leaves the menu as if Tab had been pressed on its trigger. */
export const focusBesideTrigger = (
  trigger: HTMLElement | null,
  menu: HTMLElement | null,
  backward: boolean,
) => {
  if (!trigger) return

  const tabbables = getTabbableElements(document).filter(
    (element) => !menu?.contains(element),
  )
  const triggerIndex = tabbables.indexOf(trigger)
  const target = tabbables[triggerIndex + (backward ? -1 : 1)]

  if (target) target.focus({ preventScroll: true })
  else trigger.blur()
}

/** The item Home, End or an arrow leads to; the arrows go around the list. */
export const getNextIndex = (
  key: string,
  activeIndex: number,
  itemCount: number,
) => {
  if (key === 'Home') return 0
  if (key === 'End') return itemCount - 1

  return (activeIndex + (key === 'ArrowDown' ? 1 : -1) + itemCount) % itemCount
}
