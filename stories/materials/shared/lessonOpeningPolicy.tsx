import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { LessonOpening } from './LessonBookends'

export function withLessonOpeningPageIds(
  ids: readonly string[],
  coverId = 'cover',
): string[] {
  return [coverId, ...ids.filter((id) => id !== coverId)]
}

export function withLessonOpeningPages(
  materialKey: string,
  pages: readonly SlideDeckPage[],
  coverId = 'cover',
): readonly SlideDeckPage[] {
  if (pages[0]?.id === coverId) return pages
  return [
    {
      id: coverId,
      label: 'Lesson cover',
      content: <LessonOpening materialKey={materialKey} />,
    },
    ...pages.filter((page) => page.id !== coverId),
  ]
}
