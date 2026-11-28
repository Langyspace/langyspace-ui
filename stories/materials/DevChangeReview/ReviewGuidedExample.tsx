import { SlidePage } from '../../../src/components/Slide/SlidePage'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import * as Common from '../../../src/components/InteractiveMaterial/Material.shared.styles'
import { MaterialLearningDialogue } from '../shared/MaterialLearningDialogue'
import { portraits } from './practice'
import { usePracticePlayback } from '../shared/usePracticePlayback'
import { recordings } from './recordings'
import source from './content.json'

export function ReviewGuidedExample({ active }: { active: boolean }) {
  const audio = usePracticePlayback(active, recordings)
  const play = (index: number, sequence = false) => {
    const line = source.dialogue[index]
    if (line)
      audio.play(
        line.id,
        line.text,
        1,
        sequence ? () => play(index + 1, true) : undefined,
      )
  }
  return (
    <SlidePage
      eyebrow="Guided conversation"
      title="Practise the conversation"
      instruction="You’re Priya and Teacher is Owen. Practise the signup review, swap roles, then answer the questions"
      density="compact"
      titleAudio={{
        context: 'Priya and Owen’s signup review',
        status: audio.error
          ? 'error'
          : audio.paused
            ? 'paused'
            : audio.playingId
              ? 'playing'
              : 'idle',
        disabled: !active,
        onClick: () => (audio.playingId ? audio.togglePause() : play(0, true)),
      }}
      questions={
        <QuestionList density="compact" items={source.dialogueQuestions} />
      }
    >
      <MaterialLearningDialogue
        density="compact"
        playingId={audio.paused ? undefined : audio.playingId}
        onPlay={(id) =>
          play(source.dialogue.findIndex((line) => line.id === id))
        }
        lines={source.dialogue.map((line, index) => ({
          id: line.id,
          speaker: line.speaker,
          audioLabel: 'Hear ' + line.speaker + '’s line',
          avatarUrl: portraits[line.speaker as keyof typeof portraits],
          side: index % 2 ? ('end' as const) : ('start' as const),
          content: line.text,
        }))}
      />
      {audio.error ? (
        <Common.Hint role="alert">{audio.error}</Common.Hint>
      ) : null}
    </SlidePage>
  )
}
