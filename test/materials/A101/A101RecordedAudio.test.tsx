import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useLessonSpeech } from '../../../stories/materials/A101/useLessonSpeech'
import lesson from '../../../stories/materials/A101/lesson'
import provenance from '../../../stories/materials/A101/audio-provenance.json'

/** Approved recordings are prepared once and their elements reused, so tests find them by file. */
const created: FakeAudio[] = []
class FakeAudio {
  src = ''
  preload = ''
  paused = true
  currentTime = 0
  error: { code: number } | null = null
  onended: (() => void) | null = null
  onerror: (() => void) | null = null
  onplaying: (() => void) | null = null
  onpause: (() => void) | null = null
  onwaiting: (() => void) | null = null
  constructor() {
    created.push(this)
  }
  load = vi.fn(() => {
    this.error = null
  })
  play = vi.fn(() => {
    this.paused = false
    this.onplaying?.()
    return Promise.resolve()
  })
  pause = vi.fn(() => {
    this.paused = true
  })
  removeAttribute = vi.fn(() => {
    this.src = ''
  })
}
const prepared = (file: string) => {
  const matches = created.filter((audio) => audio.src.endsWith('/' + file))
  expect(matches, file).toHaveLength(1)
  return matches[0]!
}
const started = () => created.filter((audio) => audio.play.mock.calls.length)
const settle = async () => {
  for (let turn = 0; turn < 6; turn++) await Promise.resolve()
}
const synthesis = { speak: vi.fn(), cancel: vi.fn() }
beforeEach(() => {
  created.length = 0
  synthesis.speak.mockClear()
  vi.stubGlobal('Audio', FakeAudio)
  vi.stubGlobal('speechSynthesis', synthesis)
})
afterEach(() => vi.unstubAllGlobals())
const lines = lesson.RT.map((line) => ({ id: line.id, text: line.en }))
describe('A101 recorded utterances', () => {
  it('queues exact approved clips and resumes the same clip after pause', () => {
    const { result } = renderHook(() => useLessonSpeech())
    // Every approved recording is buffered ahead, one element per file, and none starts alone.
    expect(created).toHaveLength(provenance.items.length)
    expect(new Set(created.map((audio) => audio.src)).size).toBe(created.length)
    expect(started()).toHaveLength(0)
    act(() => result.current.speak(lines))
    const first = prepared('R.T1.mp3')
    expect(started()).toEqual([first])
    expect(result.current.playingId).toBe('R.T1')
    first.currentTime = 1.5
    act(() => result.current.togglePause())
    expect(result.current.paused).toBe(true)
    expect(first.paused).toBe(true)
    act(() => result.current.togglePause())
    expect(result.current.paused).toBe(false)
    expect(first.play).toHaveBeenCalledTimes(2)
    expect(first.currentTime).toBe(1.5)
    expect(first.load).toHaveBeenCalledOnce()
    expect(started()).toEqual([first])
    // Each following line plays its own approved file, in order, until the queue ends.
    let current = first
    for (const line of lines.slice(1)) {
      act(() => current.onended?.())
      const next = prepared(line.id + '.mp3')
      expect(result.current.playingId).toBe(line.id)
      expect(next.play).toHaveBeenCalledOnce()
      expect(current.paused).toBe(true)
      expect(current.currentTime).toBe(0)
      current = next
    }
    act(() => current.onended?.())
    expect(result.current.playingId).toBeUndefined()
    expect(result.current.error).toBe('')
    expect(started()).toHaveLength(lines.length)
    expect(created).toHaveLength(provenance.items.length)
  })
  it('ignores a stale ended event after stop and unmount', () => {
    const { result, unmount } = renderHook(() => useLessonSpeech())
    act(() => result.current.speak(lines))
    const first = prepared('R.T1.mp3')
    const old = first.onended!
    act(() => result.current.stop())
    expect(first.pause).toHaveBeenCalled()
    expect(first.onended).toBeNull()
    expect(first.currentTime).toBe(0)
    act(() => old())
    expect(result.current.playingId).toBeUndefined()
    unmount()
    old()
    expect(started()).toEqual([first])
    expect(first.play).toHaveBeenCalledOnce()
    // Leaving the lesson releases every buffered recording.
    expect(created.every((audio) => audio.src === '')).toBe(true)
  })
  it('rejects an ID whose text differs from the approved recording', () => {
    const { result } = renderHook(() => useLessonSpeech())
    act(() => result.current.speak([{ id: 'R.T1', text: 'A different line' }]))
    expect(started()).toHaveLength(0)
    expect(result.current.playingId).toBeUndefined()
    expect(result.current.error).toContain('indisponível')
    expect(synthesis.speak).not.toHaveBeenCalled()
  })
  it('clears media error on a valid retry without speech fallback', async () => {
    const { result } = renderHook(() => useLessonSpeech())
    const first = prepared('R.T1.mp3')
    const refuse = () =>
      Promise.reject(new DOMException('No source', 'NotSupportedError'))
    // The transport reloads a failed recording once; a second refusal is reported.
    first.play.mockImplementationOnce(refuse).mockImplementationOnce(refuse)
    await act(async () => {
      result.current.speak(lines)
      await settle()
    })
    expect(first.play).toHaveBeenCalledTimes(2)
    expect(first.load).toHaveBeenCalledTimes(2)
    expect(result.current.error).toContain('Não foi possível')
    expect(result.current.playingId).toBeUndefined()
    expect(started()).toEqual([first])
    await act(async () => {
      result.current.speak(lines)
      await settle()
    })
    expect(result.current.error).toBe('')
    expect(result.current.playingId).toBe('R.T1')
    expect(first.play).toHaveBeenCalledTimes(3)
    expect(started()).toEqual([first])
    expect(created).toHaveLength(provenance.items.length)
    expect(synthesis.speak).not.toHaveBeenCalled()
  })
})
