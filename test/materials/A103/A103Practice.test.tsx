import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import lesson from '../../../stories/materials/A103/A103.review.json'
import recordings from '../../../stories/materials/A103/audio-provenance.json'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import { ReviewedLesson } from '../../../stories/materials/shared/ReviewedLesson'
import type { ReviewedPage } from '../../../stories/materials/shared/ReviewedLesson.types'
import type { SlideDeckProps } from '../../../src/components/Slide/SlideDeck.types'

const dialogue = lesson.pages.find(({ id }) => id === 's72') as Extract<
  ReviewedPage,
  { kind: 'dialogue' }
>

vi.mock('../../../stories/materials/shared/MaterialSlideDeck', () => ({
  MaterialSlideDeck: ({ pageId, pages }: SlideDeckProps) =>
    pages.find(({ id }) => id === pageId)?.content,
}))

it('keeps the six recordings aligned with the completed lines and puts the gaps in Ana’s replies', () => {
  expect(dialogue.lines).toHaveLength(6)
  for (const line of dialogue.lines) {
    const gaps = line.parts?.filter((part) => typeof part !== 'string') ?? []
    expect(gaps).toHaveLength(line.speaker === 'Ana' ? 1 : 0)
    const completed = line.parts
      ?.map((part) => (typeof part === 'string' ? part : part.answer))
      .join('')
    if (completed) expect(completed).toBe(line.text)
    expect(recordings.items.find(({ id }) => id === line.id)).toMatchObject({
      speaker: line.speaker,
      text: line.audioText,
    })
  }
})

it('offers Kim’s audio immediately and Ana’s model only after her own gap is checked', () => {
  const { container } = render(
    <MaterialTheme>
      <ReviewedLesson
        code={lesson.code}
        title={lesson.title}
        pages={[dialogue]}
        recordings={[]}
        initialPageId="s72"
      />
    </MaterialTheme>,
  )
  const audioButtons = (speaker: string) =>
    container.querySelectorAll(`button[aria-label="Listen to ${speaker}"]`)
  const firstGap = () =>
    container.querySelector('button[aria-label="Reveal answer 2"]')!
  const translation = () => screen.queryByText('Essa é minha irmã, Bia')

  expect(audioButtons('Kim')).toHaveLength(3)
  expect(audioButtons('Ana')).toHaveLength(0)
  expect(translation()).toBeNull()
  expect(screen.getByText('Essa é …, Bia')).toHaveAttribute('hidden')

  firstGap().focus()
  fireEvent.click(firstGap())
  expect(firstGap()).toHaveFocus()
  expect(firstGap()).toHaveAttribute('aria-expanded', 'true')
  expect(translation()).toHaveAttribute('hidden')
  expect(audioButtons('Ana')).toHaveLength(1)
  expect(audioButtons('Ana')[0]).toHaveAttribute('aria-pressed', 'false')
})
