import { css } from 'styled-components'
import { theme } from '../theme/theme'

export const meetingShell = css`
  background: ${theme.simulations.canvas};
  color: ${theme.simulations.foreground};
  border-radius: 18px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[2]};
`

export const meetingStage = css`
  position: relative;
  background: ${theme.simulations.stage};
  border-radius: 14px;
  aspect-ratio: 16/9;
  min-height: 0;
  overflow: hidden;
  display: grid;
  place-items: end center;
  > img {
    height: 88%;
    max-height: 100%;
    min-height: 0;
    object-fit: contain;
  }
`

export const meetingName = css`
  position: absolute;
  left: 10px;
  bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  background: ${theme.simulations.nameBackground};
  padding: 2px 8px;
  border-radius: 6px;
`

export const meetingCaption = css`
  position: absolute;
  left: 12px;
  right: calc(24% + 22px);
  bottom: 44px;
  background: ${theme.simulations.captionBackground};
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 14px;
  line-height: 1.35;
  small {
    display: block;
    color: ${theme.simulations.muted};
    font-size: 10px;
  }
  @media (max-width: ${theme.simulations.stackWidth}) {
    right: calc(28% + 20px);
    font-size: 12px;
    bottom: 38px;
  }
`

export const meetingControls = css`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  min-width: 0;
  justify-content: center;
  gap: 10px;
  padding: ${theme.spacing[1]} 0;
`

export interface MeetingControlStyleProps {
  $active?: boolean
  $end?: boolean
}

export const meetingControl = css<MeetingControlStyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  &:disabled {
    opacity: 0.5;
  }
  width: ${(p) => (p.$end ? '56px' : '40px')};
  min-width: 0;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: ${theme.radius.pill};
  background: ${(p) => (p.$end ? theme.simulations.end : p.$active ? theme.simulations.active : theme.simulations.controls)};
  color: ${(p) => (p.$active ? theme.simulations.activeForeground : theme.simulations.foreground)};
  &[data-device][aria-pressed='false'] {
    background: ${theme.simulations.end};
    color: ${theme.simulations.foreground};
  }
  &:not(:disabled):hover {
    background: ${(p) => (p.$end ? theme.simulations.end : theme.simulations.controls)};
    color: ${theme.simulations.foreground};
  }
  svg {
    width: 18px;
    height: 18px;
  }
`
