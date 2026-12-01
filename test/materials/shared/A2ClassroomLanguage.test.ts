import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'
import voices from '../../../docs/characters/character-media.json'
import kimUpdate from '../../../stories/materials/Course/a2-04-listening-provenance.json'
import type { CourseLessonData } from '../../../stories/materials/Course/Course.types'
import weekend from '../../../stories/materials/Course/lessons/a2-02.json'
import delay from '../../../stories/materials/Course/lessons/a2-03.json'
import festival from '../../../stories/materials/Course/lessons/a2-04.json'

const lessons = Object.values(
  import.meta.glob<CourseLessonData>(
    '../../../stories/materials/Course/lessons/a2-*.json',
    { eager: true, import: 'default' },
  ),
)

it('keeps introductory listening greetings within the repertoire taught before experience questions in A2.08', () => {
  expect(lessons).toHaveLength(12)
  for (const lesson of lessons.filter((lesson) => lesson.code < 'A2.08')) {
    const listening = lesson.pages.find((page) => page.kind === 'listening')
    if (listening?.kind !== 'listening') throw new Error(lesson.code)
    expect(listening.greeting, lesson.code).not.toMatch(
      /\b(?:I|you|we|they)(?:['’]ve| have) (?:been|heard|checked|changed|caught|fixed|agreed|ended|spoken)\b/i,
    )
  }
})

it('keeps the person in the weekend follow-up consistent with the two recorded voice notes', () => {
  const update = weekend.pages.find((page) => page.id === 's_listening')
  const reply = weekend.pages.find((page) => page.id === 's_reply')
  expect(update?.additionalAudios).toHaveLength(1)
  expect(reply?.instruction).toContain(update?.contact?.name)
  expect(JSON.stringify(weekend.activities.s_reply)).not.toContain('Kim')
})

it('puts the three delay pictures, time clues and apology in a single speaking task before Leo’s message', () => {
  const missionIndex = delay.pages.findIndex((page) => page.id === 's_mission')
  expect(delay.pages[missionIndex + 1]?.id).toBe('s_listening')
  expect(delay.pages[missionIndex]?.instruction).toMatch(/12:40.*apologise/i)
  expect(
    delay.activities.s_mission.options.map((option) => option.title),
  ).toEqual([
    '12:00 · At the bus stop',
    '12:05 · Into a shop',
    'A few minutes later · The bus leaves',
  ])
  expect(
    delay.activities.s_mission.options.map(
      (option) => option.pictures[0]?.index,
    ),
  ).toEqual([0, 1, 2])
  expect(delay.activities.s_mission.pictureGrid).toEqual({
    columns: 2,
    rows: 2,
    sourceAspectRatio: 1,
  })
})

it('models an arrangement and an intention before the festival negotiation and uses the changed opening time from the recording', () => {
  const pages = lessons.find((lesson) => lesson.code === 'A2.04')?.pages
  const practice = pages?.find((page) => page.id === 's_personal')
  if (practice?.kind !== 'questions')
    throw new Error('Missing festival practice')
  expect(practice?.items?.[0]?.hint).toMatch(/I’m meeting/)
  expect(practice?.items?.[1]?.hint).toMatch(/I’m going to/)
  const listening = pages?.find((page) => page.id === 's_listening')
  if (listening?.kind !== 'listening')
    throw new Error('Missing festival listening')
  expect(listening?.message).toBe(kimUpdate.text)
  expect(listening?.audioText).toBe(kimUpdate.text)
  expect(listening?.audioId).toBe(kimUpdate.id)
  expect(listening?.message).toContain(
    'On Sunday, the festival opens at eleven, not ten',
  )
  expect(listening?.items?.[0]?.answer).toContain('eleven on Sunday')
  expect(festival.activities.s_reply.facts[0]?.value).toBe('11 am')
})

it('uses Kim’s registered voice and the checked recording for the festival message', async () => {
  const { default: prepared } =
    await import('../../../stories/materials/Course/lessons/a2-04.module')
  expect(kimUpdate.voiceId).toBe(
    voices.characters.find((person) => person.id === 'kim')?.voice.voiceId,
  )
  const track = prepared.recordings.find(
    (recording) => recording.id === kimUpdate.id,
  )
  expect(track?.text).toBe(kimUpdate.text)
  expect(track?.src).toBeTruthy()
  const file = resolve(
    import.meta.dirname,
    '../../../stories/materials/Course',
    kimUpdate.file,
  )
  expect(createHash('sha256').update(readFileSync(file)).digest('hex')).toBe(
    kimUpdate.sha256,
  )
})
