import { expect, it } from 'vitest'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import { watches } from '../../../stories/materials/FriendsA201/video'
import {
  topics,
  interview,
} from '../../../stories/materials/FriendsA201/conversation'
import choices from '../../../stories/materials/FriendsA201/classroom-choices.json'

it('keeps the Christmas alternative independent of the regular A2.01', () => {
  expect(catalog.filter((x) => x.key === 'extra-friends-a201')).toMatchObject([
    {
      kind: 'extra',
      levels: ['A2'],
      title: 'EXTRA (A2.01) F.R.I.E.N.D.S Present Simple x Continuous',
    },
  ])
  expect(catalog.find((x) => x.key === 'a2-01')).toMatchObject({
    kind: 'course',
    sequence: 1,
    title: 'What Are You Doing?',
  })
  expect(
    watches.flatMap((w) =>
      w.items.map((i) => i.answerSeconds).filter((x) => x !== undefined),
    ),
  ).toEqual([6, 18, 24, 30, 41, 36])
  for (const w of watches) {
    expect(w.video.videoId).toBe('CotW36ApEto')
    expect(w.items).toHaveLength(3)
    expect(w.items.every((i) => i.cue && i.answer)).toBe(true)
  }
  expect(topics).toHaveLength(5)
  for (const topic of topics) expect(topic.turns).toHaveLength(3)
  expect(interview).toHaveLength(3)
  expect(choices.map((c) => c.options[c.correctIndex])).toEqual([
    'He’s holding the lights.',
    'She usually wears a red coat.',
    'Is she putting the star on the tree?',
    'He prefers white lights.',
    'What does she usually watch?',
    'No, she’s wearing yellow boots.',
  ])
})
