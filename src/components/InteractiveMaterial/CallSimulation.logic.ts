import type {
  CallSimulationProps,
  CallSimulationText,
} from './CallSimulation.types'

export function getCallText({
  direction,
  labels,
}: Pick<CallSimulationProps, 'direction' | 'labels'>): CallSimulationText {
  const directionText =
    direction === 'incoming'
      ? {
          idle: 'Incoming call',
          ringing: 'Incoming call',
          call: 'Answer',
          callAgain: 'Answer again',
        }
      : {
          idle: 'Toque para ligar',
          ringing: 'Calling…',
          call: 'Ligar',
          callAgain: 'Ligar de novo',
        }

  return {
    ...directionText,
    connected: 'Connected',
    playRingtone: 'Play ringtone',
    menu: 'Ouça o menu e diga o número.',
    ended: 'Call ended',
    hangUp: 'Desligar',
    keypad: 'Teclado da ligação',
    cameraOff: 'Camera off',
    signalPoor: 'Bad signal',
    signalGood: 'Signal OK',
    ...labels,
  }
}

export function getCallStatus(
  state: CallSimulationProps['state'],
  text: CallSimulationText,
  elapsedLabel: string,
) {
  if (state === 'idle' || state === 'ringing') return text[state]
  if (state !== 'ended') return elapsedLabel || text.connected
  return elapsedLabel ? `${text.ended} · ${elapsedLabel}` : text.ended
}

/** What the main button does now: call, answer or hang up. */
export function getCallAction(
  { direction, state }: Pick<CallSimulationProps, 'direction' | 'state'>,
  text: CallSimulationText,
) {
  if (state === 'ended') return { start: true, label: text.callAgain }

  const start =
    state === 'idle' || (direction === 'incoming' && state === 'ringing')
  return { start, label: start ? text.call : text.hangUp }
}
