import { act, renderHook } from '@testing-library/react'
import { expect, it } from 'vitest'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import {
  withLessonOpeningPages,
  withLessonOpeningPageIds,
} from '../../../stories/materials/shared/lessonOpeningPolicy'
import {
  withFreeConversationEnding,
  withFreeConversationPageIds,
} from '../../../stories/materials/shared/freeConversationEnding'
import {
  withHomeworkReviewPageIds,
  withHomeworkReviewPages,
} from '../../../stories/materials/shared/homeworkReview'
import { getPreviousHomeworkLesson } from '../../../stories/materials/shared/previousHomework'
import { useLessonPage } from '../../../stories/materials/shared/useLessonPage'

const courseFiles = import.meta.glob<{
  code: string
  pages: { id: string; kind: string; title?: string }[]
}>(
  [
    '../../../stories/materials/Course/lessons/*.json',
    '../../../stories/materials/*/*.review.json',
  ],
  { eager: true, import: 'default' },
)
const courseByCode = new Map(
  Object.values(courseFiles).map((lesson) => [lesson.code, lesson]),
)

it.each(catalog)(
  'keeps one cover, the previous homework if assigned and the original lesson IDs for $key',
  (entry) => {
    const course = courseByCode.get(entry.code)
    if (entry.kind === 'course') expect(course).toBeDefined()
    const authored = course?.pages ?? [
      { id: 's1', kind: 'activity' },
      { id: 'homework', kind: 'homework' },
    ]
    const coverId = authored[0]?.kind === 'cover' ? authored[0].id : 'cover'
    if (course && entry.key !== 'a1-01') {
      expect(authored[0]).toMatchObject({ id: 's1', kind: 'cover' })
      expect(authored[0]).not.toHaveProperty('items')
    }
    expect(
      authored.some((page) => page.title === 'Review the last lesson'),
    ).toBe(false)
    const activities = authored
      .filter((page) => page.kind !== 'cover')
      .map((page) => ({
        id: page.id,
        label: page.kind,
        content: <p>{page.kind}</p>,
      }))
    const opened = withLessonOpeningPages(entry.key, activities, coverId)
    const ids = withLessonOpeningPageIds(
      activities.map((page) => page.id),
      coverId,
    )
    expect(opened.map((page) => page.id)).toEqual(ids)
    expect(opened.slice(1)).toEqual(activities)
    expect(withLessonOpeningPageIds(ids, coverId)).toEqual(ids)
    expect(withLessonOpeningPages(entry.key, opened, coverId)).toEqual(opened)
    const pages = withHomeworkReviewPages(
      entry.key,
      withFreeConversationEnding(opened),
    )
    const navigation = withHomeworkReviewPageIds(
      entry.key,
      withFreeConversationPageIds(ids),
    )
    expect(pages.map((page) => page.id)).toEqual(navigation)
    expect(navigation[0]).toBe(coverId)
    expect(new Set(navigation).size).toBe(navigation.length)
    const previous = getPreviousHomeworkLesson(entry.key)
    if (previous) {
      expect(navigation.slice(1, 3)).toEqual([
        'homework-review',
        activities[0]!.id,
      ])
    } else {
      expect(navigation[1]).toBe(activities[0]!.id)
      expect(navigation).not.toContain('homework-review')
    }
    expect(pages.at(-2)?.id).toBe('free-conversation')
    expect(pages.at(-1)).toBe(activities.at(-1))
  },
)

it('starts a cover-only lesson on its cover and still accepts the original activity and free conversation IDs', () => {
  const ids = withLessonOpeningPageIds(['s1', 's2', 'next-steps'])
  const { result } = renderHook(() =>
    useLessonPage(undefined, 'opening69-test', ids),
  )
  expect(result.current[0]).toBe('cover')
  act(() => result.current[1]('s1'))
  expect(result.current[0]).toBe('s1')
  act(() => result.current[1]('free-conversation'))
  expect(result.current[0]).toBe('free-conversation')
  act(() => result.current[1]('next-steps'))
  expect(result.current[0]).toBe('next-steps')
})
