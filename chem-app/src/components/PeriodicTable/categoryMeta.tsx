import type { ElementCategory } from '../../types'

/** Описание визуального стиля и русской подписи для каждой категории элементов */
export interface CategoryStyle {
  label: string
  /** Насыщенный акцентный цвет категории (используется для точки-легенды и текста) */
  accent: string
  /** Полупрозрачный фон ячейки на основе акцентного цвета */
  bg: string
  /** Цвет рамки ячейки */
  border: string
}

/**
 * Палитра категорий подобрана отдельно от общей темы приложения (lab-*),
 * чтобы 10 категорий были явно различимы на тёмном фоне.
 */
export const categoryStyles: Record<ElementCategory, CategoryStyle> = {
  'alkali-metal': {
    label: 'Щелочные металлы',
    accent: '#f87171',
    bg: 'rgba(248, 113, 113, 0.18)',
    border: 'rgba(248, 113, 113, 0.55)',
  },
  'alkaline-earth-metal': {
    label: 'Щёлочноземельные металлы',
    accent: '#fb923c',
    bg: 'rgba(251, 146, 60, 0.18)',
    border: 'rgba(251, 146, 60, 0.55)',
  },
  'transition-metal': {
    label: 'Переходные металлы',
    accent: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.18)',
    border: 'rgba(251, 191, 36, 0.55)',
  },
  'post-transition-metal': {
    label: 'Постпереходные металлы',
    accent: '#a3e635',
    bg: 'rgba(163, 230, 53, 0.18)',
    border: 'rgba(163, 230, 53, 0.55)',
  },
  metalloid: {
    label: 'Металлоиды',
    accent: '#34d399',
    bg: 'rgba(52, 211, 153, 0.18)',
    border: 'rgba(52, 211, 153, 0.55)',
  },
  nonmetal: {
    label: 'Неметаллы',
    accent: '#22d3ee',
    bg: 'rgba(34, 211, 238, 0.18)',
    border: 'rgba(34, 211, 238, 0.55)',
  },
  halogen: {
    label: 'Галогены',
    accent: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.18)',
    border: 'rgba(56, 189, 248, 0.55)',
  },
  'noble-gas': {
    label: 'Благородные газы',
    accent: '#818cf8',
    bg: 'rgba(129, 140, 248, 0.18)',
    border: 'rgba(129, 140, 248, 0.55)',
  },
  lanthanide: {
    label: 'Лантаноиды',
    accent: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.18)',
    border: 'rgba(192, 132, 252, 0.55)',
  },
  actinide: {
    label: 'Актиноиды',
    accent: '#f472b6',
    bg: 'rgba(244, 114, 182, 0.18)',
    border: 'rgba(244, 114, 182, 0.55)',
  },
  unknown: {
    label: 'Неизвестно',
    accent: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.18)',
    border: 'rgba(148, 163, 184, 0.55)',
  },
}

/** Порядок категорий для отображения в легенде/фильтре */
export const categoryOrder: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth-metal',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
  'unknown',
]

const phaseLabels: Record<string, string> = {
  solid: 'твёрдое',
  liquid: 'жидкое',
  gas: 'газообразное',
  unknown: 'неизвестно',
}

export function phaseLabel(phase: string): string {
  return phaseLabels[phase] ?? 'неизвестно'
}

/** Переводит температуру из Кельвинов в градусы Цельсия (округление до десятых) */
export function kelvinToCelsius(k: number): number {
  return Math.round((k - 273.15) * 10) / 10
}
