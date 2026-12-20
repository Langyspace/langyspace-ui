import type { SlidePageProps } from '@langyspace/ui'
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
