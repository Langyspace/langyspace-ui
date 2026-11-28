import { YouTubeVideoPreview } from '../A101/YouTubeVideoPreview'
import { ReviewMoment, ReviewMonitor } from '../DevChangeReview/ReviewEvidence'
import { DailyBoard } from '../DevFirstDay/DevWork'
import studyPoster from '../DevStudy131/assets/cover131.webp'

export function CodingTutorialVisual() {
  return (
    <YouTubeVideoPreview
      video={{
        title: 'Build a task list',
        poster: studyPoster,
        posterAlt: 'A developer works on a practice project at a desk',
        comment: 'I tried the first step',
      }}
    />
  )
}

export function StandupVisual() {
  return <DailyBoard />
}

export function CodeReviewVisual() {
  return (
    <ReviewMonitor title="Example review comment">
      <ReviewMoment index={4} />
    </ReviewMonitor>
  )
}
