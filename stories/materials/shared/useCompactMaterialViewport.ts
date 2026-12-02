import { useSyncExternalStore } from 'react'

const compactMaterialQuery = '(max-width: 700px), (pointer: coarse)'

function subscribeViewport(notify: () => void) {
  const match = window.matchMedia?.(compactMaterialQuery)
  if (!match) return () => {}
  match.addEventListener('change', notify)
  return () => match.removeEventListener('change', notify)
}

export function useCompactMaterialViewport() {
  return useSyncExternalStore(
    subscribeViewport,
    () => window.matchMedia?.(compactMaterialQuery).matches ?? false,
    () => false,
  )
}
