import { fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { useLayoutEffect, useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SlideDeck } from '../../../src/components/Slide/SlideDeck'
import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'

const disconnect = vi.fn()
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn()
      disconnect = disconnect
    },
  )
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false })),
  )
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

const pages: readonly SlideDeckPage[] = [
  {
    id: 'one',
    label: 'Primeira',
    content: (
      <label>
        Resposta <input aria-label="Resposta" />
      </label>
    ),
  },
  { id: 'two', label: 'Segunda', content: <p>Outro exercício</p> },
  { id: 'three', label: 'Terceira', content: <p>Último exercício</p> },
]

function geometry() {
  const viewport = screen.getByRole('region', { name: 'Aula' })
  let scrollTop = 0
  let height = 500
  Object.defineProperty(viewport, 'scrollHeight', {
    configurable: true,
    get: () => height * 3,
  })
  Object.defineProperty(viewport, 'clientHeight', {
    configurable: true,
    get: () => height,
  })
  Object.defineProperty(viewport, 'scrollTop', {
    configurable: true,
    get: () => scrollTop,
  })
  vi.spyOn(viewport, 'getBoundingClientRect').mockImplementation(
    () => new DOMRect(0, 0, 800, height),
  )
  Array.from(viewport.children).forEach((child, index) => {
    vi.spyOn(child, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, index * height - scrollTop, 800, height),
    )
  })
  const scrollTo = vi.fn((options?: ScrollToOptions | number, y?: number) => {
    scrollTop =
      typeof options === 'number'
        ? (y ?? scrollTop)
        : (options?.top ?? scrollTop)
  })
  viewport.scrollTo = scrollTo
  // Establish the mock viewport's initial layout before simulating a user scroll.
  fireEvent.scroll(viewport)
  scrollTo.mockClear()
  return {
    viewport,
    scrollTo,
    resize(nextHeight: number) {
      height = nextHeight
      fireEvent.scroll(viewport)
    },
    scroll(top: number) {
      scrollTop = top
      fireEvent.scroll(viewport)
    },
  }
}

