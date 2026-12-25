import { playFeedbackSound } from '../../internal/feedbackSounds'
import { SimulationIcon } from './SimulationIcon'
import * as Common from './Material.shared.styles'
import * as Styled from './AudioSequenceControls.styles'
import type {
  AudioSequenceControlsProps,
  AudioSupportButtonProps,
  AudioTransportProps,
  TransportButtonProps,
} from './AudioSequenceControls.types'

function TransportButton({ icon, label, ...props }: TransportButtonProps) {
  return (
    <Styled.Playback type="button" aria-label={label} {...props}>
      <SimulationIcon name={icon} />
    </Styled.Playback>
  )
}

function SupportButton({
  compact,
  disabled,
  supportAction,
}: AudioSupportButtonProps) {
  if (!supportAction) return null
  return (
    <Styled.Playback
      $compact={compact}
      type="button"
      aria-label={supportAction.label}
      title={supportAction.label}
      aria-pressed={supportAction.pressed}
      disabled={disabled || supportAction.disabled}
      onClick={() => {
        supportAction.onClick()
        if (supportAction.feedbackSound)
          playFeedbackSound(supportAction.feedbackSound)
      }}
    >
      {supportAction.icon}
    </Styled.Playback>
  )
}

function getToggle({
  playback,
  text,
}: Pick<AudioTransportProps, 'playback' | 'text'>) {
  if (!playback) return { icon: 'replay', label: text.replay } as const
  if (playback.state === 'playing')
    return { icon: 'pause', label: text.pause } as const
  const label = playback.state === 'paused' ? text.resume : text.play
  return { icon: 'play', label } as const
}

/** A player that can pause may also change part while the next one loads. */
function CompactTransport(props: AudioTransportProps) {
  const { disabled, index, loading, onNext, onPrevious, text, total } = props
  const waiting = disabled || (loading && !props.playback)
  const toggle = getToggle(props)
  return (
    <Styled.Transport $compact>
      {onPrevious ? (
        <TransportButton
          $compact
          icon="previous"
          label={text.previous}
          disabled={waiting || index <= 0}
          onClick={onPrevious}
        />
      ) : null}
      <TransportButton
        $compact
        $primary={Boolean(props.playback)}
        {...toggle}
        title={toggle.label}
        disabled={disabled || loading || index < 0 || !total}
        onClick={props.playback?.onToggle ?? props.onReplay}
      />
      <TransportButton
        $compact
        $primary={!props.playback}
        icon="next"
        label={text.next}
        title={text.next}
        disabled={waiting || !total || index >= total - 1}
        onClick={onNext}
      />
      <SupportButton
        compact
        disabled={disabled}
        supportAction={props.supportAction}
      />
    </Styled.Transport>
  )
}

function getDotState(position: number, index: number) {
  if (position === index) return 'current'
  return position < index ? 'done' : 'empty'
}

function RegularTransport({
  disabled,
  index,
  loading,
  onNext,
  onPrevious,
  onReplay,
  supportAction,
  text,
  total,
}: AudioTransportProps) {
  const waiting = disabled || loading
  const current = Math.min(total, Math.max(0, index + 1))
  return (
    <>
      <Styled.Transport>
        <TransportButton
          icon="previous"
          label={text.previous}
          disabled={waiting || !onPrevious || index <= 0}
          onClick={onPrevious}
        />
        <TransportButton
          $primary
          icon="play"
          label={text.next}
          disabled={waiting || !total || index >= total - 1}
          onClick={onNext}
        />
        <TransportButton
          icon="replay"
          label={text.replay}
          disabled={waiting || index < 0 || !total}
          onClick={onReplay}
        />
        <SupportButton
          compact={false}
          disabled={disabled}
          supportAction={supportAction}
        />
      </Styled.Transport>
      <Styled.Dots
        role="img"
        aria-label={`${text.progress}: ${current} / ${total}`}
      >
        {Array.from({ length: total }, (_, i) => (
          <Styled.Dot key={i} $state={getDotState(i, index)} />
        ))}
      </Styled.Dots>
    </>
  )
}

export function AudioSequenceControls({
  index,
  count,
  onNext,
  onPrevious,
  onReplay,
  disabled = false,
  loading = false,
  status,
  supportAction,
  density = 'regular',
  labels,
  playback,
  children,
  ...props
}: AudioSequenceControlsProps) {
  const text = {
    play: 'Play current part',
    pause: 'Pause current part',
    resume: 'Resume current part',
    previous: 'Áudio anterior',
    next: 'Tocar o próximo áudio',
    replay: 'Tocar de novo',
    progress: 'Áudios',
    ...labels,
  }
  const compact = density === 'compact'
  const Transport = compact ? CompactTransport : RegularTransport
  return (
    <Styled.Root {...props} $compact={compact} aria-busy={loading}>
      <Transport
        disabled={disabled}
        index={index}
        loading={loading}
        onNext={onNext}
        onPrevious={onPrevious}
        onReplay={onReplay}
        playback={playback}
        supportAction={supportAction}
        text={text}
        total={Math.max(0, Math.floor(count))}
      />
      {status ? <Common.Hint role="status">{status}</Common.Hint> : null}
      {children}
    </Styled.Root>
  )
}
