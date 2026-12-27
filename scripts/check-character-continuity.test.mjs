import { strict as assert } from 'node:assert'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { reviewSource } from './check-character-continuity.mjs'

const reading =
  'I put on my pajamas and read for a few minutes. I don’t take my phone to bed'
const claim = { speaker: 'Ana', text: reading }

test('a fala, o gabarito e o shadowing identificam campos e IDs distintos', () => {
  const issues = reviewSource({
    dialogue: [{ ...claim, id: 'D.4.6' }],
    questions: [
      {
        id: 'Q.4.3',
        answer:
          'No, Ana reads for a few minutes instead of taking her phone to bed',
      },
    ],
    phrases: [{ id: 'shadowing.24', speakerId: 'ana', displayText: reading }],
  })
  assert.equal(issues.length, 3)
  assert.match(issues[0], /dialogue\.0\.text · D\.4\.6/)
  assert.match(issues[1], /questions\.0\.answer · Q\.4\.3/)
  assert.match(issues[2], /phrases\.0\.displayText · shadowing\.24/)
})

test('mesma fala com Ana, Anna e Kim', () => {
  for (const [speaker, expected] of [
    ['Ana', 1],
    ['Ana Souza', 1],
    ['Anna', 0],
    ['Kim', 0],
  ]) {
    assert.equal(
      reviewSource({ speaker, text: 'I usually read before bed.' }).length,
      expected,
    )
  }
  assert.deepEqual(
    reviewSource({
      speaker: 'Anna',
      text: 'Yes, but I usually read before bed. Do you cook every day?',
      answer: 'Anna usually reads before bed',
    }),
    [],
  )
})

test('o sujeito da frase pode ser diferente de quem a pronuncia', () => {
  assert.deepEqual(
    reviewSource({
      speaker: 'Ana',
      text: 'I know Kim likes books. Anna reads before bed.',
    }),
    [],
  )
  assert.equal(
    reviewSource({ speaker: 'Kim', text: 'Ana loves reading.' }).length,
    1,
  )
  assert.equal(
    reviewSource({
      speaker: 'Ana',
      text: 'I do not like running, but I like books.',
    }).length,
    1,
  )
})

test('respeita negativas, pergunta, reserva e vocabulário de leitura', () => {
  for (const text of [
    'I don’t like books.',
    "I don't read books.",
    'I never read a book.',
    'I book a table.',
    'Ana books a room.',
    'I read the map.',
    'Does Ana like books?',
    'Ana does not like books.',
  ]) {
    assert.deepEqual(reviewSource({ who: 'ana', en: text }), [], text)
  }
  assert.equal(
    reviewSource({ who: 'ana', en: 'I brush my teeth and read a novel.' })
      .length,
    1,
  )
  assert.deepEqual(
    reviewSource({ who: 'ana', en: 'I never sit and read a novel.' }),
    [],
  )
  assert.equal(
    reviewSource({ speaker: 'Ana', translation: 'Eu gosto de livros.' }).length,
    1,
  )
})

test('não mistura quem lê na descrição de uma cena', () => {
  assert.equal(
    reviewSource({ imageAlt: 'Ana studying a book and taking notes' }).length,
    1,
  )
  assert.equal(
    reviewSource({
      imageAlt: 'Ana relaxing with a book while her work laptop stays closed',
    }).length,
    1,
  )
  for (const alt of [
    'Anna reads a book.',
    'Ana on a bench while Kim is reading a book.',
    'Ana with headphones and no book.',
    'Ana books a room.',
  ]) {
    assert.deepEqual(reviewSource({ alt }), [], alt)
  }
})

test('amizade e irmãs, nos dois sentidos', () => {
  for (const answer of [
    'Ana is Kim’s sister.',
    'Kim and Ana are sisters.',
    'Ana e Kim são irmãs.',
  ]) {
    assert.equal(reviewSource({ answer }).length, 1)
  }
  assert.equal(
    reviewSource({ speaker: 'Ana', text: 'Jin is my sister.' }).length,
    1,
  )
  assert.equal(
    reviewSource({ speaker: 'Kim', text: 'Ana is my sister.' }).length,
    1,
  )
  assert.deepEqual(
    reviewSource([
      { speaker: 'Ana', text: 'This is my sister, Bia. Kim is my friend.' },
      { speaker: 'Kim', text: 'This is my sister, Jin.' },
    ]),
    [],
  )
})

test('um exercício fictício não define emprego, gosto ou relação na ficha', () => {
  const job = { text: 'Kim is a hotel receptionist.' }
  assert.equal(reviewSource(job).length, 1)
  assert.deepEqual(reviewSource({ kind: 'roleplay', lines: [job, claim] }), [])
  assert.deepEqual(
    reviewSource({ modo: 'roleplay', papel: 'kim-hotel', lines: [job] }),
    [],
  )
  assert.deepEqual(reviewSource({ type: 'rolePlay', lines: [claim, job] }), [])
  assert.deepEqual(
    reviewSource({ fictional: true, answer: 'Ana and Kim are sisters.' }),
    [],
  )
  assert.deepEqual(
    reviewSource({
      speaker: 'Ana',
      hint: reading,
      example: reading,
      options: ['Ana likes books.'],
      text: 'Imagine Ana reads a book.',
    }),
    [],
  )
  assert.equal(
    reviewSource([{ mode: 'fictional', lines: [claim] }, claim]).length,
    1,
  )
})

