import { useLayoutEffect, useState } from 'react'
import type { RefObject } from 'react'
import { getActionMenuPosition } from './position'
import type { ActionMenuPosition } from './position'
import type { ActionMenuItem, ActionMenuProps } from './ActionMenu.types'

interface MenuPositionInput {
  align: NonNullable<ActionMenuProps['align']>
  menuOpen: boolean
  items: readonly ActionMenuItem[]
  menuRef: RefObject<HTMLElement | null>
  size: ActionMenuProps['size']
  triggerRef: RefObject<HTMLElement | null>
}

/** Where the open menu fits, measured again whenever its size may have changed. */
export function useMenuPosition({
  align,
  menuOpen,
  items,
  menuRef,
  size,
  triggerRef,
}: MenuPositionInput) {
  const [position, setPosition] = useState<ActionMenuPosition | null>(null)

  useLayoutEffect(() => {
    const menu = menuRef.current
    const trigger = triggerRef.current

    if (!menuOpen || !menu || !trigger) {
      setPosition(null)

      return
    }

    const updatePosition = () => {
      const next = getActionMenuPosition({
        align,
        menu: menu.getBoundingClientRect(),
        trigger: trigger.getBoundingClientRect(),
        viewportHeight: window.innerHeight,
        viewportWidth: window.innerWidth,
      })

      setPosition((current) =>
        current &&
        current.left === next.left &&
        current.top === next.top &&
        current.maxHeight === next.maxHeight &&
        current.placement === next.placement
          ? current
          : next,
      )
    }

    updatePosition()

    // Late size changes, such as a web font finishing to load, move the edges.
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updatePosition)

    observer?.observe(menu)

    return () => {
      observer?.disconnect()
    }
  }, [align, menuOpen, items, menuRef, size, triggerRef])

  return position
}
