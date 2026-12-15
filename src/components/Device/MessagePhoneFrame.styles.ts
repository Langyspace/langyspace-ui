import { css, styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import { resolveVoiceMessageTheme as recipe } from '../../foundations/theme/resolveVoiceMessageTheme'

export const Phone = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin-inline: auto;
  box-shadow:
    0 0 0 2px ${(p) => recipe(p).frameEdge},
    ${theme.voiceMessage.phoneShadow};
  border: ${theme.voiceMessage.frameWidth} solid ${(p) => recipe(p).frame};
  border-radius: ${theme.voiceMessage.phoneRadius};
  background: ${(p) => recipe(p).canvas};
  overflow: hidden;
  box-sizing: border-box;
  min-height: 0;
`

export const Contact = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.voiceMessage.conversationInset};
  background: ${(p) => recipe(p).surface};
  color: ${(p) => recipe(p).foreground};
  border-bottom: 1px solid ${(p) => recipe(p).border};
`
export const Conversation = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  min-height: 0;
  gap: ${theme.voiceMessage.conversationInset};
  padding: ${theme.spacing[2]} ${theme.voiceMessage.conversationInset};
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  > * {
    flex-shrink: 0;
  }
  overscroll-behavior: contain;
  &:focus-visible {
    outline: 2px solid ${(p) => recipe(p).accent};
    outline-offset: -2px;
  }
`

export const StatusBar = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing[1]};
  height: 2.125rem;
  padding: 0 ${theme.spacing[2]};
  background: ${(p) => recipe(p).surface};
  color: ${(p) => recipe(p).foreground};
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.semibold};
`
export const Island = styled.span`
  flex: 0 1 4.875rem;
  height: 1.375rem;
  border-radius: ${theme.radius.pill};
  background: ${(p) => recipe(p).frame};
`
export const StatusIcons = styled.span`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 2px;
`
export const Back = styled.span`
  color: ${(p) => recipe(p).muted};
`
export const Composer = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${theme.spacing[2]};
  padding: ${theme.spacing[2]} ${theme.spacing[2]} ${theme.spacing[5]};
`
export const MessagePlaceholder = styled.span`
  flex: 1;
  min-width: 0;
  border-radius: ${theme.radius.pill};
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  background: ${(p) => recipe(p).surface};
  color: ${(p) => recipe(p).muted};
  font-size: ${theme.typography.fontSize.xs};
`
export const Microphone = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 2.375rem;
  height: 2.375rem;
  border-radius: ${theme.radius.circle};
  color: ${(p) => recipe(p).onAccent};
  background: ${(p) => recipe(p).composerAccent};
`

export const HomeIndicator = styled.span`
  position: absolute;
  bottom: 6px;
  left: 50%;
  width: 6rem;
  height: ${theme.spacing[1]};
  transform: translateX(-50%);
  border-radius: ${theme.radius.pill};
  background: ${(p) => recipe(p).frame};
`

/** Shares the listening phone recipe, including theme, proportions and chrome. */
export const Root = styled(Phone).withConfig({
  componentId: 'lsui-sc-message-phone-frame',
})<{ $size: 'default' | 'large'; $fit: boolean }>`
  font-family: ${theme.typography.fontFamily.sans};
  ${(p) => {
    const phone = recipe(p)
    const width = p.$size === 'large' ? phone.largePhoneWidth : phone.phoneWidth
    const height =
      p.$size === 'large' ? phone.largePhoneHeight : phone.phoneHeight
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
