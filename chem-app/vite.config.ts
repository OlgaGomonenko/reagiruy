import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

/**
 * Адрес сайта для превью ссылок в чатах: SITE_URL=https://… npm run build.
 * Telegram и VK требуют полный адрес картинки; без SITE_URL останется относительный путь.
 */
/**
 * Подпапка сайта: BASE_PATH=/reagiruy/ для GitHub Pages (имя.github.io/reagiruy/).
 * По умолчанию сайт в корне адреса, как на Netlify.
 */
const BASE = (process.env.BASE_PATH ?? '/').replace(/\/?$/, '/')

/** GitHub Pages не знает про _redirects: прямые ссылки (/study, /lesson/…) отдаём через 404.html — копию index.html */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404',
    apply: 'build',
    configResolved: (config) => {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle: () => {
      fs.copyFileSync(path.join(outDir, 'index.html'), path.join(outDir, '404.html'))
    },
  }
}

function siteUrl(): Plugin {
  // Без SITE_URL — путь от корня с учётом подпапки
  const url = (process.env.SITE_URL || BASE).replace(/\/$/, '')
  return { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url) }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    tailwindcss(),
    siteUrl(),
    spaFallback(),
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
        start_url: BASE,
        scope: BASE,
        lang: 'ru',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2,json}'],
        // Редкие наборы символов шрифтов браузер скачает сам, если понадобятся; в офлайн-кэш их не кладём
        globIgnores: ['**/*-vietnamese-*', '**/*-greek-*', '**/*-latin-ext-*', '**/og-image.png', '**/icons/*.png'],
      },
    }),
  ],
})
