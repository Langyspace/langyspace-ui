import type {
  SlideWheelDrive,
  SlideWheelSample,
} from './slideWheelIntent.types'

const QUIET_MS = 240
const DISCRETE_TICK_GAP_MS = 50

const isRenewed = (
  { peak, valley }: SlideWheelDrive,
  magnitude: number,
  floor: number,
) => magnitude > floor && magnitude >= valley * 2 && magnitude >= peak * 0.35

// Line/page wheels are explicit steps. Pixel mice commonly repeat an exact
// integer tick at a slower cadence; high-frequency trackpad tails stay grouped.
const isDiscreteTick = (
  { deltaMode, lastMagnitude, tail }: SlideWheelDrive,
  magnitude: number,
  gap: number,
) =>
  deltaMode !== 0 ||
  (gap >= DISCRETE_TICK_GAP_MS &&
    Number.isInteger(magnitude) &&
    magnitude === lastMagnitude &&
    !tail)

function countFalling(
  { falling, lastMagnitude }: SlideWheelDrive,
  magnitude: number,
) {
  if (magnitude < lastMagnitude) return falling + 1
  return magnitude > lastMagnitude ? 0 : falling
}

/** The push grows until two smaller packets show that only momentum is left. */
function followPush(
  drive: SlideWheelDrive,
  magnitude: number,
): SlideWheelDrive {
  const falling = countFalling(drive, magnitude)
  const grows = magnitude > drive.peak
  const peak = grows ? magnitude : drive.peak
  const valley = grows ? magnitude : drive.valley
  const tail = falling >= 2 && magnitude <= peak * 0.65
  return {
    ...drive,
    falling,
    peak,
    tail,
    valley: tail ? Math.min(valley, magnitude) : valley,
  }
}

function followMomentum(
  drive: SlideWheelDrive,
  magnitude: number,
): SlideWheelDrive {
  const waiting = drive.rising !== undefined
  return {
    ...drive,
    falling: countFalling(drive, magnitude),
    rising:
      !waiting && isRenewed(drive, magnitude, drive.lastMagnitude)
        ? magnitude
        : undefined,
    // A solitary momentum spike is not a new drive. Forget its old trough
    // so later tail jitter cannot keep retrying against an obsolete minimum.
    valley: waiting ? magnitude : Math.min(drive.valley, magnitude),
  }
}

/** The same push with one more packet, or nothing when the packet starts another. */
function continueDrive(
  drive: SlideWheelDrive,
  next: Pick<SlideWheelDrive, 'deltaMode' | 'direction'>,
  { magnitude, timeStamp }: { magnitude: number; timeStamp: number },
): SlideWheelDrive | undefined {
  const { deltaMode, direction, rising, tail } = drive
  const gap = timeStamp - drive.lastTime
  const interrupted = gap >= QUIET_MS || gap < 0
  if (
    interrupted ||
    direction !== next.direction ||
    deltaMode !== next.deltaMode ||
    isDiscreteTick(drive, magnitude, gap)
  )
    return undefined
  if (tail && rising !== undefined && isRenewed(drive, magnitude, rising))
    return undefined

  const follow = tail ? followMomentum : followPush
  return {
    ...follow(drive, magnitude),
    lastTime: timeStamp,
    lastMagnitude: magnitude,
  }
}

/** One step per drive wave, not per uninterrupted stream of momentum events.
 * WheelEvent has no portable finger-up/momentum phase. Confirm renewed input
 * with two rising packets after decay and relative to its drive peak, so tiny
 * tail rebounds are not new gestures. The first packet after quiet stays immediate.
 */
export function createSlideWheelIntent() {
  let drive: SlideWheelDrive | undefined

  return (sample: SlideWheelSample): 1 | -1 | undefined => {
    const { deltaY, deltaMode, timeStamp } = sample
    if (!deltaY || !Number.isFinite(deltaY) || !Number.isFinite(timeStamp))
      return undefined
    const direction = deltaY > 0 ? 1 : -1
    const magnitude = Math.abs(deltaY)
    drive =
      drive &&
      continueDrive(drive, { deltaMode, direction }, { magnitude, timeStamp })
    if (drive) return undefined

    drive = {
      direction,
      deltaMode,
      lastTime: timeStamp,
      lastMagnitude: magnitude,
      peak: magnitude,
      valley: magnitude,
      falling: 0,
      tail: false,
    }
    return direction
  }
}
