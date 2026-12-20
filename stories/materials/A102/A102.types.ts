import type {
  RecordedAudioLine,
  useRecordedAudio,
} from '@langyspace/ui/materials'
export interface A102LessonProps {
  initialPageId?: string
  learnerName?: string
  studentPortalOrigin?: string
}
export type A102Speech = ReturnType<typeof useRecordedAudio>
export interface SymbolItem extends RecordedAudioLine {
  symbol: string
  word: string
}

export interface ContactCheck extends RecordedAudioLine {
  field?: 'first' | 'last' | 'phone'
  reply?: string
}
