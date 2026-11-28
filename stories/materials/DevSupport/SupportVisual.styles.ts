import { styled } from 'styled-components'
import { theme } from '../../../src/foundations/theme/theme'

/** Simulated application content; frame, dialogue, activities and controls belong to the UI Library. */
export const App = styled.div`
  box-sizing: border-box;
  display: grid;
  gap: 7px;
  background: white;
  border: 1px solid #a7b7c4;
  border-radius: 10px;
  padding: clamp(9px, 1vw, 16px);
  color: #182635;
  width: min(100%, 28rem);
  text-align: left;
  font-size: clamp(12px, 1.2vw, 17px);
  font-family: ${theme.typography.fontFamily.sans};
  line-height: 1.35;
  overflow-wrap: anywhere;
  & > strong {
    font-size: 1.06em;
  }
`
export const Detail = styled.span<{ $tone?: 'muted' | 'error' | 'success' }>`
  display: block;
  color: ${(p) => (p.$tone === 'error' ? '#8e283e' : p.$tone === 'success' ? '#176650' : '#46586a')};
  font-size: 0.92em;
  font-weight: 500;
`
export const FormField = styled.span`
  display: block;
  background: #f7fafc;
  color: #243a4b;
  padding: 0.3em 0.6em;
  border: 1px solid #a4b5c1;
  border-radius: 5px;
`
export const Send = styled.span`
  display: block;
  background: #294d68;
  color: white;
  border-radius: 5px;
  text-align: center;
  padding: 0.35em 0.65em;
  font-weight: 650;
`
export const Keys = styled.div`
  display: grid;
  justify-items: center;
  gap: 3px;
  background: #c5d0da;
  padding: 5px 2px;
  border-radius: 6px;
  font-size: clamp(9px, 1vw, 13px);
  & span {
    display: flex;
    gap: 2px;
  }
  & i {
    display: grid;
    place-items: center;
    font-style: normal;
    width: 1.1em;
    height: 1.32em;
    background: #fff;
    color: #283746;
    border-radius: 2px;
  }
`
export const Ticket = styled.div`
  padding-block: 0.35em;
  & + & {
    border-top: 1px solid #c8d0d6;
  }
`
export const Comparison = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(6px, 1vw, 16px);
  & > section {
    min-width: 0;
    display: grid;
    align-content: start;
    gap: 6px;
  }
`
export const PhoneEvidence = styled.div`
  display: grid;
  gap: 8px;
  width: 100%;
  justify-items: center;
  align-content: start;
`

export const Caption = styled.span`
  font-size: 0.92em;
  font-weight: 550;
  color: inherit;
  opacity: 0.86;
`
