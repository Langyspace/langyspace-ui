import { playFeedbackSound } from '../../internal/feedbackSounds'
import * as Styled from './VoiceMessageExercise.styles'
import type {
  AudioChoiceProps,
  AudioQuestionProps,
  ReceivedMessagesProps,
  VideoMessageProps,
} from './VoiceMessageExercise.types'

function VideoMessage({ active, onVideoOpen, video }: VideoMessageProps) {
  return (
    <Styled.VideoPreview
      aria-label={video.title}
      disabled={!active}
      onClick={() => {
        onVideoOpen()
        video.onOpen()
      }}
    >
      <Styled.VideoThumbnail>
        {video.imageUrl ? (
          <img src={video.imageUrl} alt="" loading="lazy" />
        ) : null}
        <Styled.VideoPreviewIcon aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </Styled.VideoPreviewIcon>
      </Styled.VideoThumbnail>
      <Styled.VideoCaption>
        <strong>{video.title}</strong>
        {video.sourceLabel ? <span>{video.sourceLabel}</span> : null}
        {video.timestamp ? <Styled.Time>{video.timestamp}</Styled.Time> : null}
      </Styled.VideoCaption>
    </Styled.VideoPreview>
  )
}

/** What came in the conversation before its voice message. */
export function ReceivedMessages({
  active,
  attachment,
  greeting,
  onVideoOpen,
  videoAttachment,
}: ReceivedMessagesProps) {
  return (
    <>
      {greeting ? (
        <Styled.Bubble>
          {greeting.text}
          <Styled.Time>{greeting.timestamp}</Styled.Time>
        </Styled.Bubble>
      ) : null}
      {attachment ? (
        <Styled.PhotoBubble>
          <img src={attachment.src} alt={attachment.alt} />
          {attachment.timestamp ? (
            <Styled.Time>{attachment.timestamp}</Styled.Time>
          ) : null}
        </Styled.PhotoBubble>
      ) : null}
      {videoAttachment ? (
        <VideoMessage
          active={active}
          video={videoAttachment}
          onVideoOpen={onVideoOpen}
        />
      ) : null}
    </>
  )
}

const feedbackMarks = { correct: ' ✓', incorrect: ' ×' }

function AudioChoice({
  choice,
  disabled,
  labels,
  onChoose,
  pressed,
}: AudioChoiceProps) {
  const { feedback, label } = choice
  return (
    <Styled.Choice
      disabled={disabled}
      $feedback={feedback}
      aria-pressed={pressed}
      aria-label={feedback ? `${label} — ${labels[feedback]}` : undefined}
      onClick={() => {
        onChoose()
        playFeedbackSound(choice.feedbackOutcome ?? 'question')
      }}
    >
      {label}
      {feedback ? feedbackMarks[feedback] : ''}
    </Styled.Choice>
  )
}

export function AudioQuestion({
  labels,
  onAnswer,
  position,
  promptId,
  question,
}: AudioQuestionProps) {
  return (
    <Styled.Question aria-labelledby={promptId} disabled={question.disabled}>
      <Styled.QuestionText id={promptId}>
        {position}. {question.prompt}
      </Styled.QuestionText>
      <Styled.Choices>
        {question.choices.map((choice) => (
          <AudioChoice
            key={choice.id}
            choice={choice}
            disabled={question.disabled}
            labels={labels}
            pressed={question.value === choice.id}
            onChoose={() => {
              onAnswer(question.id, choice.id)
            }}
          />
        ))}
      </Styled.Choices>
      {question.feedback ? (
        <p data-answer-feedback="true" role="status">
          {question.feedback}
        </p>
      ) : null}
    </Styled.Question>
  )
}
