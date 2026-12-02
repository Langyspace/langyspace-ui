import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import catalog from '../../../stories/materials/Standalone/catalog.json'
import influencer from '../../../stories/materials/InfluencerRoutine/warmup-image-provenance.json'
import type { ClassroomChoice } from '../../../stories/materials/shared/classroomChoiceSlides.types'

type ChoicePage = ClassroomChoice & {
  kind?: string
  image: ClassroomChoice['image'] & { region?: unknown }
}

interface ImageRecord {
  pageId: string
  file: string
  sha256: string
  originalSha256: string
  width: number
  height: number
  prompt: string
}

const root = resolve('stories/materials')

function read<T>(path: string): T {
  return JSON.parse(readFileSync(resolve(root, path), 'utf8')) as T
}

function fileHash(path: string) {
  return createHash('sha256')
    .update(readFileSync(resolve(root, path)))
    .digest('hex')
}

function materialChoices({ key, kind, coverSource }: (typeof catalog)[number]) {
  const coverFolder = coverSource.split('/')[2]!
  if (kind === 'extra') {
    return {
      folder: coverFolder,
      pages: read<ChoicePage[]>(`${coverFolder}/classroom-choices.json`),
      records: read<{ images: ImageRecord[] }>(
        `${coverFolder}/choice-image-provenance.json`,
      ).images,
    }
  }

  const reviewedLesson = /^(a1-0[1-6]|c1-01)$/.test(key)
  const folder = reviewedLesson ? coverFolder : 'Course'
  const lessonFile = reviewedLesson
    ? `${folder}/${folder}.review.json`
    : `Course/lessons/${key}.json`

  return {
    folder,
    pages: read<{ pages: ChoicePage[] }>(lessonFile).pages.filter(
      (page) => page.kind === 'image-choice',
    ),
    records: read<{ images: ImageRecord[] }>(
      `${folder}/${key}-choice-image-provenance.json`,
    ).images,
  }
}

describe('classroom choices in the standalone materials catalog', () => {
  it('puts each DEV.01 interpretation question in the heading without gaps', () => {
    const pages = read<ChoicePage[]>('DevFirstDay/classroom-choices.json')
    expect(pages).toHaveLength(6)
    for (const { id, title, instruction, options } of pages) {
      expect(title, id).toMatch(/\?$/)
      expect(instruction, id).not.toContain('?')
      expect([title, instruction, ...options].join(' '), id).not.toMatch(
        /_{2,}/,
      )
    }
  })

  it('gives each material at least six questions with separate uncropped generated images', () => {
    const originalHashes = new Set<string>()
    const finalHashes = new Set<string>()
    for (const material of catalog) {
      if (material.key === 'extra-influencer-routine') {
        expect(influencer.images.length).toBeGreaterThanOrEqual(6)
        for (const image of influencer.images) {
          expect(fileHash(`InfluencerRoutine/${image.file}`)).toBe(image.sha256)
          expect(originalHashes.has(image.originalSha256)).toBe(false)
          expect(finalHashes.has(image.sha256)).toBe(false)
          originalHashes.add(image.originalSha256)
          finalHashes.add(image.sha256)
        }
        continue
      }
      const { folder, pages, records } = materialChoices(material)
      expect(pages.length, material.key).toBeGreaterThanOrEqual(6)
      expect(new Set(pages.map((page) => page.id)).size).toBe(pages.length)
      expect(records).toHaveLength(pages.length)
      for (const page of pages) {
        const asset = `${material.key}/${page.id}`
        expect(page.options, asset).toHaveLength(3)
        expect(new Set(page.options).size, asset).toBe(3)
        expect(page.options[page.correctIndex], asset).toBeTruthy()
        expect(page.image.region, asset).toBeUndefined()
        expect(page.image.alt.trim(), asset).toBeTruthy()
        expect(page.instruction.trim(), asset).toBeTruthy()
        const record = records.find((image) => image.pageId === page.id)
        expect(record, asset).toBeDefined()
        if (!record) continue
        expect(record.file, asset).toBe(`assets/${page.image.src}.webp`)
        expect([record.width, record.height], asset).toEqual([1200, 800])
        expect(record.prompt.trim(), asset).toBeTruthy()
        expect(fileHash(`${folder}/${record.file}`), asset).toBe(record.sha256)
        expect(originalHashes.has(record.originalSha256), asset).toBe(false)
        expect(finalHashes.has(record.sha256), asset).toBe(false)
        originalHashes.add(record.originalSha256)
        finalHashes.add(record.sha256)
      }
    }
  })
})
