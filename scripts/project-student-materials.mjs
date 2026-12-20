import { materialEntrypoints } from './material-entrypoints.mjs'
import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// Consume the same prepared modules and mission precedence as LessonHomeworkClosing.
export async function projectStudentMaterials(root, catalog) {
  const server = await createServer({
    configFile: false,
    resolve: { alias: materialEntrypoints },
    root,
    server: { middlewareMode: true },
    appType: 'custom',
  })
  try {
    const { getExposureMission } = await server.ssrLoadModule(
      '/stories/materials/shared/exposureMissions.ts',
    )
    const result = []
    for (const entry of catalog) {
      const mission = getExposureMission(entry.key)
      let activityIds = []
      if (!mission && !entry.key.startsWith('trial-')) {
        try {
          const { default: prepared } = await server.ssrLoadModule(
            `/stories/materials/Practice/lessons/${entry.key}.module.ts`,
          )
          activityIds = [
            prepared.data.first?.id,
            prepared.data.shadowing?.id,
          ].filter(Boolean)
        } catch (error) {
          if (!entry.key.startsWith('trial-')) throw error
        }
      }
      result.push({
        key: entry.key,
        code: entry.code,
        title: entry.title,
        description: entry.description,
        levels: entry.levels,
        kind: entry.kind,
        activityIds,
        ...(mission
          ? {
              homework: {
                title: mission.title,
                instruction: mission.instruction,
                steps: mission.steps.items,
              },
            }
          : {}),
      })
    }
    return result
  } finally {
    await server.close()
  }
}
if (process.argv[1]?.endsWith('project-student-materials.mjs')) {
  const root = resolve(import.meta.dirname, '..')
  const catalog = JSON.parse(
    await readFile(
      resolve(root, 'stories/materials/Standalone/catalog.json'),
      'utf8',
    ),
  )
  await writeFile(
    process.argv[2],
    JSON.stringify(await projectStudentMaterials(root, catalog), null, 2) +
      '\n',
  )
}
