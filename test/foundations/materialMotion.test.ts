import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// A file-level motion registration must not silently cover a new animation.
describe('finite learner feedback', () => {
  it.each([
    ['components/Exercise/QuestionRoulette.styles.ts', ['revealQuestion']],
    ['foundations/motion/reveal.ts', ['reveal', 'answerReveal']],
  ] as const)('keeps %s limited to reviewed entrances', (file, names) => {
    const source = readFileSync(
      new URL('../../src/' + file, import.meta.url),
      'utf8',
    )
    const frames = [...source.matchAll(/const (\w+) = keyframes`([^`]+)`/g)]
    expect(frames.map((match) => match[1])).toEqual(names)
    expect(source.match(/\bkeyframes\s*`/g)).toHaveLength(names.length)
    expect(source).not.toMatch(
      /@keyframes|\binfinite\b|animation-iteration-count/,
    )
    for (const [, name, body] of frames) {
      expect(body).toMatch(/from\s*\{\s*opacity: 0;/)
      expect(body).toMatch(/to\s*\{\s*opacity: 1;/)
      const block = source.split('animation: ${' + name + '}')[1]?.split('`')[0]
      expect(block).toMatch(/theme\.transitions\.duration\.(fast|normal)/)
      expect(block).toMatch(
        /@media \(prefers-reduced-motion: reduce\)\s*\{\s*animation: none;/,
      )
    }
  })
})
