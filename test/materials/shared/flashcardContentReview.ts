import { expect } from 'vitest'
import corrections from '../../../docs/epics/flashcard-content-20261129/corrections.json'

/** Restore only the exact documented editorial deltas for the immutable historical gates. */
export function withPreReviewContent(
  lesson: string,
  card: Record<string, unknown>,
): Record<string, unknown> {
  const correction = corrections.find(
    (row) => row.lesson === lesson && row.id === card.id,
  )
  if (!correction) return card
  const restored = { ...card }
  for (const [key, change] of Object.entries(correction.edits)) {
    expect(card[key], `${lesson}/${card.id}/${key}`).toEqual(change.after)
    if (change.before == null) delete restored[key]
    else restored[key] = change.before
  }
  return restored
}
