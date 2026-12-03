import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { posix } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

// Media already present when this policy was introduced.
export const materialVoiceLanguageBaseline =
  '6d0efed60549fea82f3254a99c5404a62d61e1a9'

const materials = 'stories/materials'
const voiceCatalog = 'docs/characters/elevenlabs-voices.json'
const portugueseTerms = 'docs/materials/portuguese-audio-terms.json'
const audioFile = /\.(?:mp3|wav|m4a|aac|ogg|opus|flac)$/i
const provenanceFile = /\/[^/]*provenance[^/]*\.json$/i
const normalize = (text) =>
  ` ${text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()} `

function requiredLocales(row, terms) {
  const declared = Array.isArray(row.audioLocales) ? row.audioLocales : []
  const locales = declared
    .filter((locale) => typeof locale === 'string')
    .map((locale) => (/^pt$/i.test(locale) ? 'pt-BR' : locale))
  const spoken = normalize(row.text)
  const portuguese = locales.some((locale) => /^pt-/i.test(locale))
  if (terms.some((term) => spoken.includes(term))) {
    return [...new Set([...locales, ...(portuguese ? [] : ['en']), 'pt-BR'])]
  }
  return portuguese ? [...new Set(locales)] : []
}

export function assertElevenLabsVoiceLocales(
  catalog,
  recording,
  locales,
  detail,
) {
  const { voiceId, modelId } = recording
  const support = catalog.voices[voiceId]?.verifiedLanguages ?? []
  const missing = locales.filter(
    (locale) =>
      !support.some(
        (entry) =>
          entry.models.includes(modelId) &&
          (locale.includes('-')
            ? entry.locale?.toLowerCase() === locale.toLowerCase()
            : entry.language.toLowerCase() === locale.toLowerCase()),
      ),
  )
  if (missing.length) {
    throw new Error(
      `${detail}: a voz ${catalog.voices[voiceId]?.name ?? voiceId ?? 'sem ID'} precisa de ${missing.join(', ')} verificado na ElevenLabs para o modelo ${modelId ?? 'não informado'}.`,
    )
  }
}

function bindingsInJson(source) {
  const result = []
  function collect(value) {
    if (!value || typeof value !== 'object') return
    const id = value.audioId ?? value.id
    const text =
      value.audioText ??
      (value.audioId || value.audioLocales ? value.text : undefined)
    if (typeof id === 'string' && typeof text === 'string') {
      result.push({
        id,
        text,
        speaker: value.speaker,
        audioLocales: value.audioLocales,
      })
    }
    for (const child of Object.values(value)) collect(child)
  }
  collect(JSON.parse(source))
  return result
}

function bindingsInModule(source, file) {
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true)
  const audioImports = new Map()
  for (const item of tree.statements) {
    if (
      !ts.isImportDeclaration(item) ||
      !ts.isStringLiteral(item.moduleSpecifier)
    )
      continue
    const specifier = item.moduleSpecifier.text
    if (
      item.importClause?.name &&
      specifier.startsWith('.') &&
      audioFile.test(specifier)
    ) {
      audioImports.set(
        item.importClause.name.text,
        posix.join(posix.dirname(file), specifier),
      )
    }
  }
  const result = []
  function collect(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const fields = new Map(
        node.properties
          .filter(ts.isPropertyAssignment)
          .map((item) => [
            item.name.getText(tree).replace(/^['"]|['"]$/g, ''),
            item.initializer,
          ]),
      )
      const literal = (key) => {
        const value = fields.get(key)
        return value && ts.isStringLiteralLike(value) ? value.text : undefined
      }
      const locales = fields.get('audioLocales')
      const audioLocales =
        locales && ts.isArrayLiteralExpression(locales)
          ? locales.elements
              .filter(ts.isStringLiteralLike)
              .map((value) => value.text)
          : undefined
      const id = literal('audioId') ?? literal('id')
      const dialogue = literal('who') && literal('en')
      const text = literal('audioText') ?? literal('text') ?? dialogue
      const src = fields.get('src')
      const asset =
        src && ts.isIdentifier(src) ? audioImports.get(src.text) : undefined
      if (
        id &&
        text &&
        (asset ||
          audioLocales ||
          literal('audioText') ||
          dialogue ||
          literal('audioId'))
      ) {
        result.push({
          id,
          text,
          asset,
          speaker: literal('speaker') ?? literal('who'),
          audioLocales,
        })
      }
    }
    ts.forEachChild(node, collect)
  }
  collect(tree)
  return result
}

