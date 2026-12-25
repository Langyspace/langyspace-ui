import { useId, useRef } from 'react'
import { Avatar } from '../Avatar/Avatar'
import { Button } from '../Button/Button'
import { playFeedbackSound } from '../../internal/feedbackSounds'
import { useTranscript } from './useTranscript'
import { useVoiceMessageAudio } from './useVoiceMessageAudio'
import { formatTime, getPlaybackStatus } from './VoiceMessage.logic'
import * as Styled from './VoiceMessageExercise.styles'
import type {
  RecordingPlayerProps,
  RecordingProps,
  RecordingTranscriptProps,
} from './VoiceMessageRecording.types'

const wave = [
  { id: 'a', height: 10 },
  { id: 'b', height: 26 },
  { id: 'c', height: 12 },
  { id: 'd', height: 27 },
  { id: 'e', height: 12 },
  { id: 'f', height: 22 },
  { id: 'g', height: 15 },
  { id: 'h', height: 14 },
  { id: 'i', height: 21 },
  { id: 'j', height: 9 },
  { id: 'k', height: 27 },
  { id: 'l', height: 9 },
  { id: 'm', height: 27 },
  { id: 'n', height: 8 },
  { id: 'o', height: 23 },
  { id: 'p', height: 9 },
  { id: 'q', height: 18 },
  { id: 'r', height: 18 },
  { id: 's', height: 16 },
  { id: 't', height: 24 },
  { id: 'u', height: 17 },
  { id: 'v', height: 25 },
  { id: 'w', height: 15 },
  { id: 'x', height: 22 },
]

function PlayButton({
  active,
  audio,
  id,
  labels,
  media,
  playRef,
  transcriptVisible,
}: Omit<RecordingPlayerProps, 'contact' | 'duration'>) {
  const status = getPlaybackStatus(media.status, active)
  const loading = status === 'loading'
  const playing = loading || status === 'playing'
  const startLabel = status === 'ended' ? labels.replay : labels.play
  const playLabel = playing ? labels.pause : startLabel
  return (
    <Styled.Play
      ref={playRef}
      aria-label={playLabel}
      aria-busy={loading || undefined}
      title={loading ? labels.loading : playLabel}
      aria-controls={`${id}-transcript`}
      aria-describedby={transcriptVisible ? undefined : `${id}-transcript-hint`}
      disabled={!audio.src || !active}
      onClick={() => {
        media.toggle()
      }}
    >
      <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d={playing ? 'M6 4h4v16H6zm8 0h4v16h-4z' : 'M7 4v16l13-8z'} />
      </svg>
    </Styled.Play>
  )
}

function RecordingPlayer({
  contact,
  duration,
  ...playback
}: RecordingPlayerProps) {
  const { active, audio, labels, media } = playback
  const progress = duration > 0 ? Math.min(1, media.elapsed / duration) : 0
  return (
    <Styled.Player>
      <PlayButton {...playback} />
      <Styled.Wave aria-hidden="true">
        {wave.map(({ id, height }, index) => (
          <Styled.Bar
            key={id}
            $height={height}
            $played={progress > index / wave.length}
          />
        ))}
      </Styled.Wave>
      <Styled.Speed
        aria-label={`${labels.speed}: ${media.speed}x`}
        disabled={!audio.src || !active}
        onClick={media.changeSpeed}
      >
        {media.speed}x
      </Styled.Speed>
      <Avatar
        imageUrl={contact.avatarUrl}
        initials={contact.name.slice(0, 2)}
        size="xs"
      />
    </Styled.Player>
  )
}

function InteractiveTranscript({
  active,
  audio,
  id,
  labels,
  transcript: { toggle, visible },
}: RecordingTranscriptProps) {
  return (
    <>
      <Styled.TranscriptToggle
        aria-label={visible ? labels.hideTranscript : labels.showTranscript}
        aria-expanded={visible}
        aria-pressed={visible}
        aria-controls={`${id}-transcript`}
        aria-describedby={visible ? `${id}-transcript-text` : undefined}
        disabled={!active}
        onClick={() => {
          toggle()
          playFeedbackSound('hint')
        }}
      >
        {visible ? (
          <span id={`${id}-transcript-text`}>{audio.transcript}</span>
        ) : (
          labels.transcript
        )}
      </Styled.TranscriptToggle>
      {!visible ? (
        <span hidden id={`${id}-transcript-hint`}>
          {labels.transcriptHidden}
        </span>
      ) : null}
    </>
  )
}

