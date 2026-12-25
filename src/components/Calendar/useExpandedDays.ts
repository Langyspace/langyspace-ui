import { useState } from 'react'

/** Days whose complete list the person asked to see. */
export function useExpandedDays() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  return {
    expanded,
    toggleDay: (dayId: string) => {
      setExpanded((current) => ({ ...current, [dayId]: !current[dayId] }))
    },
  }
}
