// Начала органической химии: гомологический ряд алканов, классы веществ, горение.
// Общие формулы записаны готовыми юникод-индексами (CₙH₂ₙ₊₂), Chem их не трогает.
import type { ChoiceQuestion, InputQuestion } from '../../types'
import { makeOptions, pick } from '../random'
import { balance } from './reactions'

const ROOTS = ['мет', 'эт', 'проп', 'бут', 'пент', 'гекс', 'гепт', 'окт', 'нон', 'дек']

export const ALKANES = ROOTS.map((root, i) => {
  const n = i + 1
  return { n, name: `${root}ан`, formula: `C${n > 1 ? n : ''}H${2 * n + 2}` }
})

type OrgClass = 'алканы' | 'алкены' | 'алкины' | 'спирты' | 'карбоновые кислоты'

export const ORGANIC: { formula: string; name: string; klass: OrgClass }[] = [
  ...ALKANES.map((a) => ({ formula: a.formula, name: a.name, klass: 'алканы' as OrgClass })),
  { formula: 'C2H4', name: 'этен (этилен)', klass: 'алкены' },
  { formula: 'C3H6', name: 'пропен', klass: 'алкены' },
  { formula: 'C4H8', name: 'бутен', klass: 'алкены' },
  { formula: 'C2H2', name: 'этин (ацетилен)', klass: 'алкины' },
  { formula: 'C3H4', name: 'пропин', klass: 'алкины' },
  { formula: 'CH3OH', name: 'метанол', klass: 'спирты' },
  { formula: 'C2H5OH', name: 'этанол', klass: 'спирты' },
  { formula: 'C3H7OH', name: 'пропанол', klass: 'спирты' },
  { formula: 'HCOOH', name: 'муравьиная кислота', klass: 'карбоновые кислоты' },
  { formula: 'CH3COOH', name: 'уксусная кислота', klass: 'карбоновые кислоты' },
]

const CLASS_INFO: Record<OrgClass, string> = {
  алканы: 'общая формула CₙH₂ₙ₊₂, все связи одинарные',
  алкены: 'общая формула CₙH₂ₙ, одна двойная связь C=C',
  алкины: 'общая формула CₙH₂ₙ₋₂, одна тройная связь',
  спирты: 'есть гидроксильная группа −OH',
  'карбоновые кислоты': 'есть карбоксильная группа −COOH',
}

const CLASSES = Object.keys(CLASS_INFO) as OrgClass[]
const capital = (s: string) => s[0].toUpperCase() + s.slice(1)

export function alkaneName(): ChoiceQuestion {
  const a = pick(ALKANES)
  const { options, correctIndex } = makeOptions(capital(a.name), ALKANES.filter((x) => Math.abs(x.n - a.n) <= 3 && x !== a).map((x) => capital(x.name)))
  return {
    kind: 'choice', id: `alkname-${a.n}`, tag: 'Алканы',
    prompt: 'Как называется алкан?',
    display: a.formula,
    options, correctIndex,
    explain: `${a.formula} — ${a.name}: ${a.n} ${a.n === 1 ? 'атом' : a.n < 5 ? 'атома' : 'атомов'} углерода.`,
  }
}

export function alkaneFormula(): ChoiceQuestion {
  const a = pick(ALKANES.filter((x) => x.n > 1))
  const c = `C${a.n}`
  // Неверные варианты: формулы алкена и алкина с тем же числом углеродов и соседний алкан
  const wrong = [`${c}H${2 * a.n}`, `${c}H${2 * a.n - 2}`, ALKANES[a.n === 10 ? 8 : a.n].formula]
  const { options, correctIndex } = makeOptions(a.formula, wrong)
  return {
    kind: 'choice', id: `alkformula-${a.n}`, tag: 'Алканы',
    prompt: `Какая формула у ${a.name.replace(/ан$/, 'ана')}?`,
    options, correctIndex,
    explain: `Корень «${ROOTS[a.n - 1]}-» — ${a.n} атомов углерода. По формуле CₙH₂ₙ₊₂: H = 2 · ${a.n} + 2 = ${2 * a.n + 2}, ${a.formula}.`,
  }
}

