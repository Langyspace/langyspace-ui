import { MeetingFrame } from '../Device/MeetingFrame'
import { AudioSequenceControls } from './AudioSequenceControls'
import { SimulationDeviceBar } from './SimulationDeviceBar'
import * as Styled from './InterviewSimulation.styles'
import type { InterviewSimulationProps } from './InterviewSimulation.types'
export function InterviewSimulation({
  title,
  interviewer,
  learnerName,
  learnerAvatarUrl,
  presentation = 'interview',
  imageFit = 'cover',
  participants,
  activeParticipantId,
  sharedContent,
  sharedContentLabel,
  playback,
  supportAction,
  caption,
  learnerCaption,
  captionsEnabled = true,
  onCaptionsChange,
  microphoneEnabled = false,
  onMicrophoneChange,
  cameraEnabled = false,
  onCameraChange,
  handRaised = false,
  onHandChange,
  turnIndex,
  turnCount,
  onNext,
  onPrevious,
  onReplay,
  onEnd,
  ended = false,
  playing = false,
  loading = false,
  status,
  labels,
  children,
  ...props
}: InterviewSimulationProps) {
  const text = {
    play: 'Play current part',
    pause: 'Pause current part',
    resume: 'Resume current part',
    interview: 'Interview',
    ended: 'Call ended',
    microphone: 'Microfone',
    camera: 'Câmera',
    captions: 'Legenda',
    hand: 'Levantar a mão',
    end: 'Sair da chamada',
    previous: 'Áudio anterior',
    next: 'Tocar o próximo áudio',
    replay: 'Tocar de novo',
    progress: 'Áudios da entrevista',
    ...labels,
  }
  const audioControls = (
    <AudioSequenceControls
      index={turnIndex}
      count={turnCount}
      onNext={onNext}
      onPrevious={onPrevious}
      onReplay={onReplay}
      disabled={ended}
      loading={loading}
      status={status}
      supportAction={supportAction}
      density={presentation === 'guided-call' ? 'compact' : 'regular'}
      playback={playback}
      labels={text}
    />
  )
  if (presentation === 'guided-call')
    return (
      <Styled.Root as="section" {...props}>
        <MeetingFrame
          aria-label={typeof title === 'string' ? title : 'Team meeting'}
          main={{ name: interviewer.name, imageUrl: interviewer.imageUrl }}
          inset={{
            id: 'learner',
            name: learnerName,
            imageUrl: learnerAvatarUrl,
          }}
          insetPresentation={learnerAvatarUrl ? 'video' : 'avatar'}
          layout={participants?.length ? 'grid' : 'spotlight'}
          participants={participants}
          activeParticipantId={activeParticipantId}
          sharedContent={sharedContent}
          sharedContentLabel={sharedContentLabel}
          stageTone="sky"
          imageFit={imageFit}
          caption={captionsEnabled ? caption : undefined}
          learnerCaption={learnerCaption}
        />
        {children}
        {audioControls}
      </Styled.Root>
    )
  return (
    <Styled.Root as="section" {...props}>
      <Styled.Meet>
        <Styled.Top>
          <span>{title}</span>
          <span role="status">
            {ended ? text.ended : text.interview}
            {playing ? ' · ▶' : ''}
          </span>
        </Styled.Top>
        <Styled.Main>
          <img src={interviewer.imageUrl} alt={interviewer.name} />
          <Styled.Name>{interviewer.name}</Styled.Name>
          {captionsEnabled && caption ? (
            <Styled.Caption aria-live="polite">
              <small>{interviewer.name}</small>
              {caption}
            </Styled.Caption>
          ) : null}
          <Styled.Self>
            <>
              {learnerAvatarUrl ? (
                <img src={learnerAvatarUrl} alt="" />
              ) : (
                <b aria-hidden="true">
                  {learnerName.slice(0, 1).toUpperCase()}
                </b>
              )}
            </>
            <span>{learnerName}</span>
          </Styled.Self>
        </Styled.Main>
        <SimulationDeviceBar
          cameraEnabled={cameraEnabled}
          captionsEnabled={captionsEnabled}
          ended={ended}
          handRaised={handRaised}
          labels={text}
          microphoneEnabled={microphoneEnabled}
          onCameraChange={onCameraChange}
          onCaptionsChange={onCaptionsChange}
          onEnd={onEnd}
          onHandChange={onHandChange}
          onMicrophoneChange={onMicrophoneChange}
        />
      </Styled.Meet>
      {audioControls}
      {children}
    </Styled.Root>
  )
}
