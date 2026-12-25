import { colors, palette, semantic } from './colors'

export const borders = {
  width: {
    none: '0',
    thin: '1px',
    medium: '2px',
  },
  style: {
    solid: 'solid',
  },
  subtle: `1px solid ${colors.border.subtle}`,
  default: `1px solid ${colors.border.default}`,
  strong: `1px solid ${colors.border.strong}`,
  inverse: `1px solid ${colors.border.inverse}`,
  accent: `1px solid ${colors.border.accent}`,
  focus: `2px solid ${colors.border.focus}`,
} as const

export const shadows = {
  none: 'none',
  xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
  sm: '0 4px 12px rgba(0, 0, 0, 0.07)',
  md: '0 12px 32px rgba(0, 0, 0, 0.1)',
  lg: '0 24px 64px rgba(0, 0, 0, 0.14)',
  focus: `0 0 0 3px ${colors.focusRing}`,
  focusHalo: `0 0 0 2px ${palette.white}, 0 0 0 5px ${semantic.focus.ring}`,
  floating: '0 20px 60px rgba(10, 10, 10, 0.18)',
  accent: '0 10px 30px rgba(0, 242, 234, 0.28)',
  card: '0 1px 0 rgba(10, 10, 10, 0.04), 0 1px 2px rgba(10, 10, 10, 0.04)',
  pop: '0 10px 30px rgba(10, 10, 10, 0.1), 0 2px 6px rgba(10, 10, 10, 0.06)',
  surface:
    '0 1px 0 rgba(10, 10, 10, 0.045), 0 12px 28px rgba(10, 10, 10, 0.05)',
  surfaceSoft:
    '0 1px 2px rgba(10, 10, 10, 0.04), 0 8px 18px rgba(10, 10, 10, 0.045)',
  popover:
    '0 16px 44px rgba(10, 10, 10, 0.16), 0 2px 8px rgba(10, 10, 10, 0.08)',
  drawer: '-16px 0 40px rgba(10, 10, 10, 0.1)',
} as const

export const gradients = {
  pinkRadial: `radial-gradient(circle at 30% 30%, ${palette.accent.pink} 0%, transparent 60%)`,
  darkHero: 'linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 50%, #2A0A14 100%)',
  profileRing:
    'conic-gradient(from 0deg, #FF1F5C 0deg, #F97316 120deg, #7C3AED 240deg, #FF1F5C 360deg)',
  profileAvatar: 'linear-gradient(135deg, #FF1F5C 0%, #F97316 100%)',
  deckWork: 'linear-gradient(135deg, #FF1F5C 0%, #F97316 100%)',
  deckAcademic: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)',
  deckTravel: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
  deckDaily: 'linear-gradient(135deg, #16A34A 0%, #15803D 100%)',
  deckGrammar: 'linear-gradient(135deg, #EA580C 0%, #C2410C 100%)',
  deckNumbers: 'linear-gradient(135deg, #0A0A0A 0%, #2A2A2A 100%)',
  storyFlash: 'linear-gradient(135deg, #FFE1EC 0%, #FFB3CD 100%)',
  storyShadow: 'linear-gradient(135deg, #E8FFFE 0%, #B3F0EC 100%)',
  storyChat: 'linear-gradient(135deg, #FEF3C7 0%, #FCD34D 100%)',
  storyLive: 'linear-gradient(135deg, #DCFCE7 0%, #86EFAC 100%)',
  storyMaterials: 'linear-gradient(135deg, #E8F7FC 0%, #93C5FD 100%)',
  storyQuiz: 'linear-gradient(135deg, #F3E8FF 0%, #C4B5FD 100%)',
} as const

// Dialog presentation is a component contract; products supply values, never private selectors.
