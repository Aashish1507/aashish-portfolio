import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { mediaStudioPlugin } from './vite-plugin-media-studio.ts'

export default defineConfig({
  plugins: [react(), mediaStudioPlugin()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
})
