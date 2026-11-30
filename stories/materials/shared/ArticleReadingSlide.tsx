import type { SlidePageProps } from '../../../src/components/Slide/SlidePage.types'
import { Page } from './ArticleReadingSlide.styles'

export function ArticleReadingSlide({
  readingActive,
  ...props
}: SlidePageProps & { readingActive?: boolean }) {
  return (
    <Page
      {...props}
      compactReference={{ label: 'Text', active: readingActive }}
    />
  )
}
