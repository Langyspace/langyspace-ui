// Dedicated entry for lesson authors. Keep portal exports independent.
export { materialProfile } from './material-profile'
export * as MaterialLayout from './material-layout'
export * as MeetingLayout from './meeting-layout'
export {
  CalendarDay,
  CalendarMonthGrid,
} from './components/Calendar/CalendarElements'
export { Split as ExerciseSplit } from './components/Exercise/ExercisePanel.styles'
export type { DialogueGapStyleProps } from './components/Exercise/LearningDialogue.types'
export {
  DialogueGap,
  DialogueGapAnswer,
} from './components/Exercise/LearningDialogueGap.styles'
export {
  Number as PromptNumber,
  Prompt,
  PromptQuestion,
  PromptList,
} from './components/Exercise/PromptList.styles'
export { VocabularyControls } from './components/Exercise/VocabularyControls'
export { Controls as VocabularyControlGroup } from './components/Exercise/VocabularyControls.styles'
export {
  WordCaption,
  regularVocabularyMaxWidth,
} from './components/Exercise/VocabularyGrid.styles'
export { FlashcardSessionPreview } from './components/Flashcard/FlashcardSessionPreview.styles'
export { ConnectionSignal } from './components/InteractiveMaterial/ConnectionSignal'
export {
  Bar as MeetingBar,
  Control as MeetingControl,
  Name as MeetingName,
} from './components/InteractiveMaterial/InterviewSimulation.styles'
export {
  Number as MaterialNumber,
  recipe as materialRecipe,
  Surface as MaterialSurface,
  Stack as MaterialStack,
} from './components/InteractiveMaterial/Material.shared.styles'
export { SimulationIcon } from './components/InteractiveMaterial/SimulationIcon'
export { SlideAudioAction } from './components/Slide/SlideAudioAction'
export {
  Content as SlideContent,
  Header as SlideHeader,
} from './components/Slide/SlidePage.styles'
export { SlideTitle } from './components/Slide/SlideTitle'
export {
  Action as SlideTitleAction,
  Text as SlideTitleText,
  Title as SlideTitleTitle,
} from './components/Slide/SlideTitle.styles'
export { useQuestionView } from './components/Slide/useQuestionView'
export { Phone as VoicePhone } from './components/VoiceMessage/VoiceMessageExercise.styles'
export { applicationPhone } from './foundations/layout/applicationPhone'
export { slidePairedTracks } from './foundations/layout/slideColumns'
export type { SlideColumns } from './foundations/layout/slideColumns'
export { resolveSlideTheme } from './foundations/theme/resolveSlideTheme'
export { resolveTheme } from './material-theme'
export { PictureImage } from './internal/PictureImage'
export type { PictureImageProps } from './internal/PictureImage.types'
export {
  reportMaterialError,
  setMaterialErrorReporter,
} from './internal/materialErrorReporting'
export { materialInputAttributes } from './internal/materialInputAttributes'
export {
  playPreparedAudio,
  pausePreparedAudio,
} from './internal/playPreparedAudio'
export {
  resetPreparedAudio,
  usePreparedAudio,
} from './internal/usePreparedAudio'
export { useRecordedAudio } from './internal/useRecordedAudio'
export type {
  RecordedAudioLine,
  PreparedRecording,
} from './internal/useRecordedAudio.types'
