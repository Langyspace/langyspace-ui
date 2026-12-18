import { Button } from '../../../src/components/Button/Button'
import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { SceneQuestions } from './FriendsA201.styles'
import { questions } from './video'

export function Questions({
  onReplay,
}: {
  onReplay: (seconds: number) => void
}) {
  return (
    <SlidePage
      eyebrow="Questions"
      title="What’s happening?"
      density="compact"
      columns={3}
      instruction="Answer 1–3 in two or three sentences. For 4–9, answer both questions on each card. Try “I think … because …”."
    >
      <SceneQuestions
        density="compact"
        aria-label="Questions about Monica’s Christmas tree"
        data-slide-native-scroll="true"
        items={questions.map(({ answerSeconds, ...item }) => {
          if (answerSeconds === undefined) return item
          const time = '0:' + String(answerSeconds).padStart(2, '0')
          return {
            ...item,
            action: (
              <Button
                size="sm"
                variant="secondary"
                aria-label={'Play from ' + time + ': ' + item.prompt}
                onClick={() => onReplay(answerSeconds)}
              >
                <span aria-hidden="true">▶</span> {time}
              </Button>
            ),
          }
        })}
      />
    </SlidePage>
  )
}
