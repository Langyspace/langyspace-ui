import {
  lstat,
  mkdir,
  mkdtemp,
  readdir,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { verifyReader } from './check-reader-delivery.mjs'

// The generator supplies the receipt independently of the files that are about
// to be inspected. Never put an unverified manifest in the consumer directory.
export async function prepareReaderDelivery(destination, generate) {
  const parent = dirname(destination)
  await mkdir(parent, { recursive: true })
  const scratch = await mkdtemp(join(parent, '.reader-'))
  const candidate = join(scratch, 'candidate')
  const previous = join(scratch, 'previous')
  let keepPrevious = false
  try {
    await mkdir(candidate)
    const receipt = await generate(candidate)
    const receiptFile = join(scratch, 'receipt.json')
    await writeFile(receiptFile, JSON.stringify(receipt))
    const result = await verifyReader(candidate, receiptFile)
    if (!result.accepted)
      throw Error('reader_delivery_rejected: ' + result.reason)

    const current = await lstat(destination).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
    if (current) {
      if (!current.isDirectory()) throw Error('reader_invalid_destination')
      const names = await readdir(destination)
      if (names.length && !names.includes('manifest.json'))
        throw Error('reader_unrelated_destination')
      await rename(destination, previous)
      keepPrevious = true
    }
    try {
      await rename(candidate, destination)
    } catch (error) {
      if (keepPrevious) {
        await rename(previous, destination)
        keepPrevious = false
      }
      throw error
    }
    keepPrevious = false
    return { receipt, result }
  } finally {
    // If restoration itself failed, leave the original intact for recovery.
    if (!keepPrevious) await rm(scratch, { recursive: true, force: true })
  }
}
