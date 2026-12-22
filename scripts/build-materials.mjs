import { materialEntrypoints, lessonImports } from './material-entrypoints.mjs'
import { build } from 'vite'
import { materialOpeningBootstrap } from './material-opening-bootstrap.mjs'
import { projectStudentMaterials } from './project-student-materials.mjs'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  mkdir,
  readFile,
  readdir,
  copyFile,
  writeFile,
  link,
} from 'node:fs/promises'
import { resolve, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { styledComponentsBuild } from './styled-components-build.mjs'
import { auditStyling } from '../audit/index.mjs'
import { assertMaterialAudioReview } from './check-material-audio-review.mjs'
const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const preview = process.argv.includes('--preview')
const environment = 'neutral'
// Reuse only bytes identical to Vite's output; useful for local builds on a small disk.
const reuseArg = process.argv.indexOf('--reuse-assets-from')
const reuseDirectory =
  reuseArg >= 0 ? resolve(process.argv[reuseArg + 1]) : undefined
const outputArg = process.argv.indexOf('--out')
const destination = resolve(
  root,
  outputArg >= 0 ? process.argv[outputArg + 1] : '.local/materials-artifact',
)
const git = (...args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
const dirty = git(
  'status',
  '--porcelain',
  '--',
  'src',
  'stories',
  'packages/material-opening',
  'scripts/material-opening-bootstrap.mjs',
  'scripts/build-materials.mjs',
  'scripts/prepare-reader-delivery.mjs',
  'scripts/check-reader-delivery.mjs',
  'scripts/check-material-imports.mjs',
  'quality/material-source-imports.json',
  'scripts/material-entrypoints.mjs',
  'package.json',
  'pnpm-lock.yaml',
  'scripts/project-student-materials.mjs',
  'scripts/check-material-audio-review.mjs',
  'docs/materials/audio-reviews',
  'scripts/check-material-voice-languages.mjs',
  'docs/characters/elevenlabs-voices.json',
  'docs/materials/portuguese-audio-terms.json',
)
if (dirty && !preview) throw new Error('materials_source_must_be_committed')
if (!preview) {
  execFileSync(process.execPath, ['scripts/check-material-imports.mjs'], {
    cwd: root,
    stdio: 'inherit',
  })
  assertMaterialAudioReview(root)
}
const sourceClean = !dirty && !preview
const sourceCommit = git('rev-parse', 'HEAD')
const sourceDate = git('show', '-s', '--format=%cI', 'HEAD')
const audit = await auditStyling({
  root,
  sourceRoots: ['src', 'stories', '.storybook', 'packages/material-opening'],
})
if (audit.failures.length) throw new Error('materials_styling_audit_failed')
async function generate(outDir) {
  const reusedAssets = []
  await build({
    resolve: { alias: materialEntrypoints },
    configFile: false,
    root: resolve(root, 'stories/materials/Standalone'),
    base: './',
    publicDir: false,
    plugins: [
      lessonImports(),
      ...(reuseDirectory
        ? [
            {
              name: 'reuse-identical-material-assets',
              async generateBundle(_options, bundle) {
                for (const [name, output] of Object.entries(bundle)) {
                  if (output.type !== 'asset') continue
                  const existing = resolve(reuseDirectory, name)
                  try {
                    const bytes = await readFile(existing)
                    const generated =
                      typeof output.source === 'string'
                        ? Buffer.from(output.source)
                        : Buffer.from(output.source)
                    if (!bytes.equals(generated)) continue
                    reusedAssets.push({
                      name,
                      existing,
                      digest: createHash('sha256').update(bytes).digest('hex'),
                    })
                    delete bundle[name]
                  } catch (error) {
                    if (error.code !== 'ENOENT') throw error
                  }
                }
              },
              async writeBundle() {
                for (const { name, existing, digest } of reusedAssets) {
                  const destination = resolve(outDir, name)
                  await mkdir(resolve(destination, '..'), { recursive: true })
                  await link(existing, destination)
                  if (
                    createHash('sha256')
                      .update(await readFile(destination))
                      .digest('hex') !== digest
                  )
                    throw new Error('reused_material_asset_changed')
                }
              },
            },
          ]
        : []),
      {
        name: 'material-consumer-destinations',
        enforce: 'pre',
        transform(code, id) {
          if (
            id.includes('/stories/materials/') &&
            /\.(tsx?|json)(?:\?|$)/.test(id)
          )
            return code.replaceAll('https://student.langy.space', '')
        },
      },
      materialOpeningBootstrap(),
      styledComponentsBuild(),
      react(),
    ],
    define: { __MATERIAL_SOURCE_COMMIT__: JSON.stringify(sourceCommit) },
    build: {
      outDir,
      emptyOutDir: true,
      minify: 'terser',
      terserOptions: { ecma: 2020, compress: { passes: 3 } },
    },
  })
  const catalog = JSON.parse(
    await readFile(
      resolve(root, 'stories/materials/Standalone/catalog.json'),
      'utf8',
    ),
  )
  await mkdir(resolve(outDir, 'covers'), { recursive: true })
  for (const item of catalog) {
    const cover = `covers/${item.key}${extname(item.coverSource)}`
    await copyFile(resolve(root, item.coverSource), resolve(outDir, cover))
    item.cover = cover
    delete item.coverSource
  }
  await writeFile(
    resolve(outDir, 'catalog.json'),
    JSON.stringify(catalog, null, 2) + '\n',
  )
  await writeFile(
    resolve(outDir, 'student-catalog.json'),
    JSON.stringify(await projectStudentMaterials(root, catalog), null, 2) +
      '\n',
  )
  const noticeFiles = [
    ['THIRD_PARTY_NOTICES.md', 'ui-third-party.md'],
    [
      'stories/materials/A101/assets/FLUENT-EMOJI-LICENSE.txt',
      'fluent-emoji.txt',
    ],
    ['node_modules/@fontsource/montserrat/LICENSE', 'montserrat.txt'],
    ['node_modules/@fontsource/space-grotesk/LICENSE', 'space-grotesk.txt'],
    [
      'node_modules/@fontsource/instrument-serif/LICENSE',
      'instrument-serif.txt',
    ],
    ['node_modules/react/LICENSE', 'react.txt'],
    ['node_modules/react-dom/LICENSE', 'react-dom.txt'],
    ['node_modules/styled-components/LICENSE', 'styled-components.txt'],
  ]
  await mkdir(resolve(outDir, 'notices'), { recursive: true })
  for (const [source, name] of noticeFiles)
    await copyFile(resolve(root, source), resolve(outDir, 'notices', name))
  const files = {}
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = resolve(dir, entry.name)
      if (entry.isDirectory()) await walk(path)
      else {
        if (/\.(css|scss|sass|less)$/i.test(path))
          throw new Error('materials_plain_stylesheet_forbidden')
        files[relative(outDir, path).split('\\').join('/')] = createHash(
          'sha256',
        )
          .update(await readFile(path))
          .digest('hex')
      }
    }
  }
  await walk(outDir)
  const manifest = {
    schemaVersion: 1,
    studentAudienceVersion: 1,
    environment,
    destinationBinding: 'validated studentPortalOrigin consumer parameter',
    sourceRepository: 'https://github.com/Langyspace/langyspace-ui',
    sourceCommit,
    sourceDate,
    sourceClean,
    styling: {
      engine: 'styled-components',
      policyVersion: 1,
      violations: 0,
      sourceManifestSha256: audit.sourceManifestSha256,
    },
    files,
  }
  const bytes = JSON.stringify(manifest, null, 2) + '\n'
  await writeFile(resolve(outDir, 'manifest.json'), bytes)
  return {
    sourceCommit,
    sourceClean,
    manifestSha256: createHash('sha256').update(bytes).digest('hex'),
    files: Object.keys(files).length,
  }
}

if (preview) {
  const receipt = await generate(destination)
  console.log(JSON.stringify({ outDir: destination, ...receipt }))
} else {
  const { prepareReaderDelivery } =
    await import('./prepare-reader-delivery.mjs')
  const { receipt, result } = await prepareReaderDelivery(destination, generate)
  console.log(JSON.stringify({ readerCheck: result }))
  console.log(JSON.stringify({ outDir: destination, ...receipt }))
}
