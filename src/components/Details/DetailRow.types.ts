import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface DetailRowProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  density?: 'comfortable' | 'compact'
  label: ReactNode
  value: ReactNode
  icon?: ReactNode
  action?: ReactNode
}
