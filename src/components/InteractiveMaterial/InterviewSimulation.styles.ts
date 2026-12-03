import {
  meetingShell,
  meetingStage,
  meetingName,
  meetingCaption,
  meetingControls,
  meetingControl,
} from '../../foundations/layout/meetingStage'
import type { MeetingControlStyleProps } from '../../foundations/layout/meetingStage'
import { Pressable } from '../Pressable'
import { styled } from 'styled-components'
import { theme } from '../../foundations/theme/theme'
import * as Common from './Material.shared.styles'
export const Root = styled(Common.Stack).withConfig({
  componentId: 'lsui-sc-interview-simulation',
})`
  font-family: ${theme.typography.fontFamily.sans};
  color: ${(p) => Common.recipe(p).foreground};
`
export const Meet = styled.div`
  ${meetingShell}
`
export const Top = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${theme.spacing[3]};
  font-size: 12px;
  color: ${theme.simulations.muted};
  padding: 0 ${theme.spacing[1]};
`
export const Main = styled.div`
  ${meetingStage}
`
export const Name = styled.span`
  ${meetingName}
`
export const Self = styled.div`
  position: absolute;
  right: 10px;
  bottom: 10px;
  width: 24%;
  aspect-ratio: 4/3;
  background: ${theme.simulations.controls};
  border-radius: 10px;
  display: grid;
  place-items: center;
  border: 2px solid ${theme.simulations.canvas};
  padding-bottom: 10px;
  box-sizing: border-box;
  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
  }
  b {
    width: 45%;
    max-width: 40px;
    height: auto;
    aspect-ratio: 1;
    border-radius: ${theme.radius.circle};
    display: grid;
    place-items: center;
    background: ${theme.slides.accent};
    font-family: ${theme.typography.fontFamily.sans};
    font-size: clamp(12px, 2vw, 18px);
  }
  span {
    position: absolute;
    left: 6px;
    bottom: 4px;
    font-size: 10px;
    font-weight: 600;
    max-width: calc(100% - 12px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`
export const Caption = styled.div`
  ${meetingCaption}
`
export const Bar = styled.div`
  ${meetingControls}
`
export const Control = styled(Pressable)<MeetingControlStyleProps>`
  ${meetingControl}
`
