// @vitest-environment node
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

import lesson from '../../../stories/materials/A105/A105.review.json'
import originals from '../../../stories/materials/A105/audio-provenance.json'
import examples from '../../../stories/materials/A105/audio-provenance81.json'

it('binds each market picture to its exact English recording and reviewed bytes', () => {
  const clips = [...originals.items, ...examples.items]
  const pictures = lesson.pages
    .filter((page) => page.kind === 'vocabulary')
    .flatMap((page) =>
      (page.items ?? []).map((picture) => {
        if (!('word' in picture))
          throw new Error(`Missing word for ${picture.id}`)
        return picture
      }),
    )
  expect(pictures).toHaveLength(12)
  for (const picture of pictures) {
    const text = 'audioText' in picture ? picture.audioText : picture.word
    const clip = clips.find(
      (item) => item.id === picture.id && item.text === text,
    )
    if (!clip) throw new Error(`Missing exact audio for ${picture.id}: ${text}`)
    const file = new URL(
      '../../../stories/materials/A105/' + clip.file,
      import.meta.url,
    )
    expect(createHash('sha256').update(readFileSync(file)).digest('hex')).toBe(
      clip.sha256,
    )
  }
})

it('keeps the English voice and vegetable context for the isolated word lettuce', () => {
  const clip = originals.items.find((item) => item.id === 'vocab.lettuce')
  expect(clip?.voiceId).toBe(
    originals.items.find((item) => item.id === 'vocab.carrot')?.voiceId,
  )
  expect(clip?.requestBody).toMatchObject({
    language_code: 'en',
    text: 'Lettuce.',
    previous_text: expect.stringMatching(/carrot|onion/i),
  })
  // The earlier one-word take pronounced the unstressed vowel as a long /uː/.
  expect(clip?.sha256).not.toBe(
    'c38f57a416ee842409b3a8eb29f8614e7c5b212d701a4eb42cd469d742e70706',
  )
})
