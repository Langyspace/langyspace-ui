import { useId, useRef } from 'react'
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import * as Styled from './ModalLayer.styles'
import type { ModalLayerProps } from './ModalLayer.types'
import { keepFocusInside } from './focusTrap'
import { useModalLayer } from './useModalLayer'
import { useIsClient } from '../useIsClient'

const getPortalTarget = () =>
  document.getElementById('overlay-root') ?? document.body

export function ModalLayer({
  children,
  closeControl,
  description,
  dismissal = 'escape-and-backdrop',
  fallbackFocusRef,
  footer,
  initialFocusRef,
  kind,
  onClose,
  open,
  panelProps,
  returnFocusRef,
  size = 'md',
  title,
}: ModalLayerProps) {
  const canUseDOM = useIsClient()
  const titleId = useId()
  const descriptionId = useId()
  const backdropId = `${titleId}-backdrop`
  const backdropPressedRef = useRef(false)
  const { backdropRef, isTopLayer, layerOrder, panelRef } = useModalLayer({
    canUseDOM,
    dismissal,
    fallbackFocusRef,
    initialFocusRef,
    onClose,
    open,
    returnFocusRef,
  })

  const portalTarget = canUseDOM ? getPortalTarget() : null
  if (!open || !portalTarget) return null

  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.key !== 'Tab' || !panelRef.current)
      return

    if (!isTopLayer()) return

    keepFocusInside(event, panelRef.current)
  }

  const handleBackdropPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    backdropPressedRef.current = event.target === event.currentTarget
  }

  const handleBackdropPointerUp = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const shouldClose =
      backdropPressedRef.current &&
      event.target === event.currentTarget &&
      dismissal === 'escape-and-backdrop' &&
      isTopLayer()
    backdropPressedRef.current = false
    if (shouldClose) onClose()
  }

  return createPortal(
    <>
      <Styled.Presentation $backdropId={backdropId} $order={layerOrder} />
      <Styled.Backdrop
        id={backdropId}
        ref={backdropRef}
        $kind={kind}
        data-ui-modal-backdrop="true"
        onPointerDown={handleBackdropPointerDown}
        onPointerUp={handleBackdropPointerUp}
      >
        <Styled.Panel
          ref={panelRef}
          $kind={kind}
          $size={size}
          {...panelProps}
          aria-describedby={description ? descriptionId : undefined}
          aria-labelledby={titleId}
          aria-modal="true"
          data-size={size}
          data-ui-modal-layer={kind}
          role="dialog"
          tabIndex={-1}
          onKeyDown={handlePanelKeyDown}
        >
          <Styled.Header $kind={kind}>
            <Styled.Heading $kind={kind}>
              <Styled.Title $kind={kind} id={titleId}>
                {title}
              </Styled.Title>
              {description ? (
                <Styled.Description $kind={kind} id={descriptionId}>
                  {description}
                </Styled.Description>
              ) : null}
            </Styled.Heading>
            {closeControl}
          </Styled.Header>
          <Styled.Body $kind={kind}>{children}</Styled.Body>
          {footer ? (
            <Styled.Footer data-ui-action-group="modal-footer">
              {footer}
            </Styled.Footer>
          ) : null}
        </Styled.Panel>
      </Styled.Backdrop>
    </>,
    portalTarget,
  )
}
