import type { ReactNode } from 'react'
export type NotesCapability =
  | {
      mode: 'teacher-popup'
      popupUrl: string
      materialKey: string
      panelSupported: boolean
    }
  | { mode: 'pending'; materialKey?: string; panelSupported?: boolean }
  | { mode: 'preview-local' | 'student' }
export interface NotesHostProviderProps {
  materialKey: string
  children: ReactNode
}
