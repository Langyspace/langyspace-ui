import type { CompactQuestionViewProps } from './CompactQuestionView.types'
import { Switch } from './CompactQuestionView.styles'

export function CompactQuestionView({
  reference,
  question = 'Questions',
  view,
  setView,
}: CompactQuestionViewProps) {
  return (
    <Switch
      aria-label="Exercise view"
      data-compact-question-switch=""
      options={[
        { value: 'reference', label: reference },
        { value: 'questions', label: question },
      ]}
      value={view}
      onValueChange={setView}
      shape="pill"
    />
  )
}
