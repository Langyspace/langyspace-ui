import { useLayoutEffect, useRef, useState } from 'react'
import * as Styled from './SlideDeck.styles'
import type { SlidePageFitProps } from './SlidePageFit.types'

function measureExpandedContent(
  element: HTMLElement,
  body: HTMLElement | null,
) {
  if (!body?.querySelector('[data-question-list], [data-progressive-support]'))
    return { height: element.scrollHeight, answerSpace: 0 }

  // Measure each hidden hint and answer at its real width, then reserve only one per list.
  element.setAttribute('data-measuring-answers', 'all')
  const longestSupports: HTMLElement[] = []
  for (const list of body.querySelectorAll('[data-question-list]')) {
    let longest: HTMLElement | undefined
    let maxHeight = 0
    for (const support of list.querySelectorAll<HTMLElement>(
      '[data-question-support]',
    )) {
      const { height } = support.getBoundingClientRect()
      if (height <= maxHeight) continue
      longest = support
      maxHeight = height
    }
    if (longest) longestSupports.push(longest)
  }
  for (const support of longestSupports)
    support.setAttribute('data-measure-support', '')
  element.setAttribute('data-measuring-answers', '')
  const answerSpace = Math.ceil(
    parseFloat(getComputedStyle(body).height) || body.offsetHeight,
  )
  const height = element.scrollHeight
  element.removeAttribute('data-measuring-answers')
  for (const support of longestSupports)
    support.removeAttribute('data-measure-support')
  return { height, answerSpace }
}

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
      const { height, answerSpace } = measureExpandedContent(element, body)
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