describe('SlideDeck', () => {
  it('exposes only the visible page in a paged presentation and every page in continuous reading', () => {
    const { container, rerender } = render(
      <SlideDeck label="Aula" pages={pages} />,
    )
    const exposedPages = () =>
      [...container.querySelectorAll('[data-slide-id]:not([inert])')].map(
        (page) => page.getAttribute('data-slide-id'),
      )
    expect(exposedPages()).toEqual([pages[0]!.id])
    geometry().scroll(500)
    expect(exposedPages()).toEqual([pages[1]!.id])
    rerender(
      <SlideDeck label="Aula" pages={pages} navigationMode="continuous" />,
    )
    expect(exposedPages()).toEqual(pages.map((page) => page.id))
  })

  it('keeps the product Back action visible on the first, middle and last page without stepping back', () => {
    const onBack = vi.fn()
    const onPageChange = vi.fn()
    render(
      <SlideDeck
        label="Aula"
        pages={pages}
        onBack={onBack}
        onPageChange={onPageChange}
      />,
    )
    const { scroll, scrollTo } = geometry()
    for (const top of [0, 500, 1000]) {
      scroll(top)
      onPageChange.mockClear()
      scrollTo.mockClear()
      fireEvent.click(screen.getByRole('button', { name: 'Voltar' }))
      expect(onPageChange).not.toHaveBeenCalled()
      expect(scrollTo).not.toHaveBeenCalled()
    }
    expect(onBack).toHaveBeenCalledTimes(3)
  })

  it('does not turn a delayed controlled scroll echo into a new navigation request', () => {
    function Controlled() {
      const [pageId, setPageId] = useState('one')
      useLayoutEffect(() => {
        if (pageId === 'two') advanceBeforeEffects()
      }, [pageId])
      return (
        <SlideDeck
          label="Aula"
          pages={pages}
          pageId={pageId}
          onPageChange={setPageId}
        />
      )
    }
    render(<Controlled />)
    const { scroll, scrollTo } = geometry()
    const advanceBeforeEffects = () => scroll(1000)
    scroll(500)
    expect(scrollTo).not.toHaveBeenCalled()
    expect(screen.getByRole('region', { name: 'Terceira' })).toHaveAttribute(
      'data-current',
      'true',
    )
  })
  it('positions an initial deep request directly', () => {
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'scrollTo',
    )
    const navigate = vi.fn()
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      writable: true,
      value: navigate,
    })
    try {
      render(<SlideDeck label="Aula" pages={pages} pageId="three" />)
      expect(navigate).toHaveBeenCalledWith(
        expect.objectContaining({ behavior: 'instant' }),
      )
    } finally {
      if (descriptor)
        Object.defineProperty(HTMLElement.prototype, 'scrollTo', descriptor)
      else Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo')
    }
  })

  it('retains a new navigation target when a pending resize arrives before scrolling settles', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { viewport, scroll, resize, scrollTo } = geometry()
    scroll(1000)
    fireEvent.keyDown(viewport, { key: 'Home' })
    resize(600)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'instant' })
    expect(screen.getByRole('region', { name: 'Primeira' })).toHaveAttribute(
      'data-current',
      'true',
    )
  })
  it('keeps the current page anchored when the viewport is resized', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { scroll, resize, scrollTo } = geometry()
    scroll(1000)
    resize(600)
    expect(scrollTo).toHaveBeenLastCalledWith({
      top: 1200,
      behavior: 'instant',
    })
    expect(screen.getByRole('region', { name: 'Terceira' })).toHaveAttribute(
      'data-current',
      'true',
    )
  })
  it('reports native scrolling and keeps previously entered exercise state mounted', () => {
    const onPageChange = vi.fn()
    render(<SlideDeck label="Aula" pages={pages} onPageChange={onPageChange} />)
    const input = screen.getByRole('textbox')
    expect(screen.getByText('1/3')).toBeVisible()
    fireEvent.change(input, { target: { value: 'Minha resposta' } })
    const { scroll } = geometry()
    scroll(500)
    expect(onPageChange).toHaveBeenLastCalledWith('two')
    expect(screen.getByText('2/3')).toBeVisible()
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuetext',
      '2/3',
    )
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '50')
    scroll(0)
    expect(screen.getByRole('textbox')).toHaveValue('Minha resposta')
    expect(screen.getByRole('button', { name: 'Voltar' })).toBeDisabled()
  })

  it('scopes keyboard navigation to its focused scroll region and respects reduced motion', () => {
    vi.mocked(window.matchMedia).mockReturnValue({
      matches: true,
    } as MediaQueryList)
    render(<SlideDeck label="Aula" pages={pages} />)
    const { viewport, scrollTo } = geometry()
    fireEvent.keyDown(viewport, { key: 'PageDown' })
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 500, behavior: 'instant' })
    fireEvent.keyDown(viewport, { key: 'End' })
    expect(scrollTo).toHaveBeenLastCalledWith({
      top: 1000,
      behavior: 'instant',
    })
    fireEvent.keyDown(viewport, { key: 'Home' })
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'instant' })
    scrollTo.mockClear()
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'End' })
    fireEvent.keyDown(viewport, { key: 'PageDown', ctrlKey: true })
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it.each(['viewport', 'header'] as const)(
    'advances on the first key without exposing a scroll remainder from the %s',
    (focus) => {
      render(
        <SlideDeck
          label="Aula"
          pages={pages}
          actions={<button>Notes</button>}
        />,
      )
      const { viewport, scrollTo } = geometry()
      const heights = [613, 500, 500]
      let top = 0
      Array.from(viewport.children).forEach((child, index) => {
        const start = top
        top += heights[index]!
        vi.spyOn(child, 'getBoundingClientRect').mockImplementation(
          () => new DOMRect(0, start - viewport.scrollTop, 800, heights[index]),
        )
      })
      Object.defineProperty(viewport, 'scrollHeight', {
        configurable: true,
        value: top,
      })
      const target =
        focus === 'viewport'
          ? viewport
          : screen.getByRole('button', { name: 'Notes' })
      target.focus()
      expect(fireEvent.keyDown(target, { key: 'PageDown' })).toBe(false)
      expect(scrollTo).toHaveBeenLastCalledWith({
        top: 613,
        behavior: 'smooth',
      })
      fireEvent.scroll(viewport)
      expect(screen.getByRole('region', { name: 'Segunda' })).toHaveAttribute(
        'data-current',
        'true',
      )
      fireEvent.keyDown(target, { key: 'ArrowUp' })
      expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })
    },
  )

  it('keeps the previous and next controls mounted and jumps between deck boundaries', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { scroll, scrollTo, viewport } = geometry()
    const previous = screen.getByRole('button', { name: 'Página anterior' })
    const next = screen.getByRole('button', { name: 'Próxima página' })
    const jump = screen.getByRole('button', { name: 'Ir à última página' })
    const back = screen.getByRole('button', { name: 'Voltar' })

    expect(previous).toBeDisabled()
    expect(back).toBeDisabled()
    expect(next).toBeEnabled()
    fireEvent.click(previous)
    fireEvent.click(back)
    expect(scrollTo).not.toHaveBeenCalled()

    fireEvent.click(next)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 500, behavior: 'smooth' })
    scroll(500)
    expect(previous).toBeEnabled()
    expect(next).toBeEnabled()
    expect(jump).toHaveAccessibleName('Voltar à primeira página')
    fireEvent.click(jump)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })

    scroll(0)
    expect(jump).toHaveAccessibleName('Ir à última página')
    fireEvent.click(jump)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 1000, behavior: 'smooth' })
    scroll(1000)
    expect(previous).toBeEnabled()
    expect(next).toBeDisabled()
    expect(jump).toHaveAccessibleName('Voltar à primeira página')
    expect(viewport).toHaveFocus()

    scrollTo.mockClear()
    fireEvent.click(next)
    expect(scrollTo).not.toHaveBeenCalled()
    fireEvent.click(previous)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 500, behavior: 'smooth' })
  })

  it('keeps only the boundary jump in continuous reading', () => {
    render(<SlideDeck label="Aula" pages={pages} navigationMode="continuous" />)
    const { scroll, scrollTo } = geometry()
    expect(screen.queryByRole('button', { name: 'Página anterior' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Próxima página' })).toBeNull()
    const jump = screen.getByRole('button', { name: 'Ir à última página' })
    fireEvent.click(jump)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 1000, behavior: 'smooth' })
    scroll(1000)
    expect(jump).toHaveAccessibleName('Voltar à primeira página')
    fireEvent.click(jump)
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('keeps keyboard focus in the lesson when Back reaches the first page', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { scroll, scrollTo, viewport } = geometry()
    scroll(500)
    fireEvent.click(screen.getByRole('button', { name: 'Voltar' }))
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })
    expect(viewport).toHaveFocus()
  })
  it('uses the same logical destination for rapid previous-button clicks during animation', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { scroll, scrollTo } = geometry()
    scroll(1000)
    scrollTo.mockImplementation(() => undefined)
    fireEvent.click(screen.getByRole('button', { name: 'Voltar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Voltar' }))
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'smooth' })
  })

  it('accepts page requests, ignores unknown ids and uses the latest callback', () => {
    const original = vi.fn()
    const latest = vi.fn()
    const { rerender } = render(
      <SlideDeck label="Aula" pages={pages} onPageChange={original} />,
    )
    const { scrollTo, scroll } = geometry()
    rerender(
      <SlideDeck
        label="Aula"
        pages={pages}
        pageId="three"
        onPageChange={latest}
      />,
    )
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 1000, behavior: 'smooth' })
    scroll(1000)
    expect(latest).toHaveBeenLastCalledWith('three')
    expect(original).not.toHaveBeenCalled()
    scrollTo.mockClear()
    rerender(<SlideDeck label="Aula" pages={pages} pageId="missing" />)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('activates the majority page at60% visibility while progress follows actual scroll', () => {
    const changed = vi.fn()
    render(<SlideDeck label="Aula" pages={pages} onPageChange={changed} />)
    const { scroll } = geometry()
    scroll(275)
    expect(changed).not.toHaveBeenCalled()
    scroll(300)
    expect(changed).toHaveBeenLastCalledWith('two')
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '30')
  })
  it('handles arrow navigation from deck controls and honors consumer key handling', () => {
    const { rerender } = render(
      <SlideDeck label="Aula" pages={pages} actions={<button>Notes</button>} />,
    )
    const { scrollTo } = geometry()
    fireEvent.keyDown(screen.getByRole('button', { name: 'Notes' }), {
      key: 'ArrowRight',
    })
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 500, behavior: 'smooth' })
    scrollTo.mockClear()
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'ArrowDown' })
    expect(scrollTo).not.toHaveBeenCalled()
    rerender(
      <SlideDeck
        label="Aula"
        pages={pages}
        onKeyDown={(e) => e.preventDefault()}
      />,
    )
    fireEvent.keyDown(screen.getByRole('region', { name: 'Aula' }), {
      key: 'ArrowRight',
    })
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('reaches the end of an oversized final page', () => {
    render(<SlideDeck label="Aula" pages={pages} />)
    const { viewport, scrollTo } = geometry()
    Object.defineProperty(viewport, 'scrollHeight', {
      configurable: true,
      value: 2000,
    })
    fireEvent.keyDown(viewport, { key: 'End' })
    expect(scrollTo).toHaveBeenLastCalledWith({ top: 1500, behavior: 'smooth' })
  })

  it('leaves custom widget arrow keys to their own interaction pattern', () => {
    render(
      <SlideDeck
        label="Aula"
        pages={pages}
        overlay={
          <div role="radiogroup" aria-label="Practice">
            <button role="radio" aria-checked={false}>
              Choice
            </button>
          </div>
        }
      />,
    )
    const { scrollTo } = geometry()
    fireEvent.keyDown(screen.getByRole('radio'), { key: 'ArrowRight' })
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('supports empty/single-page collections and cleans up its observer', () => {
    const { rerender, unmount } = render(<SlideDeck label="Aula" pages={[]} />)
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
    rerender(<SlideDeck label="Aula" pages={[pages[0]!]} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('max', '100')
    const { scrollTo } = geometry()
    for (const name of [
      'Voltar',
      'Página anterior',
      'Próxima página',
      'Ir à última página',
    ]) {
      const button = screen.getByRole('button', { name })
      expect(button).toBeDisabled()
      fireEvent.click(button)
    }
    expect(scrollTo).not.toHaveBeenCalled()
    unmount()
    expect(disconnect).toHaveBeenCalled()
  })

  it('renders on the server without reading window or installing global listeners', () => {
    const html = renderToString(<SlideDeck label="Aula" pages={pages} />)
    expect(html).toContain('lsui-sc-slide-deck')
    expect(html).toContain('Outro exercício')
  })
})
