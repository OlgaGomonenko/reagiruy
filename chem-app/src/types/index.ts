// Общие типы данных проекта. Используются во всех трёх модулях.

/** Категория химического элемента в таблице Менделеева */
export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown'

export interface ChemicalElement {
  atomicNumber: number
  symbol: string
  name: string
  /** Международное (латинское) название — от него образован символ элемента, например Aurum → Au */
  nameLatin: string
  atomicMass: number
  category: ElementCategory
  group: number | null
  period: number
  /** Ряд для лантаноидов/актиноидов, отображаемых отдельным блоком (8, 9) */
  displayRow?: number
  /** Позиция в отдельном блоке лантаноидов/актиноидов (1..15) */
  displayCol?: number
  phase: 'solid' | 'liquid' | 'gas' | 'unknown'
  meltingPointK: number | null
  boilingPointK: number | null
  density: number | null
  summary: string
  realLifeExamples: string
}

/** Тип химической среды по значению pH */
export type PhEnvironment = 'acidic' | 'neutral' | 'basic'

export interface Substance {
  id: string
  name: string
  ph: number
  environment: PhEnvironment
  description: string
}

export type IndicatorId = 'litmus' | 'phenolphthalein' | 'methyl-orange'

export interface IndicatorColorRange {
  maxPh: number
  color: string
  label: string
}

export interface Indicator {
  id: IndicatorId
  name: string
  /** Диапазоны цвета, отсортированные по возрастанию maxPh; последний диапазон покрывает всё, что выше */
  ranges: IndicatorColorRange[]
  neutralColor: string
  description: string
}

export type ReactionEffectType =
  | 'bubbles'
  | 'precipitate'
  | 'flash'
  | 'smoke'
  | 'color-change'
  | 'none'

export interface Reaction {
  id: string
  substanceA: string
  substanceB: string
  equation: string
  effectType: ReactionEffectType
  description: string
  realLife: string
  videoUrl: string
}
