import type { KeyboardEvent } from 'react'
import { getTabbableElements } from '../focus'

/** Tab goes around the panel instead of leaving it. */
export const keepFocusInside = (
  event: KeyboardEvent<HTMLElement>,
  panel: HTMLElement,
) => {
  const tabbable = getTabbableElements(panel)
  if (tabbable.length === 0) {
    event.preventDefault()
    panel.focus()

    return
  }

  const first = tabbable[0]
  const last = tabbable.at(-1)

  if (!first || !last) return
  if (
    event.shiftKey &&
    (document.activeElement === first || document.activeElement === panel)
  ) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
