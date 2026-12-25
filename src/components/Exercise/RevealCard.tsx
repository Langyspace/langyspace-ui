import { useId } from 'react'
import type { MouseEvent } from 'react'
import { playFeedbackSound } from '../../internal/feedbackSounds'
import * as Styled from './RevealCard.styles'
import type {
  GuidanceAnswersProps,
  InlineGuidanceProps,
  RevealAnswerProps,
  RevealCardProps,
  RevealGuidance,
  RevealPromptProps,
} from './RevealCard.types'

/** The consumer's own handler comes first and may cancel what the card would do. */
const createClickHandler =
  (onClick: RevealCardProps['onClick'], reveal: () => void) =>
  (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) reveal()
  }

function getNextGuidance({ labels, level }: RevealGuidance) {
  if (level === 'cue')
    return { next: 'hint', label: labels?.hint ?? 'Hint' } as const
  return level === 'hint'
    ? ({ next: 'full', label: labels?.answer ?? 'Answer' } as const)
    : ({ next: 'cue', label: labels?.hide ?? 'Hide' } as const)
}

/** A hidden answer keeps its place, so the page does not move when it opens. */
function RevealAnswer({
  answerMinLines,
  children,
  id,
  visible,
}: RevealAnswerProps) {
  return (
    <Styled.PromptAnswer
      id={id}
      $revealed={visible}
      $minLines={answerMinLines}
      aria-hidden={!visible}
      inert={!visible}
    >
      {children}
    </Styled.PromptAnswer>
  )
}

function GuidanceAnswers({
  answer,
  answerMinLines,
  guidance,
  hintId,
}: GuidanceAnswersProps) {
  return (
    <>
      <RevealAnswer
        id={hintId}
        answerMinLines={answerMinLines}
        visible={guidance.level === 'hint'}
      >
        {guidance.hint}
      </RevealAnswer>
      <RevealAnswer
        answerMinLines={answerMinLines}
        visible={guidance.level === 'full'}
      >
        {answer}
      </RevealAnswer>
    </>
  )
}

/** One button below the question walks through hint, answer and hide. */
function InlineGuidance({
  answer,
  answerId,
  answerMinLines,
  children,
  guidance,
  onClick,
  type,
  ...props
}: InlineGuidanceProps) {
  const { label, next } = getNextGuidance(guidance)
  return (
    <Styled.PromptPanel>
      <Styled.GuidedQuestion id={`${answerId}-question`}>
        {children}
      </Styled.GuidedQuestion>
      <Styled.GuidanceButton
        {...props}
        type={type}
        aria-label={label}
        aria-describedby={`${answerId}-question`}
        aria-controls={answerId}
        aria-expanded={guidance.level !== 'cue'}
        onClick={createClickHandler(onClick, () => {
          guidance.onChange(next)
          playFeedbackSound(next === 'hint' ? 'hint' : 'question')
        })}
      >
        {label}
      </Styled.GuidanceButton>
      <Styled.GuidanceContent id={answerId} aria-live="polite">
        <GuidanceAnswers
          answer={answer}
          answerMinLines={answerMinLines}
          guidance={guidance}
        />
      </Styled.GuidanceContent>
    </Styled.PromptPanel>
  )
}

/** The question itself is the button, with its answer below. */
function RevealPrompt({
  answer,
  answerId,
  answerMinLines,
  children,
  guidance,
  marker,
  onClick,
  revealed,
  type,
  ...props
}: RevealPromptProps) {
  const supportId = props['aria-controls'] ?? answerId
  const opened = guidance ? guidance.level !== 'cue' : revealed
  const plainMarker = typeof marker === 'string' || typeof marker === 'number'
  return (
    <Styled.PromptPanel>
      <Styled.PromptTrigger
        {...props}
        onClick={createClickHandler(onClick, () => {
          guidance?.onChange(guidance.level === 'full' ? 'cue' : 'full')
          playFeedbackSound('question')
        })}
        type={type}
        aria-expanded={props['aria-expanded'] ?? opened}
        aria-controls={supportId}
      >
        {plainMarker ? <Styled.Marker>{marker}</Styled.Marker> : marker}
        <span>{children}</span>
      </Styled.PromptTrigger>
      {guidance ? (
        <Styled.GuidanceContent
          id={supportId}
          aria-live="polite"
          data-question-support=""
        >
          <GuidanceAnswers
            answer={answer}
            answerMinLines={answerMinLines}
            guidance={guidance}
            hintId={`${supportId}-hint`}
          />
        </Styled.GuidanceContent>
      ) : (
        <RevealAnswer
          id={supportId}
          answerMinLines={answerMinLines}
          visible={revealed}
        >
          {answer}
        </RevealAnswer>
      )}
    </Styled.PromptPanel>
  )
}

export function RevealCard({
  type = 'button',
  presentation = 'card',
  answerMinLines = 1,
  guidance,
  guidanceControl = 'inline',
  marker,
  revealed,
  ...props
}: RevealCardProps) {
  const answerId = useId()
  const shared = { ...props, answerId, answerMinLines, type }
  if (guidance && guidanceControl === 'inline')
    return <InlineGuidance {...shared} guidance={guidance} />
  if (presentation === 'prompt')
    return (
      <RevealPrompt
        {...shared}
        guidance={guidance}
        marker={marker}
        revealed={revealed}
      />
    )
  const { answer, children, onClick, ...button } = props
  return (
    <Styled.Reveal
      {...button}
      onClick={createClickHandler(onClick, () => {
        playFeedbackSound('question')
      })}
      type={type}
      aria-expanded={revealed}
    >
      {marker ? <Styled.Marker>{marker}</Styled.Marker> : null}
      <strong>{children}</strong>
      <span aria-hidden="true">→</span>
      <Styled.Answer>{revealed ? answer : '?'}</Styled.Answer>
    </Styled.Reveal>
  )
}