function sourceRecordings(file, source, paths) {
  if (!source) return []
  const data = JSON.parse(source)
  const entries = Array.isArray(data)
    ? data
    : (data.items ?? data.recordings ?? [])
  if (!Array.isArray(entries)) return []
  return entries
    .filter((row) => row && typeof row.text === 'string')
    .map((row) => {
      const filename =
        typeof row.file === 'string'
          ? row.file.replaceAll('\\', '/')
          : undefined
      const voiceId =
        row.voiceId ?? row.synthesisRequest?.voiceId ?? data.voiceId
      if (
        !voiceId &&
        !row.audioLocales &&
        !audioFile.test(filename ?? row.storagePath ?? '')
      )
        return undefined
      const asset =
        filename && !posix.isAbsolute(filename)
          ? posix.join(posix.dirname(file), filename)
          : undefined
      const published = filename?.match(/(?:^|\/)(assets\/.+)$/)?.[1]
      const materialFolder = file.split('/').slice(0, 3).join('/')
      return {
        id: row.id ?? row.bindingId,
        text: row.text,
        audioLocales: row.audioLocales,
        asset: paths.has(asset)
          ? asset
          : published
            ? posix.join(materialFolder, published)
            : asset,
        sha256: row.sha256,
        voiceId,
        modelId: row.modelId ?? row.synthesisRequest?.modelId ?? data.modelId,
        sourceManifest: row.sourceManifest,
      }
    })
    .filter(Boolean)
}

