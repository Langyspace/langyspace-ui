// Dedicated entry for lesson authors. Keep portal exports independent.
export { materialProfile } from './material-profile'
export * as MaterialLayout from './components/InteractiveMaterial/materialLayout'
export * as MeetingLayout from './meeting-layout'
export {
  CalendarDay,
  CalendarMonthGrid,
} from './components/Calendar/CalendarElements'
export {
  ExerciseSplit,
  DialogueGap,
  DialogueGapAnswer,
  PromptNumber,
  Prompt,
  PromptQuestion,
  PromptList,
  VocabularyControlGroup,
  WordCaption,
  regularVocabularyMaxWidth,
} from './components/Exercise/lessonParts'
export type { DialogueGapStyleProps } from './components/Exercise/LearningDialogue.types'
export { VocabularyControls } from './components/Exercise/VocabularyControls'
export { FlashcardSessionPreview } from './components/Flashcard/lessonParts'
export { ConnectionSignal } from './components/InteractiveMaterial/ConnectionSignal'
export {
  Bar as MeetingBar,
  Control as MeetingControl,
  Name as MeetingName,
} from './components/InteractiveMaterial/meetingFrameParts'
export {
  MaterialNumber,
  materialRecipe,
  MaterialSurface,
  MaterialStack,
} from './components/InteractiveMaterial/lessonParts'
export { SimulationIcon } from './components/InteractiveMaterial/SimulationIcon'
export { SlideAudioAction } from './components/Slide/SlideAudioAction'
export {
  SlideContent,
  SlideHeader,
  SlideTitleAction,
  SlideTitleText,
  SlideTitleRoot,
} from './components/Slide/lessonParts'
export { SlideTitle } from './components/Slide/SlideTitle'
export { useQuestionView } from './components/Slide/useQuestionView'
export { Phone as VoicePhone } from './components/VoiceMessage/phoneFrameParts'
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
