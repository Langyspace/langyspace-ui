import { styled } from 'styled-components'
import { MeetingLayout as Meeting } from '@langyspace/ui/materials'

export const Frame = styled(Meeting.Meet)`
  margin: 0;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
`
export const Stage = styled(Meeting.Main)`
  > img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`
export const Self = styled(Meeting.Self)`
  > [data-size] {
    position: relative;
    inset: auto;
    max-width: none;
  }
`
export {
  MeetingName as Name,
  MeetingBar as Controls,
  MeetingControl as Control,
} from '@langyspace/ui/materials'
