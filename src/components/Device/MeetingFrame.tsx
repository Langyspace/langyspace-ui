import { useState } from 'react'
import { usePixelDensity } from '../../internal/usePixelDensity'
import { SimulationIcon } from '../InteractiveMaterial/SimulationIcon'
import { MeetingGridStage } from './MeetingGridStage'
import { MeetingSplitStage, MeetingSpotlightStage } from './MeetingPairStages'
import * as S from './MeetingFrame.styles'
import type { MeetingFrameProps } from './MeetingFrame.types'
import type { MeetingPairStageProps } from './MeetingStages.types'

const decorativeControls = (
  <>
    <S.Control as="span">
      <SimulationIcon name="mic" />
    </S.Control>
    <S.Control as="span">
      <SimulationIcon name="camera" />
    </S.Control>
    <S.Control as="span" $end>
      <SimulationIcon name="hangup" />
    </S.Control>
  </>
)

/** The stage never grows past the native resolution of an animated portrait. */
function getNativeStageWidth(
  { imageMotion }: MeetingFrameProps['main'],
  density: number,
) {
  return imageMotion &&
    Number.isFinite(imageMotion.pixelHeight) &&
    imageMotion.pixelHeight > 0
    ? (imageMotion.pixelHeight / density) * (16 / 9)
    : undefined
}

/** Static meeting illustration; decorative chrome never accesses devices or simulates a live connection. */
export function MeetingFrame({
  main,
  controls,
  inset,
  layout = 'spotlight',
  stageTone = 'dark',
  imageFit = 'contain',
  participants,
  activeParticipantId,
  caption,
  learnerCaption,
  sharedContent,
  sharedContentLabel,
  insetPresentation = 'avatar',
  onParticipantImageError,
  ...props
}: MeetingFrameProps) {
  const density = usePixelDensity()
  const [failedRosterImages, setFailedRosterImages] = useState<
    readonly string[]
  >([])
  const [failedImages, setFailedImages] = useState<
    MeetingPairStageProps['failedImages']
  >({})
  const roster =
    layout === 'grid' && participants?.length ? participants : undefined
  const split = layout === 'side-by-side'
  const spotlight = !split && !roster
  const pair: MeetingPairStageProps = {
    caption,
    failedImages,
    imageFit,
    inset,
    learnerCaption,
    main,
    onImageError: (position, url) => {
      setFailedImages((images) => ({ ...images, [position]: url }))
      onParticipantImageError?.(position, url)
    },
    stageTone,
  }
  return (
    <S.Root
      as="figure"
      aria-label="Video meeting"
      $nativeStageWidth={
        spotlight ? getNativeStageWidth(main, density) : undefined
      }
      {...props}
    >
      {roster ? (
        <MeetingGridStage
          activeParticipantId={activeParticipantId}
          caption={caption}
          failedImages={failedRosterImages}
          learnerCaption={learnerCaption}
          onImageError={(url) => {
            setFailedRosterImages((images) => [...images, url])
          }}
          participants={roster}
          sharedContent={sharedContent}
          sharedContentLabel={sharedContentLabel}
          stageTone={stageTone}
        />
      ) : null}
      {split ? <MeetingSplitStage {...pair} /> : null}
      {spotlight ? (
        <MeetingSpotlightStage
          {...pair}
          activeParticipantId={activeParticipantId}
          insetPresentation={insetPresentation}
          onParticipantImageError={onParticipantImageError}
        />
      ) : null}
      {split && !sharedContent ? (
        <>
          {caption ? <S.Caption aria-live="polite">{caption}</S.Caption> : null}
          {learnerCaption ? (
            <S.LearnerCaption aria-live="polite">
              {learnerCaption}
            </S.LearnerCaption>
          ) : null}
        </>
      ) : null}
      <S.Controls aria-hidden={controls == null ? true : undefined}>
        {controls ?? decorativeControls}
      </S.Controls>
    </S.Root>
  )
}
