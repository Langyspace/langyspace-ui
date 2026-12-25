import { SimulationIcon } from './SimulationIcon'
import { AudioSequenceControls } from './AudioSequenceControls'
import { IconButton } from '../IconButton/IconButton'
import { useCallRingtone } from '../../internal/useCallRingtone'
import {
  getCallAction,
  getCallStatus,
  getCallText,
} from './CallSimulation.logic'
import * as Common from './Material.shared.styles'
import * as Styled from './CallSimulation.styles'
import type {
  CallAvatarProps,
  CallKeypadProps,
  CallSimulationProps,
  CallSupportProps,
  CallTranscriptProps,
  SignalToggleProps,
} from './CallSimulation.types'

const keypadKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

function CallAvatar({
  avatarUrl,
  compact,
  initials,
  poor,
  video,
}: CallAvatarProps) {
  return (
    <Styled.Avatar
      aria-hidden="true"
      $compact={compact}
      $video={video}
      $poor={poor}
    >
      {avatarUrl ? <img src={avatarUrl} alt="" /> : initials}
      {poor ? <Styled.PoorSignal aria-hidden="true" /> : null}
      {video ? (
        <Styled.CameraBadge>
          <SimulationIcon name="camera" />
        </Styled.CameraBadge>
      ) : null}
    </Styled.Avatar>
  )
}

/** What was said in the call and the controls of its recording. */
function CallTranscript({
  caption,
  captionLabel,
  contactName,
  menuCaption,
  messages,
  playback,
  pressedKey,
  state,
}: CallTranscriptProps) {
  return (
    <>
      {caption || state === 'menu' ? (
        <Styled.Caption>
          <small>{captionLabel}</small>
          {caption ?? menuCaption}
          {pressedKey ? <div>{pressedKey}</div> : null}
        </Styled.Caption>
      ) : null}
      {messages?.length ? (
        <Styled.PhoneMessages aria-label={contactName}>
          {messages.map((message) => (
            <Styled.Caption key={message.id}>
              {message.label ? <small>{message.label}</small> : null}
              {message.text}
            </Styled.Caption>
          ))}
        </Styled.PhoneMessages>
      ) : null}
      {state === 'connected' && playback ? (
        <AudioSequenceControls {...playback} density="compact" />
      ) : null}
    </>
  )
}

function CallKeypad({
  disabled,
  label,
  onKeyPress,
  pressedKey,
}: CallKeypadProps) {
  return (
    <Styled.Keypad role="group" aria-label={label}>
      {keypadKeys.map((key) => (
        <Styled.Key
          key={key}
          type="button"
          $pressed={pressedKey === key}
          aria-label={key}
          disabled={disabled || !onKeyPress}
          onClick={() => onKeyPress?.(key)}
        >
          {key}
        </Styled.Key>
      ))}
    </Styled.Keypad>
  )
}

/** Practises the call with a bad connection, only when the consumer supports it. */
function SignalToggle({
  disabled,
  onSignalToggle,
  poor,
  text,
}: SignalToggleProps) {
  return onSignalToggle ? (
    <Styled.SignalButton
      type="button"
      disabled={disabled}
      aria-pressed={poor}
      onClick={onSignalToggle}
    >
      {poor ? text.signalGood : text.signalPoor}
    </Styled.SignalButton>
  ) : null
}

function CallSupport({ children, status }: CallSupportProps) {
  return children || status ? (
    <Styled.Support>
      {status ? <Common.Hint role="status">{status}</Common.Hint> : null}
      {children}
    </Styled.Support>
  ) : null
}

export function CallSimulation({
  contactName,
  initials,
  presentation = 'audio',
  density = 'regular',
  direction = 'outgoing',
  active = true,
  ringtoneSrc,
  ringtoneVolume = 0.18,
  messages,
  playback,
  avatarUrl,
  signalPoor = false,
  onSignalToggle,
  state,
  elapsedLabel = '0:00',
  caption,
  captionLabel,
  pressedKey,
  status,
  children,
  onCall,
  onHangUp,
  onKeyPress,
  disabled = false,
  labels,
  ...props
}: CallSimulationProps) {
  const text = getCallText({ direction, labels })
  const video = presentation === 'video'
  const compact = density === 'compact'
  const compactSupport = compact && Boolean(children)
  const waiting = state === 'idle' || state === 'ringing'
  const ringtone = useCallRingtone({
    src: ringtoneSrc,
    volume: ringtoneVolume,
    playing: active && !disabled && direction === 'incoming' && waiting,
  })
  const action = getCallAction({ direction, state }, text)
  return (
    <Styled.Root as="section" $compactSupport={compactSupport} {...props}>
      <Styled.Phone
        $video={video}
        $compact={compact}
        $compactSupport={compactSupport}
      >
        {state !== 'menu' ? (
          <CallAvatar
            avatarUrl={avatarUrl}
            compact={compact}
            initials={initials}
            poor={video && signalPoor}
            video={video}
          />
        ) : null}
        <h3>{contactName}</h3>
        {video ? <Styled.Status>{text.cameraOff}</Styled.Status> : null}
        <Styled.Status
          role={video && state === 'connected' ? 'timer' : 'status'}
        >
          {getCallStatus(state, text, elapsedLabel)}
        </Styled.Status>
        {ringtone.blocked && waiting ? (
          <IconButton
            size="sm"
            variant="inverse"
            aria-label={text.playRingtone}
            title={text.playRingtone}
            onClick={ringtone.ring}
          >
            <SimulationIcon name="replay" />
          </IconButton>
        ) : null}
        <CallTranscript
          caption={caption}
          captionLabel={captionLabel}
          contactName={contactName}
          menuCaption={text.menu}
          messages={messages}
          playback={playback}
          pressedKey={pressedKey}
          state={state}
        />
        {state === 'menu' ? (
          <CallKeypad
            disabled={disabled}
            label={text.keypad}
            onKeyPress={onKeyPress}
            pressedKey={pressedKey}
          />
        ) : null}
        {video && !action.start ? (
          <SignalToggle
            disabled={disabled}
            poor={signalPoor}
            text={text}
            onSignalToggle={onSignalToggle}
          />
        ) : null}
        <Styled.CallButton
          type="button"
          $start={action.start}
          $compact={compact}
          disabled={disabled}
          aria-label={action.label}
          onClick={() => {
            ringtone.stop()
            if (action.start) onCall()
            else onHangUp()
          }}
        >
          <SimulationIcon name={action.start ? 'phone' : 'hangup'} />
        </Styled.CallButton>
        {video ? <Styled.Status>{action.label}</Styled.Status> : null}
      </Styled.Phone>
      <CallSupport status={status}>{children}</CallSupport>
    </Styled.Root>
  )
}
