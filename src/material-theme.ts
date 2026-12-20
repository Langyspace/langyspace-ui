import { resolveTheme as readTheme } from './foundations/theme/resolveTheme'

// Keep declaration references in existing components independent of this entry.
export const resolveTheme: typeof readTheme = readTheme
