import { useId } from 'react'
import type { MouseEvent } from 'react'
import { useHoverPreview } from './useHoverPreview'
import { OperationalRowActions } from './RowActions'
import * as Styled from './OperationalList.styles'
import type {
  RowIdentityProps,
  PrimaryNavigationProps,
  RowProps,
} from './ListRow.types'

function PrimaryNavigation({
  navigation,
  title,
  previewId,
}: PrimaryNavigationProps) {
  if ('href' in navigation) {
    return (
      <Styled.PrimaryLink
        data-ui-row-navigation=""
        aria-label={navigation.label}
        aria-describedby={previewId}
        href={navigation.href}
        onClick={navigation.onNavigate}
      >
        {title}
      </Styled.PrimaryLink>
    )
  }

  return (
    <Styled.PrimaryButton
      data-ui-row-navigation=""
      aria-describedby={previewId}
      aria-label={navigation.label}
      onClick={navigation.onNavigate}
    >
      {title}
    </Styled.PrimaryButton>
  )
}

/** Same navigable identity for tables that own their selection and row controls. */
export function OperationalIdentity(primary: RowIdentityProps['primary']) {
  const previewId = useId()
  return <RowIdentity primary={primary} previewId={previewId} />
}

function RowIdentity({ primary, previewId }: RowIdentityProps) {
  const { triggerProps, preview } = useHoverPreview(
    primary.navigation && primary.preview,
    previewId,
  )
  const { 'aria-describedby': description, ...events } = triggerProps
  return (
    <Styled.PrimaryLayout
      {...events}
      data-has-preview={
        Boolean(primary.preview && primary.navigation) || undefined
      }
    >
      {primary.leading ? (
        <Styled.Leading>{primary.leading}</Styled.Leading>
      ) : null}
      <Styled.PrimaryBody>
        {primary.navigation ? (
          <PrimaryNavigation
            navigation={primary.navigation}
            previewId={description}
            title={primary.title}
          />
        ) : (
          <Styled.PrimaryTitle>{primary.title}</Styled.PrimaryTitle>
        )}
        {primary.description ? (
          <Styled.PrimaryDescription>
            {primary.description}
          </Styled.PrimaryDescription>
        ) : null}
        {primary.meta ? (
          <Styled.PrimaryMeta>{primary.meta}</Styled.PrimaryMeta>
        ) : null}
      </Styled.PrimaryBody>
      {primary.navigation ? (
        <Styled.NavigationHint aria-hidden="true">›</Styled.NavigationHint>
      ) : null}
      {preview}
    </Styled.PrimaryLayout>
  )
}

// A linha mantém a semântica de tabela. O nome é o único destino de foco da
// navegação, e um clique na área livre executa o mesmo controle uma única vez.
function openRow(event: MouseEvent<HTMLTableRowElement>) {
  const { currentTarget: row, target } = event
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return
  if (!(target instanceof Element) || !row.contains(target)) return
  if (
    row.contains(
      target.closest(
        'a,button,input,textarea,select,label,summary,[contenteditable],[tabindex],[role="button"],[role="link"],[role="checkbox"],[role="switch"],[data-ui-operational-list-actions]',
      ),
    )
  )
    return
  const selection = row.ownerDocument.getSelection()
  if (selection && !selection.isCollapsed && row.contains(selection.anchorNode))
    return
  const control = row.querySelector<HTMLElement>('[data-ui-row-navigation]')
  control?.focus({ preventScroll: true })
  control?.click()
}

export function OperationalRow({
  moreActionsLabel,
  actionsHeaderId,
  density,
  hasActionsColumn,
  menuOpen,
  onMenuOpenChange,
  row,
}: RowProps) {
  const primary = row.primary
  const hasActions = Boolean(
    row.actions.primary ||
    row.actions.quick.length > 0 ||
    row.actions.overflow.length > 0,
  )

  return (
    <Styled.Row
      data-item-key={String(row.key)}
      data-ui-operational-list-row="true"
      data-navigable={primary.navigation ? 'true' : undefined}
      onClick={primary.navigation ? openRow : undefined}
    >
      <Styled.PrimaryCell
        data-ui-operational-list-primary="true"
        id={row.rowHeaderId}
        scope="row"
      >
        <RowIdentity
          primary={primary}
          previewId={`${row.rowHeaderId}-preview`}
        />
      </Styled.PrimaryCell>
      {row.cells.map(({ column, content, headerId }) => (
        <Styled.DataCell
          $align={column.align ?? 'start'}
          $importance={column.importance}
          data-align={column.align ?? 'start'}
          data-column-id={column.id}
          data-column-importance={column.importance}
          data-ui-operational-list-cell="true"
          headers={`${row.rowHeaderId} ${headerId}`}
          key={column.id}
        >
          <Styled.CompactLabel aria-hidden="true">
            {column.label}
          </Styled.CompactLabel>
          <Styled.CellValue>{content}</Styled.CellValue>
        </Styled.DataCell>
      ))}
      {hasActionsColumn ? (
        <Styled.ActionsCell
          data-has-actions={hasActions ? 'true' : 'false'}
          data-ui-operational-list-actions="true"
          headers={`${row.rowHeaderId} ${actionsHeaderId}`}
        >
          {hasActions ? (
            <OperationalRowActions
              actions={row.actions}
              moreActionsLabel={moreActionsLabel}
              density={density}
              menuOpen={menuOpen}
              onMenuOpenChange={onMenuOpenChange}
            />
          ) : null}
        </Styled.ActionsCell>
      ) : null}
    </Styled.Row>
  )
}
