import type { SlideDeckPage } from '@langyspace/ui'
import { LessonOpening } from './LessonBookends'
import type { PreviewCover } from './LessonBookends.types'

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
  previewCover?: PreviewCover,
): readonly SlideDeckPage[] {
  if (pages[0]?.id === coverId) return pages
  return [
    {
      id: coverId,
      label: 'Lesson cover',
      content: (
        <LessonOpening materialKey={materialKey} previewCover={previewCover} />
      ),
    },
    ...pages.filter((page) => page.id !== coverId),
  ]
}
