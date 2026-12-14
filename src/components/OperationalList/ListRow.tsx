import { type MouseEvent, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { OperationalRowActions } from './RowActions'
import * as Styled from './OperationalList.styles'
import type {
  PreviewPosition,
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
  const anchorRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [pending, setPending] = useState(false)
  const [position, setPosition] = useState<PreviewPosition | null>(null)
  const enabled = Boolean(primary.preview && primary.navigation)
  const show = () => {
    clearTimeout(timerRef.current)
    setPending(false)
    const rect = anchorRef.current?.getBoundingClientRect()
    if (!rect) return
    const above = rect.top > window.innerHeight - rect.bottom
    setPosition({
      left: rect.left,
      edge: above ? window.innerHeight - rect.top : rect.bottom,
      above,
    })
  }
  const hide = () => {
    setPending(false)
    clearTimeout(timerRef.current)
    setPosition(null)
  }
  useEffect(
    () => () => {
      clearTimeout(timerRef.current)
    },
    [],
  )
  useEffect(() => {
    if (!position && !pending) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hide()
    }
    window.addEventListener('keydown', dismiss)
    window.addEventListener('resize', hide)
    window.addEventListener('scroll', hide, true)
    return () => {
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('resize', hide)
      window.removeEventListener('scroll', hide, true)
    }
  }, [position, pending])
  return (
    <Styled.PrimaryLayout
      ref={anchorRef}
      data-has-preview={enabled || undefined}
      onPointerEnter={
        enabled
          ? (event) => {
              if (event.pointerType === 'mouse') {
                clearTimeout(timerRef.current)
                setPending(true)
                timerRef.current = setTimeout(show, 260)
              }
            }
          : undefined
      }
      onPointerLeave={
        enabled
          ? () => {
              if (!anchorRef.current?.matches(':has(:focus-visible)')) hide()
            }
          : undefined
      }
      onFocus={
        enabled
          ? (event) => {
              if (event.target.matches(':focus-visible')) show()
            }
          : undefined
      }
      onBlur={enabled ? hide : undefined}
      onPointerDown={enabled ? hide : undefined}
    >
      {primary.leading ? (
        <Styled.Leading>{primary.leading}</Styled.Leading>
      ) : null}
      <Styled.PrimaryBody>
        {primary.navigation ? (
          <PrimaryNavigation
            navigation={primary.navigation}
            previewId={position ? previewId : undefined}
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
      {position
        ? createPortal(
            <Styled.Preview id={previewId} role="tooltip" $position={position}>
              {primary.preview}
            </Styled.Preview>,
            document.body,
          )
        : null}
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
