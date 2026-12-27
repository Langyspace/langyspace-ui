// Triagem de pistas em JSON. Consulte docs/characters/characters.md.
// Um alerta pede revisão da fonte. Não é uma decisão sobre a biografia.
import { readFileSync, realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const speech = new Set([
  'en',
  'text',
  'message',
  'transcript',
  'audioText',
  'displayText',
  'translation',
  'pt',
  'g',
])
const images = new Set([
  'imageAlt',
  'sceneAlt',
  'alt',
  'imagePrompt',
  'caption',
])
const scenarios = new Set([
  'roleplay',
  'role-play',
  'simulation',
  'hypothetical',
  'fictional',
  'student-example',
  'example',
  'hipótese',
  'simulação',
  'fictício',
  'simulacao',
  'ficticio',
])
const isAna = (name) => /^Ana(?: Souza)?$/i.test(name)
// "I like to read" is a habit. Do not extend it to an arbitrary object
// such as "the time" or "a message". Match books and leisure cues explicitly.
const book = String.raw`(?:(?:a|the|my|her|um|o) )?(?:books?|novels?|livros?|romances?)\b`
const leisure = String.raw`(?:before bed|for fun|for a few minutes|to relax|antes de dormir)\b`
const readingEnd = String.raw`(?=\s*(?:$|[.!?,;:])| (?:${book}|${leisure}))`
const preference = String.raw`(?:(?:to read|reading)${readingEnd}|(?:books?|novels?)\b)`
const preferencePt = String.raw`(?:ler${readingEnd}|livros?\b)`
const ana = String.raw`\bAna(?: Souza)?`
const aboutAna = new RegExp(
  String.raw`${ana} (?:usually |often |sometimes )?(?:(?:likes|loves|enjoys) ${preference}|gosta de ${preferencePt}|(?:reads?|is reading|lê) (?:${book}|${leisure}))`,
  'iu',
)
// Keep the subject attached to the verb. A mention by Ana is not a fact about her.
const selfReport = new RegExp(
  String.raw`\b(?:I|eu) (?:usually |often |sometimes )?(?:(?:like|love|enjoy) ${preference}|gosto de ${preferencePt}|(?:read|am reading|leio) (?:${book}|${leisure}))`,
  'iu',
)
// Carry I over a short coordinated routine, not over negation or reported speech.
function readingBySpeaker(text) {
  if (selfReport.test(text)) return true
  const sequence = text.match(/\bI ((?:[a-z’']+ ){1,7})and (read .*)/i)
  if (
    !sequence ||
    /\b(?:never|not|no|don['’]?t|didn['’]?t|cannot|can['’]?t|says?|said|she|they|he|you|we)\b/i.test(
      sequence[1],
    )
  )
    return false
  return selfReport.test('I ' + sequence[2])
}
const sisters =
  /\b(?:(?:Ana is Kim|Kim is Ana)['’]s sister|(?:Ana and Kim|Kim and Ana) are sisters|(?:Ana e Kim|Kim e Ana) são irmãs)\b/i
const familyFromAna =
  /\b(?:my sister,? (?:Kim|Jin)|(?:Kim|Jin) is my sister|minha irmã,? (?:Kim|Jin))\b/i
const familyFromKim =
  /\b(?:my sister,? Ana|Ana is my sister|minha irmã,? Ana)\b/i
// An explicit job claim needs a source. The hotel role is not a permanent job.
const hotelJob = /\bKim (?:is|works as) a (?:hotel )?receptionist\b/i
// Check the plural subject before separating people with distinct actions.
const pair = (and) =>
  String.raw`(?:${ana} ${and} \p{L}+|\b\p{L}+ ${and} ${ana})`
const jointReading = new RegExp(
  String.raw`(?:${pair('e')} estão lendo|${pair('and')} are reading)${readingEnd}`,
  'iu',
)
const imageWithBook = new RegExp(
  String.raw`\bAna\b[^.!?;]*?(?:\b(?:books?|novels?|livros?)\b|\b(?:reading|lendo|lê)${readingEnd})`,
  'iu',
)

const negatedReading =
  /\b(?:not reading|não (?:está |estão )?(?:lendo|lê)|(?:don|doesn)['’]?t like books|(?:without|no|sem) (?:a |an |any |um )?(?:open )?(?:book|livro))/i
const booking = /\bbooks? (?:a|the|my) (?:table|room|flight)\b/i

function inspect(field, raw, speaker) {
  const issues = new Set()
  const byAna = speech.has(field) && isAna(speaker)
  const byKim = speech.has(field) && /^Kim$/i.test(speaker)
  const text = raw
    .normalize('NFC')
    .replace(/\bI['’]m\b/gi, 'I am')
    .replace(/[ \t]+/g, ' ')
  for (const phrase of text.split(/(?<=[.!?;])\s+|\n+/)) {
    if (images.has(field)) {
      // Only flag the person described, not somebody else in the same scene.
      const parts = phrase.split(
        /(?:[,;]|\b(?:while|and|with|e|enquanto)\b)\s*(?=[A-ZÀ-Ú][a-zà-ú]+\b)/,
      )
      if (
        aboutAna.test(phrase) ||
        jointReading.test(phrase) ||
        parts.some(
          (part) =>
            imageWithBook.test(part) &&
            !negatedReading.test(part) &&
            !booking.test(part),
        )
      ) {
        issues.add(
          'Experimental A1 · verificar livro ou leitura na imagem de Ana',
        )
      }
      continue
    }
    if (
      /\?\s*$/.test(phrase) ||
      /^\s*(?:example|exemplo|imagine|if|se|what if)\b/i.test(phrase)
    )
      continue
    if (hotelJob.test(phrase)) {
      issues.add('A1.08 · confirmar se a recepção é só o papel de Kim no hotel')
    }
    if (
      sisters.test(phrase) ||
      (byAna && familyFromAna.test(phrase)) ||
      (byKim && familyFromKim.test(phrase))
    ) {
      issues.add(
        'A1.03 · conferir amizade de Ana e Kim e os vínculos de Bia e Jin',
      )
    }
    if (
      jointReading.test(phrase) ||
      aboutAna.test(phrase) ||
      (byAna && readingBySpeaker(phrase))
    ) {
      issues.add('Experimental A1 · conferir leitura atribuída a Ana')
    }
  }
  return issues
}

export function reviewSource(data, source = '$') {
  if (!data || typeof data !== 'object')
    throw new TypeError('Esperado um objeto ou uma lista de aula')
  const results = []
  function visit(node, path) {
    if (!node || typeof node !== 'object') return
    // A role is scoped to its own subtree, never to the whole lesson by filename.
    if (
      node.fictional === true ||
      node.roleplay === true ||
      [node.kind, node.mode, node.modo, node.type].some(
        (v) => typeof v === 'string' && scenarios.has(v.trim().toLowerCase()),
      )
    )
      return
    const speaker =
      node.speaker ?? node.speakerId ?? node.who ?? node.contact?.name ?? ''
    for (const [field, value] of Object.entries(node)) {
      if (
        [
          'options',
          'hint',
          'example',
          'examples',
          'studentExample',
          'roleplay',
        ].includes(field)
      )
        continue
      const where = path + '.' + field
      if (typeof value !== 'string') {
        visit(value, where)
        continue
      }
      if (!speech.has(field) && !images.has(field) && field !== 'answer')
        continue
      for (const issue of inspect(field, value, speaker)) {
        results.push([where, node.id, issue].filter(Boolean).join(' · '))
      }
    }
  }
  visit(data, source)
  return results
}

function run(files) {
  if (!files.length) {
    console.error(
      'Uso: node scripts/check-character-continuity.mjs aula.json [...]',
    )
    return 2
  }
  let count = 0
  let invalid = false
  for (const file of files) {
    try {
      const results = reviewSource(JSON.parse(readFileSync(file, 'utf8')), file)
      for (const result of results) console.log(result)
      count += results.length
    } catch (error) {
      console.error(file, error.message)
      invalid = true
    }
  }
  console.log(
    count +
      ' alerta(s). Conferir manualmente as fichas, as falas, as imagens e as vozes finais.',
  )
  return invalid ? 2 : Number(count > 0)
}
// Older Node 24 releases lack import.meta.main. Resolve aliases such as /tmp on macOS.
if (
  import.meta.main ??
  (process.argv[1] &&
    process.argv[1] !== '-' &&
    import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href)
)
  process.exitCode = run(process.argv.slice(2))
