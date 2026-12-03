import { mkdir, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { captureVisualEvidence } from './capture-visual-evidence.mjs'
import {
  auditConfig,
  heightsForStory,
  widthsForStory,
} from './layout-audit/config.mjs'
import { inspectStory } from './layout-audit/rules.mjs'
import { startStaticStorybook } from './layout-audit/server.mjs'

const root = resolve(import.meta.dirname, '..')
const staticRoot = resolve(
  root,
  process.env.LAYOUT_AUDIT_STATIC_ROOT ?? 'storybook-static',
)
const artifacts = resolve(root, '.local/layout-audit/latest')
const captureScreenshots = process.env.LAYOUT_AUDIT_SCREENSHOTS === '1'
const requestedStories = (process.env.LAYOUT_AUDIT_STORIES ?? '')
  .split(',')
  .map((storyId) => storyId.trim())
  .filter(Boolean)
const results = []

await rm(artifacts, { force: true, recursive: true })
await mkdir(artifacts, { recursive: true })

const server = await startStaticStorybook(staticRoot)
const browser = await chromium.launch({ headless: true })

try {
  const indexResponse = await fetch(`${server.baseUrl}/index.json`)
  if (!indexResponse.ok) {
    throw new Error(`storybook_index_${indexResponse.status}`)
  }

  const index = await indexResponse.json()
  const stories = Object.values(index.entries)
    .filter((entry) => entry.type === 'story')
    .map((entry) => ({ id: entry.id, tags: entry.tags ?? [] }))
    .filter(
      (entry) =>
        requestedStories.length === 0 || requestedStories.includes(entry.id),
    )
    .sort((left, right) => left.id.localeCompare(right.id))

  const scenarios = stories.flatMap((story) =>
    widthsForStory(story.tags).flatMap((width) =>
      heightsForStory(story.tags).flatMap((height) =>
        auditConfig.motions.map((motion) => ({
          story,
          scenario: { height, motion, storyId: story.id, width },
        })),
      ),
    ),
  )
  let next = 0
  await Promise.all(
    Array.from({ length: auditConfig.workers }, async () => {
      while (next < scenarios.length) {
        const index = next++
        const { story, scenario } = scenarios[index]
        results[index] = await inspectScenario(browser, server, story, scenario)
      }
    }),
  )
} finally {
  await browser.close()
  await server.close()
}

async function inspectScenario(browser, server, story, scenario) {
  const { height, motion, width } = scenario
  const page = await browser.newPage({ viewport: { height, width } })
  const pageErrors = []
  try {
    page.on('pageerror', (error) => pageErrors.push(error.message))
    await page.emulateMedia({
      reducedMotion: motion === 'reduced' ? 'reduce' : 'no-preference',
    })
    await page.route('**/*', async (route) => {
      if (route.request().url().startsWith(server.baseUrl)) {
        await route.continue()
        return
      }

      await route.abort('blockedbyclient')
    })

    await page.goto(
      `${server.baseUrl}/iframe.html?id=${story.id}&viewMode=story`,
      {
        timeout: auditConfig.timeoutMs,
        waitUntil: 'domcontentloaded',
      },
    )
    const storyRoot = page.locator('#storybook-root')
    // Fixed-position stories can render a visible child while their host has zero height.
    await storyRoot.waitFor({
      state: 'attached',
      timeout: auditConfig.timeoutMs,
    })
    await page
      .locator('#storybook-root > :visible, [aria-modal="true"]:visible')
      .first()
      .waitFor({ state: 'visible', timeout: auditConfig.renderTimeoutMs })
    await page.evaluate(() => document.fonts.ready)
    // Let layout that depends on the loaded fonts settle before measuring.
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        }),
    )
    await page.evaluate(async () => {
      const entrances = document.getAnimations().filter((animation) => {
        const endTime = animation.effect?.getComputedTiming().endTime
        return animation.playState === 'running' && Number.isFinite(endTime)
      })
      await Promise.all(
        entrances.map((animation) => animation.finished.catch(() => undefined)),
      )
    })

    const inspection = await inspectStory(page, scenario, auditConfig.tolerance)
    const issues = [
      ...inspection.issues,
      ...pageErrors.map((message) => ({
        ...scenario,
        message,
        rule: 'render/page-error',
      })),
    ]
    const shouldCapture =
      issues.length > 0 ||
      (captureScreenshots &&
        motion === 'normal' &&
        story.tags.includes('visual-review') &&
        (auditConfig.screenshotWidths.has(width) ||
          story.tags.includes('messaging-boundary')))

    if (shouldCapture) {
      const heightSuffix = height === auditConfig.height ? '' : `-h${height}`
      await captureVisualEvidence(page, {
        path: resolve(
          artifacts,
          `${story.id}-${motion}-${width}${heightSuffix}.png`,
        ),
      })
    }
    return { ...scenario, ...inspection, issues }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`${story.id} ${width}×${height} ${motion}: ${message}`)
    return {
      ...scenario,
      issues: [
        { ...scenario, message, rule: 'render/scenario-error' },
        ...pageErrors.map((message) => ({
          ...scenario,
          message,
          rule: 'render/page-error',
        })),
      ],
    }
  } finally {
    await page.close()
  }
}

const issues = results.flatMap((result) => result.issues)
const summary = {
  artifactDirectory: artifacts,
  issueCount: issues.length,
  issues,
  scenarioCount: results.length,
  storyCount: new Set(results.map((result) => result.storyId)).size,
}

await writeFile(
  resolve(artifacts, 'summary.json'),
  `${JSON.stringify(summary, null, 2)}\n`,
)

if (issues.length > 0) {
  console.error(`Story layout audit failed with ${issues.length} issue(s).`)
  console.error(`Report: ${resolve(artifacts, 'summary.json')}`)
  process.exitCode = 1
} else {
  console.log(
    `Story layout audit passed: ${summary.scenarioCount} scenarios, ${summary.storyCount} stories.`,
  )
  console.log(`Report: ${resolve(artifacts, 'summary.json')}`)
}
