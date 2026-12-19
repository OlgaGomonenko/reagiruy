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

// ───────────── Обучение: задания, уроки, главы ─────────────

/** Вопрос с выбором одного варианта */
export interface ChoiceQuestion {
  kind: 'choice'
  id: string
  /** Короткая метка темы над вопросом, например «Символы» */
  tag: string
  prompt: string
  /** Крупная «карточка» в вопросе: символ элемента или формула */
  display?: string
  /** Колба с раствором: цвет жидкости и его название (задания с индикаторами) */
  flask?: { color: string; label: string }
  options: string[]
  correctIndex: number
  explain: string
}

/** Вопрос с вводом ответа с клавиатуры */
export interface InputQuestion {
  kind: 'input'
  id: string
  tag: string
  prompt: string
  display?: string
  placeholder: string
  /** Допустимые ответы, сравниваются точно (регистр важен: Na, а не NA) */
  answers: string[]
  /** Числовой ответ: 58,5 = 58.5, единицы измерения после числа не мешают */
  numeric?: boolean
  explain: string
}

/** Сопоставление пар: левый столбец ↔ правый столбец */
export interface MatchQuestion {
  kind: 'match'
  id: string
  tag: string
  prompt: string
  pairs: [string, string][]
  explain: string
}

/** Часть формулы: элемент или ион с подписью валентности (III) или заряда (2-) */
export interface FormulaPart {
  text: string
  /** Сложный ион (SO4, NH4): при индексе больше 1 берётся в скобки */
  poly?: boolean
  valence?: string
  charge?: string
}

/** Собери формулу: ученик подбирает индексы кнопками − и + */
export interface FormulaQuestion {
  kind: 'formula'
  id: string
  tag: string
  prompt: string
  parts: [FormulaPart, FormulaPart]
  answer: [number, number]
  explain: string
}

/** Расставь коэффициенты в уравнении реакции */
export interface BalanceQuestion {
  kind: 'balance'
  id: string
  tag: string
  prompt: string
  left: string[]
  right: string[]
  /** Наименьшие целые коэффициенты: сначала левая часть, потом правая */
  answer: number[]
  explain: string
}

export type Question = ChoiceQuestion | InputQuestion | MatchQuestion | FormulaQuestion | BalanceQuestion

/** Карточка теории перед заданиями урока */
export interface TheoryCard {
  title: string
  /** Абзацы обычного текста; **жирный** выделяется звёздочками */
  paragraphs: string[]
  /** Примеры «крупно»: символ — пояснение */
  examples?: { big: string; caption: string }[]
}

export interface Lesson {
  id: string
  title: string
  /** «Символ» урока на клетке карты, как у элемента: H, Fe, Z… */
  code: string
  theory: TheoryCard
  /** Сколько заданий в уроке */
  size: number
  /** Генерирует свежий набор заданий при каждом запуске */
  makeQuestions: (size: number) => Question[]
}

export interface Chapter {
  id: string
  title: string
  subtitle: string
  /** Акцент главы: violet | cyan | green | amber | flame */
  accent: 'violet' | 'cyan' | 'green' | 'amber' | 'flame'
  lessons: Lesson[]
  /** true — глава ещё в разработке, показывается замком «скоро» */
  comingSoon?: boolean
}
