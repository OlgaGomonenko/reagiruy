// Растворы, среда и индикаторы.
// Цвета индикаторов — по школьной таблице. Метилоранж в нейтральной среде
// в разных пособиях то оранжевый, то жёлтый, поэтому о нём в нейтральной среде не спрашиваем.
// Вещества «на грани» (pH от 6 до 8, кроме чистой воды) в вопросы о среде не берём.
import type { ChoiceQuestion, InputQuestion } from '../../types'
import substances from '../../data/substances.json'
import indicators from '../../data/indicators.json'
import { makeOptions, pick } from '../random'
import { ru } from '../chem'

export type Medium = 'кислая' | 'нейтральная' | 'щелочная'
const MEDIA: Medium[] = ['кислая', 'нейтральная', 'щелочная']

type IndicatorId = 'litmus' | 'phenolphthalein' | 'methyl-orange'

/** Цвет индикатора в каждой среде; null — не спрашиваем */
export const INDICATOR_COLORS: Record<IndicatorId, { name: string; colors: Record<Medium, string | null> }> = {
  litmus: { name: 'лакмус', colors: { кислая: 'красный', нейтральная: 'фиолетовый', щелочная: 'синий' } },
  phenolphthalein: { name: 'фенолфталеин', colors: { кислая: 'бесцветный', нейтральная: 'бесцветный', щелочная: 'малиновый' } },
  'methyl-orange': { name: 'метилоранж', colors: { кислая: 'красный', нейтральная: null, щелочная: 'жёлтый' } },
}

/** Типичный pH для каждой среды — по нему берём цвет колбы из indicators.json */
const SAMPLE_PH: Record<Medium, number> = { кислая: 2, нейтральная: 7, щелочная: 12 }

function flaskColor(id: IndicatorId, medium: Medium): string {
  const ind = indicators.find((i) => i.id === id)!
  const ph = SAMPLE_PH[medium]
  return (ind.ranges.find((r) => ph <= r.maxPh) ?? ind.ranges[ind.ranges.length - 1]).color
}

const COLOR_FORMS: Record<string, string> = {
  красный: 'красным',
  фиолетовый: 'фиолетовым',
  синий: 'синим',
  малиновый: 'малиновым',
  жёлтый: 'жёлтым',
}

export function mediumByPh(): ChoiceQuestion {
  const medium = pick(MEDIA)
  const ph = medium === 'нейтральная' ? 7 : medium === 'кислая' ? pick([1, 2, 3, 4, 5]) : pick([9, 10, 11, 12, 13])
  return {
    kind: 'choice', id: `ph-${ph}`, tag: 'Шкала pH',
    prompt: `Какая среда у раствора с pH = ${ph}?`,
    options: MEDIA.map((m) => m[0].toUpperCase() + m.slice(1)), correctIndex: MEDIA.indexOf(medium),
    explain: `pH < 7 — среда кислая, pH = 7 — нейтральная, pH > 7 — щелочная. Здесь pH = ${ph}, среда ${medium}.`,
  }
}

const CLEAR = substances.filter((s) => s.ph === 7 || s.ph <= 5 || s.ph >= 8.3)
const mediumOf = (ph: number): Medium => (ph < 7 ? 'кислая' : ph > 7 ? 'щелочная' : 'нейтральная')
/** Название без формулы в скобках: «Соляная кислота (HCl)» → «Соляная кислота» */
const plainName = (name: string) => name.replace(/\s*\(.*\)$/, '')

export function substanceMedium(): ChoiceQuestion {
  const s = pick(CLEAR)
  const medium = mediumOf(s.ph)
  return {
    kind: 'choice', id: `subst-${s.id}`, tag: 'Шкала pH',
    prompt: `Какая среда у вещества «${plainName(s.name)}»?`,
    options: MEDIA.map((m) => m[0].toUpperCase() + m.slice(1)), correctIndex: MEDIA.indexOf(medium),
    explain: `pH ≈ ${ru(s.ph)} — среда ${medium}.`,
  }
}

/** Индикатор в колбе изменил цвет — определи среду */
export function mediumByIndicator(): ChoiceQuestion {
  // Фенолфталеин бесцветен и в кислой, и в нейтральной среде — тогда спрашиваем только про щелочную
  const id = pick<IndicatorId>(['litmus', 'litmus', 'phenolphthalein', 'methyl-orange'])
  const ind = INDICATOR_COLORS[id]
  const media = MEDIA.filter((m) => ind.colors[m] && (id !== 'phenolphthalein' || m === 'щелочная'))
  const medium = pick(media)
  const color = ind.colors[medium]!
  const options = id === 'litmus' ? MEDIA : (['кислая', 'щелочная'] as Medium[])
  return {
    kind: 'choice', id: `indmed-${id}-${medium}`, tag: 'Индикаторы',
    prompt: `${ind.name[0].toUpperCase() + ind.name.slice(1)} в растворе стал ${COLOR_FORMS[color]}. Какая среда?`,
    flask: { color: flaskColor(id, medium), label: color },
    options: options.map((m) => m[0].toUpperCase() + m.slice(1)), correctIndex: options.indexOf(medium),
    explain: `${ind.name[0].toUpperCase() + ind.name.slice(1)}: ${MEDIA.filter((m) => ind.colors[m]).map((m) => `${m} среда — ${ind.colors[m]}`).join(', ')}.`,
  }
}

