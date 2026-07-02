import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Keep chunks reasonable for a single-page marketing site
    chunkSizeWarningLimit: 800
  },
  server: {
    port: 5173,
    open: false
  },
  preview: {
    port: 4173
  }
})
