import type { ReactNode } from 'react'

export interface FreeConversationPageProps {
  /** Optional theme-specific instruction; the shared open conversation remains the default. */
  instruction?: string
  children?: ReactNode
}
