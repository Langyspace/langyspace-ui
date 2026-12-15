import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import prepared from '../../stories/materials/Course/lessons/b1-04.module'
import artwork from '../../stories/materials/Course/b1-04-modals-image-provenance.json'
import catalog from '../../stories/materials/Standalone/catalog.json'
import { WordBankDialogue } from '../../stories/materials/shared/WordBankDialogue'
import type { ReviewedSpeech } from '../../stories/materials/shared/ReviewedLesson.types'

const { data, recordings, images } = prepared
const pages = data.pages
const choices = pages.filter((page) => page.kind === 'image-choice')
const dialogues = pages.filter((page) => page.kind === 'dialogue')
const speakingPrompts = pages.flatMap((page) =>
  page.kind === 'questions' && page.id !== 's_mission' ? page.items : [],
)

it('keeps the B1.04 sequence, lesson time and answer key', () => {
  expect(data.code).toBe('B1.04')
  expect(catalog.find((entry) => entry.key === data.key)?.title).toBe(
    'Must, might or can?',
  )
  expect(
    pages.reduce((n, page) => n + page.minutes, data.freeConversationMinutes),
  ).toBe(60)
  expect(pages.findIndex((page) => page.kind === 'grammar')).toBeGreaterThan(
    pages.findIndex((page) => page.id === 's_personal'),
  )
  expect(choices.map((page) => page.correctIndex)).toEqual([
    0, 2, 1, 2, 0, 1, 2, 1,
  ])
  for (const page of choices) {
    expect(images[page.image.src]).toBeTruthy()
    expect(page.options).toHaveLength(3)
  }
  expect(
    dialogues
      .filter((page) => !page.questions && !page.wordBank)
      .flatMap((page) => page.lines),
  ).toHaveLength(12)
  expect(dialogues.find((page) => page.questions)?.questions).toHaveLength(4)
  expect(speakingPrompts).toHaveLength(15)
  expect(pages.slice(-2).map((page) => page.kind)).toEqual([
    'video',
    'homework',
  ])
})

it('uses a full illustration for the cover and each warm-up scene', () => {
  const cover = catalog.find((entry) => entry.key === data.key)!.coverSource
  const files = [
    cover,
    ...choices.map(({ image }) => {
      expect(image.region).toBeUndefined()
      return 'stories/materials/Course/assets/' + image.src + '.webp'
    }),
  ]
  expect(new Set(files).size).toBe(9)
  expect(
    artwork.images.map(({ file }) => 'stories/materials/Course/' + file),
  ).toEqual(files)
  expect(
    new Set(artwork.images.map((image) => image.originalSha256)).size,
  ).toBe(9)
})

it('binds spoken examples, dialogue turns and alternatives to the exact recording', () => {
  const has = (id: string, text: string) =>
    expect(recordings.find((clip) => clip.id === id)).toMatchObject({
      text,
      src: expect.any(String),
    })
  for (const page of pages) {
    if (page.kind === 'grammar')
      for (const row of page.rows) has(row.audioId!, String(row.example))
    if (page.kind === 'dialogue')
      for (const line of page.lines) {
        has(line.id, line.audioText ?? line.text)
        for (const part of line.parts ?? [])
          if (typeof part !== 'string' && part.alternative)
            has(part.alternative.audioId, part.alternative.audioText)
      }
  }
})
it.each([
  ['s_work1', ['must', 'can', 'might', 'can’t'], 'B104.work.7'],
  ['s_work2', ['must', 'might not', 'can’t', 'mustn’t', 'can'], 'B104.work.13'],
  [
    's_work2',
    ['must', 'might not', 'can’t', 'can’t', 'can'],
    'B104.work.13.alt',
  ],
] as const)(
  'plays the chosen solution in %s, including %s',
  (id, answers, expected) => {
    const page = dialogues.find((page) => page.id === id)!
    const speak = vi.fn()
    const speech = { speak, has: () => true } as unknown as ReviewedSpeech
    const bank = page.wordBank!
    render(<WordBankDialogue page={page} bank={bank} active speech={speech} />)
    const gap = (n: number) =>
      within(screen.getByRole('group', { name: 'Gap ' + n }))
    fireEvent.click(gap(bank.start).getByRole('button', { name: 'might' }))
    expect(speak).not.toHaveBeenCalled()
    for (const [index, answer] of answers.entries())
      fireEvent.click(
        gap(bank.start + index).getByRole('button', { name: answer }),
      )
    expect(speak).toHaveBeenCalledTimes(answers.length)
    expect(speak).toHaveBeenCalledWith([
      expect.objectContaining({ id: expected }),
    ])
    fireEvent.click(
      screen.getByRole('button', { name: /^Play dialogue|^Play conversation/ }),
    )
    expect(speak).toHaveBeenLastCalledWith(
      expect.arrayContaining([expect.objectContaining({ id: expected })]),
    )
  },
)
