import { packageAssetUrls } from './scripts/package-asset-urls.mjs'
import { materialEntrypoints } from './scripts/material-entrypoints.mjs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { materialOpeningBootstrap } from './scripts/material-opening-bootstrap.mjs'
import { styledComponentsBuild } from './scripts/styled-components-build.mjs'

export default defineConfig({
  resolve: { alias: materialEntrypoints },
  base: './',
  plugins: [
    { ...materialOpeningBootstrap(), apply: 'serve' },
    styledComponentsBuild(),
    packageAssetUrls(),
    react(),
  ],
  build: {
    lib: {
      entry: {
        form: 'src/form.ts',
        index: 'src/index.ts',
        materials: 'src/materials.ts',
      },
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
        chunkFileNames: 'chunks/[name].js',
        // Keep the portal entry cacheable independently of lesson changes.
        // Shared dependencies must stay shared, including the audio registry.
        codeSplitting: {
          groups: [
            {
              name: 'lessons',
              test: /[/\\]src[/\\](?:materials\.ts$|components[/\\](?:Slide|InteractiveMaterial|Exercise|VoiceMessage)[/\\])/,
              entriesAware: true,
            },
          ],
        },
      },
    },
  },
})
