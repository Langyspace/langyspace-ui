import { inlineAnswer } from '../../foundations/actions/materialActions'
import { styled } from 'styled-components'
import { Button } from '../Button/Button'
import { TextInput } from '../Form/TextInput'
import { theme } from '../../foundations/theme/theme'
import { revealContentMotion } from '../../foundations/motion/reveal'
import { resolveSlideTheme as recipe } from '../../foundations/theme/resolveSlideTheme'
import type {
  DialogueGapStyleProps,
  DialogueOpenGapStyleProps,
} from './LearningDialogue.types'

export const DialogueOpenGap = styled(TextInput)<DialogueOpenGapStyleProps>`
  && {
    box-sizing: border-box;
    display: inline-block;
    width: ${(p) => p.$characters}ch;
    max-width: calc(100% - ${theme.spacing[2]});
    margin: ${theme.spacing[1]};
    min-height: ${theme.sizes.control.sm};
    padding: 0 ${theme.spacing[1]};
    border: 0;
    border-bottom: ${theme.borders.width.medium} solid currentColor;
    border-radius: 0;
    background: transparent;
    color: ${(p) => recipe(p).foreground};
    font: inherit;
    vertical-align: middle;
    &:focus-visible {
      border-color: ${(p) => recipe(p).accent};
      outline: 2px solid ${(p) => recipe(p).accent};
      outline-offset: 2px;
      box-shadow: none;
    }
  }
`

export const DialogueGap = styled(Button)<DialogueGapStyleProps>`
  ${inlineAnswer}
`
export const DialogueGapAnswer = styled.span<DialogueGapStyleProps>`
  visibility: ${(p) => (p.$revealed ? 'visible' : 'hidden')};
  ${(p) => p.$revealed && revealContentMotion}
`
