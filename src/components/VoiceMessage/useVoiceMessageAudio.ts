import { useEffect, useRef, useState } from 'react'
import { playPreparedAudio } from '../../internal/playPreparedAudio'

/** Count native playing events for new listening passes, never clicks or resumes. */
export function useVoiceMessageAudio(active: boolean) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const mountedRef = useRef(true)
  const intentRef = useRef(false)
  const nextPassRef = useRef(true)
  const attemptRef = useRef(0)
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error'
  >('idle')
  const [playCount, setPlayCount] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    mountedRef.current = true
    const audio = audioRef.current
    const onVisibilityChange = () => {
      if (document.hidden) {
        intentRef.current = false
        attemptRef.current += 1
        audio?.pause()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      mountedRef.current = false
      intentRef.current = false
      attemptRef.current += 1
      if (audio) {
        audio.onerror = null
        audio.pause()
      }
    }
  }, [])

  useEffect(() => {
    if (!active) {
      intentRef.current = false
      attemptRef.current += 1
      audioRef.current?.pause()
    }
  }, [active])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio || !active) return
    if (intentRef.current) {
      intentRef.current = false
      attemptRef.current += 1
      audio.pause()
      setStatus('paused')
      return
    }
    const request = ++attemptRef.current
    intentRef.current = true
    setStatus('loading')
    const isCurrent = () =>
      mountedRef.current && intentRef.current && request === attemptRef.current
    const onFailure = () => {
      if (!isCurrent()) return
      intentRef.current = false
      setStatus('error')
    }
    try {
      // A failed speculative preload is not a failed listen. Reopen it on the user's click.
      if (audio.error || status === 'error') audio.load()
      if (audio.ended) audio.currentTime = 0
      audio.playbackRate = speed
      playPreparedAudio(audio, { isCurrent, onFailure })
    } catch {
      onFailure()
    }
  }

  return {
    audioRef,
    status,
    playCount,
    elapsed,
    duration,
    speed,
    toggle,
    changeSpeed: () => {
      const value = speed === 1 ? 0.75 : 1
      if (audioRef.current) audioRef.current.playbackRate = value
      setSpeed(value)
    },
    events: {
      onPlaying: () => {
        if (!mountedRef.current || !intentRef.current) {
          audioRef.current?.pause()
          return
        }
        if (nextPassRef.current) {
          nextPassRef.current = false
          setPlayCount((count) => count + 1)
        }
        setStatus('playing')
      },
      onPause: () => {
        const audio = audioRef.current
        // A prior pause/load can queue this event before a new play on the same element.
        if (!audio?.paused || audio.ended || audio.error) return
        attemptRef.current += 1
        intentRef.current = false
        setStatus('paused')
      },
      onEnded: () => {
        nextPassRef.current = true
        intentRef.current = false
        setStatus('ended')
      },
      onWaiting: () => {
        if (intentRef.current) setStatus('loading')
      },
      onTimeUpdate: () => {
        const value = audioRef.current?.currentTime ?? 0
        setElapsed(Number.isFinite(value) ? value : 0)
      },
      onLoadedMetadata: () => {
        const value = audioRef.current?.duration ?? 0
        setDuration(Number.isFinite(value) ? value : 0)
        if (audioRef.current) audioRef.current.playbackRate = speed
      },
    },
  }
}
