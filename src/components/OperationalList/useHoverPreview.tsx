import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { FocusEvent, PointerEvent, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import * as Styled from './OperationalList.styles'
import type { PreviewPosition } from './ListRow.types'

const opened = 'langyspace:preview-open'

/** Attach triggerProps to a focusable control and render preview beside it. */
export function useHoverPreview(content: ReactNode, id?: string) {
  const generatedId = useId()
  const previewId = id ?? generatedId
  const anchorRef = useRef<HTMLElement | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [pending, setPending] = useState(false)
  const [position, setPosition] = useState<PreviewPosition | null>(null)
  const enabled = Boolean(content)
  const cancel = useCallback(() => {
    clearTimeout(timerRef.current)
  }, [])
  const close = useCallback(() => {
    cancel()
    setPending(false)
    setPosition(null)
  }, [cancel])
  const show = (anchor: HTMLElement) => {
    if (!enabled || !anchor.isConnected) return
    window.dispatchEvent(new CustomEvent(opened, { detail: previewId }))
    cancel()
    setPending(false)
    anchorRef.current = anchor
    const rect = anchor.getBoundingClientRect()
    const above = rect.top >= Math.min(160, window.innerHeight - rect.bottom)
    setPosition({
      left: rect.left,
      edge: above ? window.innerHeight - rect.top : rect.bottom,
      above,
    })
  }
  const leave = () => {
    cancel()
    setPending(false)
    if (position) timerRef.current = setTimeout(close, 130)
  }
  useEffect(() => cancel, [cancel])
  if (!enabled && (pending || position)) {
    setPending(false)
    setPosition(null)
  }
  useEffect(() => {
    if (!enabled) cancel()
  }, [cancel, enabled])
  useEffect(() => {
    if (!enabled || (!position && !pending)) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (position) {
        event.preventDefault()
        event.stopPropagation()
      }
      close()
    }
    const replace = (event: Event) => {
      if ((event as CustomEvent).detail !== previewId) close()
    }
    window.addEventListener(opened, replace)
    window.addEventListener('keydown', dismiss, true)
    window.addEventListener('resize', close)
    window.addEventListener('blur', close)
    window.addEventListener('scroll', close, true)
    return () => {
      window.removeEventListener(opened, replace)
      window.removeEventListener('keydown', dismiss, true)
      window.removeEventListener('resize', close)
      window.removeEventListener('blur', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [enabled, position, pending, previewId, close])
  const triggerProps = {
    'aria-describedby': position && enabled ? previewId : undefined,
    onPointerEnter(event: PointerEvent<HTMLElement>) {
      if (!enabled || event.pointerType !== 'mouse') return
      cancel()
      if (position) return
      const anchor = event.currentTarget
      setPending(true)
      timerRef.current = setTimeout(() => {
        show(anchor)
      }, 220)
    },
    onPointerLeave(event: PointerEvent<HTMLElement>) {
      if (
        event.pointerType === 'mouse' &&
        !event.currentTarget.matches(':focus-visible, :has(:focus-visible)')
      )
        leave()
    },
    onFocus(event: FocusEvent<HTMLElement>) {
      if (event.target.matches(':focus-visible')) show(event.currentTarget)
    },
    onBlur: close,
    onPointerDown: close,
  }
  // Prefer the free space above the control so the next row stays readable.
  const place = useCallback((element: HTMLDivElement | null) => {
    if (!element || !anchorRef.current) return
    const rect = anchorRef.current.getBoundingClientRect()
    const above =
      rect.top >=
      Math.min(element.offsetHeight + 16, window.innerHeight - rect.bottom)
    setPosition((current) =>
      !current || current.above === above
        ? current
        : {
            left: rect.left,
            above,
            edge: above ? window.innerHeight - rect.top : rect.bottom,
          },
    )
  }, [])
  const preview =
    position && enabled
      ? createPortal(
          <Styled.Preview
            ref={place}
            id={previewId}
            role="tooltip"
            $position={position}
            onPointerEnter={cancel}
            onPointerLeave={leave}
          >
            {content}
          </Styled.Preview>,
          document.body,
        )
      : null
  return { triggerProps, preview, show, close }
}
