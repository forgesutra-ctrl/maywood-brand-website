import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      // The main site, plus the standalone ads landing page at /free-3d-consultation
      input: ['index.html', 'free-3d-consultation/index.html'],
    },
  },
})
