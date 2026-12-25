import { IconButton } from '../IconButton/IconButton'
import { playFeedbackSound } from '../../internal/feedbackSounds'
import * as Common from './Material.shared.styles'
import * as Styled from './SceneExplorer.styles'
import type { SceneCalloutProps, ScenePanelLayout } from './SceneExplorer.types'

function CalloutActions({
  onClose,
  onPlayHotspot,
  playingId,
  selected,
  text,
}: Pick<
  SceneCalloutProps,
  'onClose' | 'onPlayHotspot' | 'playingId' | 'selected' | 'text'
>) {
  return (
    <Styled.CalloutActions>
      {selected.actions}
      {onPlayHotspot ? (
        <IconButton
          variant="brand"
          size="md"
          aria-label={`${text.play}: ${selected.label}`}
          aria-busy={playingId === selected.id || undefined}
          onClick={() => {
            onPlayHotspot(selected.id)
          }}
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M11 5 6 9H3v6h3l5 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" />
          </svg>
        </IconButton>
      ) : null}
      {onClose ? (
        <IconButton
          variant="subtle"
          size="sm"
          aria-label={`Close: ${selected.label}`}
          onClick={onClose}
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </IconButton>
      ) : null}
    </Styled.CalloutActions>
  )
}

/** The question of an explored item, with an answer to compare with. */
function CalloutPractice({
  answerVisible,
  onAnswerToggle,
  selected,
  text,
}: Pick<
  SceneCalloutProps,
  'answerVisible' | 'onAnswerToggle' | 'selected' | 'text'
>) {
  return (
    <>
      {selected.prompt}
      <Common.Action
        type="button"
        variant="secondary"
        aria-expanded={answerVisible}
        onClick={() => {
          onAnswerToggle?.()
          playFeedbackSound('question')
        }}
      >
        {answerVisible ? text.hide : text.show}
      </Common.Action>
      {answerVisible ? selected.answer : null}
    </>
  )
}

const waitingLayout: ScenePanelLayout = {
  left: 8,
  top: 8,
  placement: 'above',
  arrow: 24,
  gutter: 0,
}

/** The balloon of the selected item. */
export function SceneCallout({
  anchoredVocabulary,
  answerVisible,
  area,
  calloutRef,
  explore,
  id,
  imageBounds,
  layout = waitingLayout,
  onAnswerToggle,
  onClose,
  onPlayHotspot,
  playingId,
  selected,
  text,
}: SceneCalloutProps) {
  return (
    <Styled.Callout
      ref={calloutRef}
      id={id}
      role="region"
      aria-label={selected.label}
      aria-live="polite"
      data-scene-callout={selected.id}
      data-scene-vocabulary={anchoredVocabulary || undefined}
      $left={layout.left}
      $top={layout.top}
      $placement={layout.placement}
      $arrow={layout.arrow}
      $imageWidth={imageBounds?.width}
      $imageHeight={imageBounds?.height}
      $area={area}
      $bottom={layout.bottom}
    >
      <Styled.CalloutHeading>
        <Styled.CalloutTitle>
          <Common.Heading>{selected.label}</Common.Heading>
          {selected.summary ? (
            <Styled.CalloutSummary>{selected.summary}</Styled.CalloutSummary>
          ) : null}
        </Styled.CalloutTitle>
        <CalloutActions
          onClose={onClose}
          onPlayHotspot={onPlayHotspot}
          playingId={playingId}
          selected={selected}
          text={text}
        />
      </Styled.CalloutHeading>
      {selected.example ? (
        <Styled.CalloutExample>{selected.example}</Styled.CalloutExample>
      ) : null}
      {explore && selected.answer && onAnswerToggle ? (
        <CalloutPractice
          answerVisible={answerVisible}
          onAnswerToggle={onAnswerToggle}
          selected={selected}
          text={text}
        />
      ) : null}
    </Styled.Callout>
  )
}
