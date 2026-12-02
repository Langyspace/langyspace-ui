import { act, render, screen } from '@testing-library/react'
import { afterAll, beforeAll, expect, it, vi } from 'vitest'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import { getExposureMission } from '../../../stories/materials/shared/exposureMissions'
import { LessonHomeworkClosing } from '../../../stories/materials/shared/LessonHomeworkClosing'
import secondAssignment from '../../../stories/materials/Practice/lessons/a1-02.json'
import {
  withHomeworkReviewPageIds,
  withHomeworkReviewPages,
} from '../../../stories/materials/shared/homeworkReview'
import { getPreviousHomeworkLesson } from '../../../stories/materials/shared/previousHomework'

const pages = [
  { id: 'opening', label: 'Lesson cover', content: <p>Cover</p> },
  { id: 'vocabulary', label: 'Vocabulary', content: <p>Vocabulary</p> },
  { id: 'homework', label: 'Homework', content: <p>Homework</p> },
]
const ids = pages.map((page) => page.id)
const reviewId = 'homework-review'

beforeAll(async () => {
  // Exercise the real lazy views without timing the test runner's first asset transform.
  await Promise.all([
    import('../../../stories/materials/A101/YouTubeVideoPreview'),
    import('../../../stories/materials/A104/ViralVideoMissionVisual'),
    import('../../../stories/materials/Course/SeriesMissionVisual'),
    import('../../../stories/materials/A201/PodcastMissionVisual'),
    import('../../../stories/materials/shared/DeveloperMissionVisuals'),
    import('../../../stories/materials/Practice/lessons/a1-02.module'),
  ])
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {})
}, 90000)

afterAll(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it.each([
  ['a1-02', 'a1-01'],
  ['a2-01', 'a1-12'],
  ['extra-dev-interviews', 'extra-dev-study'],
  ['extra-dev-support', 'extra-dev-first-day'],
])(
  'uses the preceding assignment for %s and inserts its review exactly once',
  (key, previous) => {
    expect(getPreviousHomeworkLesson(key)?.key).toBe(previous)
    const withReview = withHomeworkReviewPages(key, pages, reviewId)
    const navigation = withHomeworkReviewPageIds(key, ids)
    expect(navigation).toEqual(['opening', reviewId, 'vocabulary', 'homework'])
    expect(withReview.map((page) => page.id)).toEqual(navigation)
    expect(
      withHomeworkReviewPages(key, withReview, reviewId).map((page) => page.id),
    ).toEqual(navigation)
    expect(withHomeworkReviewPageIds(key, navigation)).toEqual(navigation)
  },
)

it.each([
  'a1-01',
  'trial-a1-a2',
  'trial-b1',
  'trial-b2',
  'extra-dev-study',
  'extra-influencer-routine',
])(
  'keeps the opening activities of %s when it has no preceding assignment',
  (key) => {
    expect(getPreviousHomeworkLesson(key)).toBeUndefined()
    expect(withHomeworkReviewPageIds(key, ids)).toEqual(ids)
    expect(withHomeworkReviewPages(key, pages).map((page) => page.id)).toEqual(
      ids,
    )
  },
)

it('shows the previous portal assignment with its original voice-note prompt', async () => {
  const withReview = withHomeworkReviewPages('a1-03', pages, reviewId)
  await act(async () => {
    render(<>{withReview[1]?.content}</>)
  })
  expect(screen.getByRole('heading', { name: 'Homework review' })).toBeVisible()
  expect(
    screen.getByText(
      'Choose one activity. Show me a question or say one word from it',
    ),
  ).toBeVisible()
  expect(
    screen.getByText(secondAssignment.code + ' · ' + secondAssignment.title),
  ).toBeInTheDocument()
  expect(
    await screen.findByText(secondAssignment.voice.prompt),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('button', { name: /copy homework/i }),
  ).not.toBeInTheDocument()
})

it.each([
  ['a1-01', 'a1-02', 'region', 'Illustrated YouTube video page'],
  [
    'a1-04',
    'a1-05',
    'region',
    'Illustrated phone showing two saved short videos',
  ],
  [
    'a1-12',
    'a2-01',
    'img',
    'An illustration of Rachel in her wedding dress at Central Perk',
  ],
  ['a2-01', 'a2-02', 'region', 'Illustrated podcast episode on a phone'],
])(
  'retains the immersion mission from %s in the next lesson',
  async (key, next, visualRole, visualLabel) => {
    const previous = catalog.find((lesson) => lesson.key === key)!
    const mission = getExposureMission(previous.key)!
    const withReview = withHomeworkReviewPages(next, pages, reviewId)
    await act(async () => {
      render(<>{withReview[1]?.content}</>)
    })
    expect(
      screen.getByRole('heading', { name: 'Homework review' }),
    ).toBeVisible()
    expect(
      screen.getByText(previous.code + ' · ' + previous.title),
    ).toBeInTheDocument()
    expect(screen.getByText(mission.reviewInstruction)).toBeVisible()
    for (const step of mission.steps.items)
      expect(screen.getByText(step)).toBeVisible()
    expect(
      await screen.findByRole(
        visualRole,
        { name: visualLabel },
        { timeout: 4500 },
      ),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /copy homework/i }),
    ).not.toBeInTheDocument()
  },
)

