export const toggleId = (ids: readonly string[], id: string) =>
  ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]

/** Keep individual reveals in click order and append a bulk reveal in reading order. */
export function cumulativeWordControls(
  itemIds: readonly string[],
  revealed: readonly string[],
  all: boolean,
  setRevealed: (ids: string[]) => void,
  setAll: (all: boolean) => void,
  stop: () => void,
) {
  const allVisible =
    all || (itemIds.length > 0 && itemIds.every((id) => revealed.includes(id)))
  return {
    showAll: allVisible,
    onToggleAll: () => {
      if (allVisible) {
        setRevealed([])
        stop()
      }
      setAll(!allVisible)
    },
    onHideLast:
      all || revealed.length
        ? () => {
            const order = all
              ? [...revealed, ...itemIds.filter((id) => !revealed.includes(id))]
              : revealed
            setRevealed(order.slice(0, -1))
            setAll(false)
            stop()
          }
        : undefined,
  }
}
