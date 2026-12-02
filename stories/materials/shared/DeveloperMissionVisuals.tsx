import { SavedShortVideosPreview } from '../A101/YouTubeVideoPreview'
import { PodcastMissionVisual } from '../A201/PodcastMissionVisual'
import { SeriesMissionVisual } from '../Course/SeriesMissionVisual'
import reviewCover from '../DevChangeReview/assets/cover.webp'
import workplaceStill from '../DevFirstDay/assets/cover95.png'
import studyBackdrop from '../DevStudy131/assets/cover131.webp'
import taskListPoster from '../DevStudy131/assets/extra-dev-study-choice-try.webp'
import troubleshootingPoster from '../DevStudy131/assets/extra-dev-study-choice-check.webp'

const tutorials = [
  { title: 'Build a task list', poster: taskListPoster, duration: '2:30' },
  {
    title: 'Fix a missing task',
    poster: troubleshootingPoster,
    duration: '3:24',
  },
]

export function CodingVideosVisual() {
  return <SavedShortVideosPreview backdrop={studyBackdrop} videos={tutorials} />
}

export function WorkplaceEpisodeVisual() {
  return (
    <SeriesMissionVisual
      episode={{
        still: workplaceStill,
        stillAlt: 'An illustration of a teammate waving in front of a laptop',
        title: 'First day on the team',
        subtitle: 'Can you help me get access?',
      }}
    />
  )
}

export function CodeReviewPodcastVisual() {
  return (
    <PodcastMissionVisual
      episode={{
        cover: reviewCover,
        title: 'Feedback in code review',
        show: 'Developer Conversations',
      }}
    />
  )
}
