import { readFile, writeFile } from 'node:fs/promises'

const characterCatalog = new URL(
  '../docs/characters/character-media.json',
  import.meta.url,
)
const evidenceFile = new URL(
  '../docs/characters/elevenlabs-voices.json',
  import.meta.url,
)
const date = process.argv[2] ?? new Date().toISOString().slice(0, 10)
const key = process.env.ELEVENLABS_API_KEY

if (!key)
  throw new Error('Defina ELEVENLABS_API_KEY para consultar a ElevenLabs.')
if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
  throw new Error('Informe a data no formato AAAA-MM-DD.')

const { characters } = JSON.parse(await readFile(characterCatalog, 'utf8'))
const voiceIds = [
  ...new Set(
    characters
      .flatMap(({ voice, voicesByMaterial = {} }) => [
        voice,
        ...Object.values(voicesByMaterial),
      ])
      .filter((voice) => voice?.provider === 'elevenlabs')
      .map((voice) => voice.voiceId),
  ),
].sort()

async function readVoice(voiceId) {
  const response = await fetch(
    `https://api.elevenlabs.io/v1/voices/${encodeURIComponent(voiceId)}`,
    { headers: { 'xi-api-key': key }, signal: AbortSignal.timeout(15000) },
  )
  if (!response.ok)
    throw new Error(
      `A ElevenLabs respondeu HTTP ${response.status} para a voz ${voiceId}.`,
    )
  const voice = await response.json()
  if (voice.voice_id !== voiceId)
    throw new Error(`A ElevenLabs retornou outro ID para ${voiceId}.`)
  const languages = new Map()
  for (const {
    language,
    locale,
    accent,
    model_id: model,
  } of voice.verified_languages ?? []) {
    if (!language || !model) continue
    const details = { language, locale: locale ?? null, accent: accent ?? null }
    const id = JSON.stringify(details)
    const group = languages.get(id) ?? { ...details, models: new Set() }
    group.models.add(model)
    languages.set(id, group)
  }
  return {
    name: voice.name ?? null,
    category: voice.category ?? null,
    labels: Object.fromEntries(
      ['language', 'accent', 'use_case'].flatMap((label) =>
        voice.labels?.[label] ? [[label, voice.labels[label]]] : [],
      ),
    ),
    verifiedLanguages: [...languages]
      .sort(([first], [second]) => first.localeCompare(second))
      .map(([, entry]) => ({ ...entry, models: [...entry.models].sort() })),
  }
}

const voices = {}
for (let index = 0; index < voiceIds.length; index += 4) {
  const batch = voiceIds.slice(index, index + 4)
  const data = await Promise.all(batch.map(readVoice))
  batch.forEach((voiceId, offset) => {
    voices[voiceId] = data[offset]
  })
}

await writeFile(
  evidenceFile,
  JSON.stringify(
    { source: 'ElevenLabs GET /v1/voices/:voice_id', checkedAt: date, voices },
    null,
    2,
  ) + '\n',
)
console.log(`${voiceIds.length} vozes atualizadas a partir da ElevenLabs.`)
