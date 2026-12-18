import { reportMaterialError } from './materialErrorReporting'
import { useCallback, useEffect, useRef, useState } from 'react'
import { pausePreparedAudio, playPreparedAudio } from './playPreparedAudio'
import { resetPreparedAudio, usePreparedAudio } from './usePreparedAudio'
import type {
  PreparedRecording,
  RecordedAudioLine,
} from './useRecordedAudio.types'

/** Play the selected recording within the gesture, reusing its native buffer. */
export function useRecordedAudio(
  clips: readonly PreparedRecording[],
  firstLine?: RecordedAudioLine,
) {
  const recordings = clips.map((clip) => clip.src)
  const findRecording = useCallback(
    (line: RecordedAudioLine) =>
      clips.find((clip) => clip.id === line.id && clip.text === line.text)?.src,
    [clips],
  )
  // Fetching every recording on mount makes the first click compete with the entire lesson.
  const firstSource = firstLine && findRecording(firstLine)
  const preparedAudio = usePreparedAudio(
    recordings,
    firstSource ? [firstSource] : [],
  )
  const [playingId, setPlayingId] = useState<string>()
  const [paused, setPaused] = useState(false)
  const [error, setError] = useState('')
  const version = useRef(0)
  const current = useRef<HTMLAudioElement | null>(null)
  const sequencePlayer = useRef<HTMLAudioElement | null>(null)
  const pending = useRef<readonly RecordedAudioLine[] | undefined>(undefined)
  const stop = useCallback(() => {
    version.current++
    pending.current = undefined
    if (current.current) resetPreparedAudio(current.current)
    current.current = null
    if (sequencePlayer.current) {
      sequencePlayer.current.removeAttribute('src')
      sequencePlayer.current.load()
      sequencePlayer.current = null
    }
    setPlayingId(undefined)
    setPaused(false)
    setError('')
  }, [])
  const speak = useCallback(
    (lines: readonly RecordedAudioLine[]) => {
      const waiting = pending.current
      if (
        waiting &&
        current.current &&
        !current.current.paused &&
        !current.current.error &&
        waiting.length === lines.length &&
        lines.every(
          (line, i) =>
            line.id === waiting[i]?.id && line.text === waiting[i]?.text,
        )
      )
        return
      stop()
      pending.current = lines
      const request = version.current
      let activeTurn = 0
      const run = (index: number) => {
        if (request !== version.current) return
        activeTurn = index
        const line = lines[index]
        if (!line) {
          current.current = null
          pending.current = undefined
          setPlayingId(undefined)
          return
        }
        const src = findRecording(line)
        if (!src) {
          pending.current = undefined
          setPlayingId(undefined)
          reportMaterialError({ code: 'audio_unavailable' })
          setError('Audio is unavailable. Read with your teacher.')
          return
        }
        if (current.current) resetPreparedAudio(current.current)
        // Some browsers grant gesture playback to an individual element. Keep that
        // element for every turn, including those started asynchronously by `ended`.
        const audio =
          lines.length > 1
            ? (sequencePlayer.current ??= new Audio())
            : preparedAudio(src)
        if (
          audio === sequencePlayer.current &&
          (audio.getAttribute('src') !== src || audio.error)
        ) {
          audio.src = src
          audio.load()
        }
        current.current = audio
        const owns = () =>
          request === version.current &&
          activeTurn === index &&
          current.current === audio
        const fail = () => {
          if (!owns()) return
          pending.current = undefined
          setPlayingId(undefined)
          setError('Audio could not play. Please try again.')
        }
        audio.onplaying = () => {
          if (!owns()) return
          pending.current = undefined
          setPlayingId(line.id)
          setPaused(false)
          const next = lines[index + 1]
          const nextSrc = next && findRecording(next)
          if (nextSrc) preparedAudio(nextSrc)
        }
        audio.onended = () => {
          if (owns() && audio.ended !== false) run(index + 1)
        }
        playPreparedAudio(audio, {
          isCurrent: owns,
          onFailure: fail,
        })
      }
      run(0)
    },
    [stop, preparedAudio, findRecording],
  )
  const scope = JSON.stringify(clips)
  useEffect(() => stop, [scope, stop])
  const togglePause = () => {
    const audio = current.current
    if (!audio) return
    pending.current = undefined
    if (audio.paused) {
      const request = version.current
      playPreparedAudio(audio, {
        isCurrent: () =>
          request === version.current && current.current === audio,
        onFailure: () => setError('Audio could not play. Please try again.'),
      })
      setPaused(false)
    } else {
      pausePreparedAudio(audio)
      setPaused(true)
    }
  }
  return {
    speak,
    stop,
    playingId,
    error,
    paused,
    togglePause,
    has: (line: RecordedAudioLine) => Boolean(findRecording(line)),
  }
}
