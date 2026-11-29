import type { SlideDeckPage } from '../../../src/components/Slide/SlideDeck.types'
import { LessonHomeworkClosing } from './LessonHomeworkClosing'
import { hasLessonHomework } from './LessonHomeworkGallery'
import { getExposureMission } from './exposureMissions'
import { getPreviousHomeworkLesson } from './previousHomework'

const reviewId = 'homework-review'

function previousAssignment(materialKey: string) {
  const previous = getPreviousHomeworkLesson(materialKey)
  return previous &&
    (hasLessonHomework(previous.key) || getExposureMission(previous.key))
    ? previous
    : undefined
}

function afterCover<T>(
  items: readonly T[],
  review: T,
  isReview: (item: T) => boolean,
) {
  const [cover, ...activities] = items.filter((item) => !isReview(item))
  return cover === undefined ? [] : [cover, review, ...activities]
}

export function withHomeworkReviewPageIds(
  materialKey: string,
  ids: readonly string[],
) {
  if (!previousAssignment(materialKey)) return ids
  return afterCover(ids, reviewId, (id) => id === reviewId)
}

export function withHomeworkReviewPages(
  materialKey: string | undefined,
  pages: readonly SlideDeckPage[],
  activePageId?: string,
): readonly SlideDeckPage[] {
  const previous = materialKey && previousAssignment(materialKey)
  if (!previous) return pages
  const review = {
    id: reviewId,
    label: 'Homework review',
    content: (
      <LessonHomeworkClosing
        materialKey={previous.key}
        previousLessonTitle={`${previous.code} · ${previous.title}`}
        active={activePageId === reviewId}
        mode="review"
      />
    ),
  }
  return afterCover(pages, review, (page) => page.id === reviewId)
}
