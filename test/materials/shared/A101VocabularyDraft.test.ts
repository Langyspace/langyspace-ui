import { expect, it } from 'vitest'
import draft from '../../../stories/materials/Practice/reviews/review-a1-01-introductions.module'
import baseline from '../../../docs/epics/flashcard-content-20261129/production-a1-01.baseline.json'
import { getExposureMission } from '../../../stories/materials/shared/exposureMissions'

it('keeps the six published A1.01 identities and authors twenty taught targets without changing the mission', () => {
  expect(draft.data.publishedEnvironments).toEqual([])
  expect(draft.data.first.id).toBe(baseline.id)
  expect(draft.data.first.kind).toBe('flashcards')
  if (draft.data.first.kind !== 'flashcards') return
  const cards = draft.data.first.cards
  expect(cards).toHaveLength(20)
  expect(new Set(cards.map((card) => card.id)).size).toBe(20)
  expect(new Set(cards.map((card) => card.word.toLowerCase())).size).toBe(20)
  for (const original of baseline.flashcards.cards) {
    expect(cards.find((card) => card.id === original.id)).toMatchObject({
      id: original.id,
      word: original.word,
      translation: original.translation,
    })
  }
  for (const card of cards) {
    expect(
      draft.recordings.some((clip) => clip.id === card.audioId),
      card.id,
    ).toBe(true)
    if (card.frontPrompt)
      expect(card.frontPrompt.length).toBeLessThanOrEqual(170)
    if (card.imageSrc) expect(draft.images[card.imageSrc], card.id).toBeTruthy()
  }
  expect(getExposureMission('a1-01')?.title).toBe('Use YouTube in English')
})
