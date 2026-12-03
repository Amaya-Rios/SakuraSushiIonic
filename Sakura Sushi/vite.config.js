import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Sakura Sushi',
        short_name: 'Sakura',
        description: 'Sistema interno de restaurante de sushi para administrador y sistema de pedidos',
        theme_color: '#0b0000',
        background_color: '#0b0000',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'sakura-sushi.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'sakura-sushi.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
