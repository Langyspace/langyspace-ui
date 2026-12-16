import { expect, it } from 'vitest'
import lesson from '../../../stories/materials/Course/lessons/a2-01.json'
import legacy from '../../../stories/materials/Course/legacy-audio-provenance81.json'
it('retains the complete Anna/Ben exchange and exact original recording identities during replanning', () => {
  const exchanges = lesson.pages.flatMap((p) =>
    'lines' in p && p.lines?.length ? [{ id: p.id, lines: p.lines }] : [],
  )
  // The exchange is modelled once and practised again as a gap fill of the same recordings.
  expect(exchanges.map((page) => page.id)).toEqual(['s_dialogue1', 's_gap99'])
  for (const { lines: turns } of exchanges) {
    expect(turns.map((t) => t.id)).toEqual(
      [1, 2, 3, 4, 5, 6].map((n) => `a201.dialogue.anna-ben.0${n}`),
    )
    expect(turns.map((t) => t.speaker)).toEqual([
      'Anna',
      'Ben',
      'Anna',
      'Ben',
      'Anna',
      'Ben',
    ])
    for (const turn of turns) {
      expect(
        legacy.items.some((c) => c.id === turn.id && c.text === turn.audioText),
      ).toBe(true)
      if ('parts' in turn)
        expect(
          turn.parts
            .map((part) => (typeof part === 'string' ? part : part.answer))
            .join(''),
        ).toBe(turn.text)
    }
  }
  expect(exchanges[1]!.lines.every((turn) => 'parts' in turn)).toBe(true)
  expect(lesson.activities.s_mission.questions).toHaveLength(3)
  expect(lesson.activities.s_mission.questions.map((q) => q.prompt)).toEqual([
    'What does Anna usually do in the morning?',
    'What is she doing today instead?',
    'How is your morning similar or different?',
  ])
  expect(lesson.freeConversationInstruction).toContain('routines')
})
