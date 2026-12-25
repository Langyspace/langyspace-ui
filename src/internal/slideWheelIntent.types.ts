export interface SlideWheelSample {
  deltaY: number
  deltaMode: number
  timeStamp: number
}

/** One push of the wheel or trackpad, with the momentum that follows it. */
export interface SlideWheelDrive {
  direction: 1 | -1
  deltaMode: number
  lastTime: number
  lastMagnitude: number
  peak: number
  /** Smallest movement since the push began to fade. */
  valley: number
  /** Consecutive packets smaller than the previous one. */
  falling: number
  /** The push already faded into momentum. */
  tail: boolean
  /** First packet of a possible new push, waiting for a second one. */
  rising?: number
}
