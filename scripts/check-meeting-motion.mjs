import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
const out = 'docs/epics/voice-meeting-auto/evidence/cast'
const base = process.argv[2] ?? 'http://127.0.0.1:6018'
mkdirSync(out, { recursive: true })
const b = await chromium.launch()
const report = []
const raw = (png) =>
  execFileSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      'pipe:0',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      'pipe:1',
    ],
    { input: png, maxBuffer: 40_000_000 },
  )
try {
  for (const [width, height, dpr] of [
    [1440, 1000, 1],
    [390, 844, 1],
    [1440, 1000, 2],
  ]) {
    const c = await b.newContext({
      viewport: { width, height },
      deviceScaleFactor: dpr,
    })
    const p = await c.newPage()
    p.setDefaultTimeout(40000)
    for (const [mode, story] of [
      ['before', 'full-image-voice-portrait'],
      ['after', 'steady-voice-portrait'],
    ]) {
      await p.goto(
        `${base}/iframe.html?id=device-meetingframe--${story}&viewMode=story`,
      )
      const frame = p.getByRole('figure', { name: 'Video meeting' })
      await frame.waitFor()
      await p.waitForFunction(() =>
        [...globalThis.document.images].every((i) => i.complete),
      )
      await p.evaluate(() => globalThis.document.fonts.ready)
      await frame.screenshot({ path: `${out}/${mode}-${width}-dpr${dpr}.png` })
      if (mode === 'before') {
        await p
          .getByRole('button', { name: 'Change mouth pose' })
          .press('Enter')
        await frame.screenshot({
          path: `${out}/${mode}-speaking-${width}-dpr${dpr}.png`,
        })
      }
      if (mode === 'after') {
        const button = p.getByRole('button', { name: 'Change mouth pose' })
        await button.focus()
        const portrait = p.locator('[data-image-motion]')
        const first = await portrait.screenshot()
        await button.press('Enter')
        await p.locator('image[mask]').waitFor()
        const second = await portrait.screenshot()
        await frame.screenshot({
          path: `${out}/${mode}-speaking-${width}-dpr${dpr}.png`,
        })
        const region = await p.locator('mask').evaluate((mask) => {
          const matrix = mask.ownerSVGElement.getScreenCTM()
          const get = (n) => Number(mask.getAttribute(n))
          const a = new globalThis.DOMPoint(get('x'), get('y')).matrixTransform(
            matrix,
          )
          const z = new globalThis.DOMPoint(
            get('x') + get('width'),
            get('y') + get('height'),
          ).matrixTransform(matrix)
          const box = mask.ownerSVGElement.getBoundingClientRect()
          return {
            x: a.x - box.x,
            y: a.y - box.y,
            right: z.x - box.x,
            bottom: z.y - box.y,
          }
        })
        const a = raw(first),
          z = raw(second)
        let outside = 0,
          inside = 0
        let outsideSignificant = 0
        let maxOutsideChannelDelta = 0
        const pixelWidth = first.readUInt32BE(16)
        for (let i = 0; i < a.length; i += 4) {
          if (a.subarray(i, i + 4).equals(z.subarray(i, i + 4))) continue
          const x = (i / 4) % pixelWidth,
            y = Math.floor(i / 4 / pixelWidth)
          if (
            x < Math.floor(region.x * dpr) - 1 ||
            x > Math.ceil(region.right * dpr) + 1 ||
            y < Math.floor(region.y * dpr) - 1 ||
            y > Math.ceil(region.bottom * dpr) + 1
          ) {
            outside++
            // Chromium can round a fractional inset-border alpha by one channel value when promoting the masked SVG layer.
            const delta = Math.max(
              ...[0, 1, 2, 3].map((channel) =>
                Math.abs(a[i + channel] - z[i + channel]),
              ),
            )
            maxOutsideChannelDelta = Math.max(maxOutsideChannelDelta, delta)
            if (delta > 1) outsideSignificant++
          } else inside++
        }
        if (outsideSignificant !== 0 || inside === 0)
          throw Error(
            `mask_pixel_failure_${JSON.stringify({ width, dpr, outside, outsideSignificant, maxOutsideChannelDelta, inside, region })}`,
          )
        report.push({
          width,
          dpr,
          changedOutsideMouth: outside,
          significantChangedOutsideMouth: outsideSignificant,
          maxOutsideChannelDelta,
          changedInsideMouth: inside,
          region,
        })
      }
    }
    await c.close()
  }
  writeFileSync(
    `${out}/pixel-stability.json`,
    JSON.stringify(report, null, 2) + '\n',
  )
  console.log(JSON.stringify(report))
} finally {
  await b.close()
}
