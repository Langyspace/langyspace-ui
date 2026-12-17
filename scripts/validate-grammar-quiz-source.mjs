import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const practice = fileURLToPath(
  new URL('../stories/materials/Practice/', import.meta.url),
)
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'))
const field = (object, name) =>
  object.properties.find(
    (item) => ts.isPropertyAssignment(item) && item.name.text === name,
  )?.initializer

function readRecordings(moduleFile) {
  const source = ts.createSourceFile(
    moduleFile,
    readFileSync(moduleFile, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  assert.equal(source.parseDiagnostics.length, 0, moduleFile)
  const imports = new Map()
  let prepared
  for (const statement of source.statements) {
    if (ts.isImportDeclaration(statement) && statement.importClause?.name) {
      imports.set(
        statement.importClause.name.text,
        path.resolve(path.dirname(moduleFile), statement.moduleSpecifier.text),
      )
    }
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (declaration.name.text === 'prepared')
          prepared = declaration.initializer
      }
    }
  }
  assert(prepared && ts.isObjectLiteralExpression(prepared), moduleFile)
  const array = field(prepared, 'recordings')
  assert(array && ts.isArrayLiteralExpression(array), moduleFile)
  const clips = new Map()
  for (const entry of array.elements) {
    const id = field(entry, 'id')?.text
    const text = field(entry, 'text')?.text
    const file = imports.get(field(entry, 'src')?.text)
    assert(
      id && text && file && !clips.has(id),
      moduleFile + ': invalid recording ' + id,
    )
    clips.set(id, { text, file })
  }
  return clips
}

export function validateGrammarQuizSource(catalog) {
  const { recordings } = readJson(
    path.join(practice, 'quiz-audio-provenance174.json'),
  )
  const changed = new Map(
    recordings.map((entry) => [entry.questionId + '.' + entry.kind, entry]),
  )
  assert.equal(
    changed.size,
    recordings.length,
    'Duplicate recording in the provenance manifest',
  )
  const activities = new Set(recordings.map((entry) => entry.activityId))
  if (catalog)
    assert.deepEqual(
      new Set(Object.keys(catalog)),
      activities,
      'Catalog activities differ',
    )
  const result = {
    activities: activities.size,
    questions: 0,
    bindings: 0,
    updatedBindings: 0,
  }
  for (const activityId of activities) {
    const match = /^course-practice-([a-z0-9-]+)-quiz$/.exec(activityId)
    assert(match, activityId)
    const extra = path.join(practice, 'grammar', match[1])
    const stem = existsSync(extra + '.json')
      ? extra
      : path.join(practice, 'lessons', match[1])
    if (stem === extra) {
      const original = readJson(
        path.join(practice, 'lessons', match[1] + '.json'),
      )
      assert.equal(original.first.kind, 'flashcards', activityId)
    }
    const { first } = readJson(stem + '.json')
    assert.equal(first.id, activityId)
    assert.equal(first.kind, 'quiz')
    assert.equal(
      new Set(first.questions.map((q) => q.id)).size,
      first.questions.length,
      activityId,
    )
    const native = catalog?.[activityId]
    if (native)
      assert.deepEqual(
        first.questions,
        native.map((entry) => {
          const question = { ...entry }
          delete question.promptAudioSrc
          delete question.completionAudioSrc
          return question
        }),
        activityId,
      )
    const clips = readRecordings(stem + '.module.ts')
    for (const [index, question] of first.questions.entries()) {
      result.questions++
      for (const outcome of ['correct', 'wrong']) {
        const feedback = question.feedback?.[outcome]
        assert(
          feedback?.title?.trim() &&
            feedback.title.length <= 32 &&
            feedback?.message?.trim() &&
            feedback.message.length <= 120,
          question.id +
            ': use a short Portuguese explanation without repeating the answer',
        )
      }
      const options = new Set(question.options.map((item) => item.id))
      assert.equal(options.size, 2, question.id)
      assert(options.has(question.correctOptionId), question.id)
      if (question.prompt === 'Complete the sentence')
        assert(question.context?.includes('___'), question.id)
      if (question.prompt === 'Is this sentence correct?')
        assert(question.context?.trim(), question.id)
      for (const kind of ['prompt', 'completion']) {
        const id = question.id + '.' + kind
        const clip = clips.get(id)
        assert(clip, id)
        const bytes = readFileSync(clip.file)
        const hash = createHash('sha256').update(bytes).digest('hex')
        assert.equal(path.basename(clip.file), hash + '.mp3', id)
        result.bindings++
        const updated = changed.get(id)
        if (!updated) continue
        assert.equal(updated.activityId, activityId, id)
        assert.equal(clip.text, updated.text, id)
        assert.equal(updated.sha256, hash, id)
        assert.equal(updated.bytes, bytes.length, id)
        assert.equal(
          updated.verifiedDecodedFrames,
          updated.timeline.reduce((frames, item) => frames + item.frames, 0),
          id,
        )
        if (question.prompt.includes('___')) {
          const [before, after] = question.prompt.split('___')
          const correct = question.options.find(
            (o) => o.id === question.correctOptionId,
          ).text
          const text =
            kind === 'prompt'
              ? question.prompt
              : question.prompt.replace('___', correct)
          assert.equal(clip.text, text, id)
          const expected =
            kind === 'prompt'
              ? [before.trim(), 650, after.trim().replace(/^[,;:\s]+/, '')]
              : [text]
          assert.deepEqual(
            updated.timeline.map((item) =>
              item.kind === 'speech' ? item.text : item.ms,
            ),
            expected,
            id,
          )
          assert.equal(updated.voiceId, 'Nhs7eitvQWFTQBsf0yiT', id)
          assert.equal(updated.modelId, 'eleven_multilingual_v2', id)
        }
        if (
          kind === 'prompt' &&
          (question.context?.includes('___') || question.prompt.includes('___'))
        ) {
          assert(
            updated.timeline.some(
              (part) => part.kind === 'silence' && part.frames > 0,
            ),
            id,
          )
          assert(
            !updated.timeline.some(
              (part) => part.kind === 'speech' && /\bblank\b/i.test(part.text),
            ),
            id,
          )
        }
        if (native)
          assert.equal(
            '/' + updated.storagePath,
            native[index][kind + 'AudioSrc'],
            id,
          )
        changed.delete(id)
        result.updatedBindings++
      }
    }
  }
  assert.equal(
    changed.size,
    0,
    'Unused recording: ' + [...changed.keys()].join(', '),
  )
  return result
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  console.log(
    JSON.stringify(
      validateGrammarQuizSource(
        process.argv[2] ? readJson(process.argv[2]) : undefined,
      ),
    ),
  )
}
