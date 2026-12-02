const files = import.meta.glob<string>('./assets/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})

function clipMap(prefix: string) {
  return Object.fromEntries(
    Object.entries(files).flatMap(([path, url]) => {
      const id = path.slice('./assets/'.length, -'.mp3'.length)
      return id.startsWith('word-') === Boolean(prefix)
        ? [[id.slice(prefix.length), url]]
        : []
    }),
  )
}

export const vocabularyClips = clipMap('word-')
export const dialogueClips = clipMap('')
