import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Project Pages URL: https://amit0604.github.io/amit0604/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/amit0604/',
})