function RecordingTranscript(props: RecordingTranscriptProps) {
  const {
    audio,
    id,
    labels,
    transcript: { canToggle, visible },
  } = props
  const text = visible ? (
    <p>{audio.transcript}</p>
  ) : (
    <Styled.Hint id={`${id}-transcript-hint`}>
      {labels.transcriptHidden}
    </Styled.Hint>
  )
  return (
    <Styled.Transcript
      $visible={canToggle || visible}
      data-transcript-interactive={canToggle || undefined}
      id={`${id}-transcript`}
      aria-live="polite"
      role="region"
      aria-label={labels.transcriptRegion ?? labels.transcript}
    >
      {canToggle ? <InteractiveTranscript {...props} /> : text}
    </Styled.Transcript>
  )
}

/** One native recording bubble reused by single- and multi-message conversations. */
export function VoiceMessageRecording({
  audio,
  contact,
  active,
  media,
  labels,
  transcriptReveal,
  transcriptToggle,
  followUpStarted,
  id,
  onPlaybackStart,
}: RecordingProps) {
  const playRef = useRef<HTMLButtonElement>(null)
  const transcript = useTranscript({
    followUpStarted,
    playCount: media.playCount,
    transcriptReveal,
    transcriptToggle,
  })
  const duration = media.duration || audio.duration || 0
  const shared = { active, audio, id, labels }

  return (
    <Styled.VoiceBubble
      data-audio-id={audio.id}
      data-playback={getPlaybackStatus(media.status, active)}
      data-listens={media.playCount}
    >
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- The named transcript region below unlocks after the configured listening pass for this exercise. */}
      <audio
        ref={media.audioRef}
        src={audio.src}
        preload={active ? 'auto' : 'none'}
        {...media.events}
        onPlay={(event) => onPlaybackStart?.(event.currentTarget)}
      />
      <RecordingPlayer
        {...shared}
        contact={contact}
        duration={duration}
        media={media}
        playRef={playRef}
        transcriptVisible={transcript.visible}
      />
      <Styled.Meta>
        <span>
          {formatTime(media.elapsed)} / {formatTime(duration)}
        </span>
        <time>{audio.timestamp}</time>
      </Styled.Meta>
      <RecordingTranscript {...shared} transcript={transcript} />
      {!audio.src ? <Styled.Hint>{labels.audioUnavailable}</Styled.Hint> : null}
      {media.status === 'error' ? (
        <Styled.Error role="alert">
          {labels.audioError}
          <Button
            disabled={!active}
            variant="text-danger"
            onClick={() => {
              media.toggle()
              playRef.current?.focus({ preventScroll: true })
            }}
          >
            {labels.retry}
          </Button>
        </Styled.Error>
      ) : null}
    </Styled.VoiceBubble>
  )
}

export function AdditionalVoiceMessage({
  audio,
  contact,
  active,
  labels,
  transcriptReveal,
  transcriptToggle,
  onPlaybackStart,
}: Pick<
  RecordingProps,
  | 'audio'
  | 'contact'
  | 'active'
  | 'labels'
  | 'transcriptReveal'
  | 'transcriptToggle'
  | 'onPlaybackStart'
>) {
  const id = useId()
  const media = useVoiceMessageAudio(active)
  return (
    <VoiceMessageRecording
      audio={audio}
      contact={contact}
      active={active}
      media={media}
      labels={labels}
      transcriptReveal={transcriptReveal}
      transcriptToggle={transcriptToggle}
      followUpStarted={media.playCount >= 2}
      id={id}
      onPlaybackStart={onPlaybackStart}
    />
  )
}
