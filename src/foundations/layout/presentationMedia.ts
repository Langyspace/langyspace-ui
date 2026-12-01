/** Shared presentation bounds: page column and rendered media use the same cap. */
export const presentationMedia = {
  viewportHeight: '54cqh',
  maximumHeight: '32rem',
} as const

/** Shared type size for an oral prompt and its spoken answer choices. */
export const readAloudPresentationType = 'clamp(1.625rem, 3.3cqw, 3rem)'
