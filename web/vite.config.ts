import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/icon.svg', 'search-index.json'],
      manifest: {
        name: '数学世界',
        short_name: '数学世界',
        description: '从小学到大学高数的完整数学复习资料',
        theme_color: '#1E3A5F',
        background_color: '#FAF8F5',
        display: 'standalone',
        lang: 'zh-CN',
        start_url: '/',
        icons: [
          { src: '/icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: '/icons/icon.svg', sizes: '512x512', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,ico,svg,css,js,json}'],
        globIgnores: ['**/assets/c*-*.js', '**/assets/c*-*.json'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/assets\/c.+-\w+\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'mathworld-content',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'mathworld-fonts',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/npm\/lxgw-wenkai-webfont.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'mathworld-fonts',
              expiration: { maxEntries: 5, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /search-index\.json$/,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'mathworld-search' },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, '../shared'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          katex: ['katex'],
          zustand: ['zustand'],
        },
      },
    },
  },
  server: {
    port: 5173,
    fs: { allow: ['..'] },
  },
});
