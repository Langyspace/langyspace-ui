import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

// Use real lessons. The deck scales an entire slide after its webfonts and image load.
const preview = process.env.MATERIAL_PREVIEW_URL
const cacheDir = preview
  ? null
  : await mkdtemp(join(tmpdir(), 'langy-choice-layout-'))
const server = preview
  ? null
  : await createServer({
      cacheDir,
      optimizeDeps: { entries: ['stories/materials/Standalone/index.html'] },
      server: { host: '127.0.0.1', port: 0 },
      logLevel: 'error',
    })
let browser
try {
  await server?.listen()
  const origin = preview || server.resolvedUrls.local[0]
  browser = await chromium.launch()
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.setDefaultTimeout(90_000)
  await page.addInitScript(() => {
    globalThis.__MATERIAL_SOURCE_COMMIT__ = 'layout-test'
  })
  async function openSlide(lesson, id) {
    await page.goto(
      `${origin}stories/materials/Standalone/index.html?studentPortalOrigin=https://student.langy.space&page=${id}#${lesson}`,
      { waitUntil: 'commit' },
    )
    const current = page.locator(`[data-current="true"][data-slide-id="${id}"]`)
    await current.waitFor()
    return current
  }
  const cases = [
    ['a1-01', 's_visual1'],
    ['a1-02', 's_choice_firstname'],
    ['a1-02', 's_choice_spelling'],
    ['a1-02', 's_choice_number'],
    ['a1-02', 's_choice_repeat'],
    ['a1-02', 's_choice_confirm'],
    ['a1-02', 's_choice_surname'],
    ['extra-influencer-routine', 'morning-warmup-V.1.1'],
    ['trial-b2', 's_choice_boundary'],
  ]
  for (const [lesson, id] of cases) {
    const slide = await openSlide(lesson, id)
    const picture = slide.locator('[data-exercise-media] img').first()
    await picture.waitFor({ state: 'visible' })
    await picture.evaluate(async (img) => {
      await img.decode()
      await img.ownerDocument.fonts.ready
    })
    for (const [width, height] of [
      [1366, 768],
      [1920, 1080],
      [390, 844],
      [844, 390],
      [800, 360],
      [768, 320],
    ]) {
      await page.setViewportSize({ width, height })
      await slide.evaluate(
        () =>
          new Promise((resolve) =>
            globalThis.requestAnimationFrame(() =>
              globalThis.requestAnimationFrame(resolve),
            ),
          ),
      )
      const image = await picture.evaluate((img) => {
        const { x, y, width, height } = img.getBoundingClientRect()
        const style = globalThis.getComputedStyle(img)
        // The visible artwork is fitted inside the content box. Its border box
        // alone can match every option even when half of it is empty.
        const insetWidth = [
          'paddingLeft',
          'paddingRight',
          'borderLeftWidth',
          'borderRightWidth',
        ].reduce((sum, key) => sum + parseFloat(style[key]), 0)
        const insetHeight = [
          'paddingTop',
          'paddingBottom',
          'borderTopWidth',
          'borderBottomWidth',
        ].reduce((sum, key) => sum + parseFloat(style[key]), 0)
        const contentWidth = width - (insetWidth * width) / img.offsetWidth
        const contentHeight = height - (insetHeight * height) / img.offsetHeight
        const paintedWidth = Math.min(
          contentWidth,
          (contentHeight * img.naturalWidth) / img.naturalHeight,
        )
        return { x, y, width, height, paintedWidth, fit: style.objectFit }
      })
      assert.equal(
        image.fit,
        'contain',
        `${lesson} ${id}: show the complete illustration`,
      )
      const heading = await slide
        .getByRole('heading', { level: 2 })
        .boundingBox()
      const options = slide.locator('[data-ui-quiz-option]')
      assert.equal(await options.count(), 3)
      let previousBottom = image.y + image.height
      for (const choice of await options.all()) {
        const bounds = await choice.boundingBox()
        const label = `${lesson} ${id} ${width}×${height}`
        assert.ok(
          Math.abs(image.paintedWidth - bounds.width) <= 2,
          `${label}: painted artwork ${image.paintedWidth.toFixed(2)}px (box ${image.width.toFixed(2)}px) and answer ${bounds.width.toFixed(2)}px must have the same width`,
        )
        assert.ok(
          Math.abs(image.x - bounds.x) <= 2 && bounds.y >= previousBottom - 2,
          `${label}: the illustration and each answer need their own row`,
        )
        previousBottom = bounds.y + bounds.height
        assert.ok(
          Math.abs(heading.x - bounds.x) <= 2,
          `${label}: heading alignment`,
        )
        const fontSize = await choice
          .locator('span')
          .nth(1)
          .evaluate((text) => {
            const scale =
              text.getBoundingClientRect().height / text.offsetHeight
            return (
              parseFloat(globalThis.getComputedStyle(text).fontSize) * scale
            )
          })
        assert.ok(
          fontSize <= 30.5 && (height < 600 || fontSize >= 14),
          `${label}: rendered answer text is ${fontSize.toFixed(1)}px`,
        )
        assert.ok(
          bounds.y + bounds.height <= height + 1,
          `${label}: clipped answer`,
        )
        for (const control of await page
          .getByRole('button', {
            name: /Página anterior|Próxima página|Voltar à primeira página/,
          })
          .all()) {
          const nav = await control.boundingBox()
          if (!nav) continue
          assert.ok(
            nav.x >= bounds.x + bounds.width ||
              nav.x + nav.width <= bounds.x ||
              nav.y >= bounds.y + bounds.height ||
              nav.y + nav.height <= bounds.y,
            `${label}: navigation ${JSON.stringify(nav)} covers answer ${JSON.stringify(bounds)}`,
          )
        }
      }
    }
    const firstOption = slide.locator('[data-ui-quiz-option]').first()
    await firstOption.click()
    assert.equal(await firstOption.getAttribute('aria-pressed'), 'true')
    await page
      .getByRole('button', { name: 'Próxima página', exact: true })
      .click()
    await slide.waitFor({ state: 'hidden' })
    await page
      .getByRole('button', { name: 'Página anterior', exact: true })
      .click()
    await slide.waitFor()
  }
  // The phone preview shares QuizOption, but has its own typography and measurements.
  await page.setViewportSize({ width: 1366, height: 768 })
  const homework = await openSlide('a2-05', 'homework-review')
  const compactQuiz = homework
    .frameLocator('iframe[title^="Quiz"]')
    .locator('[data-ui-quiz-option]')
  await compactQuiz.first().waitFor({ state: 'visible' })
  assert.equal(await compactQuiz.count(), 2)
  assert.equal(
    await compactQuiz
      .first()
      .evaluate((el) =>
        globalThis
          .getComputedStyle(el)
          .getPropertyValue('--illustrated-option-type')
          .trim(),
      ),
    '',
  )
  await compactQuiz.first().click()
  assert.equal(await compactQuiz.count(), 2)
} finally {
  await browser?.close()
  await server?.close()
  if (cacheDir) await rm(cacheDir, { recursive: true, force: true })
}
