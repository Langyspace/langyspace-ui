import catalog from '../Standalone/catalog.json'

type CatalogLesson = (typeof catalog)[number]

const orderedLessons = (lessons: CatalogLesson[]) =>
  lessons.sort((a, b) => a.code.localeCompare(b.code, 'en', { numeric: true }))

// Standalone extras and independent trial lessons have no curriculum predecessor.
const tracks = [
  orderedLessons(catalog.filter((lesson) => lesson.kind === 'course')),
  orderedLessons(catalog.filter((lesson) => /^DEV\.\d+$/.test(lesson.code))),
]

const previousByKey = new Map<string, CatalogLesson>()
for (const track of tracks) {
  track.forEach((lesson, index) => {
    const previous = track[index - 1]
    if (previous) previousByKey.set(lesson.key, previous)
  })
}

/** The preceding assignment in the published curriculum, independent of learner progress. */
export function getPreviousHomeworkLesson(materialKey: string) {
  return previousByKey.get(materialKey)
}
