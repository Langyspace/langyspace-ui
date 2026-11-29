/** Vocabulary, classroom practice and homework share the same identified scene. */
export const supportCardImages = import.meta.glob<string>(
  './assets/cards/*.webp',
  {
    eager: true,
    import: 'default',
    query: '?url',
  },
)
