import { SimulationIcon } from './SimulationIcon'
import * as Styled from './InterviewSimulation.styles'
import type { SimulationDeviceBarProps } from './SimulationDeviceBar.types'

/** The meeting buttons under the simulated call. */
export function SimulationDeviceBar({
  cameraEnabled,
  captionsEnabled,
  ended,
  handRaised,
  labels: text,
  microphoneEnabled,
  onCameraChange,
  onCaptionsChange,
  onEnd,
  onHandChange,
  onMicrophoneChange,
}: SimulationDeviceBarProps) {
  return (
    <Styled.Bar>
      <Styled.Control
        type="button"
        data-device="microphone"
        aria-label={text.microphone}
        aria-pressed={microphoneEnabled}
        disabled={ended}
        onClick={() => {
          onMicrophoneChange?.(!microphoneEnabled)
        }}
      >
        <SimulationIcon name="mic" />
      </Styled.Control>
      <Styled.Control
        type="button"
        data-device="camera"
        aria-label={text.camera}
        aria-pressed={cameraEnabled}
        disabled={ended}
        onClick={() => {
          onCameraChange?.(!cameraEnabled)
        }}
      >
        <SimulationIcon name="camera" />
      </Styled.Control>
      <Styled.Control
        type="button"
        $active={captionsEnabled}
        aria-label={text.captions}
        aria-pressed={captionsEnabled}
        onClick={() => {
          onCaptionsChange?.(!captionsEnabled)
        }}
      >
        <SimulationIcon name="captions" />
      </Styled.Control>
      <Styled.Control
        type="button"
        $active={handRaised}
        aria-label={text.hand}
        aria-pressed={handRaised}
        disabled={ended}
        onClick={() => {
          onHandChange?.(!handRaised)
        }}
      >
        <SimulationIcon name="hand" />
      </Styled.Control>
      <Styled.Control
        type="button"
        $end
        aria-label={text.end}
        onClick={onEnd}
        disabled={ended}
      >
        <SimulationIcon name="hangup" />
      </Styled.Control>
    </Styled.Bar>
  )
}
