import type { ReactNode } from 'react'

export interface LessonExposureMission {
  title: string
  instruction: string
  support?: { text: string; lang?: string }
  steps?: { items: readonly string[]; lang?: string }
  visual: ReactNode
}
