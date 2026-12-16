/** jsdom has no matchMedia; components also subscribe to its change event. */
export const createMatchMedia =
  (matches: boolean | ((media: string) => boolean)) => (media: string) => ({
    addEventListener: () => {},
    matches: typeof matches === 'function' ? matches(media) : matches,
    media,
    removeEventListener: () => {},
  })

/** A desktop presentation that asks for reduced motion, so page moves are instant. */
export const reducedMotionDesktop = createMatchMedia((media) =>
  media.includes('prefers-reduced-motion'),
)
