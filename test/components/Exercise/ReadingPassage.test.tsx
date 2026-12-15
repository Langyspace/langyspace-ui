import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ExercisePanel } from '../../../src/components/Exercise/ExercisePanel'
import { ReviewedLesson } from '../../../stories/materials/shared/ReviewedLesson'
import type { ReviewedPage } from '../../../stories/materials/shared/ReviewedLesson.types'
import lostProperty from '../../../stories/materials/Course/lessons/b1-04.json'
import prepared from '../../../stories/materials/Course/lessons/b1-01.module'

const page = prepared.data.pages.find(
  (p) => p.id === 's_source0',
) as ReviewedPage
const scrollDescriptor = Object.getOwnPropertyDescriptor(
  Element.prototype,
  'scrollTo',
)
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
  // jsdom has no layout. SlideDeck determines which page is accessible from the scroll event.
  const rect = Element.prototype.getBoundingClientRect
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: Element) {
      if (this.hasAttribute('data-slide-viewport'))
        return new DOMRect(0, 0, 1024, 768)
      if (!this.hasAttribute('data-slide-id') || !this.parentElement)
        return rect.call(this)
      const viewport = this.parentElement
      const index = Array.from(viewport.children).indexOf(this)
      return new DOMRect(0, index * 768 - viewport.scrollTop, 1024, 768)
    },
  )
  Object.defineProperty(Element.prototype, 'scrollTo', {
    configurable: true,
    value(this: Element, options: ScrollToOptions) {
      this.scrollTop = options.top ?? 0
      this.dispatchEvent(new Event('scroll'))
    },
  })
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    Object.defineProperty(this, 'paused', { configurable: true, value: true })
  })
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    Object.defineProperty(this, 'paused', { configurable: true, value: false })
    this.dispatchEvent(new Event('playing'))
    return Promise.resolve()
  })
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  if (scrollDescriptor)
    Object.defineProperty(Element.prototype, 'scrollTo', scrollDescriptor)
  else Reflect.deleteProperty(Element.prototype, 'scrollTo')
})

it('renders readable title-and-paragraph content on the server without email metadata', () => {
  const html = renderToString(
    <ExercisePanel variant="reading" title="A busy week">
      <p>I’ve been painting all week.</p>
      <p>The kitchen is finished.</p>
    </ExercisePanel>,
  )
  expect(html).toContain('A busy week')
  expect(html).toContain('I’ve been painting all week.')
  expect(html).not.toContain('Subject')
  expect(html).not.toContain('From')
})

it('places three interpretation questions beside the B1 reading and binds the whole narrated text for play/pause/resume', async () => {
  const view = render(
    <ReviewedLesson
      code="B1.01"
      title="A lesson"
      pages={[prepared.data.pages[0]!, page]}
      recordings={prepared.recordings}
      initialPageId={page.id}
    />,
  )
  const slide = within(
    view.container.querySelector('[data-slide-id="s_source0"]') as HTMLElement,
  )
  const article = slide.getByRole('article', { name: 'A busy week at home' })
  expect(article.tagName).toBe('ARTICLE')
  expect(article.querySelectorAll('p')).toHaveLength(3)
  expect(slide.queryByText('From')).toBeNull()
  expect(slide.queryByText('Subject')).toBeNull()
  expect(slide.getByRole('heading', { name: /Questions/i })).toBeVisible()
  expect(
    view.container
      .querySelector('[data-question-list]')
      ?.querySelectorAll('li'),
  ).toHaveLength(3)
  const play = slide.getByRole('button', { name: `Play audio: ${page.title}` })
  expect(play).toBeEnabled()
  await act(async () => fireEvent.click(play))
  expect(
    slide.getByRole('button', { name: `Pause audio: ${page.title}` }),
  ).toHaveAttribute('aria-pressed', 'true')
  const media = vi
    .mocked(HTMLMediaElement.prototype.play)
    .mock.instances.at(-1) as HTMLAudioElement
  expect(media.src).toContain('B101-R145.1.mp3')
  media.currentTime = 12
  await act(async () =>
    fireEvent.click(
      slide.getByRole('button', { name: `Restart audio: ${page.title}` }),
    ),
  )
  expect(media.currentTime).toBe(0)
  expect(vi.mocked(HTMLMediaElement.prototype.play).mock.instances.at(-1)).toBe(
    media,
  )
  fireEvent.click(
    slide.getByRole('button', { name: `Pause audio: ${page.title}` }),
  )
  media.currentTime = 18
  await act(async () =>
    fireEvent.click(
      slide.getByRole('button', { name: `Restart audio: ${page.title}` }),
    ),
  )
  expect(media.currentTime).toBe(0)
  expect(
    slide.getByRole('button', { name: `Pause audio: ${page.title}` }),
  ).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(
    slide.getByRole('button', { name: `Pause audio: ${page.title}` }),
  )
  await act(async () =>
    fireEvent.click(
      slide.getByRole('button', { name: `Continue audio: ${page.title}` }),
    ),
  )
  expect(
    slide.getByRole('button', { name: `Pause audio: ${page.title}` }),
  ).toBeInTheDocument()
  fireEvent.click(
    slide.getByRole('button', { name: /^Which rooms has Ana finished/ }),
  )
  expect(
    slide.getByText(
      'She has finished the living room and the kitchen. The bedroom is next.',
    ),
  ).toBeVisible()
  fireEvent.click(
    slide.getByRole('button', {
      name: 'Show hint: Which rooms has Ana finished, and which one is next?',
    }),
  )
  expect(
    slide.getByText('Two rooms are finished; one room is still waiting'),
  ).toBeVisible()
})

it('preserves From/Subject for actual authored message sources', () => {
  const message: ReviewedPage = {
    id: 'letter',
    kind: 'source',
    title: 'Read the email',
    eyebrow: 'Reading',
    instruction: 'Read the email',
    minutes: 2,
    author: 'Laura',
    subject: 'The meeting',
    paragraphs: ['Thanks for the update.'],
  }
  render(
    <ReviewedLesson
      code="C1.01"
      title="A lesson"
      pages={[message]}
      recordings={[]}
      initialPageId="letter"
    />,
  )
  expect(screen.getByText('From')).toBeVisible()
  expect(screen.getByText('Subject')).toBeVisible()
  expect(screen.getByText('Laura')).toBeVisible()
})

it('lets the learner use the B1.04 reception story to answer a checking question', () => {
  const reading = lostProperty.pages.find(
    (item) => item.kind === 'source',
  ) as ReviewedPage
  const view = render(
    <ReviewedLesson
      code="B1.04"
      title={lostProperty.title}
      pages={[reading]}
      recordings={[]}
      initialPageId={reading.id}
    />,
  )
  const slide = within(
    view.container.querySelector('[data-slide-id="s_source0"]') as HTMLElement,
  )
  expect(
    slide.getByRole('article', { name: 'A backpack by the café table' }),
  ).toHaveTextContent('Several bags at the desk had chargers.')
  fireEvent.click(
    slide.getByRole('button', {
      name: 'Why wasn’t the charger enough to identify the bag?',
    }),
  )
  expect(
    slide.getByText('Several bags at the desk had chargers inside.'),
  ).toBeVisible()
  fireEvent.click(
    slide.getByRole('button', {
      name: 'Show hint: Why couldn’t the customers tell if the owner was flying that day?',
    }),
  )
  expect(
    slide.getByText('Think about what they could see on the boarding pass'),
  ).toBeVisible()
})
