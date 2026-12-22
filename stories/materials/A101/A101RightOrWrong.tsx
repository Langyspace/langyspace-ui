import { useState } from 'react'
import { RightOrWrong } from '@langyspace/ui'
import type { RightOrWrongChoice } from '@langyspace/ui'
import data from './A101.right-or-wrong.json'
import type {
  A101RightOrWrongItem,
  A101RightOrWrongProps,
} from './A101RightOrWrong.types'

const items = data.items as readonly A101RightOrWrongItem[]

/** Learner judges six sentences from today; correct judgements play the prepared model. */
export function A101RightOrWrong({ speech }: A101RightOrWrongProps) {
  const [choices, setChoices] = useState<
    Record<string, RightOrWrongChoice | undefined>
  >({})
  const playing = items.find((item) => item.audioId === speech.playingId)
  return (
    <RightOrWrong
      aria-label="Right or wrong?"
      items={items.map((item) => ({
        id: item.id,
        sentence: item.sentence,
        correctChoice: item.correctChoice,
        correction: item.correction,
        reason: item.reason,
        audioLabel: `Listen: ${item.audioText}`,
      }))}
      choices={choices}
      onChoose={(id, choice) => setChoices((old) => ({ ...old, [id]: choice }))}
      playingId={playing?.id}
      onPlay={(id) => {
        const item = items.find((entry) => entry.id === id)
        if (item) speech.speak([{ id: item.audioId, text: item.audioText }])
      }}
      closing={{
        title: 'One from today',
        text: 'Teacher says one sentence you said today. Say it again, the right way.',
      }}
    />
  )
}
