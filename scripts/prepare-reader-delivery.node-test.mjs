import assert from 'node:assert/strict'
import {
  mkdtemp,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { prepareReaderDelivery } from './prepare-reader-delivery.mjs'

test('a different reader revision cannot replace the last accepted output', async (t) => {
  const parent = await mkdtemp(join(tmpdir(), 'reader-delivery-'))
  t.after(() => rm(parent, { recursive: true, force: true }))
  const output = join(parent, 'artifact')
  await mkdir(output)
  const manifest = join(output, 'manifest.json')
  await writeFile(manifest, 'previous')
  await assert.rejects(
    prepareReaderDelivery(output, async (stage) => {
      await writeFile(
        join(stage, 'manifest.json'),
        JSON.stringify({ sourceCommit: 'a'.repeat(40) }),
      )
      return {
        sourceClean: true,
        sourceCommit: 'b'.repeat(40),
        manifestSha256: 'c'.repeat(64),
        files: 1,
      }
    }),
    /reader_delivery_rejected: revision_mismatch/,
  )
  assert.equal(await readFile(manifest, 'utf8'), 'previous')
  assert.deepEqual(await readdir(parent), ['artifact'])
})
