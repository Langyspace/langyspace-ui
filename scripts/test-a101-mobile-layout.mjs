import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const preview = process.env.MATERIAL_PREVIEW_URL
const cacheDir = preview
  ? null
  : await mkdtemp(join(tmpdir(), 'langy-a101-layout-'))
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
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(30_000)
  await page.addInitScript(() => {
    globalThis.__MATERIAL_SOURCE_COMMIT__ = 'a101-layout-test'
    globalThis.playedLessonAudio = []
    const play = HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play = function (...args) {
      this.addEventListener(
        'playing',
        () => {
          globalThis.playedLessonAudio.push(new URL(this.currentSrc).pathname)
        },
        { once: true },
      )
      return play.apply(this, args)
    }
  })

  async function openSlide(lesson, id, width, height) {
    await page.setViewportSize({ width, height })
    const url = new URL('stories/materials/Standalone/index.html', origin)
    url.search = new URLSearchParams({
      page: id,
      size: width + 'x' + height,
      studentPortalOrigin: 'https://student.langy.space',
    })
    url.hash = lesson
    await page.goto(url.href, { waitUntil: 'commit' })
    const slide = page.locator(`[data-current="true"][data-slide-id="${id}"]`)
    await slide.getByRole('heading', { level: 2 }).first().waitFor()
    await slide.evaluate(async () => document.fonts.ready)
    return slide
  }

  async function assertPlays(id, action) {
    const before = await page.evaluate(
      () => globalThis.playedLessonAudio.length,
    )
    await action()
    await page.waitForFunction(
      ({ before, id }) =>
        globalThis.playedLessonAudio
          .slice(before)
          .some((path) => path.split('/').at(-1).startsWith(id)),
      { before, id },
    )
  }

  async function countryCards(width, height) {
    const slide = await openSlide('a1-01', 's1', width, height)
    const accent = await slide
      .getByText('Vocabulary', { exact: true })
      .evaluate((label) => getComputedStyle(label).color)
    const grid = slide.locator('[data-vocabulary-image-grid]')
    const buttons = grid.getByRole('button')
    assert.equal(await buttons.count(), 6)

    await grid
      .locator('img')
      .evaluateAll((images) =>
        Promise.all(images.map((image) => image.decode())),
      )
    const sizes = () =>
      buttons.evaluateAll((cards) =>
        cards.map((card) => {
          const image = card.querySelector('img')
          const rect = image.getBoundingClientRect()
          return {
            height: card.offsetHeight,
            image: [
              rect.width,
              rect.height,
              image.naturalWidth,
              image.naturalHeight,
            ],
            fit: getComputedStyle(image).objectFit,
          }
        }),
      )

    const closed = await sizes()
    const us = grid.getByRole('button', { name: /Flag of the United States/ })
    await assertPlays('FS80.2', () => us.tap())
    assert.equal(
      await grid
        .getByRole('button', { name: /United States: Estados Unidos/ })
        .getAttribute('aria-expanded'),
      'true',
    )
    assert.equal(
      await grid.getByText('Japan', { exact: true }).isVisible(),
      false,
    )

    const unrevealed = grid.getByRole('button', { expanded: false })
    const unrevealedCount = await unrevealed.count()
    for (let index = 0; index < unrevealedCount; index += 1) {
      await unrevealed.first().tap()
    }
    const captions = await buttons.evaluateAll((cards) =>
      cards.map((card) => {
        const caption = card.querySelector(
          ':scope > :not([inert]):not(:first-child)',
        )
        const word = caption.querySelector('b')
        const translation = caption.querySelector('small')
        const rect = caption.getBoundingClientRect()
        const text = document.createRange()
        text.selectNodeContents(caption)
        return {
          word: word.textContent,
          translationColor: translation && getComputedStyle(translation).color,
          clipped: Array.from(text.getClientRects()).some(
            (line) =>
              line.left < rect.left - 1 ||
              line.right > rect.right + 1 ||
              line.top < rect.top - 1 ||
              line.bottom > rect.bottom + 1,
          ),
        }
      }),
    )
    assert.ok(
      captions.every(
        (caption) => caption.translationColor === accent && !caption.clipped,
      ),
      'Country translations should use the vocabulary accent and fit their captions',
    )
    assert.ok(closed.every((card) => card.fit === 'contain'))
    assert.deepEqual(
      await sizes(),
      closed,
      'Revealing cards must preserve flags and card geometry',
    )
    await grid.getByRole('button', { name: /France: França/ }).focus()
    await assertPlays('FS94.2', () => page.keyboard.press('Enter'))
    assert.equal(await slide.getAttribute('data-current'), 'true')
    await slide.getByRole('button', { name: 'Reset vocabulary' }).tap()
    assert.equal(
      await grid.getByText('Japan', { exact: true }).isVisible(),
      false,
    )
  }

  async function guidedDialogue(lesson, id, width, height) {
    const slide = await openSlide(lesson, id, width, height)
    const pane = slide.locator('[data-reference-panel]')
    const audio = pane.getByRole('button', { name: /^Listen to/ })
    assert.equal(await audio.count(), 6)
    const narrow = width < 640
    if (lesson === 'a1-01') {
      await pane
        .getByRole('button', {
          name: "Good morning! What's your name?",
          exact: true,
        })
        .tap()
      assert.equal(
        await pane.getByText('Bom dia! Qual é seu nome?').isVisible(),
        true,
      )
      await assertPlays('D110.1', () => audio.first().tap())
    }

    const layout = await slide.evaluate((slide) => {
      const fit = slide.querySelector('[data-slide-fit]')
      const pane = slide.querySelector('[data-reference-panel]')
      const header = slide.querySelector('header')
      const audio = pane.querySelector('button[aria-label^="Listen to"]')
      const box = (node) => node.getBoundingClientRect()
      return {
        scale: new DOMMatrixReadOnly(getComputedStyle(fit).transform).a,
        audioHeight: box(audio).height,
        centeredBy:
          box(header).top - box(fit).top - (box(fit).bottom - box(pane).bottom),
        scroll: pane.scrollHeight - pane.clientHeight,
        overflow: getComputedStyle(pane).overflowY,
      }
    })
    assert.ok(
      layout.scale > 0.99 && layout.audioHeight >= 31,
      `Dialogue text and audio must stay full size at ${width}×${height}: ${JSON.stringify(layout)}`,
    )
    if (narrow && height >= 800) {
      assert.ok(
        Math.abs(layout.centeredBy) <= 24,
        'A short dialogue should be vertically centred',
      )
    }
    if (narrow && height < 600 && lesson === 'a1-01') {
      assert.ok(
        layout.scroll > 0 && layout.overflow === 'auto',
        'Scroll the dialogue inside the deck',
      )
      const bounds = await pane.boundingBox()
      const x = Math.round(bounds.x + bounds.width / 2)
      const y = Math.round(bounds.y + bounds.height - 30)
      const session = await page.context().newCDPSession(page)
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x, y }],
      })
      for (const distance of [30, 60, 110, 150]) {
        await session.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x, y: y - distance }],
        })
      }
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: [],
      })
      await session.detach()
      await page.waitForFunction(
        () =>
          document.querySelector('[data-current="true"] [data-reference-panel]')
            ?.scrollTop > 0,
      )
      assert.equal(await slide.getAttribute('data-current'), 'true')
      await audio.last().focus()
      assert.ok(await pane.evaluate((node) => node.scrollTop > 0))
      await assertPlays('D110.6', () => page.keyboard.press('Enter'))
      await slide.getByRole('button', { name: 'Questions', exact: true }).tap()
      await slide.getByText('Where is Ana from?', { exact: true }).waitFor()
      await slide.getByRole('button', { name: 'Dialogue', exact: true }).tap()
      await pane.getByText('Bom dia! Qual é seu nome?').waitFor()
      await page.getByRole('button', { name: 'Próxima página' }).tap()
      await page
        .locator('[data-current="true"][data-slide-id="s_be169"]')
        .waitFor()
    }
    if (!narrow) {
      await slide.locator('[data-question-panel]').waitFor()
    }
  }

  async function tomWarmup() {
    for (const [width, height] of [
      [390, 844],
      [390, 564],
      [1366, 768],
    ]) {
      const slide = await openSlide('a1-01', 's_visual1', width, height)
      const image = slide.getByRole('img', {
        name: 'Tom yawns at a kitchen table.',
      })
      const geometry = await image.evaluate(async (image) => {
        await image.decode()
        const bounds = image.getBoundingClientRect()
        const style = getComputedStyle(image)
        const ratio = image.naturalWidth / image.naturalHeight
        const options = Array.from(
          image
            .closest('[data-slide-id]')
            .querySelectorAll('[data-ui-quiz-option]'),
        )
        return {
          fit: style.objectFit,
          artworkWidth: Math.min(bounds.width, bounds.height * ratio),
          artworkRatio: bounds.width / bounds.height,
          naturalRatio: ratio,
          choices: options.map((option) => {
            const rect = option.getBoundingClientRect()
            return { width: rect.width, bottom: rect.bottom }
          }),
        }
      })
      assert.equal(geometry.fit, 'contain')
      assert.equal(geometry.choices.length, 3)
      assert.ok(Math.abs(geometry.artworkRatio - geometry.naturalRatio) < 0.02)
      for (const choice of geometry.choices) {
        assert.ok(
          Math.abs(geometry.artworkWidth - choice.width) <= 2 &&
            choice.bottom <= height,
        )
      }
      const correct = slide.getByRole('button', { name: /He’s tired/ })
      await correct.tap()
      assert.equal(await correct.getAttribute('aria-pressed'), 'true')
    }
  }

  const checks = [
    [
      'country cards',
      async () => {
        for (const [width, height] of [
          [390, 844],
          [390, 564],
          [1366, 768],
        ]) {
          await countryCards(width, height)
        }
      },
    ],
    [
      'guided conversation',
      async () => {
        for (const [width, height] of [
          [390, 844],
          [390, 564],
          [1366, 768],
        ]) {
          await guidedDialogue('a1-01', 's6', width, height)
        }
        await guidedDialogue('a1-02', 's8', 390, 564)
      },
    ],
    ['Tom warm-up proportions', tomWarmup],
  ]
  const errors = []
  for (const [name, check] of checks) {
    try {
      await check()
      console.log(`A1.01 mobile layout: ${name} passed`)
    } catch (error) {
      errors.push(new Error(name, { cause: error }))
    }
  }
  if (errors.length)
    throw new AggregateError(errors, 'A1.01 mobile layout regressions')
} finally {
  await browser?.close()
  await server?.close()
  if (cacheDir) await rm(cacheDir, { recursive: true, force: true })
}
