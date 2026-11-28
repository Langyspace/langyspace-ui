import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import delay from '../../../stories/materials/Course/lessons/a2-03.json'
import bicycle from '../../../stories/materials/Course/lessons/b1-09.json'

it('keeps the three oral story pictures together without requiring sorting or an answer click', () => {
  const { container } = render(
    <CourseActivity
      activity={{
        ...delay.activities.s_mission,
        type: 'comparison',
        questionPurpose: 'response',
      }}
      image="/delay.webp"
    />,
  )

  expect(container.querySelectorAll('section > figure')).toHaveLength(3)
  expect(container.querySelector('button')).toBeNull()
})

it('renders the owner photo and the unconfirmed match from separate image sources', () => {
  const { container } = render(
    <CourseActivity
      activity={{
        ...bicycle.activities.s_reply,
        type: 'comparison',
        questionPurpose: 'response',
      }}
      resolveImage={(key) => `/${key}.webp`}
    />,
  )

  expect(
    Array.from(container.querySelectorAll('figure img'), (img) =>
      img.getAttribute('src'),
    ),
  ).toEqual(['/b1-09-bicycle123.webp', '/b1-09-bike-detail163.webp'])
  expect(screen.getByText(/sticker and serial number/i)).toBeInTheDocument()
})
