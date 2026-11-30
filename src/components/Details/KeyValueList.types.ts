import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface KeyValueListProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  tone?: 'default' | 'material'
  density?: 'regular' | 'compact'
  /** Use stacked for long descriptions or reference for adjacent, large screen-share details. */
  layout?: 'inline' | 'stacked' | 'reference'
  items: readonly { id: string; label: ReactNode; value: ReactNode }[]
}
