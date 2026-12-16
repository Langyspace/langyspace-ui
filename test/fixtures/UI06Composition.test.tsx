import { useRef } from 'react'
import { cleanup, fireEvent, render, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { SlideDeckProps } from '../../src/components/Slide/SlideDeck.types'
import { TrialA1Lesson } from '../../stories/materials/TrialA1/TrialA1Lesson'
import { PictureTalkSection } from '../../stories/materials/TrialA1/TrialA1.sections'
import { LabeledSceneDemo } from '../../stories/components/UXLab/MaterialVariants'
import { MaterialTheme } from '../../stories/materials/shared/MaterialTheme'
import { createBrowserStorage } from '../helpers/browserStorage'

// Composition wiring only. Native scrolling and model media have separate,
// unchanged author evidence; this fixture does not replay those engines.
vi.mock('../../src/components/Slide/useSlideNavigation', () => ({
  useSlideNavigation: ({ pages, pageId }: SlideDeckProps) => ({
    viewportRef: useRef<HTMLDivElement>(null),
    index: Math.max(
      0,
      pages.findIndex((page) => page.id === pageId),
    ),
    progress: 0,
    goToIndex: vi.fn(),
    onKeyDown: vi.fn(),
  }),
}))

/** Scene recordings are buffered ahead and reused, so only started players count. */
class CompositionMedia {
  static all: CompositionMedia[] = []
  static started = () =>
    CompositionMedia.all.filter((media) => media.play.mock.calls.length)
  src: string
  paused = true
  ended = false
  playbackRate = 1
  currentTime = 0
  error = null
  onplaying: (() => void) | null = null
  onwaiting: (() => void) | null = null
  onpause: (() => void) | null = null
  onended: (() => void) | null = null
  onerror: (() => void) | null = null
  play = vi.fn(() => {
    this.paused = false
    return Promise.resolve()
  })
  pause = vi.fn(() => {
    this.paused = true
  })
  removeAttribute = vi.fn(() => {
    this.src = ''
  })
  load = vi.fn()
  constructor(src = '') {
    this.src = src
    CompositionMedia.all.push(this)
  }
}

let browserStorage: ReturnType<typeof createBrowserStorage>
beforeEach(() => {
  CompositionMedia.all = []
  browserStorage = createBrowserStorage()
  vi.stubGlobal('localStorage', browserStorage.storage)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  vi.stubGlobal('Audio', CompositionMedia)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  browserStorage.dispose()
})

it('splits TrialA1 into model, visible rehearsal and open conversation pages', () => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  const view = render(<TrialA1Lesson initialPageId="s3" />)
  const ids = Array.from(
    view.container.querySelectorAll('[data-slide-id]'),
  ).map((page) => page.getAttribute('data-slide-id') ?? '')
  const choices = ids.filter((id) => id.startsWith('s_choice_'))
  expect(ids.filter((id) => !choices.includes(id))).toEqual([
    'cover',
    's1',
    's2',
    's3',
    's3-rehearse',
    's3-independent',
    's4',
    's5',
    's_video_comedy',
    'free-conversation',
    'next-steps',
  ])
  // The six illustrated checks sit between the recorded model and its rehearsal.
  expect(choices).toHaveLength(6)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.slice(ids.indexOf('s3') + 1, ids.indexOf('s3-rehearse'))).toEqual(
    choices,
  )
  const model = within(
    view.container.querySelector<HTMLElement>('[data-slide-id="s3"]')!,
  )
  expect(model.queryByRole('group', { name: 'Conversation stages' })).toBeNull()
  expect(model.queryByRole('complementary')).toBeNull()
  expect(
    model.getByRole('button', { name: /Play dialogue: Do you like the park/ }),
  ).toBeEnabled()
  const rehearsal = within(
    view.container.querySelector<HTMLElement>('[data-slide-id="s3-rehearse"]')!,
  )
  expect(
    rehearsal.getByText('Practise the conversation', { exact: true }),
  ).toBeInTheDocument()
  expect(
    rehearsal.getByText('Do you like soccer?', { exact: true }),
  ).toBeInTheDocument()
  const open = within(
    view.container.querySelector<HTMLElement>(
      '[data-slide-id="s3-independent"]',
    )!,
  )
  expect(
    open.getByText('Do you like movies?', { exact: true }),
  ).toBeInTheDocument()
  // Renders the whole trial deck; role queries over it are slow on a busy machine.
}, 20000)

it('composes the seven A1 targets with vocabulary-only callouts and explicit new-label playback', () => {
  const view = render(
    <MaterialTheme>
      <PictureTalkSection />
    </MaterialTheme>,
  )
  const c = within(view.container)
  const labels = [
    'music',
    'a soccer ball',
    'a book',
    'a dog',
    'headphones',
    'a bench',
    'sneakers',
  ]
  for (const label of labels) {
    expect(c.getByRole('button', { name: label })).toBeVisible()
  }
  expect(CompositionMedia.started()).toHaveLength(0)
  fireEvent.click(c.getByRole('button', { name: 'sneakers' }))
  const callout = c.getByRole('region', { name: 'sneakers' })
  expect(callout).toHaveTextContent(/^sneakers$/)
  // Choosing a word plays its own recording once.
  const [player] = CompositionMedia.started()
  expect(CompositionMedia.started()).toHaveLength(1)
  expect(player!.src).toMatch(/sneakers-label\.mp3/)
  expect(player!.play).toHaveBeenCalledOnce()
  expect(c.queryByText('What’s this?')).toBeNull()
  expect(c.queryByText('Do you like music?')).toBeNull()
  fireEvent.click(
    within(callout).getByRole('button', { name: 'Ouvir: sneakers' }),
  )
  expect(CompositionMedia.started()).toEqual([player])
  expect(player!.src).toMatch(/sneakers-label\.mp3/)
  expect(player!.play).toHaveBeenCalledTimes(2)
})

it('composes eight Lab labels with the compact shared callout and approved bike clip', () => {
  const view = render(
    <MaterialTheme>
      <LabeledSceneDemo />
    </MaterialTheme>,
  )
  const c = within(view.container)
  const labels = [
    'headphones',
    'a soccer ball',
    'a book',
    'a dog',
    'a bike',
    'a picnic',
    'a bench',
    'sneakers',
  ]
  for (const label of labels) {
    expect(c.getByRole('button', { name: label })).toHaveAttribute(
      'data-scene-compact',
      'true',
    )
  }
  expect(CompositionMedia.started()).toHaveLength(0)
  fireEvent.click(c.getByRole('button', { name: 'a bike' }))
  const callout = c.getByRole('region', { name: 'a bike' })
  expect(callout).toHaveTextContent(/^a bike$/)
  const [player] = CompositionMedia.started()
  expect(CompositionMedia.started()).toHaveLength(1)
  expect(player!.src).toMatch(/bike-label\.mp3/)
  expect(player!.play).toHaveBeenCalledOnce()
  fireEvent.click(
    within(callout).getByRole('button', { name: 'Ouvir: a bike' }),
  )
  expect(CompositionMedia.started()).toEqual([player])
  expect(player!.src).toMatch(/bike-label\.mp3/)
  expect(player!.play).toHaveBeenCalledTimes(2)
})
