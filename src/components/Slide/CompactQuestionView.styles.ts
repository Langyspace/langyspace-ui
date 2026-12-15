import { styled } from 'styled-components'
import { resolveSlideTheme } from '../../foundations/theme/resolveSlideTheme'
import { SegmentedControl } from '../SegmentedControl/SegmentedControl'

export const Switch = styled(SegmentedControl<'reference' | 'questions'>)`
  display: none;
  width: fit-content;
  border: 1px solid ${(p) => resolveSlideTheme(p).border};
  background: ${(p) => resolveSlideTheme(p).surface};
  button {
    color: ${(p) => resolveSlideTheme(p).foreground};
  }
  button[aria-pressed='true'] {
    background: ${(p) => resolveSlideTheme(p).foreground};
    color: ${(p) => resolveSlideTheme(p).canvas};
  }
`
