import { reportMaterialError } from '../../../src/internal/materialErrorReporting'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { PreparedRecording } from '../../../src/internal/useRecordedAudio.types'
import { playPreparedAudio, resetPreparedAudio } from './usePreparedAudio'

/** Preview transport only: exact prepared clips, no learner progress or fallback speech. */
export function usePracticePlayback(
  active: boolean,
  recordings: readonly PreparedRecording[],
) {
  // These controls share a single transport. Open a decoder only when a clip is requested.
  const player = useRef<HTMLAudioElement | null>(null)
  const current = useRef<HTMLAudioElement | null>(null)
  const version = useRef(0)
  const intent = useRef(false)
  const [playingId, setPlaying] = useState<string>()
  const [paused, setPaused] = useState(false)
  const [failure, setFailure] = useState<{ id: string; message: string }>()
  const stop = useCallback(() => {
    version.current++
    intent.current = false
    if (current.current) resetPreparedAudio(current.current)
    current.current = null
    setPlaying(undefined)
    setPaused(false)
    setFailure(undefined)
  }, [])
  const play = useCallback(
    (id: string, text: string, rate = 1, onEnded?: () => void) => {
      stop()
      if (!active) return
      const clip = recordings.find(
        (item) => item.id === id && item.text === text,
      )
      if (!clip) {
        reportMaterialError({ code: 'audio_unavailable' })
        setFailure({
          id,
          message: 'Audio is unavailable. Read with your teacher.',
        })
        return
      }
      const request = version.current
      const audio = (player.current ??= new Audio())
      if (audio.getAttribute('src') !== clip.src || audio.error) {
        audio.src = clip.src
        audio.load()
      }
      current.current = audio
      intent.current = true
      audio.playbackRate = rate
      setPlaying(id)
      const owns = () =>
        request === version.current &&
        current.current === audio &&
        intent.current
      const failed = () => {
        if (!owns()) return
        stop()
        setFailure({ id, message: 'Audio could not play. Please try again.' })
      }
      audio.onended = () => {
        if (!owns()) return
        stop()
        onEnded?.()
      }
      playPreparedAudio(audio, { isCurrent: owns, onFailure: failed })
    },
    [active, recordings, stop],
  )
  const togglePause = () => {
    const audio = current.current
    if (!audio || !playingId) return
    if (!audio.paused) {
      intent.current = false
      audio.pause()
      setPaused(true)
      return
    }
    const request = version.current
    intent.current = true
    playPreparedAudio(audio, {
      isCurrent: () =>
        request === version.current &&
        current.current === audio &&
        intent.current,
      onStarted: () => setPaused(false),
      onFailure: () => {
        stop()
        setFailure({
          id: playingId,
          message: 'Audio could not play. Please try again.',
        })
      },
    })
  }
  const release = useCallback(() => {
    stop()
    const audio = player.current
    if (!audio) return
    audio.removeAttribute('src')
    audio.load()
    player.current = null
  }, [stop])
  useEffect(() => {
    if (!active) return
    const hide = () => {
      if (document.hidden) release()
    }
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      release()
    }
  }, [active, release])
  useEffect(() => {
    const src = player.current?.getAttribute('src')
    if (src && !recordings.some((clip) => clip.src === src)) release()
  }, [recordings, release])
  return {
    play,
    stop,
    togglePause,
    playingId,
    paused,
    error: failure?.message ?? '',
    errorId: failure?.id,
  }
}
