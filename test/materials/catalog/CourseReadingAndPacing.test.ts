import { expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { withFreeConversationPageIds } from '../../../stories/materials/shared/freeConversationEnding'
import type { CourseLessonData } from '../../../stories/materials/Course/Course.types'

const course = resolve('stories/materials/Course/lessons')
const lessons = readdirSync(course)
  .filter((file) => /^(a2|b1|b2|c1)-\d\d\.json$/.test(file))
  .map(
    (file) =>
      JSON.parse(
        readFileSync(resolve(course, file), 'utf8'),
      ) as CourseLessonData,
  )

it('gives the B1 and B2 reading passages paragraphs, comprehension questions and language support', () => {
  for (const lesson of lessons.filter(({ code }) => /^B[12]\./.test(code))) {
    const reading = lesson.pages.find(({ id }) => id === 's_source0')
    expect(reading?.kind, lesson.code).toBe('source')
    if (reading?.kind !== 'source') continue
    expect(reading.presentation, lesson.code).toBe('article')
    expect(reading.paragraphs.length, lesson.code).toBeGreaterThanOrEqual(2)
    expect(reading.questions?.length, lesson.code).toBeGreaterThanOrEqual(3)
    for (const item of reading.questions ?? []) {
      expect(item.prompt, lesson.code).toBeTruthy()
      expect(item.hint, lesson.code).toBeTruthy()
      expect(item.answer, lesson.code).toBeTruthy()
    }
  }
})

it('interleaves the six classroom choices and keeps the voice note before its reply', () => {
  for (const lesson of lessons) {
    const pages = lesson.pages
    const classroom = pages.map(
      (page) =>
        page.kind === 'image-choice' &&
        page.choiceGroup === lesson.key + '.classroom',
    )
    expect(classroom.filter(Boolean), lesson.code).toHaveLength(6)
    expect(
      classroom.some((yes, i) => yes && classroom[i + 1] && classroom[i + 2]),
      lesson.code,
    ).toBe(false)
    const ids = pages.map(({ id }) => id)
    expect(withFreeConversationPageIds(ids).slice(-3), lesson.code).toEqual([
      's_video102',
      'free-conversation',
      's_homework',
    ])
    const firstDialogue = pages.findIndex((page) => page.id === 's_dialogue1')
    const lastDialogue = ids.lastIndexOf(
      pages.filter((page) => /^s_dialogue\d+$/.test(page.id)).at(-1)!.id,
    )
    expect(
      pages
        .slice(firstDialogue, lastDialogue + 1)
        .every((page) => page.kind === 'dialogue'),
      lesson.code,
    ).toBe(true)
    const listening = pages.findIndex((p) => p.id === 's_listening')
    expect(pages[listening + 1]?.id, lesson.code).toBe('s_reply')
  }
})
