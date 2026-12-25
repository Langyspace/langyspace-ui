import { useEffect, useRef } from 'react'
import {
  clampPageOffset,
  findEnteredSlide,
  getPageOffset,
  getScrollableHeight,
  getScrollProgress,
  getSlides,
  getSlideTop,
  readPageGeometry,
} from './slideGeometry'
import type { SlideObserverOptions } from './SlideDeck.types'
import { isSlideMovementPending } from './useSlideGestures'

/** Reports the page on screen and keeps it there when the viewport or a page changes size. */
export function useSlideObserver({
  activeRef,
  idsKey,
  movementTargetRef,
  navigationMode,
  onPageReached,
  onProgress,
  requestedRef,
  viewportRef,
}: SlideObserverOptions) {
  const pageReachedRef = useRef(onPageReached)
  useEffect(() => {
    pageReachedRef.current = onPageReached
  }, [onPageReached])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const slides = getSlides(viewport)
    const findSlide = (id: string | undefined) =>
      slides.find((slide) => slide.dataset.slideId === id)
    const readSize = () => `${viewport.clientWidth}:${viewport.clientHeight}`
    let lastSize = readSize()
    let lastPageGeometry = readPageGeometry(slides)
    let pageOffset = 0

    // Reveals/fonts can resize a page without resizing the viewport. Keep
    // the same logical page and clamp only its existing content offset.
    const restoreAnchor = () => {
      const movement = movementTargetRef.current
      movementTargetRef.current = undefined
      const anchor = findSlide(
        movement?.pageId ?? requestedRef.current ?? activeRef.current,
      )
      if (!anchor) return
      const offset = movement
        ? 0
        : clampPageOffset(viewport, anchor, pageOffset)
      const destination = movement?.alignEnd
        ? Math.max(0, getScrollableHeight(viewport))
        : getSlideTop(viewport, anchor) + offset
      if (movement || Math.abs(viewport.scrollTop - destination) > 2)
        viewport.scrollTo({ top: destination, behavior: 'instant' })
    }
    const reportPage = () => {
      const current =
        findEnteredSlide(viewport, slides) ??
        findSlide(activeRef.current) ??
        slides[0]
      const id = current?.dataset.slideId
      if (id === requestedRef.current) requestedRef.current = undefined
      pageOffset = current ? getPageOffset(viewport, current) : 0
      if (id === activeRef.current) return
      activeRef.current = id
      pageReachedRef.current(id)
    }
    const update = (pagesChanged = false) => {
      const size = readSize()
      if (size !== lastSize || (pagesChanged && navigationMode === 'pages')) {
        restoreAnchor()
        lastSize = readSize()
      }
      isSlideMovementPending(viewport, movementTargetRef)
      onProgress(getScrollProgress(viewport))
      reportPage()
    }
    const onScroll = () => {
      update()
    }
    viewport.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(() => {
      const geometry = readPageGeometry(slides)
      const changed = geometry !== lastPageGeometry
      lastPageGeometry = geometry
      update(changed)
    })
    observer.observe(viewport)
    slides.forEach((slide) => {
      observer.observe(slide)
    })
    update()
    return () => {
      viewport.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [
    activeRef,
    idsKey,
    movementTargetRef,
    navigationMode,
    onProgress,
    requestedRef,
    viewportRef,
  ])
}