export function assertMaterialVoiceLanguages(root, base, head = 'HEAD') {
  const git = (...args) =>
    execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 })
  const paths = (revision, directory) =>
    git('ls-tree', '-r', '-z', '--name-only', revision, '--', directory)
      .toString()
      .split('\0')
      .filter(Boolean)
  const at = (revision, path) =>
    git('show', `${revision}:${path}`).toString('utf8')
  if (
    !paths(head, voiceCatalog).length ||
    !paths(head, portugueseTerms).length
  ) {
    throw new Error(
      'O cadastro da ElevenLabs e o glossário falado precisam estar versionados.',
    )
  }
  try {
    git('cat-file', '-e', `${base}^{commit}`)
  } catch {
    throw new Error(
      `Base do gate de idiomas indisponível. Recupere o commit ${base} pelo Git.`,
    )
  }
  const changed = new Set(
    git(
      'diff',
      '--name-only',
      '-z',
      '--no-renames',
      '--diff-filter=AMT',
      base,
      head,
      '--',
      materials,
    )
      .toString()
      .split('\0')
      .filter(Boolean),
  )
  if (!changed.size) return

  const catalog = JSON.parse(at(head, voiceCatalog))
  const terms = JSON.parse(at(head, portugueseTerms)).map(normalize)
  const currentPaths = new Set(paths(head, materials))
  const previousPaths = new Set(paths(base, materials))
  const previous = (path) =>
    previousPaths.has(path) ? at(base, path) : undefined
  const byManifest = new Map(
    [...currentPaths]
      .filter((path) => provenanceFile.test(path))
      .map((file) => [
        file,
        sourceRecordings(file, at(head, file), currentPaths),
      ]),
  )
  const records = [...byManifest.values()].flat()
  const hashes = new Map()
  const checks = new Set()

  function hashAtHead(asset) {
    if (!currentPaths.has(asset)) return undefined
    if (!hashes.has(asset)) {
      hashes.set(
        asset,
        createHash('sha256')
          .update(git('show', `${head}:${asset}`))
          .digest('hex'),
      )
    }
    return hashes.get(asset)
  }

  function verify(row, locales, context) {
    const source =
      row.sourceManifest &&
      byManifest
        .get(row.sourceManifest)
        ?.find(
          (candidate) =>
            row.sha256 &&
            row.sha256 === candidate.sha256 &&
            row.voiceId === candidate.voiceId,
        )
    const recording = source ?? row
    const key = JSON.stringify([recording, locales])
    if (checks.has(key)) return
    assertElevenLabsVoiceLocales(catalog, recording, locales, context)
    if (
      !/^[0-9a-f]{64}$/.test(recording.sha256 ?? '') ||
      (recording.asset && hashAtHead(recording.asset) !== recording.sha256)
    ) {
      throw new Error(
        `${context}: o arquivo falado diverge do hash da proveniência.`,
      )
    }
    checks.add(key)
  }

  for (const [file, manifestRecords] of byManifest) {
    const prior = changed.has(file)
      ? new Set(
          sourceRecordings(file, previous(file), previousPaths).map((row) =>
            JSON.stringify(row),
          ),
        )
      : undefined
    for (const row of manifestRecords) {
      if (!changed.has(row.asset) && (!prior || prior.has(JSON.stringify(row))))
        continue
      const locales = requiredLocales(row, terms)
      if (!locales.length) continue
      // Some provenance files deliberately retain earlier recordings for an asset.
      if (
        row.asset &&
        hashAtHead(row.asset) !== row.sha256 &&
        records.some(
          (candidate) =>
            candidate.asset === row.asset &&
            candidate.text === row.text &&
            candidate.sha256 === hashAtHead(row.asset),
        )
      )
        continue
      verify(row, locales, `${file} · ${row.id ?? row.text}`)
    }
  }

  for (const file of changed) {
    if (
      provenanceFile.test(file) ||
      !/\.(?:json|tsx?)$/.test(file) ||
      /\.(?:stories|types)\.tsx?$/.test(file)
    )
      continue
    const read = file.endsWith('.json') ? bindingsInJson : bindingsInModule
    const before = previous(file)
    const prior = new Set(
      (before ? read(before, file) : []).map((row) => JSON.stringify(row)),
    )
    for (const row of read(at(head, file), file)) {
      if (prior.has(JSON.stringify(row))) continue
      const locales = requiredLocales(row, terms)
      if (!locales.length) continue
      const context = `${file} · ${row.id}`
      const folder = file.split('/').slice(0, 3).join('/')
      const candidates = [...byManifest]
        .filter(([path]) => row.asset || path.startsWith(folder + '/'))
        .flatMap(([, records]) => records)
        .filter(
          (record) =>
            record.text === row.text &&
            (row.asset ? record.asset === row.asset : record.id === row.id) &&
            (!record.asset || hashAtHead(record.asset) === record.sha256),
        )
      if (!candidates.length) {
        throw new Error(
          `${context}: registre a proveniência do áudio em português com ID de voz, modelo e texto exato.`,
        )
      }
      for (const recording of candidates) verify(recording, locales, context)
    }
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [voiceId, modelId, ...locales] = process.argv.slice(2)
  if (!voiceId || !modelId || !locales.length) {
    throw new Error(
      'Uso: node scripts/check-material-voice-languages.mjs <voice-id> <model-id> <locale> [...]',
    )
  }
  const catalog = JSON.parse(
    readFileSync(new URL(`../${voiceCatalog}`, import.meta.url), 'utf8'),
  )
  assertElevenLabsVoiceLocales(
    catalog,
    { voiceId, modelId },
    locales,
    'Seleção de voz',
  )
  console.log('Voz e modelo verificados para todos os idiomas informados.')
}
