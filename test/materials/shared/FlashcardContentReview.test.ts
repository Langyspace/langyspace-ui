import { describe, expect, it } from 'vitest'
import corrections from '../../../docs/epics/flashcard-content-20261129/corrections.json'
import additions from '../../../docs/epics/flashcard-content-20261129/additions.json'
import type { PreparedPractice } from '../../../stories/materials/Practice/Practice.types'

const modules = import.meta.glob<{ default: PreparedPractice }>(
  '../../../stories/materials/Practice/lessons/*.module.ts',
  { eager: true },
)
const lessons = Object.values(modules).map(
  ({ default: practice }) => practice.data,
)
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[.?!]+$/u, '')
    .trim()

describe('reviewed retrieval cues', () => {
  it('keeps stable target identities and exact documented editorial changes', () => {
    for (const row of corrections) {
      const first = lessons.find((lesson) => lesson.key === row.lesson)!.first
      expect(first.kind).toBe('flashcards')
      if (first.kind !== 'flashcards') continue
      const card = first.cards.find((candidate) => candidate.id === row.id)!
      expect(card.word).toBe(row.word)
      expect(row.edits).not.toHaveProperty('id')
      expect(row.edits).not.toHaveProperty('word')
      for (const [field, change] of Object.entries(row.edits))
        expect((card as unknown as Record<string, unknown>)[field]).toEqual(
          change.after,
        )
    }
  })

  it('uses short cues without printing the target, while retaining twenty distinct targets', () => {
    for (const lesson of lessons) {
      if (lesson.first.kind !== 'flashcards') continue
      expect(
        new Set(lesson.first.cards.map((card) => normalize(card.word))).size,
      ).toBeGreaterThanOrEqual(20)
      for (const card of lesson.first.cards) {
        if (!card.frontPrompt) continue
        expect(card.frontPrompt.length, card.id).toBeLessThanOrEqual(170)
        expect(card.frontPrompt, card.id).toContain('___')
        const escaped = normalize(card.word).replace(
          /[.*+?^${}()|[\]\\]/g,
          '\\$&',
        )
        expect(
          new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`, 'i').test(
            card.frontPrompt,
          ),
          card.id,
        ).toBe(false)
      }
    }
  })

  it('binds every approved supporting picture and distinguishes battery from abstract time expressions', () => {
    for (const { default: practice } of Object.values(modules)) {
      if (practice.data.first.kind !== 'flashcards') continue
      for (const card of practice.data.first.cards) {
        if (!card.imageSupportsPrompt) continue
        expect(card.frontPrompt, card.id).toBeTruthy()
        expect(practice.images[card.imageSrc!], card.id).toBeTruthy()
      }
    }
    const first = lessons.find((lesson) => lesson.key === 'b2-01')!.first
    if (first.kind !== 'flashcards')
      throw new Error('Expected B2.01 flashcards')
    expect(
      first.cards.find((c) => c.word === 'run out of battery')
        ?.imageSupportsPrompt,
    ).toBe(true)
    expect(
      first.cards.find((c) => c.word === 'by then')?.imageSupportsPrompt,
    ).toBeFalsy()
  })

  it('adds the missing cooking verb as a separate identity without replacing the existing occupation', () => {
    const first = lessons.find((lesson) => lesson.key === 'a1-04')!.first
    expect(first.kind).toBe('flashcards')
    if (first.kind !== 'flashcards') return
    expect(first.cards).toHaveLength(21)
    expect(
      first.cards.find((card) => card.id === 'course-a1-03-cook')?.word,
    ).toBe('a cook')
    expect(
      first.cards.find((card) => card.id === 'course-a1-04-cook-dinner'),
    ).toEqual(additions[0]!.card)
  })
})
