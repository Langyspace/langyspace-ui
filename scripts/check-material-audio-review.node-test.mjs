import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import {
  assertMaterialAudioReview,
  assertMaterialRecordingContracts,
  materialAudioReviewTargets,
} from './check-material-audio-review.mjs'
import { createHash } from 'node:crypto'

const audio = 'stories/materials/A102/assets/audio/N.mp3'
const content = 'stories/materials/A102/lesson.json'
const bindings = 'stories/materials/A102/recordings.ts'

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'material-audio-review-'))
  t.after(() => rmSync(root, { force: true, recursive: true }))
  const git = (...args) =>
    execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  git('init', '-q')
  git('config', 'user.name', 'Test')
  git('config', 'user.email', 'test@example.invalid')
  const write = (path, text) => {
    const file = join(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  const commit = () => {
    git('add', '.')
    git('commit', '-qm', 'Fixture')
    return git('rev-parse', 'HEAD')
  }
  const review = (
    targets,
    checks = ['arquivo', 'primeiro-clique', 'repeticao', 'contexto'],
  ) => {
    write(
      'docs/materials/audio-reviews/a102.json',
      JSON.stringify({
        reviewer: 'Pessoa revisora',
        date: '2026-12-02',
        contexts: ['A1.02, Say the letters'],
        checks,
        targets,
      }),
    )
  }
  write(audio, 'Original audio fixture')
  write(
    content,
    JSON.stringify({
      title: 'Say the letters',
      lines: [{ id: 'item', text: 'N', audioId: 'letter-N' }],
      audit: {
        sourceAssetPath: '/private/raw.mp3',
        sha256: 'provenance metadata',
      },
    }),
  )
  write(
    bindings,
    "import audio from './assets/audio/N.mp3'\nexport const lines = [{id:'item',text:'N',src:audio}]\n",
  )
  const base = commit()
  return { root, base, write, commit, review }
}

test('blocks a replacement without listening and rejects the same receipt after bytes change', (t) => {
  const { root, base, write, commit, review } = fixture(t)
  write(audio, 'Replacement audio')
  commit()
  assert.throws(
    () => assertMaterialAudioReview(root, base),
    /Escuta pendente.*\n.*N\.mp3/,
  )
  const targets = materialAudioReviewTargets(root, base)
  assert.deepEqual(
    targets.map(({ kind, path }) => [kind, path]),
    [['arquivo', audio]],
  )
  review(targets)
  assert.throws(() => assertMaterialAudioReview(root, base), /Escuta pendente/)
  commit()
  assert.equal(assertMaterialAudioReview(root, base), 1)
  write(audio, 'Later replacement after listening')
  commit()
  assert.throws(() => assertMaterialAudioReview(root, base), /Escuta pendente/)
})

test('requires each registered pronunciation and keeps one cast voice across the lesson', (t) => {
  const { root, write, commit } = fixture(t)
  const material = 'stories/materials/A102'
  const asset = 'assets/audio/N.mp3'
  const bytes = 'Audio fixture'
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  const provenance = `${material}/audio-provenance.json`
  const story = {
    id: 'D.1',
    speaker: 'Ana',
    voiceId: 'ana-current',
    text: 'I am from Recife.',
    synthesisInput: 'I am from "/heˈsi.fi/".',
    file: asset,
    sha256,
  }
  const reference = { ...story, id: 'D.2', text: 'Yes, I am.' }
  const manifest = (items) =>
    write(
      provenance,
      JSON.stringify({ voices: { ana: { voiceId: 'ana-current' } }, items }),
    )
  const lesson = (lines) =>
    write(content, JSON.stringify({ pages: [{ lines }] }))
  write(
    'docs/materials/recording-contracts.json',
    JSON.stringify([
      { material, lesson: content, pronunciations: { Recife: 'heˈsi.fi' } },
    ]),
  )
  write(`${material}/${asset}`, bytes)
  lesson([{ id: story.id, speaker: 'Ana', text: story.text }])

  manifest([story, { ...reference, voiceId: 'other-voice' }])
  commit()
  assert.throws(
    () => assertMaterialRecordingContracts(root),
    /voz de ana diverge/,
  )

  manifest([{ ...story, synthesisInput: 'I am from "/ɾeˈsi.fi/".' }, reference])
  commit()
  assert.throws(
    () => assertMaterialRecordingContracts(root),
    /aplique a pronúncia registrada/,
  )

  manifest([story, reference])
  lesson([
    { id: story.id, speaker: 'Ana', text: story.text },
    {
      id: 'Vocabulary.2',
      audioId: 'FS.2',
      audioText: 'My parents are from Recife.',
    },
  ])
  commit()
  assert.throws(
    () => assertMaterialRecordingContracts(root),
    /FS\.2: falta a gravação/,
  )

  lesson([{ id: story.id, speaker: 'Ana', text: story.text }])
  commit()
  assert.doesNotThrow(() => assertMaterialRecordingContracts(root))

  write(`${material}/${asset}`, 'Different bytes')
  commit()
  assert.throws(() => assertMaterialRecordingContracts(root), /bytes divergem/)
})

test('demands listening in the new context when existing audio is reassigned', (t) => {
  const { root, base, write, commit, review } = fixture(t)
  write(
    content,
    JSON.stringify({ lines: [{ id: 'item', text: 'Q', audioId: 'letter-Q' }] }),
  )
  write(
    bindings,
    "import audio from './assets/audio/N.mp3'\nexport const lines = [{id:'other',text:'N',src:audio}]\n",
  )
  commit()
  const targets = materialAudioReviewTargets(root, base)
  assert.deepEqual(
    targets.map(({ kind, path }) => [kind, path]),
    [
      ['vinculo', content],
      ['vinculo', bindings],
    ],
  )
  review(targets, ['arquivo', 'primeiro-clique'])
  commit()
  assert.throws(
    () => assertMaterialAudioReview(root, base),
    /Registro de escuta incompleto/,
  )
  review(targets)
  commit()
  assert.equal(assertMaterialAudioReview(root, base), 2)
})

test('does not require another listening for an edit to non-audio content or provenance metadata', (t) => {
  const { root, base, write, commit } = fixture(t)
  write(
    content,
    JSON.stringify({
      title: 'Practise the alphabet',
      lines: [{ id: 'item', text: 'N', audioId: 'letter-N' }],
      audit: {
        sourceAssetPath: '/new-worktree/raw.mp3',
        sha256: 'updated metadata',
      },
    }),
  )
  write(
    bindings,
    "// comment only\nimport audio from './assets/audio/N.mp3'\nexport const lines = [{id:'item',text:'N',src:audio}]\n",
  )
  commit()
  assert.equal(assertMaterialAudioReview(root, base), 0)
})

test('inventories a new audio file and static JSX audio references', (t) => {
  const { root, base, write, commit } = fixture(t)
  const newAudio = 'stories/materials/A102/assets/audio/Q.mp3'
  const view = 'stories/materials/A102/scene.tsx'
  write(newAudio, 'New audio fixture')
  write(view, 'export const scene = <Task audioSrc={source} />\n')
  commit()
  assert.deepEqual(
    materialAudioReviewTargets(root, base).map(({ kind, path }) => [
      kind,
      path,
    ]),
    [
      ['arquivo', newAudio],
      ['vinculo', view],
    ],
  )
})
