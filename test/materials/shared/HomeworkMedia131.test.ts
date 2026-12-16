import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'
import previousCatalog from '../../../docs/epics/homework-media131/scope.catalog130.json'
import currentCatalog from '../../../stories/materials/Standalone/catalog.json'
const catalog = [
  ...currentCatalog,
  ...previousCatalog.filter(
    (entry) => !currentCatalog.some((current) => current.key === entry.key),
  ),
]
import baseline from '../../../docs/epics/homework-media131/exercise-content.baseline130.json'
import type { PreparedPractice } from '../../../stories/materials/Practice/Practice.types'
import { resolvePracticeImage } from '../../../stories/materials/Practice/resolvePracticeImage'
import additions from '../../../docs/epics/flashcard-content-20261129/additions.json'
import reviewedQuizContent from '../../../docs/epics/quiz-editorial-complete/reviewed-homework-content.json'
import condensedQuizFeedback from '../fixtures/quiz-feedback-20261130.json'
import { withPreReviewContent } from './flashcardContentReview'

const modules = import.meta.glob<{ default: PreparedPractice }>(
  '../../../stories/materials/Practice/lessons/*.module.ts',
  { eager: true },
)
const practices = new Map(
  Object.values(modules).map(({ default: practice }) => [
    practice.data.key,
    practice,
  ]),
)
function withoutMedia(value: unknown, lesson = ''): unknown {
  if (Array.isArray(value))
    return value
      .filter((item) => {
        const addition = additions.find(
          (row) => row.lesson === lesson && row.card.id === item.id,
        )
        if (!addition) return true
        expect(item).toEqual(addition.card)
        return false
      })
      .map((item) => withoutMedia(item, lesson))
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(
        withPreReviewContent(lesson, value as Record<string, unknown>),
      )
        .filter(
          ([key]) =>
            // imageSupportsPrompt is a later presentation flag for an existing picture.
            ![
              'imageSrc',
              'imageRegion',
              'avatarUrl',
              'imageSupportsPrompt',
            ].includes(key),
        )
        .map(([key, item]) => [key, withoutMedia(item, lesson)]),
    )
  return value
}
function imageBytes(url: string): Buffer {
  if (url.startsWith('data:')) return Buffer.from(url.split(',')[1]!, 'base64')
  const pathname = decodeURIComponent(url.split('?')[0]!)
  return readFileSync(
    pathname.startsWith('/@fs/')
      ? pathname.slice(4)
      : resolve(pathname.slice(1)),
  )
}
function expectImage(url: string | undefined, label: string) {
  expect(url, label).toBeTruthy()
  const bytes = imageBytes(url!)
  const signature = bytes.subarray(0, 100).toString()
  expect(bytes.length, label).toBeGreaterThan(100)
  expect(
    signature.includes('<svg') ||
      (bytes.toString('ascii', 0, 4) === 'RIFF' &&
        bytes.toString('ascii', 8, 12) === 'WEBP') ||
      bytes.subarray(1, 4).toString() === 'PNG',
    label,
  ).toBe(true)
}

