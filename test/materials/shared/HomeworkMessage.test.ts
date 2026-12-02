import { describe, expect, it } from 'vitest'
import type { CoursePracticeData } from '../../../stories/materials/Practice/Practice.types'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import devFirstDay from '../../../stories/materials/Practice/lessons/extra-dev-first-day.module'
import devStudy from '../../../stories/materials/Practice/lessons/extra-dev-study.module'
import devInterviews from '../../../stories/materials/Practice/lessons/extra-dev-interviews.module'
import devSupport from '../../../stories/materials/Practice/lessons/extra-dev-support.module'
import devReview from '../../../stories/materials/Practice/lessons/extra-dev-change-review.module'
import devOneOnOne from '../../../stories/materials/Practice/lessons/extra-dev-one-on-one.module'
import routine from '../../../stories/materials/Practice/lessons/extra-influencer-routine.json'
import a101 from '../../../stories/materials/Practice/lessons/a1-01.json'
import {
  homeworkDestinations,
  homeworkMessage,
} from '../../../stories/materials/shared/homeworkMessage'

const files = import.meta.glob<{ default: CoursePracticeData }>(
  '../../../stories/materials/Practice/lessons/*.json',
  { eager: true },
)
const lessons = [
  ...Object.values(files).map((file) => file.default),
  ...[
    devStudy,
    devInterviews,
    devFirstDay,
    devSupport,
    devReview,
    devOneOnOne,
  ].map(({ data }) => data),
]
const production = 'https://student.langy.space'
const sample = a101 as CoursePracticeData

describe('authored WhatsApp homework', () => {
  it('covers each prepared homework once and retains the IDs wherever it is published', () => {
    expect(lessons.map((data) => data.key).sort()).toEqual(
      [
        ...catalog
          .filter((entry) => !entry.key.startsWith('trial-'))
          .map((entry) => entry.key),
        // The Portal still retains the standalone Frontend practice.
        'tema-frontend',
      ].sort(),
    )
    for (const data of lessons) {
      expect(
        Object.values(data.homeworkCopy).every(
          (text) => text.trim().length > 0,
        ),
      ).toBe(true)
      expect(data.homeworkCopy.voice).toMatch(/áudio.*em inglês/)
      for (const [environment, origin] of [
        ['production', production],
        ['staging', 'https://student.staging.langy.space'],
      ] as const) {
        const message = homeworkMessage(data, origin)
        if (!data.publishedEnvironments.includes(environment)) {
          expect(message).toBeUndefined()
          continue
        }
        expect(message).toBeDefined()
        expect(message!.match(/^\d\)/gm)).toEqual(['1)', '2)', '3)'])
        const urls = message!
          .split('\n')
          .filter((line) => line.startsWith('https://'))
          .map((line) => new URL(line))
        expect(urls).toHaveLength(2)
        expect(urls.map((url) => url.origin)).toEqual([origin, origin])
        expect(urls[0]!.searchParams.get('tab')).toBe(data.first.kind)
        expect(
          urls[0]!.searchParams.get(
            data.first.kind === 'flashcards' ? 'deck' : 'activity',
          ),
        ).toBe(data.first.id)
        expect(urls[1]!.searchParams.get('tab')).toBe('shadowing')
        expect(urls[1]!.searchParams.get('activity')).toBe(data.shadowing.id)
      }
    }
  })
  it.each([
    {
      key: 'extra-influencer-routine',
      data: routine as CoursePracticeData,
      id: 'course-practice-extra-influencer-routine',
      topic: /minha rotina/i,
    },
    {
      key: 'extra-dev-interviews',
      data: devInterviews.data,
      id: 'dev-interviews',
      topic: /entrevistas para desenvolvedores/i,
    },
    {
      key: 'extra-dev-support',
      data: devSupport.data,
      id: 'dev-support-shift',
      topic: /plantão de suporte/i,
    },
    {
      key: 'extra-dev-one-on-one',
      data: devOneOnOne.data,
      id: 'extra-dev-one-on-one',
      topic: /one-on-one with your manager/i,
    },
  ])(
    'links only the assigned activities for $key',
    ({ key, data, id, topic }) => {
      expect(data.key).toBe(key)
      expect(homeworkMessage(data, production)?.split('\n')[0]).toMatch(topic)
      expect(homeworkDestinations(data, production)).toEqual({
        first: production + '/licoes?tab=flashcards&deck=' + id + '-flashcards',
        shadowing:
          production + '/licoes?tab=shadowing&activity=' + id + '-shadowing',
      })
    },
  )

  it('copies a concise assignment with the complete existing Countries deck', () => {
    expect(homeworkMessage(sample, production)).toBe(
      '*Lição de casa — Apresentações*\n\n' +
        '1) Estudar os países em inglês nos flashcards:\nhttps://student.langy.space/licoes?tab=flashcards&deck=deck-a2-countries\n\n' +
        '2) Ouvir e repetir as frases de apresentação em inglês:\nhttps://student.langy.space/licoes?tab=shadowing&activity=course-practice-a1-01-shadowing\n\n' +
        '3) Mandar um áudio em inglês para a teacher se apresentando: diga seu nome, de onde você é e como está se sentindo. Termine com uma pergunta',
    )
  })
  it('withholds untrusted, missing or unpublished destinations', () => {
    for (const origin of [
      undefined,
      'https://other.example',
      'https://student.langy.space/path',
      'https://student.langy.space?next=example',
      'http://student.langy.space',
      'https://user:pass@student.langy.space',
    ]) {
      expect(homeworkMessage(sample, origin)).toBeUndefined()
    }
    expect(
      homeworkMessage(
        { ...sample, publishedEnvironments: ['staging'] },
        production,
      ),
    ).toBeUndefined()
    expect(
      homeworkDestinations(
        { ...sample, shadowing: { ...sample.shadowing, id: '' } },
        production,
      ),
    ).toBeUndefined()
  })
})
