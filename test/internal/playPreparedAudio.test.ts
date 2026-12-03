import { describe, expect, it, vi } from 'vitest'
import { setMaterialErrorReporter } from '../../src/internal/materialErrorReporting'
import { playPreparedAudio } from '../../src/internal/playPreparedAudio'
const fixture = () => {
  const audio = {
    currentTime: 0,
    paused: true,
    error: null as { code: number } | null,
    onerror: null as (() => void) | null,
    play: vi.fn(() => Promise.resolve()),
    load: vi.fn(() => {
      audio.error = null
      audio.currentTime = 0
    }),
  }
  const onFailure = vi.fn(),
    onStarted = vi.fn(),
    isCurrent = vi.fn(() => true)
  return {
    audio,
    element: audio as unknown as HTMLAudioElement,
    onFailure,
    onStarted,
    isCurrent,
  }
}
const settle = async () => {
  await Promise.resolve()
  await Promise.resolve()
}

describe('Owned native media recovery', () => {
  it('reloads once after an actual transient media error, preserving the element and handlers', async () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    f.audio.error = { code: 2 }
    f.audio.onerror?.()
    await settle()
    expect(f.audio.load).toHaveBeenCalledOnce()
    expect(f.audio.play).toHaveBeenCalledTimes(2)
    expect(f.onFailure).not.toHaveBeenCalled()
    expect(f.onStarted).toHaveBeenCalledOnce()
  })
  it('recovers a native MEDIA_ERR_ABORTED on the current first click', async () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    f.audio.error = { code: 1 }
    f.audio.onerror?.()
    await settle()
    expect(f.audio.load).toHaveBeenCalledOnce()
    expect(f.audio.play).toHaveBeenCalledTimes(2)
    expect(f.onStarted).toHaveBeenCalledOnce()
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('recovers an interrupted pending play while the same unpaused request owns it', async () => {
    const f = fixture()
    f.audio.paused = false
    f.audio.play.mockRejectedValueOnce(
      new DOMException('interrupted load', 'AbortError'),
    )
    playPreparedAudio(f.element, f)
    await settle()
    expect(f.audio.play).toHaveBeenCalledTimes(2)
    expect(f.onStarted).toHaveBeenCalledOnce()
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('reports a persistent failure once without an infinite load/retry loop', () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    f.audio.error = { code: 4 }
    f.audio.onerror?.()
    f.audio.error = { code: 4 }
    f.audio.onerror?.()
    f.audio.onerror?.()
    expect(f.audio.load).toHaveBeenCalledOnce()
    expect(f.audio.play).toHaveBeenCalledTimes(2)
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
  it('reports a late media error once instead of reloading already heard speech', async () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    await settle()
    f.audio.currentTime = 1.25
    f.audio.error = { code: 2 }
    f.audio.onerror?.()
    f.audio.onerror?.()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.audio.currentTime).toBe(1.25)
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
  it('does not rewind progressed playback while its first play promise is still pending', async () => {
    const f = fixture()
    let reject!: (e: Error) => void
    f.audio.play.mockImplementationOnce(
      () =>
        new Promise((_, r) => {
          reject = r
        }),
    )
    playPreparedAudio(f.element, f)
    f.audio.currentTime = 0.08
    reject(
      new DOMException(
        'network failed after playback advanced',
        'NetworkError',
      ),
    )
    await settle()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.audio.currentTime).toBe(0.08)
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
  it('does not reload an acknowledged start even if the timeline still reports zero', async () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    await settle()
    f.audio.error = { code: 3 }
    f.audio.onerror?.()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
  it('keeps the paused resume position when native resume fails', async () => {
    const f = fixture()
    f.audio.currentTime = 2.5
    f.audio.play.mockRejectedValueOnce(
      new DOMException('resume failed', 'NetworkError'),
    )
    playPreparedAudio(f.element, f)
    await settle()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.audio.currentTime).toBe(2.5)
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
  it('ignores queued old media errors after load cleared MediaError', () => {
    const f = fixture()
    playPreparedAudio(f.element, f)
    f.audio.onerror?.()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('does not recover or report an obsolete request', async () => {
    const f = fixture()
    f.audio.play.mockRejectedValueOnce(
      new DOMException('offline', 'NetworkError'),
    )
    playPreparedAudio(f.element, f)
    f.isCurrent.mockReturnValue(false)
    await settle()
    f.audio.error = { code: 2 }
    f.audio.onerror?.()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('ignores an old rejection after retry already started', async () => {
    const f = fixture()
    let reject!: (e: Error) => void
    f.audio.play.mockImplementationOnce(
      () =>
        new Promise((_, r) => {
          reject = r
        }),
    )
    playPreparedAudio(f.element, f)
    f.audio.error = { code: 2 }
    f.audio.onerror?.()
    reject(new DOMException('old load', 'NotSupportedError'))
    await settle()
    expect(f.audio.play).toHaveBeenCalledTimes(2)
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('a newer play/resume owns the element instead of an older rejected promise', async () => {
    const f = fixture()
    let reject!: (e: Error) => void
    f.audio.play.mockImplementationOnce(
      () =>
        new Promise((_, r) => {
          reject = r
        }),
    )
    playPreparedAudio(f.element, f)
    playPreparedAudio(f.element, f)
    reject(new Error('old'))
    await settle()
    expect(f.onFailure).not.toHaveBeenCalled()
    expect(f.audio.load).not.toHaveBeenCalled()
  })
  it('does not restart intentionally cancelled or paused playback', async () => {
    const f = fixture()
    f.audio.play.mockRejectedValueOnce(new DOMException('paused', 'AbortError'))
    playPreparedAudio(f.element, f)
    await settle()
    f.audio.error = { code: 2 }
    f.audio.onerror?.()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.onFailure).not.toHaveBeenCalled()
  })
  it('reports permission denial honestly without repeated autoplay attempts', async () => {
    const f = fixture()
    f.audio.play.mockRejectedValueOnce(
      new DOMException('gesture required', 'NotAllowedError'),
    )
    playPreparedAudio(f.element, f)
    await settle()
    expect(f.audio.play).toHaveBeenCalledOnce()
    expect(f.audio.load).not.toHaveBeenCalled()
    expect(f.onFailure).toHaveBeenCalledOnce()
  })
})

it('reports the final browser failure once with the material asset and retry state', async () => {
  const report = vi.fn()
  const unregister = setMaterialErrorReporter(report)
  try {
    const f = fixture()
    Object.assign(f.audio, {
      src: '/interactive-materials/assets/A202-D81.3-CFFYBSJj.mp3?private=ignored',
      networkState: 3,
      readyState: 0,
    })
    f.audio.play.mockRejectedValue(
      new DOMException('private browser text', 'NotSupportedError'),
    )
    playPreparedAudio(f.element, f)
    await settle()
    expect(report).toHaveBeenCalledExactlyOnceWith({
      code: 'audio_playback_failed',
      asset: 'A202-D81.3-CFFYBSJj.mp3',
      reason: 'NotSupportedError',
      mediaCode: undefined,
      networkState: 3,
      readyState: 0,
      retried: true,
      started: false,
    })
    expect(f.onFailure).toHaveBeenCalledOnce()
  } finally {
    unregister()
  }
})
