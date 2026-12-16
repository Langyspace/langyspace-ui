import { describe, expect, it } from 'vitest'
import type {
  CoursePracticeData,
  PreparedPractice,
} from '../../../stories/materials/Practice/Practice.types'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import a101 from '../../../stories/materials/Practice/lessons/a1-01.json'
import {
  homeworkDestinations,
  homeworkMessage,
} from '../../../stories/materials/shared/homeworkMessage'

// Every homework the previews load, including the developer lessons authored outside JSON.
const modules = import.meta.glob<{ default: PreparedPractice }>(
  '../../../stories/materials/Practice/lessons/*.module.ts',
  { eager: true },
)
const lessons = Object.values(modules).map((module) => module.default.data)
const production = 'https://student.langy.space'
const origins = {
  production,
  staging: 'https://student.staging.langy.space',
} as const
const sample = a101 as CoursePracticeData
// Catalog lessons whose Student activities are not published everywhere, so the teacher
// gets no homework message to copy there. A gap in the product, pinned so it cannot grow.
const withheld: Readonly<Record<string, readonly (keyof typeof origins)[]>> = {
  'extra-dev-change-review': ['production', 'staging'],
  'extra-dev-study': ['production'],
}

describe('authored WhatsApp homework', () => {
  it('covers each maintained homework once and retains its activity IDs in each published environment', () => {
    const keys = lessons.map((data) => data.key)
    expect(new Set(keys).size).toBe(keys.length)
    // One homework per regular catalog lesson; the only others are thematic decks.
    for (const entry of catalog)
      if (!entry.key.startsWith('trial-')) expect(keys).toContain(entry.key)
    expect(
      keys.filter((key) => !catalog.some((entry) => entry.key === key)),
    ).toEqual(keys.filter((key) => key.startsWith('tema-')))
    expect(
      new Set(lessons.map((data) => data.first.id)).size,
      'first activity ids',
    ).toBe(lessons.length)
    expect(
      new Set(lessons.map((data) => data.shadowing.id)).size,
      'shadowing ids',
    ).toBe(lessons.length)
    const missing: Record<string, string[]> = {}
    for (const data of lessons) {
      expect(
        Object.values(data.homeworkCopy).every(
          (text) => text.trim().length > 0,
        ),
        data.key,
      ).toBe(true)
      // The third task is always a voice note in English.
      expect(data.homeworkCopy.voice, data.key).toMatch(/áudio .*em inglês/)
      for (const environment of ['production', 'staging'] as const) {
        const origin = origins[environment]
        const message = homeworkMessage(data, origin)
        if (!data.publishedEnvironments.includes(environment)) {
          // Never a message with links to activities that are not there.
          expect(message, data.key).toBeUndefined()
          ;(missing[data.key] ??= []).push(environment)
          continue
        }
        expect(message, data.key).toBeDefined()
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
    expect(missing).toEqual(withheld)
  })
  // Known gap, not an accepted state: DEV.05 has no homework message anywhere and DEV.01
  // none in production. Remove this marker and `withheld` once their activities are published.
  it.fails(
    'offers the homework message for every catalog lesson in staging and production',
    () => {
      for (const data of lessons)
        for (const origin of Object.values(origins))
          expect(homeworkMessage(data, origin), data.key).toBeDefined()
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
