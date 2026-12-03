import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

// Material audio already shipped when the review requirement was introduced.
export const materialAudioReviewBaseline =
  '52a35c811b684524661b180b2e49fa7e95b91059'

const materials = 'stories/materials'
const reviewDirectory = 'docs/materials/audio-reviews'
const recordingContracts = 'docs/materials/recording-contracts.json'
const audioReference = /\.(?:mp3|wav|m4a|aac|ogg|opus|flac)(?:[?#].*)?$/i
const audioProperty =
  /(?:audio|recording|sound)(?:id|text|src|url|file|clip)?$/i
const contextProperties = new Set([
  'id',
  'key',
  'text',
  'word',
  'speaker',
  'src',
])
const fileProperties = new Set(['file', 'src', 'url', 'path'])
const requiredChecks = ['arquivo', 'primeiro-clique', 'repeticao', 'contexto']

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex')

function git(root, ...args) {
  return execFileSync('git', args, { cwd: root, maxBuffer: 64 * 1024 * 1024 })
}

const words = (value) =>
  ` ${value
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()} `

export function assertMaterialRecordingContracts(root, head = 'HEAD') {
  const contractsExist = git(
    root,
    'ls-tree',
    '--name-only',
    head,
    '--',
    recordingContracts,
  )
  if (!contractsExist.length) return
  const read = (file) => JSON.parse(git(root, 'show', `${head}:${file}`))
  for (const { material, lesson, pronunciations } of read(recordingContracts)) {
    const manifest = read(`${material}/audio-provenance.json`)
    const covered = new Map()
    const rules = Object.entries(pronunciations).map(([term, ipa]) => [
      words(term),
      ipa,
    ])

    for (const recording of manifest.items) {
      const speaker = (recording.speakerKey ?? recording.speaker)?.toLowerCase()
      const voice = manifest.voices[speaker]?.voiceId
      if (voice && voice !== recording.voiceId) {
        throw new Error(
          `${material} · ${recording.id}: a voz de ${speaker} diverge do elenco da aula.`,
        )
      }

      const matching = rules.filter(([term]) =>
        words(recording.text).includes(term),
      )
      if (!matching.length) continue
      if (
        !voice ||
        !matching.every(([, ipa]) =>
          recording.synthesisInput?.includes(`"/${ipa}/"`),
        )
      ) {
        throw new Error(
          `${material} · ${recording.id}: aplique a pronúncia registrada com a voz do elenco.`,
        )
      }
      const asset = recording.file.match(
        /(?:^|\/)(assets\/audio\/[^/]+\.mp3)$/,
      )?.[1]
      if (
        !asset ||
        sha256(git(root, 'show', `${head}:${material}/${asset}`)) !==
          recording.sha256
      ) {
        throw new Error(
          `${material} · ${recording.id}: os bytes divergem da proveniência da pronúncia.`,
        )
      }
      covered.set(JSON.stringify([recording.id, recording.text]), speaker)
    }

    function checkLesson(value) {
      if (!value || typeof value !== 'object') return
      const { audioText, text, speaker, audioId, id } = value
      const spoken = audioText ?? (speaker ? text : undefined)
      if (
        typeof spoken === 'string' &&
        rules.some(([term]) => words(spoken).includes(term))
      ) {
        const recordedSpeaker = covered.get(
          JSON.stringify([audioId ?? id, spoken]),
        )
        if (
          !recordedSpeaker ||
          (speaker && speaker.toLowerCase() !== recordedSpeaker)
        ) {
          throw new Error(
            `${lesson} · ${audioId ?? id}: falta a gravação com a pronúncia e o locutor registrados.`,
          )
        }
      }
      for (const child of Object.values(value)) checkLesson(child)
    }

    checkLesson(read(lesson))
  }
}

function jsonBindings(json) {
  const bindings = []
  function collect(value, owners) {
    if (!value || typeof value !== 'object') return
    if (Array.isArray(value)) {
      for (const item of value) collect(item, owners)
      return
    }
    const identity = typeof value.id === 'string' ? value.id : value.key
    const location =
      typeof identity === 'string' ? [...owners, identity] : owners
    const entries = Object.entries(value)
    const descriptors = entries.filter(
      ([key, item]) =>
        typeof item === 'string' &&
        (audioProperty.test(key) ||
          (fileProperties.has(key) && audioReference.test(item))),
    )
    if (descriptors.length) {
      const fields = Object.fromEntries(
        entries
          .filter(
            ([key, item]) =>
              typeof item === 'string' &&
              (contextProperties.has(key) ||
                descriptors.some(([name]) => name === key)),
          )
          .sort(([left], [right]) => left.localeCompare(right)),
      )
      bindings.push([location, fields])
    }
    for (const [key, item] of entries) collect(item, [...location, key])
  }
  collect(json, [])
  return bindings
}

function typedBindings(file, content) {
  const source = ts.createSourceFile(
    file,
    content,
    ts.ScriptTarget.Latest,
    true,
  )
  const printer = ts.createPrinter({
    removeComments: true,
    newLine: ts.NewLineKind.LineFeed,
  })
  const print = (node) =>
    printer.printNode(ts.EmitHint.Unspecified, node, source)
  const imports = new Set()
  const bindings = []
  for (const statement of source.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      audioReference.test(statement.moduleSpecifier.text)
    ) {
      bindings.push(print(statement))
      if (statement.importClause?.name)
        imports.add(statement.importClause.name.text)
    }
  }

  function collect(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const properties = node.properties.filter(ts.isPropertyAssignment)
      const audioFields = properties.filter(
        ({ name, initializer }) =>
          audioProperty.test(
            name.getText(source).replace(/^['"]|['"]$/g, ''),
          ) ||
          (ts.isIdentifier(initializer) && imports.has(initializer.text)) ||
          (ts.isStringLiteralLike(initializer) &&
            audioReference.test(initializer.text)),
      )
      if (audioFields.length) {
        const fields = properties.filter(
          (property) =>
            audioFields.includes(property) ||
            contextProperties.has(
              property.name.getText(source).replace(/^['"]|['"]$/g, ''),
            ),
        )
        bindings.push(fields.map(print).sort())
      }
    }
    if (
      ts.isJsxAttribute(node) &&
      audioProperty.test(node.name.getText(source))
    ) {
      bindings.push(print(node))
    }
    if (
      ts.isStringLiteralLike(node) &&
      audioReference.test(node.text) &&
      !ts.isImportDeclaration(node.parent)
    ) {
      bindings.push(node.text)
    }
    ts.forEachChild(node, collect)
  }
  collect(source)
  return bindings
}

function bindingDigest(path, bytes) {
  const content = bytes.toString('utf8')
  const bindings = path.endsWith('.json')
    ? jsonBindings(JSON.parse(content))
    : typedBindings(path, content)
  return bindings.length ? sha256(JSON.stringify(bindings)) : undefined
}

export function materialAudioReviewTargets(root, base, head = 'HEAD') {
  try {
    git(root, 'cat-file', '-e', `${base}^{commit}`)
  } catch {
    throw new Error(
      `Base de triagem indisponível. Recupere o commit ${base} pelo Git.`,
    )
  }
  const changes = git(
    root,
    'diff',
    '--name-status',
    '-z',
    '--no-renames',
    '--diff-filter=AMT',
    base,
    head,
    '--',
    materials,
  )
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
  const targets = []
  for (let index = 0; index < changes.length; index += 2) {
    const [status, path] = changes.slice(index, index + 2)
    if (audioReference.test(path)) {
      targets.push({
        kind: 'arquivo',
        path,
        sha256: sha256(git(root, 'show', `${head}:${path}`)),
      })
    } else if (
      /\.(?:json|tsx?)$/.test(path) &&
      !/\.(?:stories|types)\.tsx?$/.test(path)
    ) {
      const current = bindingDigest(path, git(root, 'show', `${head}:${path}`))
      const previous =
        status !== 'A' &&
        bindingDigest(path, git(root, 'show', `${base}:${path}`))
      if (current && current !== previous) {
        targets.push({ kind: 'vinculo', path, sha256: current })
      }
    }
  }
  return targets
}

function reviewedTargets(root, head) {
  const paths = git(
    root,
    'ls-tree',
    '-r',
    '-z',
    '--name-only',
    head,
    '--',
    reviewDirectory,
  )
    .toString('utf8')
    .split('\0')
    .filter((path) => path.endsWith('.json'))
  const targets = new Set()
  for (const path of paths) {
    const review = JSON.parse(
      git(root, 'show', `${head}:${path}`).toString('utf8'),
    )
    if (
      typeof review.reviewer !== 'string' ||
      !review.reviewer.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(review.date) ||
      !Array.isArray(review.contexts) ||
      !review.contexts.length ||
      review.contexts.some(
        (context) => typeof context !== 'string' || !context.trim(),
      ) ||
      !Array.isArray(review.checks) ||
      !requiredChecks.every((check) => review.checks.includes(check)) ||
      !Array.isArray(review.targets)
    ) {
      throw new Error(`Registro de escuta incompleto em ${path}`)
    }
    for (const target of review.targets) {
      if (
        !['arquivo', 'vinculo'].includes(target.kind) ||
        typeof target.path !== 'string' ||
        !target.path.startsWith(`${materials}/`) ||
        !/^[0-9a-f]{64}$/.test(target.sha256)
      ) {
        throw new Error(`Alvo de áudio inválido em ${path}`)
      }
      targets.add(JSON.stringify([target.kind, target.path, target.sha256]))
    }
  }
  return targets
}

export function assertMaterialAudioReview(
  root,
  base = materialAudioReviewBaseline,
  head = 'HEAD',
) {
  assertMaterialRecordingContracts(root, head)
  const targets = materialAudioReviewTargets(root, base, head)
  const reviewed = reviewedTargets(root, head)
  const missing = targets.filter(
    ({ kind, path, sha256 }) =>
      !reviewed.has(JSON.stringify([kind, path, sha256])),
  )
  if (missing.length) {
    throw new Error(
      `Escuta pendente para ${missing.length} alvo(s) de áudio. Registre a escuta em ${reviewDirectory}/ conforme o playbook.\n` +
        missing
          .map(({ kind, path, sha256 }) => `${kind} ${path} ${sha256}`)
          .join('\n'),
    )
  }
  return targets.length
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const args = process.argv.slice(2)
  const base = args.includes('--base')
    ? args[args.indexOf('--base') + 1]
    : materialAudioReviewBaseline
  if (!base) throw new Error('Informe um commit depois de --base.')
  try {
    if (args.includes('--inventory')) {
      console.log(
        JSON.stringify(
          materialAudioReviewTargets(process.cwd(), base),
          null,
          2,
        ),
      )
    } else {
      console.log(
        `Triagem de áudio verificada para ${assertMaterialAudioReview(process.cwd(), base)} alvo(s).`,
      )
    }
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
