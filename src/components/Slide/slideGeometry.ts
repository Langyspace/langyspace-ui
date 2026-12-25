const clamp = (value: number, minimum: number, maximum: number) =>
  Math.max(minimum, Math.min(maximum, value))

export const getSlides = (viewport: HTMLElement) =>
  Array.from(viewport.children).filter(
    (element): element is HTMLElement => element instanceof HTMLElement,
  )

/** Changes when a page moves or grows, even if the viewport does not. */
export const readPageGeometry = (slides: readonly HTMLElement[]) =>
  slides.map((slide) => `${slide.offsetTop}:${slide.offsetHeight}`).join('|')

export const getScrollableHeight = (viewport: HTMLElement) =>
  viewport.scrollHeight - viewport.clientHeight

/** Scroll position that puts the beginning of a page at the top of the viewport. */
export const getSlideTop = (viewport: HTMLElement, slide: HTMLElement) =>
  slide.getBoundingClientRect().top -
  viewport.getBoundingClientRect().top +
  viewport.scrollTop

export function getScrollProgress(viewport: HTMLElement) {
  const height = getScrollableHeight(viewport)
  return height > 0 ? clamp((viewport.scrollTop / height) * 100, 0, 100) : 0
}

/** Match the reference's 60% entry threshold without making oversized pages unreachable. */
export function findEnteredSlide(
  viewport: HTMLElement,
  slides: readonly HTMLElement[],
) {
  const view = viewport.getBoundingClientRect()
  return slides.find((slide) => {
    const rect = slide.getBoundingClientRect()
    const visible = Math.max(
      0,
      Math.min(rect.bottom, view.bottom) - Math.max(rect.top, view.top),
    )
    return visible / Math.min(rect.height, view.height) >= 0.6
  })
}

/** How much of a page is already above the viewport. */
export const getPageOffset = (viewport: HTMLElement, slide: HTMLElement) =>
  Math.max(
    0,
    viewport.getBoundingClientRect().top - slide.getBoundingClientRect().top,
  )

/** The offset a page can still have after its content became shorter. */
export const clampPageOffset = (
  viewport: HTMLElement,
  slide: HTMLElement,
  offset: number,
) =>
  Math.min(
    offset,
    Math.max(0, slide.getBoundingClientRect().height - viewport.clientHeight),
  )
