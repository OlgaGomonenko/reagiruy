import type { Chapter } from '../../types'

/** Цвета акцента главы: основной, тень «нажимаемой» кнопки и мягкий фон */
export const ACCENTS: Record<Chapter['accent'], { main: string; dark: string; soft: string; gradient: string }> = {
  violet: { main: '#a855f7', dark: '#7e22ce', soft: 'rgb(168 85 247 / 0.16)', gradient: 'linear-gradient(135deg, #a855f7, #6366f1)' },
  cyan: { main: '#22d3ee', dark: '#0e7490', soft: 'rgb(34 211 238 / 0.14)', gradient: 'linear-gradient(135deg, #22d3ee, #3b82f6)' },
  green: { main: '#34d399', dark: '#047857', soft: 'rgb(52 211 153 / 0.14)', gradient: 'linear-gradient(135deg, #34d399, #14b8a6)' },
  amber: { main: '#fbbf24', dark: '#b45309', soft: 'rgb(251 191 36 / 0.14)', gradient: 'linear-gradient(135deg, #fbbf24, #f97316)' },
  flame: { main: '#fb923c', dark: '#c2410c', soft: 'rgb(251 146 60 / 0.14)', gradient: 'linear-gradient(135deg, #fb923c, #ec4899)' },
}
