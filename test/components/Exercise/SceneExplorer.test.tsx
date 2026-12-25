import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SceneExplorer } from '../../../src/components/InteractiveMaterial/SceneExplorer'
import {
  sceneCalloutLayout,
  sceneImageGeometry,
  scenePoint,
} from '../../../src/components/InteractiveMaterial/SceneExplorer.geometry'

describe('SceneExplorer projection', () => {
  const source = {
    naturalWidth: 1200,
    naturalHeight: 900,
    box: { left: 0, top: 0, width: 600, height: 300 },
    frame: { width: 600, height: 300 },
  }
  it('accounts for contain letterboxing before placing intrinsic image points', () => {
    const image = sceneImageGeometry({ ...source, fit: 'contain' })
    expect(image).toMatchObject({ left: 100, top: 0, width: 400, height: 300 })
    expect(scenePoint(image, 25, 75)).toEqual({ x: 200, y: 225 })
  })
  it('accounts for cover crop and noncentral object position', () => {
    const image = sceneImageGeometry({
      ...source,
      fit: 'cover',
      position: '50% 100%',
    })
    expect(image).toMatchObject({
      left: 0,
      top: -150,
      width: 600,
      height: 450,
    })
    expect(scenePoint(image, 50, 10)).toEqual({ x: 300, y: -105 })
  })
  it('retains original size for scale-down and projects image-box offsets', () => {
    const image = sceneImageGeometry({
      naturalWidth: 100,
      naturalHeight: 100,
      box: { left: 20, top: 10, width: 400, height: 200 },
      frame: { width: 440, height: 220 },
      fit: 'scale-down',
    })
    expect(scenePoint(image, 50, 50)).toEqual({ x: 220, y: 110 })
  })
})
describe('SceneExplorer callout placement', () => {
  it('keeps the target clear and a right-edge label within the image', () => {
    const layout = sceneCalloutLayout({
      frame: { width: 600, height: 450 },
      point: { x: 570, y: 300 },
      target: { left: 500, top: 250, width: 90, height: 140 },
      callout: { width: 220, height: 90 },
    })
    expect(layout).toMatchObject({
      left: 372,
      top: 148,
      gutter: 0,
      placement: 'above',
    })
    expect(layout.arrow).toBe(198)
  })
  it('flips below a target near the top border', () => {
    const layout = sceneCalloutLayout({
      frame: { width: 600, height: 450 },
      point: { x: 80, y: 30 },
      target: { left: 50, top: 10, width: 90, height: 80 },
      callout: { width: 220, height: 90 },
    })
    expect(layout).toMatchObject({
      left: 8,
      top: 102,
      gutter: 0,
      placement: 'below',
    })
  })
  it('moves a selected callout off another object or its control when a vertical side is clear', () => {
    const frame = { width: 600, height: 450 },
      callout = { width: 220, height: 90 },
      target = { left: 350, top: 150, width: 90, height: 90 },
      obstacle = { left: 250, top: 20, width: 220, height: 110 }
    const layout = sceneCalloutLayout({
      frame,
      point: { x: 400, y: 190 },
      target,
      callout,
      obstacles: [obstacle],
    })
    expect(layout.placement).toBe('below')
    expect(layout.top).toBeGreaterThanOrEqual(obstacle.top + obstacle.height)
    expect(layout.top).toBeGreaterThanOrEqual(target.top + target.height)
    expect(layout.top + callout.height).toBeLessThanOrEqual(frame.height - 8)
  })
  it('stays inside the image and off its own target when neither vertical side is clear', () => {
    // Side placements were retired with the vertical-only arrow, so a neighbour directly
    // above a target near the bottom border can end up under the callout.
    const frame = { width: 600, height: 450 },
      callout = { width: 220, height: 90 },
      target = { left: 350, top: 350, width: 90, height: 90 }
    const layout = sceneCalloutLayout({
      frame,
      point: { x: 400, y: 390 },
      target,
      callout,
      obstacles: [{ left: 250, top: 200, width: 220, height: 140 }],
    })
    expect(layout.placement).toBe('above')
    expect(layout.gutter).toBe(0)
    expect(layout.left).toBeGreaterThanOrEqual(8)
    expect(layout.left + callout.width).toBeLessThanOrEqual(frame.width - 8)
    expect(layout.top).toBeGreaterThanOrEqual(8)
    expect(layout.top + callout.height).toBeLessThanOrEqual(target.top)
    expect(layout.arrow).toBe(400 - layout.left)
  })
  it('keeps the callout inside a narrow image without reserving space outside it', () => {
    const frame = { width: 280, height: 210 },
      callout = { width: 264, height: 110 }
    const layout = sceneCalloutLayout({
      frame,
      point: { x: 140, y: 100 },
      target: { left: 0, top: 0, width: 280, height: 210 },
      callout,
    })
    expect(layout).toMatchObject({
      left: 8,
      top: 8,
      gutter: 0,
      placement: 'above',
    })
    expect(layout.left + callout.width).toBeLessThanOrEqual(frame.width - 8)
    expect(layout.top + callout.height).toBeLessThanOrEqual(frame.height - 8)
  })
})
describe('SceneExplorer selected feedback', () => {
  const hotspots = [
    {
      id: 'book',
      xPercent: 61,
      yPercent: 57,
      label: 'a book',
      prompt: 'What’s this?',
    },
  ]
  it('lets a host subtitle own the instruction without an empty paragraph', () => {
    const select = vi.fn()
    const props = {
      imageUrl: '/park.webp',
      imageAlt: 'Park',
      hotspots,
      visitedIds: [],
      onSelect: select,
    }
    const { rerender } = render(<SceneExplorer {...props} />)
    expect(screen.getByText('Tap a dot to explore')).toBeVisible()
    rerender(<SceneExplorer {...props} labels={{ initial: '' }} />)
    expect(screen.queryByText('Tap a dot to explore')).not.toBeInTheDocument()
    expect(
      screen.getByRole('img').closest('section')?.querySelector('p'),
    ).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'a book' }))
    expect(select).toHaveBeenCalledWith('book')
  })
  it('defaults to vocabulary without exposing legacy questions or answers', async () => {
    const user = userEvent.setup(),
      play = vi.fn(),
      select = vi.fn()
    render(
      <SceneExplorer
        imageUrl="/park.webp"
        imageAlt="Park"
        hotspots={hotspots.map((hotspot) => ({
          ...hotspot,
          answer: 'It is a book.',
        }))}
        selectedId="book"
        visitedIds={['book']}
        onSelect={select}
        onPlayHotspot={play}
        answerVisible
      />,
    )
    const marker = screen.getByRole('button', { name: 'a book' })
    marker.focus()
    expect(play).not.toHaveBeenCalled()
    await user.keyboard('{Enter}')
    expect(select).toHaveBeenCalledWith('book')
    expect(marker).toHaveFocus()
    // Choosing a word plays its recording once; nothing plays before that.
    expect(play).toHaveBeenCalledExactlyOnceWith('book')
    const region = screen.getByRole('region', { name: 'a book' })
    expect(region.parentElement).toContainElement(screen.getByRole('img'))
    expect(region).toHaveTextContent('a book')
    expect(screen.queryByText('What’s this?')).not.toBeInTheDocument()
    expect(screen.queryByText('It is a book.')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: /resposta/ }),
    ).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Ouvir: a book' }))
    expect(play.mock.calls).toEqual([['book'], ['book']])
  })
  it('keeps an explicitly controlled comprehension question and replay together', async () => {
    const user = userEvent.setup(),
      play = vi.fn(),
      select = vi.fn(),
      nativePlay = vi.fn()
    render(
      <SceneExplorer
        imageUrl="/park.webp"
        imageAlt="Park"
        hotspots={hotspots.map((hotspot) => ({
          ...hotspot,
          prompt: (
            <>
              <span>{hotspot.prompt}</span>
              <audio aria-label="Native recording" />
            </>
          ),
          answer: 'It is a book.',
        }))}
        selectedId="book"
        visitedIds={['book']}
        onSelect={select}
        onPlayHotspot={play}
        onPlay={nativePlay}
        aria-label="Explorer"
        playingId="book"
        onAnswerToggle={vi.fn()}
      />,
    )
    const region = screen.getByRole('region', { name: 'a book' })
    expect(region.parentElement).toContainElement(screen.getByRole('img'))
    expect(region).toHaveTextContent('What’s this?')
    const replay = screen.getByRole('button', { name: 'Ouvir: a book' })
    expect(replay).toHaveAttribute('aria-busy', 'true')
    replay.focus()
    await user.keyboard('{Enter}')
    expect(play).toHaveBeenCalledWith('book')
    fireEvent.play(screen.getByLabelText('Native recording'))
    expect(nativePlay).toHaveBeenCalledOnce()
    expect(play).toHaveBeenCalledOnce()
    expect(screen.queryByText(/explorados/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'a book' }))
    expect(select).toHaveBeenCalledWith('book')
  })
  it('keeps playback absent when no recording handler exists', () => {
    render(
      <SceneExplorer
        imageUrl="/park.webp"
        imageAlt="Park"
        hotspots={hotspots}
        selectedId="book"
        visitedIds={[]}
        onSelect={vi.fn()}
      />,
    )
    expect(
      screen.queryByRole('button', { name: 'Ouvir: a book' }),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'a book' })).toBeVisible()
  })
})
