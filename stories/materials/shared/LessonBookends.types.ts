import type { ReactNode } from 'react'

export interface PreviewCover {
  key: string
  title: string
  code: string
  levels: string[]
  coverSource: string
}
export type LessonOpeningProps = {
  materialKey: string
  previewCover?: PreviewCover
} & (
  { closing?: false; children?: never } | { closing: true; children: ReactNode }
)