test('a execução distingue ausência de pistas, alertas e entrada inválida', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'check-continuity-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const cli = fileURLToPath(
    new URL('./check-character-continuity.mjs', import.meta.url),
  )
  const run = (...paths) =>
    spawnSync(process.execPath, [cli, ...paths], { cwd: dir, encoding: 'utf8' })
      .status
  writeFileSync(
    join(dir, 'ok.json'),
    JSON.stringify({ speaker: 'Anna', text: reading }),
  )
  writeFileSync(join(dir, 'review.json'), JSON.stringify(claim))
  writeFileSync(join(dir, 'invalid.json'), '{')
  assert.equal(run('ok.json'), 0)
  assert.equal(run('review.json'), 1)
  assert.equal(run('review.json', 'invalid.json'), 2)
  assert.equal(run(), 2)
})

test('inverte a identidade nas formas de leitura do A1', () => {
  for (const text of [
    'I’m reading a book.',
    "I'm reading a book.",
    'I am reading a book.',
    'I like to read before bed.',
    'I like to read.',
  ]) {
    assert.equal(reviewSource({ speaker: 'Ana', text }).length, 1, text)
    assert.deepEqual(reviewSource({ speaker: 'Anna', text }), [], text)
    assert.deepEqual(reviewSource({ speaker: 'Kim', text }), [], text)
  }
  for (const answer of [
    'Ana likes to read.',
    'Ana likes to read before bed.',
  ]) {
    assert.equal(reviewSource({ answer }).length, 1, answer)
    assert.deepEqual(
      reviewSource({ answer: answer.replace('Ana', 'Anna') }),
      [],
    )
  }
  assert.deepEqual(
    reviewSource({
      mode: 'roleplay',
      speaker: 'Ana',
      text: 'I’m reading a book.',
    }),
    [],
  )
})

test('inverte quem lê e distingue sujeito composto de ações separadas', () => {
  for (const text of [
    'Ana e Kim estão lendo.',
    'Kim e Ana estão lendo.',
    'Kim and Ana are reading.',
  ]) {
    assert.equal(reviewSource({ text }).length, 1, text)
    assert.deepEqual(
      reviewSource({ text: text.replace('Ana', 'Anna') }),
      [],
      text,
    )
  }
  for (const field of ['imageAlt', 'alt', 'caption', 'sceneAlt']) {
    for (const pair of [
      ['Ana e Kim estão lendo.', 'Anna e Kim estão lendo.'],
      ['Kim e Ana estão lendo.', 'Kim e Anna estão lendo.'],
      ['Ana and Kim are reading a book.', 'Anna and Kim are reading a book.'],
      [
        'Kim sits while Ana is reading a book.',
        'Ana sits while Kim is reading a book.',
      ],
      [
        'Kim está sentada enquanto Ana está lendo.',
        'Ana está sentada enquanto Kim está lendo.',
      ],
    ]) {
      assert.equal(
        reviewSource({ [field]: pair[0] }).length,
        1,
        field + ' ' + pair[0],
      )
      assert.deepEqual(
        reviewSource({ [field]: pair[1] }),
        [],
        field + ' ' + pair[1],
      )
    }
  }
})

test('negativas e leitura de horas ou mensagens não estabelecem gosto por livros', () => {
  for (const text of [
    'I don’t like books.',
    'I don’t like to read.',
    "I'm not reading a book.",
    'I like to read the time.',
    'I like reading messages.',
    'I’m reading a message.',
    'Ana likes to read the time.',
    'Ana likes reading a message.',
    'Ana gosta de ler mensagens.',
    'Ana gosta de ler as horas.',
  ])
    assert.deepEqual(reviewSource({ speaker: 'Ana', text }), [], text)
  for (const imageAlt of [
    'Ana is reading the time.',
    'Ana is reading a message.',
    'Ana and Kim are reading messages.',
    'Ana e Kim estão lendo as horas.',
    'Ana está lendo uma mensagem.',
    'Ana lê as horas.',
    'Ana e Kim estão lendo uma mensagem.',
    'Ana e Kim não estão lendo.',
    'Ana is not reading a book.',
  ])
    assert.deepEqual(reviewSource({ imageAlt }), [], imageAlt)
})

test('um caminho alternativo para o script não pode devolver sucesso sem ler a aula', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'continuity-alias-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const cli = fileURLToPath(
    new URL('./check-character-continuity.mjs', import.meta.url),
  )
  const alias = join(dir, 'alias')
  symlinkSync(dirname(cli), alias, 'junction')
  writeFileSync(
    join(dir, 'lesson.json'),
    JSON.stringify({ speaker: 'Ana', text: 'I’m reading a book.' }),
  )
  const run = spawnSync(
    process.execPath,
    [join(alias, basename(cli)), 'lesson.json'],
    { cwd: dir, encoding: 'utf8' },
  )
  assert.equal(run.status, 1)
  assert.match(run.stdout, /lesson\.json\.text/)
})
