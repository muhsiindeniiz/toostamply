import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import vitePrerender from 'vite-plugin-prerender'
import path from 'path'

const STATIC_ROUTES = [
  '/',
  '/signatures',
  '/email-signature-generator',
  '/free-email-signature',
  '/professional-email-signature-examples',
  '/how-to-add-to-gmail',
  '/how-to-add-to-outlook',
  '/how-to-add-to-apple-mail',
  '/palette',
  '/color-palette-generator',
  '/color-palette-from-image',
  '/tailwind-color-palette-generator',
  '/color-wheel',
  '/color-schemes',
  '/soft-autumn-color-palette',
  '/deep-autumn-color-palette',
  '/warm-autumn-color-palette',
  '/autumn-color-palette',
  '/soft-summer-color-palette',
  '/summer-color-palette',
  '/spring-color-palette',
  '/deep-winter-color-palette',
  '/winter-color-palette',
  '/pastel-color-palette',
  '/blue-color-palette',
  '/green-color-palette',
  '/pink-color-palette',
  '/invoice',
  '/invoice-generator',
  '/invoice-template',
  '/free-invoice-template',
  '/how-to-make-an-invoice',
  '/invoice/guide-freelancer',
  '/invoice/guide-small-business',
  '/gradient',
  '/gradient/guide-oklch',
  '/gradient/guide-mesh',
  '/gradient/guide-animated',
  '/gradient/ui-gradients',
  '/gradient/grabient',
  '/gradient/web-gradients',
  '/gradient/coolhue',
  '/gradient/buttons',
  '/qr',
  '/qr-scanner',
  '/qr-code-reader',
  '/wifi-qr-code-generator',
  '/qr-code-business-card',
  '/bulk-qr-code-generator',
  '/blog',
  '/about',
  '/privacy',
]

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    vitePrerender({
      staticDir: path.join(__dirname, 'dist'),
      routes: STATIC_ROUTES,
      renderer: new vitePrerender.PuppeteerRenderer({
        renderAfterDocumentEvent: 'render-event',
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      }),
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/react-router')) {
            return 'router-vendor'
          }
          if (id.includes('node_modules/lucide-react') || id.includes('node_modules/class-variance-authority') || id.includes('node_modules/clsx') || id.includes('node_modules/tailwind-merge')) {
            return 'ui-vendor'
          }
          if (id.includes('node_modules/@react-pdf') || id.includes('node_modules/@pdf-lib') || id.includes('node_modules/pdf-')) {
            return 'pdf-vendor'
          }
          if (id.includes('node_modules/firebase')) {
            return 'firebase-vendor'
          }
          if (id.includes('node_modules/jszip')) {
            return 'jszip-vendor'
          }
        },
      },
    },
    target: 'esnext',
    cssMinify: 'lightningcss',
  },
})
