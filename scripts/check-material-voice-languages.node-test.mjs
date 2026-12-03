import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { assertMaterialAudioReview } from './check-material-audio-review.mjs'
import { assertMaterialVoiceLanguages } from './check-material-voice-languages.mjs'

const lesson = 'stories/materials/A103'
const audio = 'assets/audio/ana.mp3'
const provenance = `${lesson}/audio-provenance.json`
const voiceCatalog = 'docs/characters/elevenlabs-voices.json'
const text = 'My parents are from Recife.'
const initialBytes = 'Initial audio bytes'
const supported = [
  { language: 'en', locale: 'en-US', models: ['multilingual'] },
  { language: 'pt', locale: 'pt-BR', models: ['multilingual'] },
]

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'material-voice-languages-'))
  t.after(() => rmSync(root, { force: true, recursive: true }))
  const git = (...args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  git('init', '-q')
  git('config', 'user.name', 'Test')
  git('config', 'user.email', 'test@example.invalid')
  const write = (path, contents) => {
    const file = join(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(
      file,
      typeof contents === 'string' ? contents : JSON.stringify(contents),
    )
  }
  const commit = () => {
    git('add', '.')
    git('commit', '-qm', 'Fixture')
    return git('rev-parse', 'HEAD')
  }
  const catalog = (verifiedLanguages = supported) =>
    write(voiceCatalog, {
      voices: {
        test: {
          name: 'Test voice',
          labels: { language: 'pt' },
          verifiedLanguages,
        },
      },
    })
  const recording = (changes = {}, bytes = initialBytes) => ({
    id: 'D.4',
    text,
    file: audio,
    voiceId: 'test',
    modelId: 'multilingual',
    sha256: createHash('sha256').update(bytes).digest('hex'),
    ...changes,
  })

  write('docs/materials/portuguese-audio-terms.json', ['Recife', 'São Paulo'])
  catalog([supported[0], { ...supported[1], models: ['other-model'] }])
  write(`${lesson}/${audio}`, initialBytes)
  write(provenance, { items: [recording()] })
  const base = commit()
  return { root, base, write, commit, catalog, recording }
}

test('requires pt-BR on the exact model when replacing audio that was already published', (t) => {
  const { root, base, write, commit, catalog, recording } = fixture(t)
  assert.doesNotThrow(() => assertMaterialVoiceLanguages(root, base))
  const replacement = 'Updated audio bytes'
  write(`${lesson}/${audio}`, replacement)
  commit()
  assert.throws(
    () => assertMaterialAudioReview(root, base),
    /pt-BR verificado.*multilingual/,
  )
  catalog()
  commit()
  assert.throws(
    () => assertMaterialVoiceLanguages(root, base),
    /diverge do hash/,
  )
  write(provenance, { items: [recording({}, replacement)] })
  commit()
  assert.doesNotThrow(() => assertMaterialVoiceLanguages(root, base))
  assert.throws(() => assertMaterialAudioReview(root, base), /Escuta pendente/)
})

test('validates explicit locales outside the glossary and requires English on mixed lines', (t) => {
  const { root, base, write, commit, catalog, recording } = fixture(t)
  write(provenance, {
    items: [
      recording({ text: 'I came from Olinda.', audioLocales: ['en', 'pt-BR'] }),
    ],
  })
  catalog([supported[1]])
  commit()
  assert.throws(
    () => assertMaterialVoiceLanguages(root, base),
    /precisa de en verificado/,
  )
  catalog()
  commit()
  assert.doesNotThrow(() => assertMaterialVoiceLanguages(root, base))
})

test('validates a reused recording in the new context and ignores Portuguese in translation', (t) => {
  const { root, base, write, commit, catalog } = fixture(t)
  const content = `${lesson}/a103.source.ts`
  write(
    content,
    "export const lines = [{id:'D.4',who:'ana',en:'Welcome!',g:'Bem-vindo a Recife.'}]\n",
  )
  commit()
  assert.doesNotThrow(() => assertMaterialVoiceLanguages(root, base))
  write(
    content,
    `import ana from './${audio}'\nexport const lines = [{id:'another-turn',text:${JSON.stringify(text)},src:ana}]\n`,
  )
  commit()
  assert.throws(
    () => assertMaterialVoiceLanguages(root, base),
    /another-turn.*pt-BR/,
  )
  catalog()
  commit()
  assert.doesNotThrow(() => assertMaterialVoiceLanguages(root, base))
  write(`${lesson}/data.json`, {
    lines: [{ audioId: 'missing', audioText: 'I live in Sao Paulo.' }],
  })
  commit()
  assert.throws(
    () => assertMaterialVoiceLanguages(root, base),
    /missing.*proveniência/,
  )
})
