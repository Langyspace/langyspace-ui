import { Avatar } from '../Avatar/Avatar'
import { IconButton } from '../IconButton/IconButton'
import {
  getDialogueSpeaker,
  getDialogueSupportLevel,
  hasDialogueSupport,
} from './DialogueLine.logic'
import { DialogueMessage } from './DialogueMessage'
import * as Styled from './LearningDialogue.styles'
import { VocabularyControls } from './VocabularyControls'
import type {
  DialogueLineAudioProps,
  DialogueLineGuidanceProps,
  DialogueLinePartProps,
  DialogueLineProps,
} from './DialogueLine.types'

function DialogueAvatar({ line, options }: DialogueLinePartProps) {
  const speaker = getDialogueSpeaker(line, options.learner)
  const label =
    options.speakerLabels === 'visible'
      ? { name: speaker.name }
      : { role: 'img', 'aria-label': speaker.name }
  return (
    <Avatar
      size={options.density === 'compact' ? 'sm' : 'md'}
      imageUrl={speaker.avatarUrl}
      onImageError={
        line.participant === 'learner' ? options.onLearnerImageError : undefined
      }
      initials={speaker.initials}
      namePosition="below"
      aria-hidden={false}
      {...label}
    />
  )
}

function LineGuidance({
  guidance,
  hasAudio,
  level,
  line,
}: DialogueLineGuidanceProps) {
  const context = line.guidanceLabel ?? line.speaker
  return (
    <Styled.LineControls
      $afterAudio={hasAudio}
      role="group"
      aria-label={`Support: ${context}`}
    >
      <VocabularyControls
        density="compact"
        showInitial={level === 'hint'}
        showAll={level === 'full'}
        onToggleInitial={() => {
          guidance.onChange(level === 'hint' ? 'cue' : 'hint', line.id)
        }}
        onToggleAll={() => {
          guidance.onChange(level === 'full' ? 'cue' : 'full', line.id)
        }}
        labels={{
          hint: `${level === 'hint' ? 'Hide' : 'Show'} tip: ${context}`,
          showAll: `Show model: ${context}`,
          hideAll: `Hide model: ${context}`,
        }}
      />
    </Styled.LineControls>
  )
}

function LineAudio({ label, onPlay, playing }: DialogueLineAudioProps) {
  return (
    <IconButton
      size="sm"
      variant="subtle"
      aria-label={label}
      aria-pressed={playing}
      onClick={onPlay}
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
        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
        <path d="M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728" />
      </svg>
    </IconButton>
  )
}

/** The bubble of a line, with its translation, support and audio. */
function LineSpeech({
  line,
  options,
  position,
  translationId,
}: Omit<DialogueLineProps, 'nextLine'>) {
  const { onPlay } = options
  const playing = options.playingId === line.id
  const translated = options.translatedIds?.includes(line.id) ?? false
  const hasAudio = Boolean(onPlay && line.audioLabel)
  const level = getDialogueSupportLevel(line.id, options)
  const lineGuidance =
    options.guidance?.placement === 'line' && hasDialogueSupport(line)
      ? options.guidance
      : undefined
  return (
    <Styled.Speech
      aria-current={playing ? 'true' : undefined}
      $fill={options.bubbleWidth === 'fill'}
      $compact={options.density === 'compact'}
      $inlineGuidance={Boolean(lineGuidance)}
      $playing={playing}
      $side={line.side}
      $completed={options.completedIds?.includes(line.id) ?? false}
      $hasAudio={hasAudio}
    >
      <Styled.Message>
        <DialogueMessage
          level={level}
          line={line}
          options={options}
          position={position}
          speaker={getDialogueSpeaker(line, options.learner).name}
          translationId={translationId}
        />
      </Styled.Message>
      {line.translation && (options.onTranslate || translated) ? (
        <Styled.Translation
          id={translationId}
          data-progressive-support=""
          hidden={!translated}
        >
          {line.translation}
        </Styled.Translation>
      ) : null}
      {lineGuidance ? (
        <LineGuidance
          guidance={lineGuidance}
          hasAudio={hasAudio}
          level={level}
          line={line}
        />
      ) : null}
      {onPlay && line.audioLabel ? (
        <LineAudio
          label={line.audioLabel}
          playing={playing}
          onPlay={() => {
            onPlay(line.id)
          }}
        />
      ) : null}
    </Styled.Speech>
  )
}

export function DialogueLine({
  line,
  nextLine,
  options,
  position,
  translationId,
}: DialogueLineProps) {
  const startsExchange = position > 1 && position % 2 === 1
  return (
    <Styled.DialogueLine
      $side={line.side}
      $fill={options.bubbleWidth === 'fill'}
      $turn={options.turnGrid ? position : undefined}
      $continuesOnOtherSide={nextLine != null && nextLine.side !== line.side}
      $exchangeStart={options.presentation === 'paired' && startsExchange}
    >
      <DialogueAvatar line={line} options={options} />
      <LineSpeech
        line={line}
        options={options}
        position={position}
        translationId={translationId}
      />
    </Styled.DialogueLine>
  )
}
