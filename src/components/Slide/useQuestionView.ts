import { useState } from 'react'

export function useQuestionView(active = true) {
  const [view, setView] = useState<'reference' | 'questions'>('reference')
  if (!active && view === 'questions') setView('reference')
  return { view, setView }
}
