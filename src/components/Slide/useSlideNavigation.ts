import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { getScrollableHeight, getSlides, getSlideTop } from './slideGeometry'
import type {
  SlideDeckProps,
  SlideJumpOptions,
  SlideMovementTarget,
} from './SlideDeck.types'
import {
  hasNativeSlideScroll,
  SLIDE_EDITABLE_SELECTOR,
  useSlideGestures,
} from './useSlideGestures'
import { useSlideObserver } from './useSlideObserver'

const ARROW_SCROLL_PX = 40

function shouldIgnoreSlideKey(event: KeyboardEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return true
  if (
    event.target instanceof Element &&
    event.target.closest(SLIDE_EDITABLE_SELECTOR)
  )
    return true
  if (
    hasNativeSlideScroll(event.target) &&
    ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(
      event.key,
    )
  )
    return true
  return false
}

/** Which way a key moves through the pages, if it moves at all. */
function getKeyDirection(key: string) {
  if (['PageDown', 'ArrowDown', 'ArrowRight'].includes(key)) return 1
  return ['PageUp', 'ArrowUp', 'ArrowLeft'].includes(key) ? -1 : undefined
}

/** A continuous document scrolls by itself unless the focus is outside of it. */
function scrollFromOutside(
  event: KeyboardEvent<HTMLDivElement>,
  viewport: HTMLElement | null,
) {
  const { key, target } = event
  if (!viewport || !(target instanceof Node) || viewport.contains(target))
    return
  if (!['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp'].includes(key)) return
  event.preventDefault()
  const distance = key.startsWith('Page')
    ? viewport.clientHeight
    : ARROW_SCROLL_PX
  viewport.scrollTo({
    top: viewport.scrollTop + (key.endsWith('Down') ? distance : -distance),
    behavior: 'instant',
  })
}

// Leaving a page must not strand keyboard focus in its hidden input.
// Header/overlay focus stays with its owner; exercise state stays mounted.
function releaseFocus(viewport: HTMLElement, pageId: string | undefined) {
  const focused = document.activeElement
  if (!(focused instanceof Element) || !viewport.contains(focused)) return
  const focusedPage = focused
    .closest('[data-slide-id]')
    ?.getAttribute('data-slide-id')
  if (focusedPage !== pageId) viewport.focus({ preventScroll: true })
}

/**
 * Pages reported to a controlled consumer that it has not acknowledged yet. It may
 * commit an earlier callback after a later page has already been observed.
 */
function useReportedPages() {
  const reportedIdsRef = useRef<string[]>([])
  const report = useCallback((id: string) => {
    reportedIdsRef.current = [...reportedIdsRef.current, id].slice(-32)
  }, [])
  const acknowledge = useCallback((id: string) => {
    const echo = reportedIdsRef.current.indexOf(id)
    if (echo >= 0) reportedIdsRef.current.splice(0, echo + 1)
    return echo >= 0
  }, [])
  const forget = useCallback(() => {
    reportedIdsRef.current = []
  }, [])
  return { acknowledge, forget, report }
}

export function useSlideNavigation({
  pages,
  pageId,
  onPageChange,
  navigationMode = 'pages',
}: Pick<
  SlideDeckProps,
  'pages' | 'pageId' | 'onPageChange' | 'navigationMode'
>) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [observedId, setObservedId] = useState(pages[0]?.id)
  const [progress, setProgress] = useState(0)
  const activeRef = useRef(pages[0]?.id)
  const movementTargetRef = useRef<SlideMovementTarget | undefined>(undefined)
  const requestedRef = useRef<string | undefined>(undefined)
  const firstRequestRef = useRef(true)
  const { acknowledge, forget, report } = useReportedPages()
  const idsKey = JSON.stringify(pages.map((page) => page.id))
  const previousRequestRef = useRef({ pageId, idsKey: '' })
  const index = Math.max(
    0,
    pages.findIndex((page) => page.id === observedId),
  )

  const goToIndex = useCallback(
    (
      nextIndex: number,
      { alignEnd = false, behavior }: SlideJumpOptions = {},
    ) => {
      const viewport = viewportRef.current
      const target = viewport?.children[nextIndex]
      if (!viewport || !(target instanceof HTMLElement)) return
      const targetId = target.dataset.slideId
      requestedRef.current = targetId
      // Scroll only this viewport; scrollIntoView could move a surrounding portal/iframe too.
      const top = alignEnd
        ? Math.max(0, getScrollableHeight(viewport))
        : getSlideTop(viewport, target)
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      movementTargetRef.current = targetId
        ? { pageId: targetId, alignEnd }
        : undefined
      viewport.scrollTo({
        top,
        behavior: behavior ?? (reduced ? 'instant' : 'smooth'),
      })
      releaseFocus(viewport, targetId)
    },
    [],
  )

  const step = useCallback(
    (direction: 1 | -1) => {
      const viewport = viewportRef.current
      if (!viewport) return
      const slides = getSlides(viewport)
      const currentId = movementTargetRef.current?.pageId ?? activeRef.current
      const current = Math.max(
        0,
        slides.findIndex((slide) => slide.dataset.slideId === currentId),
      )
      const next = Math.min(slides.length - 1, Math.max(0, current + direction))
      if (next !== current) goToIndex(next)
    },
    [goToIndex],
  )

  useSlideGestures({
    viewportRef,
    navigationMode,
    idsKey,
    onStep: step,
  })

  useSlideObserver({
    activeRef,
    idsKey,
    movementTargetRef,
    navigationMode,
    onPageReached: (id) => {
      setObservedId(id)
      if (id === undefined || !onPageChange) return
      // Pages crossed on the way to a requested one are not a choice of the reader.
      const movement = movementTargetRef.current
      if (movement && movement.pageId !== id) return
      if (previousRequestRef.current.pageId !== undefined) report(id)
      onPageChange(id)
    },
    onProgress: setProgress,
    requestedRef,
    viewportRef,
  })

  useEffect(() => {
    const initial = firstRequestRef.current
    const previous = previousRequestRef.current
    if (!initial && previous.pageId === pageId && previous.idsKey === idsKey)
      return
    firstRequestRef.current = false
    previousRequestRef.current = { pageId, idsKey }
    if (previous.idsKey !== idsKey || pageId === undefined) forget()
    // Acknowledge pending reports without scrolling.
    if (pageId === undefined || acknowledge(pageId)) return
    const known = [
      observedId,
      activeRef.current,
      movementTargetRef.current?.pageId,
    ]
    if (known.includes(pageId)) return
    forget()
    const viewport = viewportRef.current
    if (!viewport) return
    const target = getSlides(viewport).findIndex(
      (slide) => slide.dataset.slideId === pageId,
    )
    // Initial deep links must not animate through intermediate snap stops and
    // report those pages back to a controlled consumer before reaching the target.
    if (target >= 0)
      goToIndex(target, { behavior: initial ? 'instant' : undefined })
  }, [pageId, idsKey, observedId, goToIndex, acknowledge, forget])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (shouldIgnoreSlideKey(event)) return
    if (event.key === 'Home' || event.key === 'End') {
      const alignEnd = event.key === 'End'
      event.preventDefault()
      goToIndex(alignEnd ? pages.length - 1 : 0, { alignEnd })
      return
    }
    if (navigationMode === 'continuous') {
      scrollFromOutside(event, viewportRef.current)
      return
    }
    const direction = getKeyDirection(event.key)
    if (!direction) return
    event.preventDefault()
    step(direction)
  }

  return { viewportRef, index, progress, goToIndex, step, onKeyDown }
}
