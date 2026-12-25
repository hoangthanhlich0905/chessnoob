import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  base: '/chessnoob/',
  resolve: {
    alias: {
      '@content': path.resolve(import.meta.dirname, 'src/content'),
      '@engine': path.resolve(import.meta.dirname, 'src/engine'),
      '@features': path.resolve(import.meta.dirname, 'src/features'),
      '@shared': path.resolve(import.meta.dirname, 'src/shared'),
      '@models': path.resolve(import.meta.dirname, 'src/types'),
    },
  },
  preview: {
    host: 'localhost',
    allowedHosts: true,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        id: '/chessnoob/',
        name: 'ChessNoob — Học Cờ Vua Thực Chiến',
        short_name: 'ChessNoob',
        description:
          'Lộ trình tự học cờ vua khoa học, miễn phí, hoạt động 100% ngoại tuyến với Khai cuộc Trắng/Đen, FSRS và Đấu Trường Giải Đề.',
        lang: 'vi',
        start_url: '/chessnoob/',
        scope: '/chessnoob/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F7F5F0',
        theme_color: '#2C7A57',
        categories: ['education', 'games'],
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/maskable-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'icons/maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,wav}'],
        globIgnores: ['**/stockfish/**'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes('/stockfish/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'chessnoob-stockfish-cache',
              expiration: {
                maxEntries: 6,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
});