export function alkaneHydrogens(): InputQuestion {
  const a = pick(ALKANES.filter((x) => x.n > 2))
  return {
    kind: 'input', id: `alkh-${a.n}`, tag: 'Алканы', numeric: true,
    prompt: `Сколько атомов водорода в молекуле алкана с ${a.n} атомами углерода?`,
    placeholder: 'Число атомов',
    answers: [String(2 * a.n + 2)],
    explain: `CₙH₂ₙ₊₂: 2 · ${a.n} + 2 = ${2 * a.n + 2}. Это ${a.name}, ${a.formula}.`,
  }
}

export function organicClass(): ChoiceQuestion {
  const k = pick(CLASSES)
  const item = pick(ORGANIC.filter((x) => x.klass === k))
  const { options, correctIndex } = makeOptions(capital(k), CLASSES.filter((x) => x !== k).map(capital))
  return {
    kind: 'choice', id: `orgclass-${item.formula}`, tag: 'Классы органических веществ',
    prompt: 'К какому классу относится вещество?',
    display: item.formula,
    options, correctIndex,
    explain: `${item.formula} — ${item.name}. Это ${k}: ${CLASS_INFO[k]}.`,
  }
}

const GENERAL: [OrgClass, string][] = [
  ['алканы', 'CₙH₂ₙ₊₂'],
  ['алкены', 'CₙH₂ₙ'],
  ['алкины', 'CₙH₂ₙ₋₂'],
  ['спирты', '−OH'],
  ['карбоновые кислоты', '−COOH'],
]

export function generalFormula(): ChoiceQuestion {
  const hydrocarbons = GENERAL.slice(0, 3)
  const groups = GENERAL.slice(3)
  const isGroup = Math.random() < 0.4
  const [k, f] = pick(isGroup ? groups : hydrocarbons)
  const pool = isGroup ? [...groups.map((g) => g[1]), '−NH2', '−CHO'] : hydrocarbons.map((g) => g[1])
  const { options, correctIndex } = makeOptions(f, pool.filter((x) => x !== f), isGroup ? 4 : 3)
  return {
    kind: 'choice', id: `general-${k}`, tag: 'Классы органических веществ',
    prompt: isGroup ? `Какая функциональная группа есть у всех веществ класса «${k}»?` : `Какая общая формула у класса «${k}»?`,
    options, correctIndex,
    explain: `${capital(k)}: ${CLASS_INFO[k]}.`,
  }
}

/** Полное горение органических веществ: продукты — CO2 и H2O */
export const COMBUSTION = [
  { left: ['CH4', 'O2'], right: ['CO2', 'H2O'], coefs: [1, 2, 1, 2] },
  { left: ['C2H6', 'O2'], right: ['CO2', 'H2O'], coefs: [2, 7, 4, 6] },
  { left: ['C3H8', 'O2'], right: ['CO2', 'H2O'], coefs: [1, 5, 3, 4] },
  { left: ['C2H4', 'O2'], right: ['CO2', 'H2O'], coefs: [1, 3, 2, 2] },
  { left: ['C2H2', 'O2'], right: ['CO2', 'H2O'], coefs: [2, 5, 4, 2] },
  { left: ['CH3OH', 'O2'], right: ['CO2', 'H2O'], coefs: [2, 3, 2, 4] },
  { left: ['C2H5OH', 'O2'], right: ['CO2', 'H2O'], coefs: [1, 3, 2, 3] },
]

export const balanceCombustion = () => balance(COMBUSTION, 'Горение')

export function combustionProducts(): ChoiceQuestion {
  const item = pick(ORGANIC.filter((x) => x.klass !== 'карбоновые кислоты'))
  const { options, correctIndex } = makeOptions('CO2 и H2O', ['CO2 и H2', 'C и H2O', 'CO и H2', 'CH4 и O2'])
  return {
    kind: 'choice', id: `products-${item.formula}`, tag: 'Горение',
    prompt: `Что образуется при полном сгорании вещества ${item.formula} (${item.name})?`,
    options, correctIndex,
    explain: 'При полном сгорании органических веществ из C, H (и O) углерод переходит в CO2, водород — в H2O.',
  }
}
