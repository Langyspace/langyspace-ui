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
  const zoomFailures = []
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
      const image = await picture.boundingBox()
      const heading = await slide
        .getByRole('heading', { level: 2 })
        .boundingBox()
      const options = slide.locator('[data-ui-quiz-option]')
      assert.equal(await options.count(), 3)
      if (lesson === 'a1-02' && width === 1366) {
        const spokenText = slide.locator(
          'header h2, header h2 + div, [data-ui-quiz-option] span:nth-child(2)',
        )
        const measure = () => spokenText.evaluateAll((nodes) =>
          nodes.map((node) => {
            const scale =
              node.getBoundingClientRect().height / node.offsetHeight
            const range = node.ownerDocument.createRange()
            range.selectNodeContents(node)
            const { right, bottom } = range.getBoundingClientRect()
            return {
              text: node.textContent,
              font:
                parseFloat(globalThis.getComputedStyle(node).fontSize) * scale,
              right,
              bottom,
            }
          }),
        )
        const initial = await measure()
        // Selected and on-screen are distinct during scroll/resize. Wait for the
        // physical slide and the loaded fonts before sampling the receiving area.
        await page.waitForFunction((wanted) => {
          const selected = document.querySelector('[data-slide-id][data-current="true"]')
          return selected?.getAttribute('data-slide-id') === wanted &&
            Math.abs(selected.getBoundingClientRect().top - selected.parentElement.getBoundingClientRect().top) < 1 &&
            document.fonts.status === 'loaded'
        }, id, { polling: 'raf' })
        const png = await page.screenshot({ animations: 'disabled' })
        const reading = await measure()
        const ink = await spokenText.evaluateAll(async (nodes, png) => {
          const image = new Image()
          image.src = 'data:image/png;base64,' + png
          await image.decode()
          const canvas = document.createElement('canvas')
          canvas.width = image.width
          canvas.height = image.height
          const ctx = canvas.getContext('2d')
          ctx.drawImage(image, 0, 0)
          const { data } = ctx.getImageData(0, 0, image.width, image.height)
          return nodes.map((node) => {
            const range = document.createRange()
            range.selectNodeContents(node)
            const color = getComputedStyle(node).color.match(/[0-9.]+/g).slice(0,3).map(Number)
            let right = -1, bottom = -1, marked = 0
            for (const rect of range.getClientRects()) {
              for (let y = Math.max(0, Math.floor(rect.top)); y < Math.min(image.height, Math.ceil(rect.bottom)); y++) {
                for (let x = Math.max(0, Math.floor(rect.left)); x < Math.min(image.width, Math.ceil(rect.right)); x++) {
                  const i = (y * image.width + x) * 4
                  if (color.every((channel, c) => Math.abs(data[i+c] - channel) <= 35)) {
                    marked++
                    right = Math.max(right, x+1)
                    bottom = Math.max(bottom, y+1)
                  }
                }
              }
            }
            return { right, bottom, marked }
          })
        }, png.toString('base64'))
        console.log('ZOOM', id, JSON.stringify(reading.map((field, index) => ({
          text: field.text, before: [initial[index].right,initial[index].bottom],
          after: [field.right,field.bottom], ink: ink[index],
        }))))
        assert.equal(reading.length, 5)
        for (const text of reading) {
          assert.ok(
            (text.font * 390) / width >= 12.6,
            `${id}: shared instructions and replies must remain readable at 390px`,
          )
          // The upper-left 80% remains visible at 125% zoom in the tested call.
          if (text.right > width / 1.25 + 1 || text.bottom > height / 1.25 + 1) {
            zoomFailures.push({ id, ...text })
          }
        }
      }
      for (const choice of await options.all()) {
        const bounds = await choice.boundingBox()
        const label = `${lesson} ${width}×${height}`
        const sideBySide = lesson === 'a1-02' && width >= 768
        assert.ok(
          Math.abs(image.width - bounds.width) <= 2,
          `${label}: artwork and answers must have the same width`,
        )
        if (sideBySide) {
          assert.ok(
            bounds.x + bounds.width <= image.x,
            `${label}: reading columns overlap`,
          )
          assert.ok(
            Math.abs(heading.x - bounds.x) <= 2,
            `${label}: reading header alignment`,
          )
        } else {
          assert.ok(
            Math.abs(image.x - bounds.x) <= 2 &&
              image.y + image.height <= bounds.y + 2,
            `${label}: artwork above the answers`,
          )
          assert.ok(
            Math.abs(heading.x - bounds.x) <= 2,
            `${label}: heading alignment`,
          )
        }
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
  assert.deepEqual(zoomFailures, [], 'receiver zoom clips the oral task or an answer')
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
