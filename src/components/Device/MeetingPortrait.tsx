import * as S from './MeetingFrame.styles'
import type { MeetingPortraitProps } from './MeetingPortrait.types'
import { useId } from 'react'
import { usePixelDensity } from '../../internal/usePixelDensity'

/** The consumer owns timing and reduced motion. Region animation keeps the base image fixed. */
export function MeetingPortrait({
  src,
  alt,
  frame,
  motion,
  onError,
}: MeetingPortraitProps) {
  const maskId = useId().replace(/:/g, '')
  const density = usePixelDensity()
  if (
    motion &&
    Number.isFinite(motion.width) &&
    Number.isFinite(motion.height) &&
    motion.width > 0 &&
    motion.height > 0
  ) {
    const regions = motion.regions.filter(
      (region) =>
        [region.x, region.y, region.width, region.height].every(
          Number.isFinite,
        ) &&
        region.x >= 0 &&
        region.y >= 0 &&
        region.width > 0 &&
        region.height > 0 &&
        region.x + region.width <= motion.width &&
        region.y + region.height <= motion.height,
    )
    return (
      <S.Portrait
        role="img"
        aria-label={alt}
        viewBox={`0 0 ${motion.width} ${motion.height}`}
        preserveAspectRatio="xMidYMax meet"
        data-image-motion="regions"
        $pixelWidth={motion.width / density}
        $pixelHeight={motion.height / density}
      >
        <image
          href={src}
          width={motion.width}
          height={motion.height}
          onError={onError}
          data-portrait-base="true"
        />
        {regions.map((region) => {
          const key = `${region.x}-${region.y}-${region.width}-${region.height}`
          const id = `${maskId}-${key}`
          // White below encodes mask opacity; it is not a presentation color.
          const feather = Math.min(region.width, region.height) * 0.045
          return (
            <g key={key} data-portrait-region={key}>
              <defs>
                <filter id={`${id}-soft`}>
                  <feGaussianBlur stdDeviation={feather} />
                </filter>
                <mask
                  id={id}
                  maskUnits="userSpaceOnUse"
                  x={region.x}
                  y={region.y}
                  width={region.width}
                  height={region.height}
                >
                  <rect
                    x={region.x + feather * 2}
                    y={region.y + feather * 2}
                    width={region.width - feather * 4}
                    height={region.height - feather * 4}
                    fill="white"
                    filter={`url(#${id}-soft)`}
                  />
                </mask>
              </defs>
              <image
                href={region.imageUrl}
                width={motion.width}
                height={motion.height}
                mask={`url(#${id})`}
              />
            </g>
          )
        })}
      </S.Portrait>
    )
  }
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
