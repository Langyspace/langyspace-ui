import { useSyncExternalStore } from 'react'

const readDensity = () => Math.max(1, window.devicePixelRatio || 1)
const serverDensity = () => 1
const subscribe = (notify: () => void) => {
  window.addEventListener('resize', notify)
  return () => {
    window.removeEventListener('resize', notify)
  }
}

/** A stable SSR snapshot, updated when browser zoom or display density changes. */
export function usePixelDensity() {
  return useSyncExternalStore(subscribe, readDensity, serverDensity)
}
