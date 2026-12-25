import { scenePoint } from './SceneExplorer.geometry'
import * as Styled from './SceneExplorer.styles'
import type {
  SceneConnectionsProps,
  SceneHotspot,
  SceneImageGeometry,
  SceneMarkerProps,
} from './SceneExplorer.types'

const markers = {
  area: Styled.AreaHotspot,
  dot: Styled.DotHotspot,
  label: Styled.LabelHotspot,
  vocabulary: Styled.VocabularyHotspot,
  vocabularyLabel: Styled.VocabularyLabelHotspot,
}

function getMarkerKind(
  { mode, presentation }: Pick<SceneMarkerProps, 'mode' | 'presentation'>,
  area: SceneHotspot['targetBounds'],
): keyof typeof markers {
  if (area) return 'area'
  if (mode.vocabularyLabels) return 'vocabularyLabel'
  if (mode.revealOnVisit) return 'vocabulary'
  return presentation === 'labels' ? 'label' : 'dot'
}

/** Percentages of the image become percentages of the frame once it was measured. */
function getMarkerPlace(
  { xPercent, yPercent }: SceneHotspot,
  area: SceneHotspot['targetBounds'],
  geometry: SceneImageGeometry | undefined,
) {
  const width = area?.widthPercent ?? 0
  const height = area?.heightPercent ?? 0
  const x = area ? area.xPercent + width / 2 : xPercent
  const y = area ? area.yPercent + height / 2 : yPercent
  if (!geometry) return { x, y, width, height, cropped: false }

  const { frameHeight, frameWidth } = geometry
  const point = scenePoint(geometry, x, y)
  return {
    x: (point.x / frameWidth) * 100,
    y: (point.y / frameHeight) * 100,
    width: (width * geometry.width) / frameWidth,
    height: (height * geometry.height) / frameHeight,
    cropped:
      point.x < 0 ||
      point.x > frameWidth ||
      point.y < 0 ||
      point.y > frameHeight,
  }
}

/** The button of one item, over the place it has in the image. */
export function SceneMarker({
  calloutId,
  geometry,
  hotspot,
  hotspotInteraction,
  mode,
  onActivate,
  open,
  playText,
  presentation,
  visited,
}: SceneMarkerProps) {
  const { compactLabels, labelButtons, showCallout, vocabularyLabels } = mode
  const area = hotspotInteraction === 'area' ? hotspot.targetBounds : undefined
  const Marker = markers[getMarkerKind({ mode, presentation }, area)]
  const place = getMarkerPlace(hotspot, area, geometry)
  const vocabularyLabel = vocabularyLabels || (mode.revealOnVisit && visited)
  return (
    <Marker
      type="button"
      hidden={place.cropped}
      $x={place.x}
      $y={place.y}
      $width={place.width}
      $height={place.height}
      $visited={visited}
      $revealed={presentation === 'vocabulary' ? vocabularyLabel : undefined}
      aria-label={
        labelButtons && playText
          ? `${playText}: ${hotspot.label}`
          : hotspot.label
      }
      aria-controls={showCallout && open ? calloutId : undefined}
      aria-expanded={showCallout ? open : undefined}
      data-scene-compact={compactLabels || undefined}
      onClick={onActivate}
    >
      {labelButtons || vocabularyLabel ? (
        <span data-scene-word={vocabularyLabels ? hotspot.id : undefined}>
          {hotspot.label}
        </span>
      ) : null}
    </Marker>
  )
}

export function SceneConnections({
  connections,
  geometry,
  hotspots,
}: SceneConnectionsProps) {
  return (
    <Styled.Connections
      aria-hidden="true"
      viewBox={`0 0 ${geometry.frameWidth} ${geometry.frameHeight}`}
      preserveAspectRatio="none"
    >
      {connections.map((connection) => {
        const from = hotspots.find((h) => h.id === connection.from)
        const to = hotspots.find((h) => h.id === connection.to)
        if (!from || !to) return null
        const start = scenePoint(geometry, from.xPercent, from.yPercent)
        const end = scenePoint(geometry, to.xPercent, to.yPercent)
        return (
          <line
            key={`${connection.from}-${connection.to}`}
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
          />
        )
      })}
    </Styled.Connections>
  )
}
