import { act, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { SlidePageFit } from '../../../src/components/Slide/SlidePageFit'

afterEach(() => vi.unstubAllGlobals())
it('fits overflowing content and remeasures reveals and window changes without a scroll surface', () => {
  let resized = () => {}
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resized = callback
      }
      observe() {}
      disconnect() {}
    },
  )
  const { container } = render(
    <section>
      <SlidePageFit>
        <p>Complete exercise</p>
      </SlidePageFit>
    </section>,
  )
  const content = container.querySelector('[data-slide-fit]') as HTMLElement
  let height = 500,
    natural = 1000
  Object.defineProperty(content.parentElement, 'clientHeight', {
    get: () => height,
  })
  Object.defineProperty(content, 'scrollHeight', { get: () => natural })
  act(() => resized())
  expect(getComputedStyle(content).transform).toBe('scale(0.5)')
  natural = 1250
  act(() => resized())
  expect(getComputedStyle(content).transform).toBe('scale(0.4)')
  height = 1500
  act(() => resized())
  expect(getComputedStyle(content).transform).toBe('scale(1)')
})

it('uses the expanded exercise size for a fitted page while each visible card can grow and close', () => {
  let resize = () => {}
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize = callback
      }
      observe() {}
      disconnect() {}
    },
  )
  const { container } = render(
    <section>
      <SlidePageFit>
        <div data-slide-body="">
          <div data-question-list="">
            <button>Show answer</button>
          </div>
        </div>
      </SlidePageFit>
    </section>,
  )
  const content = container.querySelector<HTMLElement>('[data-slide-fit]')!
  const body = container.querySelector<HTMLElement>('[data-slide-body]')!
  let visible = 460
  let widthAdjusted = 780
  const naturalBody = () =>
    content.hasAttribute('data-measuring-answers') ? widthAdjusted : visible
  Object.defineProperty(content.parentElement, 'clientHeight', {
    get: () => 600,
  })
  Object.defineProperty(content, 'scrollHeight', {
    get: () => naturalBody() + 120,
  })
  Object.defineProperty(body, 'offsetHeight', { get: naturalBody })
  for (visible of [460, 575, 780, 460]) {
    act(() => resize())
    expect(getComputedStyle(content).transform).toBe(
      'scale(0.6666666666666666)',
    )
    expect(
      getComputedStyle(content).getPropertyValue('--slide-answer-space').trim(),
    ).toBe('780px')
    expect(content).not.toHaveAttribute('data-measuring-answers')
  }
  widthAdjusted = 480
  act(() => resize())
  expect(getComputedStyle(content).transform).toBe('scale(1)')
  Object.defineProperty(content, 'offsetWidth', { get: () => 416 })
  Object.defineProperty(content.parentElement, 'clientWidth', { get: () => 320 })
  act(() => resize())
  expect(getComputedStyle(content).transform).toBe(`scale(${320 / 416})`)
})
