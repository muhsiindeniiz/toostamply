import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/') || id.includes('node_modules/react-router')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/lucide-react') || id.includes('node_modules/class-variance-authority') || id.includes('node_modules/clsx') || id.includes('node_modules/tailwind-merge')) {
            return 'ui-vendor'
          }
          if (id.includes('node_modules/chroma-js') || id.includes('node_modules/culori')) {
            return 'color-libs'
          }
          if (id.includes('node_modules/qr-code-styling')) {
            return 'qr-lib'
          }
          if (id.includes('node_modules/@react-pdf')) {
            return 'pdf-lib'
          }
        },
      },
    },
    target: 'esnext',
    cssMinify: 'lightningcss',
  },
})
