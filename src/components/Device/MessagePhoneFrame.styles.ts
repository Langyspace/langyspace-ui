import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveTheme } from '../../foundations/theme/resolveTheme'
import {
  Phone,
  Conversation,
} from '../VoiceMessage/VoiceMessageExercise.styles'

/** Shares the listening phone recipe, including theme, proportions and chrome. */
export const Root = styled(Phone).withConfig({
  componentId: 'lsui-sc-message-phone-frame',
})<{ $size: 'default' | 'large'; $fit: boolean }>`
  font-family: ${theme.typography.fontFamily.sans};
  ${(p) => {
    const recipe = resolveTheme(p).voiceMessage ?? theme.voiceMessage
    const width =
      p.$size === 'large' ? recipe.largePhoneWidth : recipe.phoneWidth
    const height =
      p.$size === 'large' ? recipe.largePhoneHeight : recipe.phoneHeight
    return css`
      width: min(100%, ${width});
      max-height: ${height};
      ${
        p.$fit
          ? css`
              height: ${height};
              ${Conversation} {
                overflow: hidden;
              }
            `
          : css`
              /* The shell follows its width even in a narrow column. Only the conversation scrolls. */
              aspect-ratio: 1 / 2;
              aspect-ratio: calc(${width} / ${height});
              contain: size;
            `
      }
    `
  }}
`

export const FitViewport = styled.div`
  position: relative;
  width: 100%;
  flex: 1;
  min-height: 0;
`

export const FitMessages = styled.div<{ $scale: number }>`
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 50%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${theme.voiceMessage.conversationInset};
  transform: translateX(-50%) scale(${(p) => p.$scale});
  transform-origin: top center;
`
