export interface CompactQuestionViewProps {
  view: 'reference' | 'questions'
  setView: (view: 'reference' | 'questions') => void
  reference: string
  question?: string
}
