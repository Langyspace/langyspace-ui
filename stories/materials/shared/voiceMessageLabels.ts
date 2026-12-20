import type { VoiceMessageLabels } from '@langyspace/ui'

/** Shared English actions for the canonical per-recording transcript control. */
export const voiceMessageTranscriptLabels = {
  showTranscript: 'Show transcript',
  hideTranscript: 'Hide transcript',
} satisfies Pick<VoiceMessageLabels, 'showTranscript' | 'hideTranscript'>
