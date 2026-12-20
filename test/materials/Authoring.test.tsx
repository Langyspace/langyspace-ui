import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import {
  CalendarDay,
  CalendarMonthGrid,
  VocabularyControls,
  ConnectionSignal,
  SimulationIcon,
  SlideAudioAction,
  SlideTitle,
  PictureImage,
  materialProfile,
  MaterialLayout,
  MeetingLayout,
  useRecordedAudio,
  reportMaterialError,
  setMaterialErrorReporter,
} from '@langyspace/ui/materials'
import { Stack } from '../../src/components/InteractiveMaterial/Material.shared.styles'
import { Meet } from '../../src/components/InteractiveMaterial/InterviewSimulation.styles'
import { useRecordedAudio as recording } from '../../src/internal/useRecordedAudio'
import * as errors from '../../src/internal/materialErrorReporting'
it('preserves the single recording cache, reporter and styled component instances', () => {
  expect(useRecordedAudio).toBe(recording)
  expect(reportMaterialError).toBe(errors.reportMaterialError)
  expect(setMaterialErrorReporter).toBe(errors.setMaterialErrorReporter)
  expect(MaterialLayout.Stack).toBe(Stack)
  expect(MeetingLayout.Meet).toBe(Meet)
})
it('renders a lesson without a provider or an audio side effect', () => {
  const html = renderToStaticMarkup(
    <>
      <CalendarMonthGrid>
        <CalendarDay day="7">Wednesday</CalendarDay>
      </CalendarMonthGrid>
      <SlideTitle
        title="Listening"
        action={
          <SlideAudioAction
            context="Sample"
            status="idle"
            onClick={() => {
              throw Error('unexpected audio')
            }}
          />
        }
      />
      <VocabularyControls showInitial={false} onToggleInitial={() => {}} />
      <PictureImage src={materialProfile} alt="Sample profile" />
      <SimulationIcon name="mic" />
      <ConnectionSignal />
    </>,
  )
  for (const label of [
    'Sample profile',
    'Bad signal',
    'Play dialogue: Sample',
    'Wednesday',
    'Listening',
  ])
    expect(html).toContain(label)
})
