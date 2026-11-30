import type { useQuestionView } from './useQuestionView'

export type CompactQuestionViewProps = ReturnType<typeof useQuestionView> & {
  reference: string
  question?: string
}
