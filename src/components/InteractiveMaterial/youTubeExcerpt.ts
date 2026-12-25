import type { YouTubeCue, YouTubePlayer } from '../../internal/youtubeApi.types'

const referrerPolicy = 'strict-origin-when-cross-origin'

export const formatExcerptTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export const getExcerptSource = ({
  videoId,
  startSeconds,
}: Pick<YouTubeCue, 'startSeconds' | 'videoId'>) =>
  `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}&t=${Math.floor(startSeconds)}s`

export const isValidExcerpt = ({
  videoId,
  startSeconds,
  endSeconds,
}: YouTubeCue) =>
  /^[a-zA-Z0-9_-]{11}$/.test(videoId) &&
  Number.isFinite(startSeconds) &&
  Number.isFinite(endSeconds) &&
  startSeconds >= 0 &&
  endSeconds > startSeconds

export const getPlayerVars = ({ startSeconds, endSeconds }: YouTubeCue) => ({
  origin: window.location.origin,
  autoplay: 0,
  controls: 1,
  playsinline: 1,
  rel: 0,
  start: startSeconds,
  end: endSeconds,
  cc_lang_pref: 'en',
})

export const describeExcerptFrame = (
  frame: HTMLIFrameElement,
  title: string,
) => {
  frame.title = title
  frame.referrerPolicy = referrerPolicy
}

export const createExcerptFrame = (
  { videoId, startSeconds, endSeconds }: YouTubeCue,
  title: string,
) => {
  const mount = document.createElement('iframe')
  const params = new URLSearchParams({
    enablejsapi: '1',
    origin: window.location.origin,
    start: String(startSeconds),
    end: String(endSeconds),
    autoplay: '0',
    controls: '1',
    playsinline: '1',
    rel: '0',
    cc_lang_pref: 'en',
  })
  describeExcerptFrame(mount, title)
  mount.setAttribute('referrerpolicy', referrerPolicy)
  mount.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  mount.allowFullscreen = true
  mount.src = `https://www.youtube.com/embed/${videoId}?${params}`

  return mount
}

/** Stops and removes the player, even when the provider has already let go of it. */
export const detachPlayer = (instance: Partial<YouTubePlayer> | undefined) => {
  try {
    instance?.pauseVideo?.()
  } catch {
    /* Provider may already be detached. */
  }
  try {
    instance?.destroy?.()
  } catch {
    /* The host still needs to be cleared. */
  }
}
