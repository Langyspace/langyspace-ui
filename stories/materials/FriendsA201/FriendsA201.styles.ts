import { styled } from 'styled-components'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { PromptList } from '../../../src/components/Exercise/PromptList.styles'
import { theme } from '../../../src/foundations/theme/theme'

export const SceneQuestions = styled(QuestionList)`
  ${PromptList} {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    align-items: start;
    gap: ${theme.spacing[3]};
  }
  max-height: 63cqh;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: ${theme.spacing[1]};
`
