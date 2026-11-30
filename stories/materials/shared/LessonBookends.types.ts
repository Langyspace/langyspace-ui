import type { ReactNode } from 'react'

export type LessonOpeningProps = { materialKey: string } & (
  { closing?: false; children?: never } | { closing: true; children: ReactNode }
)
