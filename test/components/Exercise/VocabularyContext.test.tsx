import hotel from '../../../stories/materials/Course/lessons/a1-08.json'
import type { VocabularyItem } from '../../../src/components/Exercise/VocabularyGrid.types'
import { useState } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { ReviewedLesson } from '../../../stories/materials/shared/ReviewedLesson'
import type { ReviewedPage } from '../../../stories/materials/shared/ReviewedLesson.types'

// JSDOM has no page geometry. Exercise the real authored page via the controlled deck fixture.
vi.mock(
  '../../../src/components/Slide/SlideDeck',
  () => import('../../helpers/reviewSlideDeck'),
)

const item = {
  id: 'busy',
  word: 'be snowed under',
  translation: 'estar sobrecarregada',
  example: 'I’m snowed under with deadlines this week',
  imageUrl: '/busy.webp',
  imageAlt: 'A person facing unfinished work',
}

it('resets individual reveals and hints in the actual lesson vocabulary, and allows a fresh reveal', () => {
  const other = {
    ...item,
    id: 'break',
    word: 'take a break',
    imageAlt: 'A person resting',
    example: 'I take a break after lunch',
  }
  const page: ReviewedPage = {
    id: 'words',
    kind: 'vocabulary',
    title: 'Busy weeks',
    eyebrow: 'Vocabulary',
    instruction: 'Name each picture, then click to check',
    minutes: 2,
    items: [item, other],
  }
  render(
    <ReviewedLesson
      code="B1.01"
      title="A lesson"
      pages={[page]}
      recordings={[]}
      initialPageId="words"
    />,
  )
  fireEvent.click(
    screen.getByRole('button', { name: /A person facing unfinished work/ }),
  )
  expect(screen.getByText(item.example)).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Hint: first letter' }))
  fireEvent.click(screen.getByRole('button', { name: 'Reset vocabulary' }))
  expect(screen.getByText(item.example)).not.toBeVisible()
  expect(
    screen.getByRole('button', { name: 'Hint: first letter' }),
  ).toHaveAttribute('aria-pressed', 'false')
  expect(screen.queryByRole('button', { name: 'Show all words' })).toBeNull()
  fireEvent.click(
    screen.getByRole('button', { name: /A person facing unfinished work/ }),
  )
  fireEvent.click(screen.getByRole('button', { name: /A person resting/ }))
  expect(screen.getByText(item.example)).toBeVisible()
  expect(screen.getByText(other.example)).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Reset vocabulary' }))
  expect(screen.getByText(other.example)).not.toBeVisible()
  expect(screen.queryByRole('button', { name: 'Hide all words' })).toBeNull()
  expect(
    screen.getByRole('button', { name: /A person resting/ }),
  ).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(
    screen.getByRole('button', { name: /A person facing unfinished work/ }),
  )
  expect(screen.getByText(item.example)).toBeVisible()
})

it.each(['label', 'below-image'] as const)(
  'reveals the %s example only on click, keeps it visible after pointer exit and plays once',
  (examplePlacement) => {
    const play = vi.fn()
    function Example() {
      const [revealed, setRevealed] = useState<string[]>([])
      return (
        <VocabularyGrid
          items={[item]}
          imageVariant="scene"
          density="regular"
          imageAspectRatio={1}
          imageFit="contain"
          examplePlacement={examplePlacement}
          activeId="busy"
          revealedIds={revealed}
          revealVariant="tooltip"
          onReveal={(id) => setRevealed([id])}
          onPlay={play}
        />
      )
    }
    render(<Example />)
    const button = screen.getByRole('button', {
      name: /A person facing unfinished work/,
    })
    expect(screen.getByText(item.example)).not.toBeVisible()
    expect(button).not.toHaveAccessibleDescription(item.example)
    expect(screen.getByText(item.example).closest('[inert]')).not.toBeNull()
    fireEvent.pointerEnter(button)
    expect(screen.getByText(item.example)).not.toBeVisible()
    fireEvent.click(button)
    expect(screen.getByText(item.example)).toBeVisible()
    expect(play).toHaveBeenCalledExactlyOnceWith('busy')
    fireEvent.pointerLeave(button)
    expect(screen.getByText(item.example)).toBeVisible()
    expect(button).toHaveAttribute('aria-expanded', 'true')
    if (examplePlacement === 'below-image') {
      expect(button).toHaveAccessibleDescription(item.example)
    }
  },
)

it('does not expose the example with only a first-letter hint, and shows it with showAll', () => {
  const view = render(
    <VocabularyGrid
      items={[item]}
      revealedIds={[]}
      showInitial
      revealVariant="tooltip"
    />,
  )
  expect(screen.getByText(item.example)).not.toBeVisible()
  view.rerender(
    <VocabularyGrid
      items={[item]}
      revealedIds={[]}
      showAll
      revealVariant="tooltip"
    />,
  )
  expect(screen.getByText(item.example)).toBeVisible()
})

it('preserves the word-only default when no example is supplied', () => {
  const wordOnly: VocabularyItem = { ...item }
  delete wordOnly.example
  render(
    <VocabularyGrid
      items={[wordOnly]}
      revealedIds={['busy']}
      revealVariant="tooltip"
    />,
  )
  expect(screen.getByText(item.word)).toBeVisible()
  expect(screen.queryByText(item.example)).toBeNull()
})

it('keeps six pictures and compact word labels while one shared example follows the selected picture', () => {
  const items = (
    hotel.pages.find((page) => page.id === 's2') as { items: VocabularyItem[] }
  ).items
  const play = vi.fn()
  function Example() {
    const [revealed, setRevealed] = useState<string[]>([])
    const [all, setAll] = useState(false)
    return (
      <VocabularyGrid
        items={items}
        revealedIds={revealed}
        imageVariant="scene"
        density="regular"
        columns={3}
        imageAspectRatio={1}
        revealVariant="tooltip"
        examplePlacement="footer"
        onReveal={(id) =>
          setRevealed((ids) => (ids.includes(id) ? ids : [...ids, id]))
        }
        onPlay={play}
        showAll={all}
        controls={{
          showInitial: false,
          showAll: all,
          onToggleInitial: () => undefined,
          onToggleAll: () => setAll(!all),
        }}
      />
    )
  }
  const { container } = render(<Example />)
  const pictures = [...container.querySelectorAll('button[aria-expanded]')]
  expect(pictures).toHaveLength(6)
  const caption = screen.getByRole('status')
  expect(caption).toBeEmptyDOMElement()
  const shower = screen.getByRole('button', { name: /shower/ })
  const room = screen.getByRole('button', { name: /room/ })
  fireEvent.click(shower)
  expect(caption).toHaveTextContent('shower')
  expect(caption).toHaveTextContent('The shower doesn’t work')
  expect(within(shower).queryByText('The shower doesn’t work')).toBeNull()
  expect(shower).toHaveAttribute('aria-describedby', caption.id)
  fireEvent.click(room)
  expect(caption).toHaveTextContent('My room is on the left')
  expect(screen.queryByText('The shower doesn’t work')).toBeNull()
  expect(play).toHaveBeenLastCalledWith(items[0]!.id)
  fireEvent.click(screen.getByRole('button', { name: 'Show all words' }))
  expect(screen.getAllByRole('status')).toHaveLength(1)
  expect(caption).toHaveTextContent('My room is on the left')
  expect([...container.querySelectorAll('button[aria-expanded]')]).toEqual(
    pictures,
  )
  fireEvent.click(shower)
  expect(caption).toHaveTextContent('The shower doesn’t work')
  expect(play).toHaveBeenLastCalledWith(items[2]!.id)
})
