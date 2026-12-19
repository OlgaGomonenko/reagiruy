import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/icon.svg', 'mascot/*.webp'],
      manifest: {
        name: 'Реагируй! — химически возможно',
        short_name: 'Реагируй!',
        description: 'Тренажёр по школьной химии: короткие уроки каждый день, от символов элементов до задач ОГЭ',
        theme_color: '#08070f',
        background_color: '#08070f',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        lang: 'ru',
        icons: [
          { src: '/icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2,json}'],
        // Редкие наборы символов шрифтов браузер скачает сам, если понадобятся; в офлайн-кэш их не кладём
        globIgnores: ['**/*-vietnamese-*', '**/*-greek-*', '**/*-latin-ext-*'],
      },
    }),
  ],
})
