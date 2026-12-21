/**
 * Local companion to the Teacher catalog guard. Usage:
 * node scripts/check-reader-delivery.mjs <artifact> <independent-build-receipt.json>
 * Never derive the trusted receipt from the directory under test.
 */
import { createHash } from 'node:crypto'
import { lstatSync, readFileSync, realpathSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')
const origin = 'https://reader.invalid'
const key = 'a1-01'
const check = (condition, code) => {
  if (!condition) throw Error(code)
}
function verifyFiles(directory, receipt, report) {
  const raw = readFileSync(join(directory, 'manifest.json'))
  const manifest = JSON.parse(raw)
  check(
    receipt?.sourceClean === true &&
      /^[a-f0-9]{40}$/.test(receipt.sourceCommit) &&
      /^[a-f0-9]{64}$/.test(receipt.manifestSha256),
    'receipt_required',
  )
  check(manifest.sourceCommit === receipt.sourceCommit, 'revision_mismatch')
  check(hash(raw) === receipt.manifestSha256, 'manifest_mismatch')
  check(
    manifest.schemaVersion === 1 &&
      manifest.environment === 'neutral' &&
      manifest.sourceClean === true &&
      manifest.studentAudienceVersion === 1,
    'manifest_invalid',
  )
  const entries = manifest.files
  for (const name of ['catalog.json', 'student-catalog.json', 'index.html'])
    check(Object.hasOwn(entries, name), 'index_missing')
  const names = Object.keys(entries)
  check(names.length === receipt.files, 'inventory_mismatch')
  for (const name of names) {
    const file = resolve(directory, name)
    check(
      !name.includes('\\') &&
        file.startsWith(directory + sep) &&
        !name.split('/').some((part) => ['', '.', '..'].includes(part)),
      'invalid_path',
    )
    check(
      lstatSync(file, { throwIfNoEntry: false })?.isFile() &&
        realpathSync(file) === file,
      'asset_missing',
    )
    check(hash(readFileSync(file)) === entries[name], 'asset_changed')
  }
  for (const name of ['catalog.json', 'student-catalog.json']) {
    const catalog = JSON.parse(readFileSync(join(directory, name)))
    check(catalog.filter((x) => x.key === key).length === 1, 'lesson_missing')
  }
  report.files = names.length
  return manifest
}
async function checkDialogue(page, report) {
  const slide = page.locator('[data-slide-id][data-current=true]')
  const current = () => slide.getAttribute('data-slide-id')
  const next = page.getByRole('button', { name: 'Próxima página', exact: true })
  for (let step = 0; step < 45 && (await current()) !== 's8'; step++) {
    const prev = await current()
    await next.click()
    await page.waitForFunction((old) => {
      const id = globalThis.document
        .querySelector('[data-slide-id][data-current=true]')
        ?.getAttribute('data-slide-id')
      return Boolean(id && id !== old)
    }, prev)
  }
  check((await current()) === 's8', 'dialogue_missing')
  const translations = slide.getByRole('button', { name: /^Translation for / })
  const gaps = slide.locator('[data-dialogue-gap]')
  const wrap = slide.locator(
    'button button, [role=button] button, button [role=button], [role=button] [role=button]',
  )
  report.named = await translations.count()
  report.gaps = await gaps.count()
  report.nested = await wrap.count()
  check(
    report.named === 6 && report.gaps === 6 && report.nested === 0,
    'dialogue_contract',
  )
  const ids = new Set()
  report.toggles = 0
  for (let index = 0; index < 6; index++) {
    const button = translations.nth(index)
    const label = await button.getAttribute('aria-label')
    check(label?.endsWith(', line ' + (index + 1)), 'translation_label')
    const id = await button.getAttribute('aria-controls')
    check(id && !ids.has(id), 'dialogue_target')
    ids.add(id)
    const visible = (flag) =>
      button.evaluate((b, expected) => {
        const target = globalThis.document.getElementById(
          b.getAttribute('aria-controls'),
        )
        return (
          b.getAttribute('aria-expanded') === String(expected) &&
          target !== null &&
          Boolean(target.getClientRects().length && target.innerText.trim()) ===
            expected
        )
      }, flag)
    check(await visible(false), 'translation_initial')
    await button.focus()
    await page.keyboard.press('Tab')
    const gap = gaps.nth(index)
    check(
      await gap.evaluate((g) => globalThis.document.activeElement === g),
      'gap_tab_order',
    )
    await page.keyboard.press('Enter')
    check(
      (await gap.getAttribute('aria-expanded')) === 'true' &&
        (await visible(false)),
      'gap_toggle',
    )
    await button.focus()
    await page.keyboard.press('Space')
    check(
      (await visible(true)) &&
        (await gap.getAttribute('aria-expanded')) === 'true',
      'translation_open',
    )
    const hit = await button.evaluate((b) => {
      const rect = b.getBoundingClientRect()
      const test = (x, y) =>
        globalThis.document.elementFromPoint(rect.left + x, rect.top + y)
      const x = rect.width / 2,
        y = rect.height / 2,
        center = test(x, y)
      for (const dy of [y, 4, rect.height - 4]) {
        for (let offset = 0; offset < x - 2; offset += 4) {
          for (const dx of [x - offset, x + offset]) {
            if (b.contains(test(dx, dy)))
              return {
                x: dx,
                y: dy,
                center: b.contains(center),
                over: center?.getAttribute('aria-label'),
              }
          }
        }
      }
      return null
    })
    check(hit, 'no_pointer_target')
    ;(report.hitTests ??= []).push(hit)
    await button.click({ position: { x: hit.x, y: hit.y } })
    check(await visible(false), 'translation_close')
    report.toggles++
  }
}
export async function verifyReader(directory, receiptPath) {
  const report = {
    accepted: false,
    phase: 'receipt',
    errors: [],
    warnings: [],
    rejected: [],
  }
  let browser
  try {
    const root = realpathSync(directory)
    const receipt = JSON.parse(readFileSync(receiptPath))
    report.phase = 'inventory'
    const manifest = verifyFiles(root, receipt, report)
    report.revision = manifest.sourceCommit
    report.phase = 'browser'
    browser = await chromium.launch()
    const context = await browser.newContext({
      offline: true,
      serviceWorkers: 'block',
      reducedMotion: 'reduce',
      locale: 'pt-BR',
      timezoneId: 'America/Sao_Paulo',
      viewport: { width: 1440, height: 900 },
    })
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url())
      const name = decodeURIComponent(url.pathname.slice(1))
      if (url.origin !== origin || !Object.hasOwn(manifest.files, name)) {
        report.rejected.push(url.origin === origin ? name : 'other-origin')
        return route.abort()
      }
      return route.fulfill({ path: join(root, name) })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(7500)
    page.on('pageerror', (e) => report.errors.push(e.message.slice(0, 160)))
    page.on('console', (m) => {
      if (['warning', 'error'].includes(m.type()))
        report[m.type() === 'error' ? 'errors' : 'warnings'].push(
          m.text().slice(0, 160),
        )
    })
    await page.addInitScript(() => {
      globalThis.window.ready = []
      globalThis.window.addEventListener('message', (e) => {
        if (
          e.origin === globalThis.location.origin &&
          e.source === globalThis.window &&
          e.data?.type === 'langy.material.ready' &&
          e.data.version === 1
        )
          globalThis.window.ready.push([
            e.data.materialKey,
            e.data.sourceCommit,
          ])
      })
    })
    await page.goto(
      origin +
        '/index.html?studentPortalOrigin=https%3A%2F%2Fstudent.staging.langy.space#' +
        key,
      { waitUntil: 'domcontentloaded' },
    )
    await page.waitForFunction(() => globalThis.window.ready.length > 0)
    report.ready = await page.evaluate(() => globalThis.window.ready)
    check(
      report.ready.every(
        ([lesson, revision]) =>
          lesson === key && revision === manifest.sourceCommit,
      ),
      'reader_revision_mismatch',
    )
    report.phase = 'dialogue'
    await checkDialogue(page, report)
    check(!report.errors.length && !report.rejected.length, 'reader_errors')
    report.phase = 'complete'
    report.accepted = true
  } catch (e) {
    report.reason = String(e.message).slice(0, 650)
  } finally {
    await browser?.close()
  }
  return report
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const result = await verifyReader(...process.argv.slice(2))
  console.log(JSON.stringify(result))
  process.exitCode = result.accepted ? 0 : 1
}
