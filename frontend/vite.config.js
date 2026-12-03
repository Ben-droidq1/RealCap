import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base keeps `vite build` output portable (open dist/index.html on any host).
  base: './',
  server: {
    port: 5173,
  },
})
