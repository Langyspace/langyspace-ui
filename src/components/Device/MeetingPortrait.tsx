import * as S from './MeetingFrame.styles'
import type { MeetingPortraitProps } from './MeetingPortrait.types'

/** A registered image atlas; the consumer owns timing, audio and reduced-motion behavior. */
export function MeetingPortrait({
  src,
  alt,
  frame,
  onError,
}: MeetingPortraitProps) {
  if (!frame) return <img src={src} alt={alt} onError={onError} />
  const columns = Number.isInteger(frame.columns)
    ? Math.min(20, Math.max(1, frame.columns))
    : 1
  const rows = Number.isInteger(frame.rows)
    ? Math.min(20, Math.max(1, frame.rows))
    : 1
  const requestedRatio = frame.aspectRatio
  const ratio =
    typeof requestedRatio === 'number' &&
    Number.isFinite(requestedRatio) &&
    requestedRatio > 0
      ? Math.min(requestedRatio, 16)
      : 1.5
  const index = Number.isInteger(frame.index)
    ? Math.min(columns * rows - 1, Math.max(0, frame.index))
    : 0
  return (
    <S.Portrait
      role="img"
      aria-label={alt}
      viewBox={`0 0 ${ratio} 1`}
      preserveAspectRatio="xMidYMin slice"
      data-frame-index={index}
    >
      <image
        href={src}
        x={-(index % columns) * ratio}
        y={-Math.floor(index / columns)}
        width={columns * ratio}
        height={rows}
        onError={onError}
      />
    </S.Portrait>
  )
}
