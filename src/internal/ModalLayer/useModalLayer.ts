import { useCallback, useEffect, useRef, useState } from 'react'
import {
  isTopModalLayer,
  registerModalLayer,
  unregisterModalLayer,
} from './stack'
import type { ModalLayerProps } from './ModalLayer.types'
import { getTabbableElements } from '../focus'

/** Puts the panel on the stack of layers while open, takes the focus there and gives it back. */
export function useModalLayer({
  canUseDOM,
  dismissal,
  fallbackFocusRef,
  initialFocusRef,
  onClose,
  open,
  returnFocusRef,
}: Pick<
  ModalLayerProps,
  'fallbackFocusRef' | 'initialFocusRef' | 'onClose' | 'open' | 'returnFocusRef'
> & {
  canUseDOM: boolean
  dismissal: NonNullable<ModalLayerProps['dismissal']>
}) {
  const [layerOrder, setLayerOrder] = useState<number | null>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<ReturnType<typeof registerModalLayer> | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const isTopLayer = useCallback(
    () => Boolean(layerRef.current && isTopModalLayer(layerRef.current.id)),
    [],
  )

  const restoreFocus = useCallback(() => {
    const target =
      [
        returnFocusRef?.current,
        triggerRef.current,
        fallbackFocusRef?.current,
      ].find((element) => element?.isConnected) ??
      document.querySelector<HTMLElement>('main')

    target?.focus({ preventScroll: true })
  }, [fallbackFocusRef, returnFocusRef])

  const deactivate = useCallback(() => {
    const layer = layerRef.current
    if (!layer) return

    unregisterModalLayer(layer.id)
    layerRef.current = null
    setLayerOrder(null)
    restoreFocus()
  }, [restoreFocus])

  useEffect(() => {
    if (!open) {
      deactivate()

      return
    }
    if (layerRef.current || !backdropRef.current || !panelRef.current) return

    triggerRef.current = document.activeElement as HTMLElement | null
    layerRef.current = registerModalLayer(backdropRef.current)
    setLayerOrder(layerRef.current.order)
    const focusTarget =
      initialFocusRef?.current ??
      panelRef.current.querySelector<HTMLElement>(
        '[data-overlay-initial-focus="true"]',
      ) ??
      getTabbableElements(panelRef.current)[0] ??
      panelRef.current
    focusTarget.focus({ preventScroll: true })
  }, [canUseDOM, deactivate, initialFocusRef, open])

  useEffect(() => deactivate, [deactivate])

  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.key !== 'Escape' ||
        !isTopLayer() ||
        !['escape-and-backdrop', 'escape-only'].includes(dismissal)
      ) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      onClose()
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [dismissal, isTopLayer, onClose, open])

  return { backdropRef, isTopLayer, layerOrder, panelRef }
}
