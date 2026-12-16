import {
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createBrowserStorage } from '../../helpers/browserStorage'
import { TrialB2Lesson } from '../../../stories/materials/TrialB2/TrialB2Lesson'
import { reducedMotionDesktop } from '../../helpers/matchMedia'

let browserStorage: ReturnType<typeof createBrowserStorage>
beforeEach(() => {
  browserStorage = createBrowserStorage()
  vi.stubGlobal('localStorage', browserStorage.storage)
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  // Notes exist only in the desktop header; a compact viewport hides them.
  vi.stubGlobal('matchMedia', vi.fn(reducedMotionDesktop))
})
afterEach(() => {
  vi.unstubAllGlobals()
  browserStorage.dispose()
})

function layout() {
  const viewport = screen.getByRole('region', {
    name: 'C1 / C2 Trial · Work and life',
  })
  const pages = Array.from(viewport.children) as HTMLElement[]
  const heights = pages.map((page) =>
    page.dataset.slideId === 's3' ? 1125 : 900,
  )
  let top = 0
  Object.defineProperty(viewport, 'clientHeight', {
    configurable: true,
    value: 900,
  })
  Object.defineProperty(viewport, 'scrollHeight', {
    configurable: true,
    value: heights.reduce((total, height) => total + height, 0),
  })
  let position = 0
  Object.defineProperty(viewport, 'scrollTop', {
    configurable: true,
    get: () => position,
  })
  vi.spyOn(viewport, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 1440, 900),
  )
  pages.forEach((page, i) => {
    const start = top
    top += heights[i]!
    vi.spyOn(page, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, start - position, 1440, heights[i]),
    )
  })
  const scrollTo = vi.fn((options?: ScrollToOptions | number, y?: number) => {
    position =
      typeof options === 'number' ? (y ?? position) : (options?.top ?? position)
  })
  viewport.scrollTo = scrollTo
  const scroll = (next: number) => {
    position = next
    fireEvent.scroll(viewport)
  }
  fireEvent.scroll(viewport)
  scrollTo.mockClear()
  return { viewport, pages, scrollTo, scroll }
}

describe('TrialB2 navigation integration', () => {
  it('keeps the lesson sequence and advances from a tall dialogue in one gesture', () => {
    render(<TrialB2Lesson />)
    const { viewport, pages, scrollTo, scroll } = layout()
    expect(pages.map((p) => p.dataset.slideId)).toEqual([
      'cover',
      'introduce-yourself',
      's2',
      's3',
      's_choice_boundary',
      's_choice_assumption',
      's_choice_care',
      's_choice_rotating',
      's_choice_urgency',
      's_choice_review',
      'work-boundary',
      's_video_comedy',
      'free-conversation',
      'next-steps',
    ])
    for (const target of [
      viewport,
      screen.getByRole('button', { name: /^Notes,/ }),
    ]) {
      scroll(2700)
      target.focus()
      fireEvent.keyDown(target, { key: 'PageDown' })
      expect(scrollTo).toHaveBeenLastCalledWith({
        top: 3825,
        behavior: 'instant',
      })
      fireEvent.scroll(viewport)
      expect(pages[4]).toHaveAttribute('data-current', 'true')
      fireEvent.keyDown(target, { key: 'PageUp' })
      expect(scrollTo).toHaveBeenLastCalledWith({
        top: 2700,
        behavior: 'instant',
      })
      fireEvent.scroll(viewport)
      expect(pages[3]).toHaveAttribute('data-current', 'true')
    }
  })

  it('keeps notes in the separate editor, keyed by lesson and page, and restores focus on close', async () => {
    const frame = document.createElement('iframe')
    document.body.append(frame)
    const popup = frame.contentWindow!
    let closed = false
    Object.defineProperty(popup, 'closed', {
      get: () => closed,
      configurable: true,
    })
    vi.spyOn(popup, 'focus').mockImplementation(() => {})
    vi.spyOn(popup, 'close').mockImplementation(() => {
      closed = true
    })
    const open = vi.spyOn(window, 'open').mockReturnValue(popup)
    try {
      render(<TrialB2Lesson />)
      const { scrollTo } = layout()
      const trigger = screen.getByRole('button', { name: /^Notes,/ })
      fireEvent.click(trigger)
      const editor = within(popup.document.body)
      const input = editor.getByRole('textbox', { name: 'Anotação da aula' })
      fireEvent.change(input, { target: { value: 'A sentence of my own.' } })
      fireEvent.keyDown(input, { key: 'PageDown' })
      expect(scrollTo).not.toHaveBeenCalled()
      expect(
        browserStorage.storage.getItem(
          'langy-preview-scratch:v1:' +
            JSON.stringify([
              'langy-notes:Langy Trial B2 Work and life',
              'cover',
            ]),
        ),
      ).toBe('A sentence of my own.')
      fireEvent.click(editor.getByRole('button', { name: 'Fechar' }))
      await waitFor(() => expect(trigger).toHaveFocus())
    } finally {
      open.mockRestore()
      frame.remove()
    }
  })
})
