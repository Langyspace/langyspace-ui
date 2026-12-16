import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import prepared from '../../../stories/materials/Practice/lessons/a1-01.module'
import snapshot from '../../../stories/materials/Practice/lessons/a1-01.json'
import receipt from '../../../docs/epics/a101-countries97/source-receipt.json'
import mediaReceipt from '../../../docs/epics/a101-countries97/media-reuse.json'
import retakes from '../../../docs/epics/flashcard-content-20261129/pronunciation-20261130.json'
import { withPreReviewContent } from './flashcardContentReview'

it('assigns the complete existing Countries activity and preserves its original cards and media', () => {
  if (prepared.data.first.kind !== 'flashcards')
    throw new Error('Expected flashcards')
  const { id, title, cards } = prepared.data.first
  expect(id).toBe('deck-a2-countries')
  expect(title).toBe('Countries')
  expect(cards).toHaveLength(48)
  expect(new Set(cards.map((card) => card.id)).size).toBe(48)
  // The receipt predates the documented 29–30 November review; undo exactly those edits.
  const original = snapshot.first.cards.map((card) =>
    Object.fromEntries(
      Object.entries(withPreReviewContent('a1-01', card)).filter(
        ([key]) => !['audioId', 'backAudioId'].includes(key),
      ),
    ),
  )
  expect(
    createHash('sha256').update(JSON.stringify(original)).digest('hex'),
  ).toBe(receipt.cardsSha256)
  for (const card of cards) {
    expect(prepared.images[card.imageSrc!]).toContain(
      `/countries97/${card.id}.webp`,
    )
    const audio = prepared.recordings.find((clip) => clip.id === card.audioId)!
    expect(audio.src).toContain(`/countries97/${card.id}.mp3`)
    for (const kind of ['audio', 'image']) {
      const native = mediaReceipt.items.find(
        (item) => item.cardId === card.id && item.kind === kind,
      )!
      expect(native).toBeDefined()
      // A documented trim of this exact recording replaces it; nothing else may differ.
      const trimmed = retakes.files.find((file) => {
        const sources = ('sources' in file && file.sources) || []
        return sources.length === 1 && sources[0]!.sha256 === native.sha256
      })
      expect(
        createHash('sha256')
          .update(readFileSync(native.localPath))
          .digest('hex'),
        native.localPath,
      ).toBe(trimmed?.sha256 ?? native.sha256)
    }
    // Same manual word-audio fallback as the Student deck, apart from the reviewed examples.
    expect(withPreReviewContent('a1-01', { ...card }).backAudioId).toBe(
      card.audioId,
    )
    expect(
      prepared.recordings.find((clip) => clip.id === card.backAudioId),
      card.backAudioId,
    ).toBeDefined()
  }
  expect(prepared.data.publishedEnvironments).toEqual(['staging', 'production'])
  expect(receipt.verifiedEnvironments.staging.levels).toContain('A1')
  expect(receipt.verifiedEnvironments.production.levels).toContain('A1')
})

it('keeps the six existing introduction shadowing phrases and the teacher voice-note task', () => {
  expect(prepared.data.shadowing.id).toBe('course-practice-a1-01-shadowing')
  expect(prepared.data.shadowing.phrases).toHaveLength(6)
  for (const phrase of prepared.data.shadowing.phrases) {
    expect(
      prepared.recordings.find((clip) => clip.id === phrase.id),
    ).toBeDefined()
  }
  expect(prepared.data.voice.prompt).toBe(
    'Send me a voice note introducing yourself.',
  )
})
