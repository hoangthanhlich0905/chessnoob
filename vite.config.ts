import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { resolve } from 'node:path'
const base = '/chessnoob/'
export default defineConfig({
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/dexie/')) return 'storage'
          if (id.includes('/node_modules/chessops/')) return 'pgn'
        },
      },
    },
  },
  resolve: {
    alias: Object.fromEntries(
      ['models', 'content', 'engine', 'shared'].map((n) => [
        '@' + n,
        resolve('src', n === 'models' ? 'types' : n),
      ]),
    ),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'ChessNoob · Học cờ vua',
        short_name: 'ChessNoob',
        description: 'Học và luyện cờ vua bằng tiếng Việt',
        lang: 'vi',
        id: base,
        scope: base,
        start_url: base,
        display: 'standalone',
        theme_color: '#faf9f6',
        background_color: '#faf9f6',
        icons: [192, 512].flatMap((n) =>
          ['any', 'maskable'].map((purpose) => ({
            src:
              base +
              'icons/' +
              (purpose === 'any' ? 'icon' : purpose) +
              '-' +
              n +
              '.png',
            type: 'image/png',
            sizes: n + 'x' + n,
            purpose,
          })),
        ),
      },
      workbox: {
        clientsClaim: true,
        globPatterns: ['**/*.{html,js,css,png,svg,woff2,webp,txt}'],
        globIgnores: ['**/stockfish/**'],
        navigateFallback: base + 'index.html',
        runtimeCaching: [
          {
            urlPattern: /\/chessnoob\/stockfish\/.*\.(js|wasm)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'chessnoob-stockfish',
              cacheableResponse: { statuses: [200] },
            },
          },
        ],
      },
    }),
  ],
})
