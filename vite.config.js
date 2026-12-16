import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
  build: {
    rollupOptions: {
      output: {
        // Long-cacheable vendor chunks: each library lands in its own file so
        // repeat visits only re-download app code, and the browser parses
        // several smaller files in parallel instead of one 388 KB bundle.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (/node_modules[\\/](react|react-dom|scheduler|prop-types)[\\/]/.test(id)) return 'react-vendor'
          if (/node_modules[\\/](lucide-react|react-icons)[\\/]/.test(id)) return 'icons'
          if (/node_modules[\\/]aos[\\/]/.test(id)) return 'aos'
          return undefined
        },
      },
    },
  },
})
