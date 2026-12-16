import { fireEvent } from '@testing-library/react'

const PAGE_HEIGHT = 900

/**
 * jsdom has no layout, so a paged deck never observes the page it was asked to open and keeps
 * that page hidden and inert. Gives every page one viewport of height and scrolls to the
 * requested page, as the browser does, then returns it.
 */
export function showSlide(container: HTMLElement, id: string) {
  const viewport = container.querySelector<HTMLElement>(
    '[data-slide-viewport="true"]',
  )
  if (!viewport) throw new Error('The slide viewport is missing.')
  const pages = Array.from(viewport.children) as HTMLElement[]
  const index = pages.findIndex((page) => page.dataset.slideId === id)
  if (index < 0) throw new Error(`The deck has no page "${id}".`)
  let top = 0
  Object.defineProperty(viewport, 'clientHeight', {
    configurable: true,
    get: () => PAGE_HEIGHT,
  })
  Object.defineProperty(viewport, 'scrollHeight', {
    configurable: true,
    get: () => PAGE_HEIGHT * pages.length,
  })
  Object.defineProperty(viewport, 'scrollTop', {
    configurable: true,
    get: () => top,
  })
  viewport.getBoundingClientRect = () => new DOMRect(0, 0, 1440, PAGE_HEIGHT)
  pages.forEach((page, position) => {
    page.getBoundingClientRect = () =>
      new DOMRect(0, position * PAGE_HEIGHT - top, 1440, PAGE_HEIGHT)
  })
  Object.defineProperty(viewport, 'scrollTo', {
    configurable: true,
    value: (options?: ScrollToOptions | number, y?: number) => {
      top = typeof options === 'number' ? (y ?? top) : (options?.top ?? top)
    },
  })
  // First let the deck measure the new viewport (it keeps its own page), then move.
  fireEvent.scroll(viewport)
  top = index * PAGE_HEIGHT
  fireEvent.scroll(viewport)
  const page = pages[index]!
  if (page.hasAttribute('inert') || page.getAttribute('aria-hidden') === 'true')
    throw new Error(`The deck did not expose page "${id}".`)
  return page
}
