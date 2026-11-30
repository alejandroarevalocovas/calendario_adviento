import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Fecha y hora de compilación (hora de Madrid), visible al final de Ajustes
const VERSION = new Date().toLocaleString('es-ES', {
  timeZone: 'Europe/Madrid',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

export default defineConfig({
  define: { __VERSION__: JSON.stringify(VERSION) },
  base: '/calendario_adviento/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png', 'favicon.svg'],
      manifest: {
        name: 'Calendario de Xisca',
        short_name: 'Calendario',
        description: 'El calendario de adviento de Xisca',
        lang: 'es',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0a1633',
        theme_color: '#0a1633',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})
