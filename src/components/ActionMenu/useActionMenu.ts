import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { focusBesideTrigger, getNextIndex } from './navigation'
import type { ActionMenuItem, ActionMenuProps } from './ActionMenu.types'
import { useMenuPosition } from './useMenuPosition'
import { useOutsideDismissal } from './useOutsideDismissal'
import { useControllableState } from '../../internal/useControllableState'
import { useIsClient } from '../../internal/useIsClient'

type FocusIntent = 'first' | 'last'

const normalizeItems = (items: readonly ActionMenuItem[]) => [
  ...items.filter((item) => item.tone !== 'danger'),
  ...items.filter((item) => item.tone === 'danger'),
]

const getEnabledItems = (items: readonly ActionMenuItem[]) =>
  items.filter((item) => !item.disabled && !item.loading)

type InteractionProps = Pick<
  ActionMenuProps,
  'align' | 'defaultOpen' | 'items' | 'onOpenChange' | 'open' | 'size'
>

export function useActionMenu({
  align = 'end',
  defaultOpen = false,
  items,
  onOpenChange,
  open,
  size = 'md',
}: InteractionProps) {
  const canUseDOM = useIsClient()
  const [activeItemId, setActiveItemId] = useState<string | null>(null)
  const [isOpen, requestOpen] = useControllableState({
    defaultValue: defaultOpen,
    onChange: onOpenChange,
    value: open,
  })
  const rootRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const itemsRef = useRef(new Map<string, HTMLButtonElement>())
  const focusIntentRef = useRef<FocusIntent>('first')
  const normalizedItems = useMemo(() => normalizeItems(items), [items])
  const isMenuOpen = isOpen && canUseDOM && normalizedItems.length > 0
  const enabledItems = useMemo(
    () => getEnabledItems(normalizedItems),
    [normalizedItems],
  )
  const focusTrigger = useCallback(() => {
    if (triggerRef.current?.isConnected) {
      triggerRef.current.focus({ preventScroll: true })
    }
  }, [])

  const closeMenu = useCallback(
    (restoreFocus: boolean) => {
      requestOpen(false)
      if (restoreFocus) focusTrigger()
    },
    [focusTrigger, requestOpen],
  )

  const focusItem = useCallback((item: ActionMenuItem | undefined) => {
    if (!item) return false

    const node = itemsRef.current.get(item.id)
    if (!node?.isConnected) return false

    setActiveItemId(item.id)
    node.focus({ preventScroll: true })

    return true
  }, [])

  const position = useMenuPosition({
    align,
    menuOpen: isMenuOpen,
    items: normalizedItems,
    menuRef,
    size,
    triggerRef,
  })

  useEffect(() => {
    if (!isMenuOpen || !position || !menuRef.current) return

    const intent = focusIntentRef.current
    focusIntentRef.current = 'first'
    if (
      menuRef.current.contains(document.activeElement) &&
      enabledItems.some((item) => item.id === activeItemId)
    ) {
      return
    }

    const target = intent === 'last' ? enabledItems.at(-1) : enabledItems[0]

    if (!focusItem(target)) {
      setActiveItemId(null)
      menuRef.current.focus({ preventScroll: true })
    }
  }, [activeItemId, enabledItems, focusItem, isMenuOpen, position])

  useOutsideDismissal(isMenuOpen, rootRef, menuRef, closeMenu)

  const openWithIntent = (intent: FocusIntent) => {
    focusIntentRef.current = intent
    if (isOpen) {
      const target = intent === 'last' ? enabledItems.at(-1) : enabledItems[0]
      if (!focusItem(target)) menuRef.current?.focus({ preventScroll: true })

      return
    }

    requestOpen(true)
  }

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

    event.preventDefault()
    openWithIntent(event.key === 'ArrowUp' ? 'last' : 'first')
  }

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      closeMenu(true)

      return
    }

    if (event.key === 'Tab') {
      event.preventDefault()
      requestOpen(false)
      focusBesideTrigger(triggerRef.current, menuRef.current, event.shiftKey)

      return
    }

    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    if (enabledItems.length === 0) return

    const activeIndex = enabledItems.findIndex(
      (item) => item.id === activeItemId,
    )
    focusItem(
      enabledItems[getNextIndex(event.key, activeIndex, enabledItems.length)],
    )
  }

  return {
    activeItemId,
    closeMenu,
    handleMenuKeyDown,
    handleTriggerKeyDown,
    isMenuOpen,
    isOpen,
    itemsRef,
    menuRef,
    normalizedItems,
    openWithIntent,
    position,
    rootRef,
    setActiveItemId,
    triggerRef,
  }
}
