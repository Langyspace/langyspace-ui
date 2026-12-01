import { render, screen } from '@testing-library/react'
import { assert, expect, it } from 'vitest'
import { CourseActivity } from '../../../stories/materials/Course/CourseActivity'
import dayTrip from '../../../stories/materials/Course/lessons/a1-12.module'
import market from '../../../stories/materials/A105/A105.review.json'
import giftHomework from '../../../stories/materials/Practice/lessons/a1-11.json'
import giftLesson from '../../../stories/materials/Course/lessons/a1-11.json'
import { MarketCase } from '../../../stories/materials/A105/MarketCase'

it('prepares like and does before the first independent market exchange', () => {
  const pages = market.pages.map((page) => page.id)
  expect(pages.indexOf('s6')).toBeLessThan(pages.indexOf('s7'))
  expect(pages.indexOf('s7')).toBeLessThan(pages.indexOf('s_choice_apple'))
  expect(pages.indexOf('s9')).toBeLessThan(pages.indexOf('s91'))
  render(<MarketCase request />)
  expect(screen.getByText('What fruit does Kim want?')).toBeVisible()
  expect(screen.getByText('One banana or two?')).toBeVisible()
  expect(screen.queryByText(/would you like/i)).not.toBeInTheDocument()
})

it('shows both destination pictures with their own travel facts on the day-trip mission', () => {
  const mission = dayTrip.data.activities.s_mission
  assert.exists(mission, 'Missing day-trip destination mission')
  const resolveImage = (key: string) => {
    const src = dayTrip.images[key]
    assert.ok(src, `Missing day-trip artwork: ${key}`)
    return src
  }
  render(<CourseActivity activity={mission} resolveImage={resolveImage} />)
  for (const [title, key] of [
    ['Park', 'a1-09-choice-park'],
    ['Museum', 'a1-12-choice-museum'],
  ] as const) {
    expect(screen.getByRole('img', { name: title })).toHaveAttribute(
      'src',
      resolveImage(key),
    )
  }
  expect(screen.getByText('Train')).toBeVisible()
  expect(screen.getByText('Bus')).toBeVisible()
})

it('prepares the authentic listening phrase while the learner practises a familiar invitation', () => {
  const video = dayTrip.data.pages.find((page) => page.kind === 'video')
  if (video?.kind !== 'video') throw new Error('Missing day-trip video')
  expect(video.instruction).toContain('“When shall we go?”')
  expect(video.items.at(-1)?.hint).toMatch(/^Let’s meet/)
  expect(video.items.map((item) => item.answer)).toEqual([
    expect.stringContaining('Saturday afternoon'),
    expect.stringContaining('bowling place'),
    expect.stringContaining('three o’clock'),
    expect.stringContaining('Let’s meet'),
  ])
})

it('keeps the gift homework and classroom role-play possible with the same stock', () => {
  const roleplay = giftLesson.activities.s_mission.questions
    .map((question) => question.prompt)
    .join(' ')
  for (const colourAndSize of ['blue in large', 'green in medium']) {
    expect(roleplay).toContain(colourAndSize)
    expect(giftHomework.voice.prompt).toContain(colourAndSize)
  }
  expect(giftHomework.voice.starters).toContain('How much is it?')
})
