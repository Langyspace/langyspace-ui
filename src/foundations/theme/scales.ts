export const breakpoints = {
  phonePreview: '200px',
  xs: '360px',
  sm: '640px',
  md: '768px',
  mobileShell: '900px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

// Height thresholds for short landscape phones and tall tablets in practice layouts.

export const viewportHeights = {
  xs: '500px',
  sm: '620px',
  md: '700px',
  lg: '760px',
  tall: '761px',
  xl: '880px',
} as const

export const typography = {
  fontFamily: {
    sans: "'Montserrat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    heading:
      "'Montserrat', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
  },
  fontSize: {
    '2xs': '0.6875rem',
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '2rem',
    '4xl': '2.5rem',
    '5xl': '3.5rem',
    '6xl': '4.5rem',
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.1,
    snug: 1.25,
    normal: 1.5,
    relaxed: 1.7,
  },
  letterSpacing: {
    normal: '0',
    wide: '0.01em',
  },
} as const

const baseSpacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const

type BaseSpacingKey = keyof typeof baseSpacing

const fluidBlockSpace = (
  min: BaseSpacingKey,
  preferred: string,
  max: BaseSpacingKey,
) => `clamp(${baseSpacing[min]}, ${preferred}, ${baseSpacing[max]})`

export const spacing = {
  ...baseSpacing,
  responsive: {
    // Fluid block-axis rhythm for page, panel, section, and large form spacing.
    block: {
      xs: fluidBlockSpace(2, '1.5svh', 3),
      sm: fluidBlockSpace(4, '2.5svh', 5),
      md: fluidBlockSpace(4, '2.5svh', 6),
      lg: fluidBlockSpace(4, '3svh', 6),
      xl: fluidBlockSpace(6, '4svh', 8),
      '2xl': fluidBlockSpace(6, '4svh', 10),
      '3xl': fluidBlockSpace(8, '5svh', 10),
      '4xl': fluidBlockSpace(12, '8svh', 20),
    },
    // Tighter block-axis rhythm for mobile shells and short viewports.
    compactBlock: {
      xs: fluidBlockSpace(2, '1.25svh', 3),
      sm: fluidBlockSpace(3, '2svh', 4),
      md: fluidBlockSpace(3, '2.5svh', 5),
      lg: fluidBlockSpace(3, '3svh', 5),
      xl: fluidBlockSpace(4, '3.5svh', 8),
      '2xl': fluidBlockSpace(5, '4svh', 10),
      '3xl': fluidBlockSpace(6, '5svh', 12),
      '4xl': fluidBlockSpace(8, '6svh', 16),
    },
  },
} as const

export const radius = {
  none: '0',
  xs: '0.125rem',
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  control: '0.625rem',
  card: '0.875rem',
  pill: '999px',
  circle: '50%',
} as const

export const transitions = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    spinner: '0.8s',
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    entrance: 'cubic-bezier(0, 0, 0, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
  },
  property: {
    colors:
      'color 150ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms cubic-bezier(0.2, 0, 0, 1), border-color 150ms cubic-bezier(0.2, 0, 0, 1)',
    shadow: 'box-shadow 200ms cubic-bezier(0.2, 0, 0, 1)',
    transform: 'transform 200ms cubic-bezier(0.2, 0, 0, 1)',
    interactive:
      'color 150ms cubic-bezier(0.2, 0, 0, 1), background-color 150ms cubic-bezier(0.2, 0, 0, 1), border-color 150ms cubic-bezier(0.2, 0, 0, 1), box-shadow 200ms cubic-bezier(0.2, 0, 0, 1), transform 200ms cubic-bezier(0.2, 0, 0, 1)',
  },
} as const

export const sizes = {
  container: {
    xs: '20rem',
    sm: '30rem',
    md: '48rem',
    lg: '70.375rem',
    xl: '86rem',
  },
  headerHeight: '4.6rem',
  sidebarWidth: '15.5rem',
  densityRow: '4rem',
  control: {
    sm: '2rem',
    md: '2.5rem',
    lg: '3rem',
    xl: '3.5rem',
  },
  field: {
    sm: '2.5rem',
    md: '2.75rem',
    lg: '3.5rem',
  },
  icon: {
    xs: '0.875rem',
    sm: '1rem',
    md: '1.25rem',
    lg: '1.5rem',
  },
} as const
