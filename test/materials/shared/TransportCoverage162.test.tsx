import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import lesson from '../../../stories/materials/Course/lessons/c1-09.json'
import routine from '../../../stories/materials/Course/lessons/a2-01.json'

it('compares both time slots while keeping the observation chart and independent response support', () => {
  expect(
    lesson.activities.s_mission.chart.items.map((item) => item.values[0]),
  ).toEqual([100, 120, 140])
  render(
    <CourseActivity
      activity={{
        ...lesson.activities.s_reply_speaking,
        type: 'comparison',
        questionPurpose: 'response',
      }}
      image="/terminal.png"
    />,
  )
  expect(
    screen
      .getAllByRole('img', { hidden: true })
      .map((image) => image.getAttribute('aria-label')),
  ).toEqual(['Morning peak', 'Afternoon'])
  expect(screen.getByText(/Morning peak only/)).toBeInTheDocument()
  expect(
    screen.getByText(/Demand versus available capacity/),
  ).toBeInTheDocument()
  const first = lesson.activities.s_reply_speaking.questions[0]!
  const second = lesson.activities.s_reply_speaking.questions[1]!
  expect(screen.getByText(first.answer)).toHaveAttribute('aria-hidden', 'true')
  fireEvent.click(
    screen.getByRole('button', { name: first.prompt, hidden: true }),
  )
  expect(screen.getByText(first.answer)).toHaveAttribute('aria-hidden', 'false')
  expect(screen.getByText(first.answer)).toBeVisible()
  expect(screen.getByText(second.answer)).toHaveAttribute('aria-hidden', 'true')
  expect(screen.getByText(second.answer)).toHaveAttribute('inert')
  expect(screen.queryByRole('textbox', { hidden: true })).toBeNull()
})

it('keeps existing comparison facts in their own image captions without repeating the first option', () => {
  render(
    <CourseActivity
      activity={{
        ...routine.activities.s_mission,
        type: 'comparison',
        questionPurpose: 'response',
      }}
      image="/routine.png"
    />,
  )
  expect(screen.getAllByRole('img')).toHaveLength(2)
  const options = routine.activities.s_mission.options
  expect(options.map((option) => option.facts[0]!.value)).toEqual([
    'Gym',
    'Home',
  ])
  for (const option of options) {
    const picture = screen
      .getByRole('img', { name: option.title })
      .closest('figure')!
    for (const fact of option.facts) {
      // Label and value sit under their own picture and nowhere else.
      expect(within(picture).getByText(fact.value)).toBeVisible()
      expect(
        within(picture).getByText(fact.value).parentElement,
      ).toHaveTextContent(fact.label + fact.value)
      expect(screen.getAllByText(fact.value)).toHaveLength(1)
    }
  }
})
