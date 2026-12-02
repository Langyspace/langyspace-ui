import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import draft from '../../../stories/materials/Practice/reviews/review-a1-01-introductions.module'
import baseline from '../../../docs/epics/flashcard-content-20261129/production-a1-01.baseline.json'
import lesson from '../../../stories/materials/A101/A101.review.json'
import recordings from '../../../stories/materials/A101/audio-provenance.json'
import sadAudio from '../../../stories/materials/A101/assets/audio/ph_sad.mp3'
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

it('uses the replacement sad recording in Feelings and in the flashcard draft', () => {
  const feelings = lesson.pages.find((page) => page.id === 's4')
  const card = feelings?.items?.find((item) => item.id === 'vocab94.3')
  if (!card || !('audioId' in card)) throw new Error('Sad audio card missing')
  expect(card).toMatchObject({ audioId: 'ph_sad', audioText: 'sad' })

  const clip = recordings.items.find((item) => item.id === card.audioId)
  expect(clip).toMatchObject({ file: 'assets/audio/ph_sad.mp3', text: 'sad' })

  const bytes = readFileSync('stories/materials/A101/assets/audio/ph_sad.mp3')
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  expect(sha256).toBe(clip?.sha256)
  expect(sha256, 'The reported take must stay out of both players').not.toBe(
    'e3017b8583bdc0df5b2784e2d0b283c8e8f10216bc048e1dd8c38cf43446dfcd',
  )

  if (draft.data.first.kind !== 'flashcards')
    throw new Error('Expected the A1.01 flashcard draft')
  const flashcard = draft.data.first.cards.find(
    (item) => item.id === 'course-a1-01-sad',
  )
  expect(flashcard).toMatchObject({
    audioId: 'course-a1-01-sad.front',
    backAudioId: 'course-a1-01-sad.front',
  })
  expect(
    draft.recordings.find((item) => item.id === flashcard?.audioId),
  ).toMatchObject({ text: 'sad', src: sadAudio })
})
