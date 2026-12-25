import { theme } from '../../foundations/theme/theme'
import {
  sceneCalloutLayout,
  sceneImageGeometry,
  scenePoint,
} from './SceneExplorer.geometry'
import type {
  SceneCalloutMeasure,
  SceneHotspot,
  SceneImageGeometry,
  SceneMeasurement,
  ScenePanelLayout,
  SceneTargetRect,
} from './SceneExplorer.types'

export const compactSceneWidth = parseFloat(theme.breakpoints.sm)

const getRectInside = (
  bounds: DOMRect,
  { height, left, top, width }: DOMRect,
): SceneTargetRect => ({
  left: left - bounds.left,
  top: top - bounds.top,
  width,
  height,
})

/** The part of the image that its frame and its own box leave on screen. */
function getVisibleImage(
  box: SceneTargetRect,
  image: SceneImageGeometry,
): SceneTargetRect {
  const left = Math.max(0, box.left, image.left)
  const top = Math.max(0, box.top, image.top)
  const right = Math.min(
    image.frameWidth,
    box.left + box.width,
    image.left + image.width,
  )
  const bottom = Math.min(
    image.frameHeight,
    box.top + box.height,
    image.top + image.height,
  )
  return { left, top, width: right - left, height: bottom - top }
}

/** Reads the scene on screen; nothing to measure before the image loads. */
export function measureScene(
  frame: HTMLElement,
  image: HTMLImageElement,
): SceneMeasurement | undefined {
  const bounds = frame.getBoundingClientRect()
  const imageBox = image.getBoundingClientRect()
  if (!bounds.width || !imageBox.height || !image.naturalWidth) return undefined
  const computed = getComputedStyle(image)
  const box = getRectInside(bounds, imageBox)
  const geometry = sceneImageGeometry({
    naturalWidth: image.naturalWidth,
    naturalHeight: image.naturalHeight,
    box,
    frame: bounds,
    fit: computed.objectFit,
    position: computed.objectPosition,
  })
  return {
    geometry,
    visible: getVisibleImage(box, geometry),
    frameWidth: bounds.width,
    windowSpace: {
      above: Math.max(0, imageBox.top),
      below: Math.max(0, window.innerHeight - imageBox.bottom),
    },
  }
}

/** The words already on screen, which a callout must not cover. */
export function measureLabels(frame: HTMLElement) {
  const bounds = frame.getBoundingClientRect()
  return new Map(
    Array.from(
      frame.querySelectorAll<HTMLElement>('[data-scene-word]'),
      (label) =>
        [
          label.dataset.sceneWord,
          getRectInside(bounds, label.getBoundingClientRect()),
        ] as const,
    ),
  )
}

function getTargetRect(
  geometry: SceneImageGeometry,
  { targetBounds }: SceneHotspot,
): SceneTargetRect | undefined {
  if (!targetBounds) return undefined
  const { heightPercent, widthPercent, xPercent, yPercent } = targetBounds
  const origin = scenePoint(geometry, xPercent, yPercent)
  return {
    left: origin.x,
    top: origin.y,
    width: (geometry.width * widthPercent) / 100,
    height: (geometry.height * heightPercent) / 100,
  }
}

const getHotspotPoint = (
  geometry: SceneImageGeometry,
  { xPercent, yPercent }: SceneHotspot,
) => scenePoint(geometry, xPercent, yPercent)

function getObstacles({
  hotspots,
  labels,
  measurement: { geometry },
}: SceneCalloutMeasure) {
  return hotspots.flatMap((hotspot) => {
    const center = getHotspotPoint(geometry, hotspot)
    const marker = labels.get(hotspot.id) ?? {
      left: center.x - 22,
      top: center.y - 22,
      width: 44,
      height: 44,
    }
    const target = getTargetRect(geometry, hotspot)
    return target ? [marker, target] : [marker]
  })
}

/** What the callout points at: the object, its word, or the dot itself. */
function getCalloutTarget({
  labels,
  measurement: { geometry },
  selected,
}: SceneCalloutMeasure): SceneTargetRect {
  const point = getHotspotPoint(geometry, selected)
  return (
    getTargetRect(geometry, selected) ??
    labels.get(selected.id) ?? {
      left: point.x - 24,
      top: point.y - 24,
      width: 48,
      height: 48,
    }
  )
}

/** Over an area, the callout sits above the object and never leaves the image. */
export function getAreaCalloutLayout(
  request: SceneCalloutMeasure,
): ScenePanelLayout {
  const {
    measurement: { geometry, visible },
    panel,
    selected,
  } = request
  const edge = 8
  const point = getHotspotPoint(geometry, selected)
  const width = Math.min(panel.width, visible.width - edge * 2)
  const left = Math.max(
    visible.left + edge,
    Math.min(point.x - width / 2, visible.left + visible.width - width - edge),
  )
  return {
    left,
    top: 0,
    bottom: geometry.frameHeight - getCalloutTarget(request).top + 12,
    placement: 'above',
    arrow: Math.max(edge, Math.min(width - edge, point.x - left)),
    gutter: 0,
  }
}

/** A compact scene can borrow nearby space for its balloon without resizing the art. */
function getBorrowedSpace({
  anchoredVocabulary,
  measurement: { frameWidth, windowSpace },
  panel,
}: SceneCalloutMeasure) {
  return anchoredVocabulary && frameWidth < compactSceneWidth
    ? {
        above: Math.min(panel.height / 2, windowSpace.above),
        below: Math.min(panel.height + 24, windowSpace.below),
      }
    : { above: 0, below: 0 }
}

export function getPointCalloutLayout(
  request: SceneCalloutMeasure,
): ScenePanelLayout {
  const {
    measurement: { geometry, visible },
    panel,
    selected,
  } = request
  const { above, below } = getBorrowedSpace(request)
  const { left } = visible
  const top = visible.top - above
  const point = getHotspotPoint(geometry, selected)
  const moveInside = (rect: SceneTargetRect): SceneTargetRect => ({
    ...rect,
    left: rect.left - left,
    top: rect.top - top,
  })
  const layout = sceneCalloutLayout({
    frame: { width: visible.width, height: visible.height + above + below },
    point: { x: point.x - left, y: point.y - top },
    target: moveInside(getCalloutTarget(request)),
    callout: panel,
    obstacles: getObstacles(request).map(moveInside),
  })
  return { ...layout, left: layout.left + left, top: layout.top + top }
}