/** Какого цвета станет индикатор */
export function indicatorColor(): ChoiceQuestion {
  const id = pick<IndicatorId>(['litmus', 'phenolphthalein', 'methyl-orange'])
  const ind = INDICATOR_COLORS[id]
  const medium = pick(MEDIA.filter((m) => ind.colors[m]))
  const color = ind.colors[medium]!
  const palette = ['красный', 'фиолетовый', 'синий', 'малиновый', 'жёлтый', 'бесцветный']
  const { options, correctIndex } = makeOptions(color, palette.filter((c) => c !== color))
  return {
    kind: 'choice', id: `indcol-${id}-${medium}`, tag: 'Индикаторы',
    prompt: `Какого цвета ${ind.name} в среде «${medium}»?`,
    options: options.map((c) => c[0].toUpperCase() + c.slice(1)), correctIndex,
    explain: `${ind.name[0].toUpperCase() + ind.name.slice(1)} в среде «${medium}» — ${color}.`,
  }
}

// Растворы веществ с однозначной средой. Соли — только из сильных кислоты и основания (без гидролиза).
const ACID_SOLUTIONS = ['HCl', 'HNO3', 'H2SO4']
const ALKALI_SOLUTIONS = ['NaOH', 'KOH', 'Ba(OH)2']
const NEUTRAL_SOLUTIONS = ['NaCl', 'KNO3', 'Na2SO4', 'KCl']

export function solutionMedium(): ChoiceQuestion {
  const medium = pick(MEDIA)
  const pools: Record<Medium, string[]> = { кислая: ACID_SOLUTIONS, нейтральная: NEUTRAL_SOLUTIONS, щелочная: ALKALI_SOLUTIONS }
  const right = pick(pools[medium])
  const others = MEDIA.filter((m) => m !== medium).map((m) => pick(pools[m]))
  const why: Record<Medium, string> = {
    кислая: 'кислоты в растворе дают ионы H^+',
    щелочная: 'щёлочи в растворе дают ионы OH^-',
    нейтральная: 'соль сильной кислоты и щёлочи не меняет среду',
  }
  const { options, correctIndex } = makeOptions(right, others, 3)
  return {
    kind: 'choice', id: `solmed-${medium}-${right}`, tag: 'Среда растворов',
    prompt: `Раствор какого вещества имеет ${medium === 'кислая' ? 'кислую' : medium === 'щелочная' ? 'щелочную' : 'нейтральную'} среду?`,
    options, correctIndex,
    explain: `${right}: ${why[medium]}.`,
  }
}

// ───────────── Массовая доля растворённого вещества ─────────────

/** Пары «масса раствора — доля», при которых масса вещества целая */
function solutionPair(): { m: number; w: number; solute: number } {
  for (;;) {
    const m = pick([50, 80, 100, 120, 150, 200, 250, 300, 400, 500])
    const w = pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40])
    const solute = (m * w) / 100
    if (Number.isInteger(solute)) return { m, w, solute }
  }
}

export function soluteFraction(): InputQuestion {
  const { m, w, solute } = solutionPair()
  const water = m - solute
  return {
    kind: 'input', id: `wsol-${solute}-${water}`, tag: 'Растворы', numeric: true,
    prompt: `В ${water} г воды растворили ${solute} г соли. Найди массовую долю соли в растворе, %.`,
    placeholder: 'Ответ в %',
    answers: [String(w)],
    explain: `m(р-ра) = ${water} + ${solute} = ${m} г; ω = ${solute} : ${m} · 100% = ${w}%.`,
  }
}

export function soluteMass(): InputQuestion {
  const { m, w, solute } = solutionPair()
  return {
    kind: 'input', id: `msol-${m}-${w}`, tag: 'Растворы', numeric: true,
    prompt: `Сколько граммов соли нужно, чтобы приготовить ${m} г раствора с массовой долей ${w}%?`,
    placeholder: 'Ответ в граммах',
    answers: [String(solute)],
    explain: `m(соли) = ${m} · ${w} : 100 = ${solute} г.`,
  }
}
