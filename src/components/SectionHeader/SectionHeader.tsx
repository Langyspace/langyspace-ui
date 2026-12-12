import * as Styled from './SectionHeader.styles'
import type { SectionHeaderProps } from './SectionHeader.types'

export function SectionHeader({
  actions,
  density = 'comfortable',
  headingLevel = 2,
  meta,
  spacing = 'default',
  title,
  ...headerProps
}: SectionHeaderProps) {
  const hasAside = meta !== undefined || actions != null

  return (
    <Styled.Header
      {...headerProps}
      $density={density}
      $spacing={spacing}
      data-ui-section-header="true"
    >
      <Styled.Title $density={density} as={`h${headingLevel}`}>
        {title}
      </Styled.Title>
      {hasAside ? (
        <Styled.Aside>
          {meta !== undefined ? <Styled.Meta>{meta}</Styled.Meta> : null}
          {actions}
        </Styled.Aside>
      ) : null}
    </Styled.Header>
  )
}
