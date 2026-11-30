/** Keep browser suggestions and keyboard corrections out of lesson responses. */
export const materialInputAttributes = {
  autoComplete: 'off',
  autoCorrect: 'off',
  autoCapitalize: 'none',
  spellCheck: false,
} as const
