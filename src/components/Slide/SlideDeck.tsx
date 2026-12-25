import { useSlideNavigation } from './useSlideNavigation'
import { SlidePageFit } from './SlidePageFit'
import * as Styled from './SlideDeck.styles'
import {
  SlideDeckBack,
  SlidePageControls,
  SlideSoundToggle,
  SlideThemeToggle,
} from './SlideDeckControls'
import type { SlideDeckPageProps, SlideDeckProps } from './SlideDeck.types'

/** Pages out of view stay mounted, so an exercise keeps what was done in it. */
function DeckPage({ current, page, paged }: SlideDeckPageProps) {
  const hidden = paged && !current
  return (
    <Styled.Page
      $paged={paged}
      data-slide-id={page.id}
      data-current={current ? 'true' : undefined}
      aria-label={page.label}
      aria-roledescription="slide"
      aria-hidden={hidden || undefined}
      inert={hidden}
    >
      {paged ? <SlidePageFit>{page.content}</SlidePageFit> : page.content}
    </Styled.Page>
  )
}

export function SlideDeck({
  pages,
  pageId,
  onPageChange,
  label,
  onBack,
  previousPageLabel = 'Voltar',
  firstPageLabel = 'Voltar à primeira página',
  navigationMode = 'pages',
  actions,
  feedbackSounds = false,
  feedbackSoundsLabel = 'Answer sounds',
  themeToggle,
  overlay,
  onKeyDown: onRootKeyDown,
  ...props
}: SlideDeckProps) {
  const { viewportRef, index, progress, goToIndex, step, onKeyDown } =
    useSlideNavigation({
      pages,
      pageId,
      onPageChange,
      navigationMode,
    })
  const paged = navigationMode === 'pages'
  const focusViewport = () => {
    viewportRef.current?.focus({ preventScroll: true })
  }
  const stepAndFocus = (direction: 1 | -1) => {
    step(direction)
    focusViewport()
  }
  return (
    <Styled.Root
      data-slide-deck="true"
      {...props}
      onKeyDown={(event) => {
        onRootKeyDown?.(event)
        onKeyDown(event)
      }}
    >
      <Styled.Navigation aria-label={label} data-slide-navigation="true">
        {onBack || (paged && pages.length > 0) ? (
          <SlideDeckBack
            atFirst={index === 0}
            onBack={onBack}
            onStepBack={() => {
              stepAndFocus(-1)
            }}
          >
            {previousPageLabel}
          </SlideDeckBack>
        ) : null}
        {actions || feedbackSounds || themeToggle ? (
          <Styled.Actions>
            {themeToggle ? <SlideThemeToggle {...themeToggle} /> : null}
            {feedbackSounds ? (
              <SlideSoundToggle label={feedbackSoundsLabel} />
            ) : null}
            {actions}
          </Styled.Actions>
        ) : null}
      </Styled.Navigation>
      {pages.length > 0 ? (
        <Styled.Progress
          aria-label={label}
          aria-valuetext={`${index + 1}/${pages.length}`}
          max={100}
          value={progress}
        />
      ) : null}
      <Styled.Viewport
        $continuous={navigationMode === 'continuous'}
        ref={viewportRef}
        tabIndex={0}
        role="region"
        aria-label={label}
        data-slide-viewport="true"
      >
        {pages.map((page, pageIndex) => (
          <DeckPage
            key={page.id}
            current={pageIndex === index}
            page={page}
            paged={paged}
          />
        ))}
      </Styled.Viewport>
      {pages.length > 0 ? (
        <SlidePageControls
          count={pages.length}
          firstPageLabel={firstPageLabel}
          index={index}
          onGoToIndex={(nextIndex) => {
            goToIndex(nextIndex, { alignEnd: nextIndex > 0 })
            focusViewport()
          }}
          onStep={stepAndFocus}
          paged={paged}
        />
      ) : null}
      {overlay}
    </Styled.Root>
  )
}
