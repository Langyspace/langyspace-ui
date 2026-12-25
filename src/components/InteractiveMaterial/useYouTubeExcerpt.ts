import { useEffect, useRef, useState } from 'react'
import { loadYouTubeApi } from '../../internal/loadYouTubeApi'
import { reportMaterialError } from '../../internal/materialErrorReporting'
import type { YouTubePlayer } from '../../internal/youtubeApi.types'
import type { VideoExerciseYouTubeProps } from './VideoExerciseYouTube.types'
import {
  createExcerptFrame,
  describeExcerptFrame,
  detachPlayer,
  getPlayerVars,
  isValidExcerpt,
} from './youTubeExcerpt'

/** Plays only the excerpt of the clip, and only while the exercise is active. */
export function useYouTubeExcerpt({
  active,
  clip,
  onPlayFromChange,
  preload,
}: Pick<
  VideoExerciseYouTubeProps,
  'active' | 'clip' | 'onPlayFromChange' | 'preload'
>) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YouTubePlayer | null>(null)
  const activeRef = useRef(active)
  const prepare = active || preload
  const loopRef = useRef(false)
  const [looping, setLooping] = useState(false)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const { videoId, startSeconds, endSeconds, title } = clip
  const valid = isValidExcerpt(clip)
  useEffect(() => {
    if (!prepare || !valid || !hostRef.current) return
    const root = hostRef.current
    const excerpt = { videoId, startSeconds, endSeconds }
    let disposed = false
    let failed = false
    let instance: YouTubePlayer | undefined
    setStatus('loading')
    void loadYouTubeApi()
      .then((api) => {
        if (disposed) return
        // The provider owns this inner node. React owns only the styled outer host.
        const mount = createExcerptFrame(excerpt, title)
        root.appendChild(mount)
        instance = new api.Player(mount, {
          videoId,
          width: '100%',
          height: '100%',
          playerVars: getPlayerVars(excerpt),
          events: {
            onReady: ({ target }) => {
              if (disposed) return
              playerRef.current = target
              target.cueVideoById(excerpt)
              const iframe = root.querySelector('iframe')
              if (iframe) describeExcerptFrame(iframe, title)
              setStatus('ready')
            },
            onStateChange: ({ data, target }) => {
              if (disposed || failed) return
              if (!activeRef.current) {
                if (data === 1) target.pauseVideo()
                return
              }
              if (data !== 0) return
              if (loopRef.current) target.loadVideoById(excerpt)
              // Native YouTube replay otherwise starts the full video at 0:00.
              // Re-cue the bounded excerpt while paused, ready for its native play.
              else target.cueVideoById(excerpt)
            },
            onError: () => {
              if (!disposed) {
                failed = true
                loopRef.current = false
                setLooping(false)
                setStatus('error')
              }
            },
          },
        })
      })
      .catch(() => {
        if (!disposed) setStatus('error')
      })
    return () => {
      disposed = true
      loopRef.current = false
      playerRef.current = null
      detachPlayer(instance)
      root.replaceChildren()
    }
  }, [prepare, valid, videoId, startSeconds, endSeconds, title])
  useEffect(() => {
    activeRef.current = active
    if (!active) return

    return () => {
      activeRef.current = false
      loopRef.current = false
      setLooping(false)
      playerRef.current?.pauseVideo()
    }
  }, [active])
  useEffect(() => {
    if (!active || !valid || status !== 'ready' || !onPlayFromChange) return
    const instance = playerRef.current
    if (!instance) return
    onPlayFromChange((seconds) => {
      if (
        playerRef.current === instance &&
        activeRef.current &&
        Number.isFinite(seconds) &&
        seconds >= startSeconds &&
        seconds < endSeconds
      ) {
        instance.loadVideoById({ videoId, startSeconds: seconds, endSeconds })
      }
    })

    return () => {
      onPlayFromChange(undefined)
    }
  }, [
    active,
    valid,
    status,
    onPlayFromChange,
    videoId,
    startSeconds,
    endSeconds,
  ])
  useEffect(() => {
    if (active && (!valid || status === 'error'))
      reportMaterialError({
        code: 'video_load_failed',
        reason: valid ? 'provider' : 'invalid_excerpt',
      })
  }, [active, valid, status, videoId])

  return {
    hostRef,
    looping,
    replay: () =>
      playerRef.current?.loadVideoById({ videoId, startSeconds, endSeconds }),
    status: valid ? status : ('error' as const),
    toggleLoop: () => {
      const next = !looping
      loopRef.current = next
      setLooping(next)
    },
  }
}
