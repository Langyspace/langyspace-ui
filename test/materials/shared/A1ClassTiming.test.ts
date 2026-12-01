import { expect, it } from 'vitest'
import first from '../../../stories/materials/A101/A101.review.json'
import second from '../../../stories/materials/A102/A102.review.json'
import firstPlan from '../../../docs/materials/planos-a1-c1/aulas/A1.01.md?raw'
import secondPlan from '../../../docs/materials/planos-a1-c1/aulas/A1.02.md?raw'
import { withFreeConversationPageIds } from '../../../stories/materials/shared/freeConversationEnding'
import { withHomeworkReviewPageIds } from '../../../stories/materials/shared/homeworkReview'

it.each([
  {
    key: 'a1-01',
    lesson: first,
    plan: firstPlan,
    opening: ['cover'],
    extra: { id: 'cover', minutes: first.openingMinutes },
  },
  {
    key: 'a1-02',
    lesson: second,
    plan: secondPlan,
    opening: [],
    extra: { id: 'homework-review', minutes: second.homeworkReviewMinutes },
  },
])(
  'budgets every slide in $key and matches the teacher’s 50-minute plan',
  ({ key, lesson, plan, opening, extra }) => {
    const authored = lesson.pages.map((page) => page.id)
    const slides = withHomeworkReviewPageIds(
      key,
      withFreeConversationPageIds([...opening, ...authored]),
    )
    const minutes = new Map(lesson.pages.map((page) => [page.id, page.minutes]))
    minutes.set(extra.id, extra.minutes)
    minutes.set('free-conversation', lesson.freeConversationMinutes)
    expect([...minutes.keys()].sort()).toEqual([...slides].sort())
    expect(slides.at(-2)).toBe('free-conversation')

    const budget =
      plan.split('## Condução com iniciantes de respostas curtas')[1] ?? ''
    const ranges = [...budget.matchAll(/^\|\s*(\d+)–(\d+)\s*\|/gm)].map(
      ([, from, to]): [number, number] => [Number(from), Number(to)],
    )
    expect(ranges.at(0)?.[0]).toBe(0)
    for (const [index, [from, to]] of ranges.entries()) {
      expect(to).toBeGreaterThan(from)
      if (index > 0) expect(ranges[index - 1]?.[1]).toBe(from)
    }
    expect(ranges.at(-2)).toEqual([44, 48])
    expect(lesson.freeConversationMinutes).toBe(4)
    expect(ranges.at(-1)).toEqual([48, 50])
    expect(slides.reduce((total, id) => total + minutes.get(id)!, 0)).toBe(50)
  },
)
