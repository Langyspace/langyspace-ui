import type { InterviewSimulationProps } from './InterviewSimulation.types'

export interface SimulationDeviceBarProps
  extends
    Pick<
      InterviewSimulationProps,
      | 'onCameraChange'
      | 'onCaptionsChange'
      | 'onEnd'
      | 'onHandChange'
      | 'onMicrophoneChange'
    >,
    Required<
      Pick<
        InterviewSimulationProps,
        | 'cameraEnabled'
        | 'captionsEnabled'
        | 'ended'
        | 'handRaised'
        | 'microphoneEnabled'
      >
    > {
  labels: Record<
    'camera' | 'captions' | 'end' | 'hand' | 'microphone',
    string | undefined
  >
}
