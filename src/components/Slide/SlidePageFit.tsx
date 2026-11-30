import { useLayoutEffect, useRef, useState } from 'react'
import * as Styled from './SlideDeck.styles'
import type { SlidePageFitProps } from './SlidePageFit.types'

/** Measure support before it is opened so only the question cards change during the activity. */
export function SlidePageFit({ children }: SlidePageFitProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ scale: 1, answerSpace: 0 })
  useLayoutEffect(() => {
    const element = contentRef.current
    const frame = element?.parentElement
    if (!element || !frame) return
    let observedContent: Element | null = null
    const measure = () => {
      if (!frame.clientHeight || !element.scrollHeight) return
      const body = element.querySelector<HTMLElement>('[data-slide-body]')
      const child = body?.firstElementChild ?? null
      if (child !== observedContent) {
        if (observedContent) observer.unobserve(observedContent)
        if (child) observer.observe(child)
        observedContent = child
      }
      const reserve = body?.querySelector(
        '[data-question-list], [data-progressive-support]',
      )
      if (reserve) element.setAttribute('data-measuring-answers', '')
      const answerSpace =
        reserve && body
          ? Math.ceil(
              parseFloat(getComputedStyle(body).height) || body.offsetHeight,
            )
          : 0
      const height = element.scrollHeight
      if (reserve) element.removeAttribute('data-measuring-answers')
      const frameStyle = getComputedStyle(frame)
      const available =
        frame.clientHeight -
        (parseFloat(frameStyle.paddingTop) || 0) -
        (parseFloat(frameStyle.paddingBottom) || 0)
      const widthScale = element.offsetWidth
        ? frame.clientWidth / element.offsetWidth
        : 1
      const scale = Math.min(1, available / height, widthScale)
      setFit((previous) =>
        Math.abs(previous.scale - scale) < 0.001 &&
        previous.answerSpace === answerSpace
          ? previous
          : { scale, answerSpace },
      )
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    observer.observe(frame)
    // A webfont may change hidden line wraps without resizing the visible panel.
    const fonts = element.ownerDocument.fonts
    fonts?.addEventListener('loadingdone', measure)
    measure()
    return () => {
      fonts?.removeEventListener('loadingdone', measure)
      observer.disconnect()
    }
  }, [])
  return (
    <Styled.FitContent
      ref={contentRef}
      $scale={fit.scale}
      $answerSpace={fit.answerSpace}
      data-slide-fit
    >
      {children}
    </Styled.FitContent>
  )
}
