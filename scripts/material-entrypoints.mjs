import { fileURLToPath } from 'node:url'

// Exercise the package entry points in Storybook, Vitest and the standalone
// reader before a package exists on disk. Match exact public names only.
export const materialEntrypoints = [
  {
    find: /^@langyspace\/ui$/,
    replacement: fileURLToPath(new URL('../src/index.ts', import.meta.url)),
  },
]