it.each([
  {
    key: 'extra-dev-study',
    next: 'extra-dev-interviews',
    title: 'Find two short coding videos',
    preview: 'Build a task list',
    task: /dois tutoriais curtos e falados em inglês/,
    deliverable: /Leve os dois links/,
    review: /Which tip could help your project/,
  },
  {
    key: 'extra-dev-first-day',
    next: 'extra-dev-support',
    title: 'Listen to a team at work',
    preview: 'Can you help me get access?',
    task: /Assista ao episódio inteiro/,
    deliverable: /imite o ritmo das duas falas/,
    review: /use it on your first day/,
  },
  {
    key: 'extra-dev-change-review',
    next: 'extra-dev-one-on-one',
    title: 'Listen to a podcast about code review',
    preview: 'Feedback in code review',
    task: /podcast em inglês sobre revisão de código/,
    deliverable: /Anote o nome do episódio e uma ideia/,
    review: /reply to a reviewer/,
  },
])(
  'assigns the topic-specific immersion from $key and reviews it in $next',
  async ({ key, next, title, preview, task, deliverable, review }) => {
    const view = render(<LessonHomeworkClosing materialKey={key} active />)
    expect(screen.getByRole('heading', { name: title })).toBeVisible()
    expect(screen.getByText(task)).toBeVisible()
    expect(screen.getByText(deliverable)).toBeVisible()
    expect(await screen.findByText(preview)).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Copy homework' })).toBeNull()

    expect(getPreviousHomeworkLesson(next)?.key).toBe(key)
    expect(withHomeworkReviewPageIds(next, ids)[1]).toBe(reviewId)
    const withReview = withHomeworkReviewPages(next, pages, reviewId)
    view.rerender(<>{withReview[1]?.content}</>)
    expect(
      screen.getByRole('heading', { name: 'Homework review' }),
    ).toBeVisible()
    expect(screen.getByText(review)).toBeVisible()
    expect(screen.getByText(deliverable)).toBeVisible()
    expect(await screen.findByText(preview)).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Copy homework' })).toBeNull()
  },
)

it.each([
  ['extra-dev-interviews', 'extra-dev-first-day'],
  ['extra-dev-support', 'extra-dev-change-review'],
  ['extra-dev-one-on-one', undefined],
])('keeps %s on portal practice', (key, next) => {
  expect(getExposureMission(key)).toBeUndefined()
  if (next) {
    expect(getPreviousHomeworkLesson(next)?.key).toBe(key)
    expect(withHomeworkReviewPageIds(next, ids)[1]).toBe(reviewId)
  }
})
