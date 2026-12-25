import { IconButton } from '../IconButton/IconButton'
import type { VideoExerciseYouTubeProps } from './VideoExerciseYouTube.types'
import * as Common from './Material.shared.styles'
import * as Styled from './VideoExercise.styles'
import { useYouTubeExcerpt } from './useYouTubeExcerpt'
import { formatExcerptTime, getExcerptSource } from './youTubeExcerpt'

/** Private provider adapter: VideoExercise remains the reusable public exercise/frame. */
export function VideoExerciseYouTube({
  clip,
  playbackControls,
  active,
  preload,
  onPlayFromChange,
  labels,
}: VideoExerciseYouTubeProps) {
  const { hostRef, looping, replay, status, toggleLoop } = useYouTubeExcerpt({
    active,
    clip,
    onPlayFromChange,
    preload,
  })
  const { startSeconds, endSeconds, title, credit } = clip
  const isUnavailable = status === 'error'
  const canPlay = active && status === 'ready'

  return (
    <Common.Stack>
      <Styled.PlayerHost ref={hostRef} />
      {isUnavailable ? (
        <Common.Hint role="alert">{labels.unavailable}</Common.Hint>
      ) : active && status === 'loading' ? (
        <Common.Hint role="status">{labels.loading}</Common.Hint>
      ) : null}
      <Styled.PlayerFooter>
        <Styled.Caption>
          {title} · {formatExcerptTime(startSeconds)}–
          {formatExcerptTime(endSeconds)}
        </Styled.Caption>
        {isUnavailable ? (
          <Styled.Source
            href={getExcerptSource(clip)}
            target="_blank"
            rel="noreferrer noopener"
          >
            {credit ?? labels.openSource}
          </Styled.Source>
        ) : null}
        <Common.Row>
          <IconButton
            variant="neutral"
            size="sm"
            aria-label={labels.replay}
            title={labels.replay}
            disabled={!canPlay}
            onClick={replay}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 5a7 7 0 1 1-6.6 9.3l1.9-.6A5 5 0 1 0 12 7H7.8l2.6 2.6L9 11 4 6l5-5 1.4 1.4L7.8 5H12Z" />
            </svg>
          </IconButton>
          {playbackControls === 'replay-and-loop' ? (
            <IconButton
              variant="neutral"
              size="sm"
              aria-label={labels.loop}
              title={labels.loop}
              aria-pressed={looping}
              disabled={!canPlay}
              onClick={toggleLoop}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="m17 1 5 5-5 5V7H6a2 2 0 0 0-2 2v2H2V9a4 4 0 0 1 4-4h11V1ZM7 23l-5-5 5-5v4h11a2 2 0 0 0 2-2v-2h2v2a4 4 0 0 1-4 4H7v4Z" />
              </svg>
            </IconButton>
          ) : null}
        </Common.Row>
      </Styled.PlayerFooter>
    </Common.Stack>
  )
}
