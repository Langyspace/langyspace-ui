import type { ComponentProps } from 'react'
import { SectionHeading } from './SlideSectionHeading.styles'

export function SlideSectionHeading(props: ComponentProps<'h3'>) {
  return <SectionHeading {...props} />
}
