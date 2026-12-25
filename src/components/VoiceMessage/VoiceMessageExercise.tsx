import { useId, useRef, useState } from 'react'
import { CompactQuestionView } from '../Slide/CompactQuestionView'
import { useQuestionView } from '../Slide/useQuestionView'
import { Avatar } from '../Avatar/Avatar'
import { MessagePhoneFrame } from '../Device/MessagePhoneFrame'
import { Button } from '../Button/Button'
import { useVoiceMessageAudio } from './useVoiceMessageAudio'
import {
  VoiceMessageRecording,
  AdditionalVoiceMessage,
} from './VoiceMessageRecording'
import { VoiceMessageReply } from './VoiceMessageReply'
import * as Styled from './VoiceMessageExercise.styles'
import type { VoiceMessageExerciseProps } from './VoiceMessageExercise.types'
import { AudioQuestion, ReceivedMessages } from './VoiceMessageParts'
import {
  getPlaybackStatus,
  getTrackLabels,
  getVoiceMessageLabels,
} from './VoiceMessage.logic'
import { QuestionsTitle } from '../Slide/questionPanels'

const noAdditionalAudios: NonNullable<
  VoiceMessageExerciseProps['additionalAudios']
> = []

function VoiceMessageContent({
  contact,
  greeting,
  attachment,
  videoAttachment,
  audio,
  additionalAudios = noAdditionalAudios,
  questions,
  questionHeading,
  onAnswer,
  active = true,
  layout = 'fluid',
  columnAlignment,
  footer,
  replyAction,
  replayActionLabel,
  transcriptReveal = 'third-listen',
  transcriptToggle = transcriptReveal === 'third-listen',
  labels: overrides,
  ...props
}: VoiceMessageExerciseProps) {
  const [followUpStarted, setFollowUpStarted] = useState(false)
  const panels = useQuestionView(active)
  const switchesPanels =
    layout !== 'side-by-side' && Boolean(questions.length || footer)
  const id = useId()
  const conversationRef = useRef<HTMLDivElement>(null)
  const media = useVoiceMessageAudio(active)
  const labels = getVoiceMessageLabels(transcriptReveal, overrides)
  const awaitsReplay = {
    'third-listen': false,
    'second-listen': media.playCount < 2,
    'manual-after-replay': !followUpStarted,
  }[transcriptReveal]
  const trackCount = additionalAudios.length + 1
  const pauseSiblings = (current?: HTMLAudioElement) => {
    conversationRef.current?.querySelectorAll('audio').forEach((element) => {
      if (element !== current) element.pause()
    })
  }

  return (
    <Styled.Root
      {...props}
      data-playback={getPlaybackStatus(media.status, active)}
      data-listens={media.playCount}
    >
      <Styled.Layout
        data-question-view={switchesPanels ? panels.view : undefined}
        $layout={layout}
        $alignment={columnAlignment}
      >
        {switchesPanels && (
          <CompactQuestionView {...panels} reference="Audio" />
        )}
        <MessagePhoneFrame
          data-reference-panel=""
          aria-label={undefined}
          contact={
            <Avatar
              imageUrl={contact.avatarUrl}
              initials={contact.name.slice(0, 2)}
              name={contact.name}
              namePosition="beside"
              textTone="inherit"
              description={contact.status}
              size="sm"
            />
          }
          conversationProps={{
            ref: conversationRef,
            tabIndex: 0,
            role: 'region',
            'aria-label': `${labels.conversation}: ${contact.name}`,
          }}
          composerAction={
            replyAction ? (
              <VoiceMessageReply {...replyAction} active={active} />
            ) : undefined
          }
        >
          <ReceivedMessages
            active={active}
            attachment={attachment}
            greeting={greeting}
            videoAttachment={videoAttachment}
            onVideoOpen={pauseSiblings}
          />
          <VoiceMessageRecording
            audio={audio}
            contact={contact}
            active={active}
            media={media}
            labels={getTrackLabels(labels, 1, trackCount)}
            transcriptReveal={transcriptReveal}
            transcriptToggle={transcriptToggle}
            followUpStarted={followUpStarted}
            id={id}
            onPlaybackStart={pauseSiblings}
          />
          {additionalAudios.map((recording, index) => (
            <AdditionalVoiceMessage
              key={`${recording.id}:${recording.src ?? ''}`}
              audio={recording}
              contact={contact}
              active={active}
              labels={getTrackLabels(labels, index + 2, trackCount)}
              transcriptReveal={transcriptReveal}
              transcriptToggle={transcriptToggle}
              onPlaybackStart={pauseSiblings}
            />
          ))}
        </MessagePhoneFrame>
        <Styled.Side
          data-question-panel=""
          $stretch={columnAlignment === 'stretch'}
          role="group"
          aria-label={labels.questions}
        >
          {questionHeading ?? (
            <QuestionsTitle>{labels.questions}</QuestionsTitle>
          )}
          {questions.map((question, index) => (
            <AudioQuestion
              key={question.id}
              labels={labels}
              onAnswer={onAnswer}
              promptId={`${id}-question-${index}`}
              position={index + 1}
              question={question}
            />
          ))}
          {replayActionLabel && awaitsReplay ? (
            <Button
              variant="secondary"
              disabled={!active || media.status !== 'ended'}
              onClick={() => {
                setFollowUpStarted(true)
                media.toggle()
              }}
            >
              {replayActionLabel}
            </Button>
          ) : null}
          {footer}
        </Styled.Side>
      </Styled.Layout>
    </Styled.Root>
  )
}

export function VoiceMessageExercise(props: VoiceMessageExerciseProps) {
  return (
    <VoiceMessageContent
      key={`${props.audio.id}:${props.audio.src ?? ''}`}
      {...props}
    />
  )
}
