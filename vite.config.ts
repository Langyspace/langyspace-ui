import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { materialOpeningBootstrap } from './scripts/material-opening-bootstrap.mjs'
import { styledComponentsBuild } from './scripts/styled-components-build.mjs'

export default defineConfig({
  base: './',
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
      output: {
        // Keep the public entries. Let the consumer tree-shake each component independently.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
})