it('resolves homework images and speaker portraits, with a speech bubble for the abstract C1.05 card', () => {
  expect(currentCatalog).toHaveLength(70)
  expect(catalog).toHaveLength(71)
  expect(practices.size).toBe(68)
  const rows = catalog.map((material) => {
    const practice = practices.get(material.key)
    if (!practice) return { key: material.key, homework: false }
    const usesBundledImages = [
      'extra-dev-support',
      'extra-dev-change-review',
      'extra-dev-one-on-one',
    ].includes(material.key)
    const { data, images } = practice
    const expected = (baseline as Record<string, string>)[data.key]
    const quizUpdates: Record<string, { original: string; reviewed: string }> =
      reviewedQuizContent.lessons
    const reviewedQuiz = quizUpdates[data.key]
    // The explanations of every reviewed quiz were then condensed in one recorded commit.
    const condensedQuizzes: Record<
      string,
      { reviewed: string; condensed: string }
    > = condensedQuizFeedback.lessons
    const condensedQuiz = condensedQuizzes[data.key]
    if (reviewedQuiz) {
      expect(data.first.kind).toBe('quiz')
      expect(expected).toBe(reviewedQuiz.original)
      expect(condensedQuiz?.reviewed, data.key).toBe(reviewedQuiz.reviewed)
      if (data.first.kind === 'quiz')
        for (const question of data.first.questions)
          for (const feedback of Object.values(question.feedback)) {
            expect(feedback.title.trim(), question.id).not.toBe('')
            expect(feedback.title.length, question.id).toBeLessThanOrEqual(32)
            expect(feedback.message.trim(), question.id).not.toBe('')
            expect(feedback.message.length, question.id).toBeLessThanOrEqual(
              120,
            )
          }
    }
    if (expected)
      expect(
        createHash('sha256')
          .update(
            JSON.stringify({
              first: withoutMedia(data.first, data.key),
              shadowing: withoutMedia(data.shadowing),
            }),
          )
          .digest('hex'),
        data.key,
      ).toBe(condensedQuiz?.condensed ?? reviewedQuiz?.reviewed ?? expected)
    const cards = data.first.kind === 'flashcards' ? data.first.cards : []
    let imageCount = 0,
      visualLabelCount = 0
    for (const card of cards) {
      const addition = additions.find(
        (row) => row.lesson === material.key && row.card.id === card.id,
      )
      if (addition) {
        expect(card).toEqual(addition.card)
        expect(card.frontPrompt).toBeTruthy()
        expect(
          practice.recordings.some(
            (recording) => recording.id === card.audioId,
          ),
        ).toBe(true)
        continue
      }
      if (material.key === 'c1-05' && card.id === 'course-c1-05-at-first') {
        expect(
          withPreReviewContent(
            data.key,
            card as unknown as Record<string, unknown>,
          ),
        ).toEqual({
          id: 'course-c1-05-at-first',
          word: 'at first',
          translation: 'inicialmente',
          example: 'At first I thought I’d lost my scarf, but the café had it',
          exampleTranslation:
            'No começo, achei que tinha perdido meu cachecol, mas ele estava no café',
          visualLabel: '💬',
          audioId: 'course-c1-05-at-first.front',
          backAudioId: 'course-c1-05-at-first.back',
        })
        continue
      }
      const image = resolvePracticeImage(card.imageSrc, images)
      if (!usesBundledImages)
        expect(card.imageSrc, `${material.key}/${card.id} signer path`).toMatch(
          /^\/flashcards(?:-transparent)?\/.+\/image\.webp$/,
        )
      expectImage(image, `${material.key}/${card.id}`)
      imageCount++
      if (material.key === 'a1-02' && /^[A-Z0-9]$/.test(card.visualLabel))
        visualLabelCount++
      const r = card.imageRegion
      if (r) {
        expect(r.column + (r.columnSpan ?? 1), card.id).toBeLessThanOrEqual(
          r.columns,
        )
        expect(r.row + (r.rowSpan ?? 1), card.id).toBeLessThanOrEqual(r.rows)
        expect(r.sourceAspectRatio, card.id).toBeGreaterThan(0)
      }
    }
    for (const person of data.shadowing.speakers) {
      expectImage(
        resolvePracticeImage(person.avatarUrl, images),
        `${material.key}/${person.name}`,
      )
      if (!usesBundledImages)
        expect(person.avatarUrl, person.name).toMatch(
          /^\/flashcards\/course-characters\/[^/]+\/image.webp$/,
        )
    }
    for (const phrase of data.shadowing.phrases)
      expect(
        data.shadowing.speakers.some(
          (person) => person.id === phrase.speakerId,
        ),
        phrase.id,
      ).toBe(true)
    return {
      key: material.key,
      homework: true,
      kind: data.first.kind,
      cards: cards.length,
      imageCount,
      visualLabelCount,
      portraits: data.shadowing.speakers.length,
    }
  })
  const dev = practices.get('extra-dev-first-day')!
  expectImage(
    resolvePracticeImage(dev.data.shadowing.speakers[0]!.avatarUrl, dev.images),
    'Dev Kim portrait',
  )
  // A caller may already have a resolved Vite URL rather than a publication key.
  const bundledKim = resolvePracticeImage(
    dev.data.shadowing.speakers[0]!.avatarUrl,
    dev.images,
  )!
  expect(resolvePracticeImage(bundledKim, {})).toBe(bundledKim)
  expect(
    resolvePracticeImage('/flashcards/not-mapped/image.webp', {}),
  ).toBeUndefined()
  expect(rows.filter((row) => row.homework)).toHaveLength(68)
  expect(rows.reduce((n, row) => n + (row.cards ?? 0), 0)).toBe(
    793 + additions.length,
  )
  expect(rows.reduce((n, row) => n + (row.imageCount ?? 0), 0)).toBe(792)
  expect(rows.reduce((n, row) => n + (row.visualLabelCount ?? 0), 0)).toBe(36)
  if (process.env.HOMEWORK_MEDIA131_REPORT)
    writeFileSync(
      process.env.HOMEWORK_MEDIA131_REPORT,
      JSON.stringify(
        {
          scope:
            'Static authored module/media evidence; no browser, playback or remote publication verification',
          rows,
        },
        null,
        2,
      ) + '\n',
    )
})
