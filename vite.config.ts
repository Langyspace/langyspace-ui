import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { materialOpeningBootstrap } from './scripts/material-opening-bootstrap.mjs'
import { styledComponentsBuild } from './scripts/styled-components-build.mjs'

/** Lesson sources import the public package name; inside this repository it is the library source. */
export const publicPackageAlias = {
  '@langyspace/ui': fileURLToPath(new URL('./src/index.ts', import.meta.url)),
}

export default defineConfig({
  base: './',
  resolve: { alias: publicPackageAlias },
  plugins: [
    { ...materialOpeningBootstrap(), apply: 'serve' },
    styledComponentsBuild(),
    react(),
  ],
  build: {
    minify: 'terser',
    terserOptions: { ecma: 2020, compress: { passes: 3 } },
    lib: {
      entry: { form: 'src/form.ts', index: 'src/index.ts' },
      fileName: (_format, entryName) => `${entryName}.js`,
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-hook-form',
        'react/jsx-runtime',
        'styled-components',
      ],
      output: { chunkFileNames: 'chunks/[name].js' },
    },
  },
})
