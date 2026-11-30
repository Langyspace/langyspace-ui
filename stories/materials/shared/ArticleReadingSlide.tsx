import { useState } from 'react'
import type { SlidePageProps } from '../../../src/components/Slide/SlidePage.types'
import { SegmentedControl } from '../../../src/components/SegmentedControl/SegmentedControl'
import { useMaterialAppearance } from './MaterialAppearanceContext'
import * as S from './ArticleReadingSlide.styles'

const sections = [
  { value: 'text', label: 'Text' },
  { value: 'questions', label: 'Questions' },
] as const

/** Keep both panels mounted so switching back to the text preserves open questions. */
export function ArticleReadingSlide({
  readingActive,
  children,
  ...props
}: SlidePageProps & { readingActive?: boolean }) {
  const [section, setSection] = useState<'text' | 'questions'>('text')
  const appearance = useMaterialAppearance()
  if (readingActive === false && section === 'questions') setSection('text')
  return (
    <S.Page {...props} data-reading-section={section}>
      <S.Switch data-reading-switch>
        <SegmentedControl
          aria-label="Reading view"
          options={sections}
          value={section}
          onValueChange={setSection}
          shape="pill"
          surface={appearance?.mode === 'dark' ? 'inverse' : 'light'}
        />
      </S.Switch>
      {children}
    </S.Page>
  )
}
