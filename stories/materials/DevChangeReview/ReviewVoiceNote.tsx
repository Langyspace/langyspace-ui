import { voiceMessageTranscriptLabels } from '../shared/voiceMessageLabels'
import { ThemeProvider } from 'styled-components'
import { VoiceMessageExercise } from '../../../src/components/VoiceMessage/VoiceMessageExercise'
import { QuestionList } from '../../../src/components/Exercise/QuestionList'
import { portraits } from './practice'
import { lessonVoiceMessageTheme } from '../shared/deviceTheme'
import { recordings } from './recordings'
import source from './content.json'

export function ReviewVoiceNote({ active }: { active: boolean }) {
  const note = source.note
  const clip = recordings.find((item) => item.id === note.id)
  return (
    <ThemeProvider theme={lessonVoiceMessageTheme}>
      <VoiceMessageExercise
        active={active}
        layout="balanced"
        contact={{
          name: note.speaker,
          avatarUrl: portraits.Priya,
          status: 'online',
        }}
        greeting={{ text: 'Just spoke to QA', timestamp: '11:05' }}
        audio={{
          id: note.id,
          src: clip?.src,
          transcript: note.text,
          timestamp: '11:06',
        }}
        transcriptReveal="third-listen"
        questions={[]}
        onAnswer={() => {}}
        footer={<QuestionList density="compact" items={source.noteQuestions} />}
        labels={{
          play: 'Play voice note',
          pause: 'Pause voice note',
          replay: 'Replay voice note',
          loading: 'Loading audio',
          speed: 'Speed',
          transcript: 'Transcript',
          ...voiceMessageTranscriptLabels,
          transcriptHidden: 'Transcript after three complete listens',
          audioUnavailable: 'This recording is not available',
          audioError: 'Audio could not play. Please retry',
          retry: 'Retry audio',
          correct: 'Correct',
          incorrect: 'Try again',
          questions: 'Questions',
          conversation: `Conversation with ${note.speaker}`,
        }}
      />
    </ThemeProvider>
  )
}
