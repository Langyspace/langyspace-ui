import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import type { CourseActivity as Activity } from '../../../stories/materials/Course/Course.types'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import shop from '../../../stories/materials/Course/lessons/a1-11.json'
import clues from '../../../stories/materials/Course/lessons/b2-04.json'
import sources from '../../../stories/materials/Course/lessons/c1-03.json'

afterEach(() => vi.unstubAllGlobals())

it.each([clues, sources])(
  'draws every $code oral prompt with optional support before offering a new round',
  (lesson) => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const activity = lesson.activities['free-conversation']
    const prompts = activity.topics.flatMap(({ questions }) => questions)
    const { rerender } = render(
      <CourseActivity activity={activity as Activity} />,
    )
    const drawn = new Set<string>()
    for (let index = 0; index < prompts.length; index += 1) {
      fireEvent.click(screen.getByRole('button', { name: 'Spin' }))
      const item = prompts.find(({ prompt }) =>
        screen.getByRole('status').textContent?.includes(prompt),
      )
      expect(item).toBeDefined()
      expect(drawn.has(item!.id)).toBe(false)
      drawn.add(item!.id)
      const tip = screen.getByRole('button', { name: 'Show a speaking tip' })
      fireEvent.click(tip)
      expect(screen.getByText(item!.hint)).toBeVisible()
    }
    expect(drawn.size).toBe(6)
    expect(screen.getByRole('button', { name: 'New round' })).toBeVisible()
    rerender(<CourseActivity activity={activity as Activity} active={false} />)
    expect(screen.getByRole('button', { name: 'New round' })).toBeDisabled()
  },
)

it('changes buyer, role and speaking goal together, resetting the support and preserving the illustrated stock', () => {
  const activity = shop.activities.s_shoppers
  render(
    <CourseActivity
      activity={activity as Activity}
      image="/gift-options.webp"
    />,
  )
  const stock = shop.activities.s_mission.options.map((product) => ({
    label: product.title,
    value: product.facts.map(({ value }) => value).join(' · '),
  }))
  expect(activity.facts.map(({ label, value }) => ({ label, value }))).toEqual(
    stock,
  )
  const image = screen.getByRole('img', { name: activity.scenario.imageAlt })
  for (const buyer of activity.scenario.cases) {
    const button = screen.getByRole('button', { name: buyer.label })
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(buyer.situation)).toBeVisible()
    const turn = buyer.lines.find((line) => line.speaker === buyer.label)!
    expect(screen.getByText(turn.cue!)).toHaveAttribute('aria-hidden', 'false')
    fireEvent.click(screen.getByRole('button', { name: 'Show tips' }))
    expect(screen.getByText(turn.hint!)).toHaveAttribute('aria-hidden', 'false')
    fireEvent.click(screen.getByRole('button', { name: 'Show model dialogue' }))
    expect(screen.getByText(turn.content)).toHaveAttribute(
      'aria-hidden',
      'false',
    )
    expect(image).toHaveAttribute('src', '/gift-options.webp')
  }
  expect(screen.queryByRole('textbox')).toBeNull()
})
