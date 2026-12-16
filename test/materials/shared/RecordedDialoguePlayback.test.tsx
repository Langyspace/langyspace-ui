import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useRecordedConversationAudio } from '../../../stories/materials/shared/useRecordedConversationAudio'
import { conversationRecordings } from '../../../stories/materials/shared/conversationRecordings'
import { RecordedDialoguePlayback } from '../../../stories/materials/shared/RecordedDialoguePlayback'
import { MaterialTheme } from '../../../stories/materials/shared/MaterialTheme'
import type { RecordedConversationDefinition } from '../../../stories/materials/shared/RecordedDialoguePlayback.types'
import trialA1 from '../../../stories/materials/TrialA1/TrialA1.content.json'
import b201 from '../../../stories/materials/B201/B201.content.json'

/**
 * Fault/race unit driver only; actual MP3 completion is covered by the separate native browser.
 * Each turn's recording is prepared once and its element reused, so tests address it by source.
 */
class Media {
  static all: Media[] = []
  static nextPlay: Promise<void> | undefined
  src = ''
  preload = ''
  paused = true
  ended = false
  error: { code: number } | null = null
  currentTime = 0
  playbackRate = 1
  onplaying: (() => void) | null = null
  onwaiting: (() => void) | null = null
  onpause: (() => void) | null = null
  onended: (() => void) | null = null
  onerror: (() => void) | null = null
  play = vi.fn(() => {
    this.paused = false
    const p = Media.nextPlay ?? Promise.resolve()
    Media.nextPlay = undefined
    return p
  })
  pause = vi.fn(() => {
    this.paused = true
  })
  load = vi.fn(() => {
    this.ended = false
    this.error = null
    this.currentTime = 0
  })
  removeAttribute = vi.fn(() => {
    this.src = ''
  })
  constructor() {
    Media.all.push(this)
  }
  playing() {
    this.ended = false
    this.paused = false
    this.onplaying?.()
  }
  end() {
    this.ended = true
    this.paused = true
    this.onended?.()
  }
  fail() {
    this.error = { code: 4 }
    this.onerror?.()
  }
}
const definition: RecordedConversationDefinition = {
  id: 'TrialA1:s3',
  title: 'Unit fault fixture',
  revision: 'unit-one',
  turns: [0, 1].map((n) => ({
    id: String(n),
    text: 'Unit event fixture ' + n,
    speaker: 'kim',
    src: '/unit-event-' + n + '.mp3',
    sha256: 'a'.repeat(64),
    voiceId: 'unit',
    durationSeconds: 1,
  })),
}
function setup() {
  return renderHook(
    ({ active, model }) => useRecordedConversationAudio(active, model),
    {
      initialProps: {
        active: true,
        model: definition as RecordedConversationDefinition | undefined,
      },
    },
  )
}
/** The live element holding a turn's recording; released elements have no source. */
const turn = (n: number) => {
  const matches = Media.all.filter((x) => x.src === definition.turns[n]!.src)
  expect(matches).toHaveLength(1)
  return matches[0]!
}
const plays = () =>
  Media.all.reduce((sum, x) => sum + x.play.mock.calls.length, 0)
