import { EMPTY_LIST } from './Material.constants'
import * as Common from './Material.shared.styles'
import * as Styled from './FluencyTimer.styles'
import type { FluencyTimerProps } from './FluencyTimer.types'
const formatDuration = (seconds: number) =>
  seconds >= 120 ? `${seconds / 60} min` : `${seconds}s`

const formatClock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export function FluencyTimer({
  title,
  description,
  rounds,
  roundIndex,
  remainingSeconds,
  running,
  support = EMPTY_LIST,
  onToggle,
  onReset,
  labels,
  ...props
}: FluencyTimerProps) {
  const text = {
    start: 'Start',
    pause: 'Pause',
    restart: 'Restart',
    round: 'Round',
    finished: 'Time’s up!',
    empty: 'No rounds.',
    ...labels,
  }
  const singleRound = rounds.length === 1
  const round = rounds[roundIndex]
  const finished = roundIndex >= rounds.length && !!rounds.length
  const left = Number.isFinite(remainingSeconds)
    ? Math.max(0, Math.floor(remainingSeconds))
    : 0
  const roundLabel = round ? `${text.round} ${roundIndex + 1}` : text.empty
  const startLabel = singleRound
    ? text.start
    : `${text.start} ${roundIndex + 1}`
  const toggleLabel = running ? text.pause : startLabel
  return (
    <Styled.Root as="section" {...props}>
      <Common.Heading>{title}</Common.Heading>
      {description ? <Common.Hint>{description}</Common.Hint> : null}
      <Common.Row>
        {rounds.map((item, i) => (
          <Common.Chip
            key={item.id}
            aria-current={i === roundIndex ? 'step' : undefined}
          >
            {i < roundIndex ? '✓ ' : ''}
            {formatDuration(item.seconds)}
          </Common.Chip>
        ))}
      </Common.Row>
      <Styled.Clock role="timer" aria-live="off">
        {finished ? '✓' : formatClock(left)}
      </Styled.Clock>
      {!singleRound || finished ? (
        <Common.Tag>{finished ? text.finished : roundLabel}</Common.Tag>
      ) : null}
      {round ? (
        <Styled.Progress
          max={Math.max(1, round.seconds)}
          value={Math.max(0, Math.min(round.seconds, round.seconds - left))}
          aria-label={text.round}
        />
      ) : null}
      {round?.audience ? <Common.Hint>{round.audience}</Common.Hint> : null}
      <Common.Row>
        {support.map((line) => (
          <Common.SpokenPrompt key={line}>{line}</Common.SpokenPrompt>
        ))}
      </Common.Row>
      <Common.Action
        type="button"
        variant="brand"
        onClick={finished ? onReset : onToggle}
        disabled={!rounds.length}
      >
        {finished ? text.restart : toggleLabel}
      </Common.Action>
    </Styled.Root>
  )
}
