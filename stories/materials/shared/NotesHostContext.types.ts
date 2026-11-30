import type { ReactNode } from 'react'
export type NotesCapability =
  | {
      mode: 'teacher-popup'
      popupUrl: string
      materialKey: string
      panelSupported: boolean
    }
  | { mode: 'preview-local' | 'pending' | 'student' }
export interface NotesHostProviderProps {
  materialKey: string
  children: ReactNode
}
