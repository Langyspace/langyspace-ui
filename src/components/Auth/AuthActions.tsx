import type { AuthActionsProps } from './AuthActions.types'
import * as Styled from './AuthActions.styles'

export function AuthActions(props: AuthActionsProps) {
  return <Styled.Actions {...props} />
}
