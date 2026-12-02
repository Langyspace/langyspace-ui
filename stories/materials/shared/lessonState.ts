export const toggleId = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]

/** Undo the latest individual reveal and stop its playback. */
export function hideLastRevealedWord(
  revealed: readonly string[],
  setRevealed: (ids: string[]) => void,
  stop: () => void,
) {
  if (!revealed.length) return undefined
  return () => {
    setRevealed(revealed.slice(0, -1))
    stop()
  }
}