beforeEach(() => {
  Media.all = []
  Media.nextPlay = undefined
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
  vi.stubGlobal('Audio', Media)
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Recorded model queue lifecycle and action', () => {
  it('requires native playing and ended events, preserves pause position, and replays the current part', () => {
    const { result } = setup()
    // Both turns are buffered ahead; nothing plays before the learner asks.
    expect(Media.all).toHaveLength(2)
    expect(plays()).toBe(0)
    const first = turn(0),
      second = turn(1)
    act(() => result.current.toggle())
    expect(result.current.status).toBe('loading')
    expect(first.play).toHaveBeenCalledOnce()
    expect(second.play).not.toHaveBeenCalled()
    act(() => first.playing())
    expect(result.current.status).toBe('playing')
    first.currentTime = 0.4
    act(() => result.current.toggle())
    expect(result.current.status).toBe('paused')
    expect(first.paused).toBe(true)
    act(() => result.current.toggle())
    expect(result.current.status).toBe('loading')
    expect(first.currentTime).toBe(0.4)
    expect(first.play).toHaveBeenCalledTimes(2)
    expect(first.load).toHaveBeenCalledOnce()
    act(() => first.playing())
    expect(result.current.status).toBe('playing')
    act(() => first.end())
    // The finished turn is rewound and detached, but its buffer stays for a replay.
    expect(first.onended).toBeNull()
    expect(first.currentTime).toBe(0)
    expect(first.src).toBe('/unit-event-0.mp3')
    expect(result.current.currentId).toBe('1')
    expect(result.current.status).toBe('loading')
    expect(second.play).toHaveBeenCalledOnce()
    act(() => second.playing())
    act(() => second.end())
    expect(result.current.status).toBe('ended')
    act(() => result.current.toggle())
    expect(result.current.currentId).toBe('0')
    expect(result.current.status).toBe('loading')
    expect(first.play).toHaveBeenCalledTimes(3)
    expect(second.play).toHaveBeenCalledOnce()
    expect(Media.all).toHaveLength(2)
  })
  it('cancels loading and ignores the old promise and native events', async () => {
    let reject!: (e: Error) => void
    Media.nextPlay = new Promise<void>((_, r) => {
      reject = r
    })
    const { result } = setup()
    const first = turn(0)
    act(() => result.current.toggle())
    const lateEnd = first.onended,
      lateError = first.onerror
    expect(lateEnd).not.toBeNull()
    expect(lateError).not.toBeNull()
    act(() => result.current.toggle())
    expect(result.current.status).toBe('idle')
    expect(first.pause).toHaveBeenCalled()
    expect(first.paused).toBe(true)
    // The cancelled request no longer listens to the element it shared.
    expect(first.onplaying).toBeNull()
    expect(first.onended).toBeNull()
    expect(first.onerror).toBeNull()
    // Its play promise settles late: a cancelled turn must not reload or restart itself.
    await act(async () => {
      reject(new DOMException('obsolete rejection', 'NotSupportedError'))
      await Promise.resolve()
      await Promise.resolve()
    })
    expect(result.current.status).toBe('idle')
    expect(result.current.error).toBe('')
    expect(first.play).toHaveBeenCalledOnce()
    expect(first.load).toHaveBeenCalledOnce()
    expect(first.paused).toBe(true)
    act(() => result.current.toggle())
    act(() => first.playing())
    expect(result.current.status).toBe('playing')
    act(() => {
      first.ended = true
      lateEnd?.()
      first.error = { code: 4 }
      lateError?.()
      first.ended = false
      first.error = null
    })
    expect(result.current.status).toBe('playing')
    expect(result.current.currentId).toBe('0')
    expect(result.current.error).toBe('')
    // No reload, no restart and no jump to the next turn on behalf of the old request.
    expect(first.play).toHaveBeenCalledTimes(2)
    expect(first.load).toHaveBeenCalledOnce()
    expect(turn(1).play).not.toHaveBeenCalled()
    expect(Media.all).toHaveLength(2)
  })
  it('stops on page/revision change and refuses off-page or hidden playback', () => {
    const { result, rerender } = setup()
    act(() => result.current.toggle())
    const old = turn(0),
      late = old.onended
    rerender({ active: false, model: definition })
    // Leaving the page stops the turn and releases every buffer.
    expect(old.paused).toBe(true)
    expect(Media.all.every((x) => x.src === '')).toBe(true)
    act(() => {
      old.ended = true
      late?.()
      result.current.toggle()
    })
    expect(plays()).toBe(1)
    expect(Media.all).toHaveLength(2)
    expect(result.current.status).toBe('idle')
    rerender({ active: true, model: definition })
    const current = turn(0)
    expect(current).not.toBe(old)
    act(() => result.current.toggle())
    act(() => current.playing())
    expect(result.current.status).toBe('playing')
    rerender({
      active: true,
      model: { ...definition, revision: 'replacement' },
    })
    expect(current.paused).toBe(true)
    expect(result.current.status).toBe('idle')
    act(() => result.current.toggle())
    expect(current.play).toHaveBeenCalledTimes(2)
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    act(() => document.dispatchEvent(new Event('visibilitychange')))
    expect(current.paused).toBe(true)
    expect(result.current.status).toBe('idle')
    act(() => result.current.toggle())
    expect(plays()).toBe(3)
    expect(Media.all).toHaveLength(4)
    expect(result.current.status).toBe('idle')
  })
  it('detaches/rejects obsolete callbacks on unmount without continuing the next turn', () => {
    const { result, unmount } = setup()
    act(() => result.current.toggle())
    const old = turn(0),
      next = turn(1),
      late = old.onended
    unmount()
    expect(old.paused).toBe(true)
    expect(old.onplaying).toBeNull()
    expect(old.onended).toBeNull()
    expect(old.onerror).toBeNull()
    expect(old.src).toBe('')
    expect(next.src).toBe('')
    act(() => {
      old.ended = true
      late?.()
    })
    expect(next.play).not.toHaveBeenCalled()
    expect(plays()).toBe(1)
    expect(Media.all).toHaveLength(2)
  })
  it('fails recoverably without skipping the broken turn or starting a partial source list', () => {
    const { result, rerender } = setup()
    const first = turn(0),
      second = turn(1)
    act(() => result.current.toggle())
    // One silent reload of the same recording, then a readable failure.
    act(() => first.fail())
    expect(result.current.status).toBe('loading')
    expect(first.load).toHaveBeenCalledTimes(2)
    expect(first.play).toHaveBeenCalledTimes(2)
    act(() => first.fail())
    expect(result.current.status).toBe('error')
    expect(result.current.error).toContain('Tente novamente')
    expect(first.play).toHaveBeenCalledTimes(2)
    expect(second.play).not.toHaveBeenCalled()
    act(() => result.current.toggle())
    expect(result.current.status).toBe('loading')
    expect(result.current.currentId).toBe('0')
    expect(result.current.error).toBe('')
    expect(first.play).toHaveBeenCalledTimes(3)
    expect(second.play).not.toHaveBeenCalled()
    rerender({
      active: true,
      model: {
        ...definition,
        revision: 'missing',
        turns: [definition.turns[0]!, { ...definition.turns[1]!, src: '' }],
      },
    })
    expect(result.current.ready).toBe(false)
    act(() => result.current.toggle())
    expect(plays()).toBe(3)
    expect(result.current.status).toBe('idle')
  })
  it('keeps the exact model boundaries and binds every turn to its authored line and recorded bytes', () => {
    // A201 and the B1/B2 and C1/C2 trials were rebuilt and bind their recordings directly.
    expect(
      Object.entries(conversationRecordings)
        .filter(([, model]) => model)
        .map(([id]) => id),
    ).toEqual(['TrialA1:s3', 'B201:s6', 'B201:s62'])
    // A model whose text or speaker drifts from its lesson resolves to undefined above.
    const authored = {
      'TrialA1:s3': trialA1.p3.lines.map((line) => line.en),
      'B201:s6': b201.dialogue.slice(0, 6).map((line) => line.text),
      'B201:s62': b201.dialogue.slice(6).map((line) => line.text),
    }
    for (const [id, lines] of Object.entries(authored)) {
      const model = conversationRecordings[id as keyof typeof authored]
      expect(
        model?.turns.map((t) => t.text),
        id,
      ).toEqual(lines)
      expect(lines.length, id).toBeGreaterThanOrEqual(6)
    }
    expect(conversationRecordings['B201:s6']?.turns.map((t) => t.id)).toEqual([
      'D.1',
      'D.2',
      'D.3',
      'D.4',
      'D.5',
      'D.6',
    ])
    expect(conversationRecordings['B201:s62']?.turns.map((t) => t.id)).toEqual([
      'D.7',
      'D.8',
      'D.9',
      'D.10',
      'D.11',
      'D.12',
    ])
    expect(b201.dialogue.map((line) => line.id)).toEqual([
      ...conversationRecordings['B201:s6']!.turns.map((t) => t.id),
      ...conversationRecordings['B201:s62']!.turns.map((t) => t.id),
    ])
    const turns = Object.values(conversationRecordings).flatMap(
      (x) => x?.turns ?? [],
    )
    expect(new Set(turns.map((t) => t.id)).size).toBe(turns.length)
    expect(new Set(turns.map((t) => t.src)).size).toBe(turns.length)
    for (const t of turns) {
      expect(t.durationSeconds, t.id).toBeGreaterThan(0)
      expect(
        createHash('sha256')
          .update(readFileSync(process.cwd() + t.src))
          .digest('hex'),
        t.id,
      ).toBe(t.sha256)
    }
  })
  it('retains one stable accessible action and readable error feedback', () => {
    render(
      <MaterialTheme>
        <RecordedDialoguePlayback conversationId="TrialA1:s3" active />
      </MaterialTheme>,
    )
    const button = screen.getByRole('button', {
      name: /Play dialogue: Do you like the park/,
    })
    const playing = () => Media.all.find((x) => x.onplaying)!
    button.focus()
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveFocus()
    const first = playing()
    act(() => first.playing())
    expect(button).toHaveAccessibleName(/Pause dialogue/)
    fireEvent.click(button)
    expect(button).toHaveAccessibleName(/Continue dialogue/)
    expect(button).toHaveFocus()
    fireEvent.click(button)
    // A recording that fails again after its single reload is reported beside the action.
    act(() => first.fail())
    act(() => first.fail())
    expect(screen.getByRole('status')).toHaveTextContent('Tente novamente')
    expect(button).toHaveAccessibleName(/Retry audio/)
    expect(button).toHaveAttribute(
      'aria-describedby',
      screen.getByRole('status').id,
    )
    expect(button).toHaveFocus()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
})
