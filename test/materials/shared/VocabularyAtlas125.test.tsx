import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { VocabularyGrid } from '../../../src/components/Exercise/VocabularyGrid'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import type { CourseLessonData } from '../../../stories/materials/Course/Course.types'
import clothes from '../../../stories/materials/Course/lessons/a1-11.json'
import turningPoint from '../../../stories/materials/Course/lessons/b2-01.json'

it('reveals and plays an independent illustration from the whole card, preserving its audio binding', () => {
  const page = (clothes as CourseLessonData).pages.find((p) => p.id === 's2')!
  if (page.kind !== 'vocabulary' || !('items' in page))
    throw Error('Expected vocabulary cards')
  const reveal = vi.fn(),
    play = vi.fn()
  render(
    <MaterialTheme>
      <VocabularyGrid
        items={page.items}
        revealedIds={[]}
        revealVariant="tooltip"
        onReveal={reveal}
        onPlay={play}
      />
    </MaterialTheme>,
  )
  const shirt = screen.getByRole('button', { name: /1: T-shirt$/ })
  fireEvent.click(shirt.firstElementChild!)
  expect(reveal).toHaveBeenCalledExactlyOnceWith('A111-V81.0')
  expect(play).toHaveBeenCalledExactlyOnceWith('A111-V81.0')
  expect(page.items[0]).toMatchObject({
    audioId: 'A111-FS81.0',
    audioText: 'T-shirt. This T-shirt is green.',
  })
  expect(screen.getAllByRole('button')).toHaveLength(6)
  expect(screen.queryByRole('img')).toBeNull()
})

it('keeps the mixed seven-item atlas regions separate instead of treating it as a three-column sheet', () => {
  const page = (turningPoint as CourseLessonData).pages.find(
    (p) => p.id === 's2',
  )!
  if (page.kind !== 'vocabulary' || !('items' in page))
    throw Error('Expected vocabulary cards')
  expect(page.items).toHaveLength(7)
  // The November classroom artwork keeps four scenes above three panoramic cells.
  const regions = page.items.map((item) => item.imageRegion!)
  expect(
    regions.map(({ column, row, columnSpan, rowSpan }) => [
      column,
      row,
      columnSpan,
      rowSpan,
    ]),
  ).toEqual([
    [1, 1, 416, 467],
    [420, 1, 415, 467],
    [838, 1, 414, 467],
    [1255, 1, 416, 467],
    [1, 471, 540, 469],
    [544, 471, 551, 469],
    [1098, 471, 573, 469],
  ])
  for (const region of regions)
    expect(region).toMatchObject({ columns: 1672, rows: 941 })
})
