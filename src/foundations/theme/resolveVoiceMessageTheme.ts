import { resolveTheme } from './resolveTheme'
import { theme } from './theme'

export const resolveVoiceMessageTheme = (
  props: Parameters<typeof resolveTheme>[0],
) => resolveTheme(props).voiceMessage ?? theme.voiceMessage
