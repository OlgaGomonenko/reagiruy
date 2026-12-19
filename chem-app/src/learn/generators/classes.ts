// Классы неорганических веществ: оксиды, кислоты, основания, соли.
// В списки попадают только однозначные по школьной программе вещества:
// амфотерные (ZnO, Al2O3, Zn(OH)2, Al(OH)3), несолеобразующие (CO, NO)
// и малорастворимый Ca(OH)2 в вопросы о свойствах не берём.
import type { ChoiceQuestion } from '../../types'
import { makeOptions, pick, sample } from '../random'
import { SALTS, saltParts } from './formulas'

type Klass = 'оксид' | 'кислота' | 'основание' | 'соль'

interface Item {
  formula: string
  name: string
}

// ───────────── Оксиды ─────────────

export const BASIC_OXIDES: Item[] = [
  { formula: 'Na2O', name: 'оксид натрия' },
  { formula: 'K2O', name: 'оксид калия' },
  { formula: 'Li2O', name: 'оксид лития' },
  { formula: 'CaO', name: 'оксид кальция' },
  { formula: 'BaO', name: 'оксид бария' },
  { formula: 'MgO', name: 'оксид магния' },
  { formula: 'CuO', name: 'оксид меди(II)' },
  { formula: 'FeO', name: 'оксид железа(II)' },
]

export const ACID_OXIDES: Item[] = [
  { formula: 'CO2', name: 'оксид углерода(IV)' },
  { formula: 'SO2', name: 'оксид серы(IV)' },
  { formula: 'SO3', name: 'оксид серы(VI)' },
  { formula: 'P2O5', name: 'оксид фосфора(V)' },
  { formula: 'N2O5', name: 'оксид азота(V)' },
  { formula: 'SiO2', name: 'оксид кремния(IV)' },
]

// ───────────── Кислоты ─────────────

export interface Acid extends Item {
  /** Кислотный остаток и его заряд */
  residue: string
  basicity: 1 | 2 | 3
  oxygen: boolean
}

export const ACIDS: Acid[] = [
  { formula: 'HCl', name: 'соляная', residue: 'Cl^-', basicity: 1, oxygen: false },
  { formula: 'HBr', name: 'бромоводородная', residue: 'Br^-', basicity: 1, oxygen: false },
  { formula: 'HI', name: 'йодоводородная', residue: 'I^-', basicity: 1, oxygen: false },
  { formula: 'HF', name: 'фтороводородная', residue: 'F^-', basicity: 1, oxygen: false },
  { formula: 'H2S', name: 'сероводородная', residue: 'S^2-', basicity: 2, oxygen: false },
  { formula: 'HNO3', name: 'азотная', residue: 'NO3^-', basicity: 1, oxygen: true },
  { formula: 'HNO2', name: 'азотистая', residue: 'NO2^-', basicity: 1, oxygen: true },
  { formula: 'H2SO4', name: 'серная', residue: 'SO4^2-', basicity: 2, oxygen: true },
  { formula: 'H2SO3', name: 'сернистая', residue: 'SO3^2-', basicity: 2, oxygen: true },
  { formula: 'H2CO3', name: 'угольная', residue: 'CO3^2-', basicity: 2, oxygen: true },
  { formula: 'H2SiO3', name: 'кремниевая', residue: 'SiO3^2-', basicity: 2, oxygen: true },
  { formula: 'H3PO4', name: 'фосфорная', residue: 'PO4^3-', basicity: 3, oxygen: true },
]

// ───────────── Основания ─────────────

export interface Base extends Item {
  /** Щёлочь (растворимое основание) или нерастворимое */
  alkali: boolean
}

export const BASES: Base[] = [
  { formula: 'NaOH', name: 'гидроксид натрия', alkali: true },
  { formula: 'KOH', name: 'гидроксид калия', alkali: true },
  { formula: 'LiOH', name: 'гидроксид лития', alkali: true },
  { formula: 'Ba(OH)2', name: 'гидроксид бария', alkali: true },
  { formula: 'Cu(OH)2', name: 'гидроксид меди(II)', alkali: false },
  { formula: 'Fe(OH)2', name: 'гидроксид железа(II)', alkali: false },
  { formula: 'Fe(OH)3', name: 'гидроксид железа(III)', alkali: false },
  { formula: 'Mg(OH)2', name: 'гидроксид магния', alkali: false },
]

// ───────────── Соли ─────────────

export const SALT_ITEMS: Item[] = SALTS.filter(({ a }) => a.text !== 'OH').map(({ c, a }) => {
  const s = saltParts(c, a)
  return { formula: s.formula, name: s.name }
})

const ALL: { formula: string; klass: Klass }[] = [
  ...[...BASIC_OXIDES, ...ACID_OXIDES].map((i) => ({ formula: i.formula, klass: 'оксид' as Klass })),
  ...ACIDS.map((i) => ({ formula: i.formula, klass: 'кислота' as Klass })),
  ...BASES.map((i) => ({ formula: i.formula, klass: 'основание' as Klass })),
  ...SALT_ITEMS.map((i) => ({ formula: i.formula, klass: 'соль' as Klass })),
]

const KLASS_HINT: Record<Klass, string> = {
  оксид: 'два элемента, один из них — кислород',
  кислота: 'атомы водорода и кислотный остаток',
  основание: 'атом металла и гидроксогруппы OH',
  соль: 'атомы металла (или NH4) и кислотный остаток',
}

const KLASSES: Klass[] = ['оксид', 'кислота', 'основание', 'соль']
const capital = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Определи класс вещества по формуле */
export function klassOf(pool?: Klass): ChoiceQuestion {
  // Классы выбираем поровну, иначе соли (их больше всего) вытеснят остальное
  const k = pool ?? pick(KLASSES)
  const item = pick(ALL.filter((x) => x.klass === k))
  return {
    kind: 'choice', id: `klass-${item.formula}`, tag: 'Классы веществ',
    prompt: 'К какому классу относится вещество?',
    display: item.formula,
    options: KLASSES.map(capital), correctIndex: KLASSES.indexOf(k),
    explain: `${item.formula} — ${k}: ${KLASS_HINT[k]}.`,
  }
}

/** Найди среди четырёх формул вещество нужного класса */
export function findKlass(): ChoiceQuestion {
  const k = pick(KLASSES)
  const right = pick(ALL.filter((x) => x.klass === k)).formula
  const others = KLASSES.filter((x) => x !== k).map((x) => pick(ALL.filter((y) => y.klass === x)).formula)
  const { options, correctIndex } = makeOptions(right, others)
  const plural = { оксид: 'оксид', кислота: 'кислоту', основание: 'основание', соль: 'соль' }[k]
  return {
    kind: 'choice', id: `find-${k}-${right}`, tag: 'Классы веществ',
    prompt: `Выбери ${plural}`,
    options, correctIndex,
    explain: `${right} — ${k}: ${KLASS_HINT[k]}.`,
  }
}

export function oxideType(): ChoiceQuestion {
  const basic = Math.random() < 0.5
  const o = pick(basic ? BASIC_OXIDES : ACID_OXIDES)
  return {
    kind: 'choice', id: `oxide-${o.formula}`, tag: 'Оксиды',
    prompt: 'Какой это оксид?',
    display: o.formula,
    options: ['Основный', 'Кислотный'], correctIndex: basic ? 0 : 1,
    explain: basic
      ? `${o.formula} (${o.name}) — основный оксид: его образует металл, ему соответствует основание.`
      : `${o.formula} (${o.name}) — кислотный оксид: его образует неметалл, ему соответствует кислота.`,
  }
}

export function oxideName(): ChoiceQuestion {
  const all = [...BASIC_OXIDES, ...ACID_OXIDES]
  const o = pick(all)
  const { options, correctIndex } = makeOptions(capital(o.name), all.filter((x) => x !== o).map((x) => capital(x.name)))
  return {
    kind: 'choice', id: `oxname-${o.formula}`, tag: 'Оксиды',
    prompt: 'Как называется оксид?',
    display: o.formula,
    options, correctIndex,
    explain: `${o.formula} — ${o.name}.`,
  }
}

export function acidName(): ChoiceQuestion {
  const a = pick(ACIDS)
  const { options, correctIndex } = makeOptions(`${capital(a.name)} кислота`, ACIDS.filter((x) => x !== a).map((x) => `${capital(x.name)} кислота`))
  return {
    kind: 'choice', id: `acidname-${a.formula}`, tag: 'Кислоты',
    prompt: 'Как называется кислота?',
    display: a.formula,
    options, correctIndex,
    explain: `${a.formula} — ${a.name} кислота, кислотный остаток ${a.residue}.`,
  }
}

export function acidBasicity(): ChoiceQuestion {
  const basicity = pick([1, 2, 3] as const)
  const a = pick(ACIDS.filter((x) => x.basicity === basicity))
  const labels = ['Одноосновная', 'Двухосновная', 'Трёхосновная']
  return {
    kind: 'choice', id: `basicity-${a.formula}`, tag: 'Кислоты',
    prompt: 'Сколько атомов водорода может замещаться в кислоте?',
    display: a.formula,
    options: labels, correctIndex: basicity - 1,
    explain: `В ${a.formula} ${basicity === 1 ? 'один атом' : basicity === 2 ? 'два атома' : 'три атома'} водорода — кислота ${labels[basicity - 1].toLowerCase()}.`,
  }
}

export function acidResidue(): ChoiceQuestion {
  const a = pick(ACIDS)
  const { options, correctIndex } = makeOptions(a.residue, ACIDS.filter((x) => x !== a).map((x) => x.residue))
  return {
    kind: 'choice', id: `residue-${a.formula}`, tag: 'Кислоты',
    prompt: `Какой кислотный остаток у кислоты ${a.formula}?`,
    options, correctIndex,
    explain: `${a.formula} = ${a.basicity > 1 ? a.basicity : ''}H^+ + ${a.residue}. Заряд остатка равен числу атомов водорода.`,
  }
}

export function acidOxygen(): ChoiceQuestion {
  const withO = Math.random() < 0.5
  const a = pick(ACIDS.filter((x) => x.oxygen === withO))
  return {
    kind: 'choice', id: `acido-${a.formula}`, tag: 'Кислоты',
    prompt: 'Какая это кислота?',
    display: a.formula,
    options: ['Кислородсодержащая', 'Бескислородная'], correctIndex: withO ? 0 : 1,
    explain: `${a.formula} — ${a.name} кислота, ${withO ? 'в её составе есть кислород' : 'кислорода в составе нет'}.`,
  }
}

export function baseType(): ChoiceQuestion {
  const alkali = Math.random() < 0.5
  const b = pick(BASES.filter((x) => x.alkali === alkali))
  return {
    kind: 'choice', id: `basetype-${b.formula}`, tag: 'Основания',
    prompt: 'Какое это основание?',
    display: b.formula,
    options: ['Щёлочь (растворимое)', 'Нерастворимое'], correctIndex: alkali ? 0 : 1,
    explain: alkali
      ? `${b.formula} (${b.name}) растворяется в воде — это щёлочь. Щёлочи образуют металлы IA группы и Ca, Sr, Ba.`
      : `${b.formula} (${b.name}) в воде не растворяется. Такие основания получают реакцией соли со щёлочью.`,
  }
}

export function baseName(): ChoiceQuestion {
  const b = pick(BASES)
  const { options, correctIndex } = makeOptions(capital(b.name), BASES.filter((x) => x !== b).map((x) => capital(x.name)))
  return {
    kind: 'choice', id: `basename-${b.formula}`, tag: 'Основания',
    prompt: 'Как называется основание?',
    display: b.formula,
    options, correctIndex,
    explain: `${b.formula} — ${b.name}.`,
  }
}

/** Название соли по формуле: отвлекающие варианты — соседние соли с тем же катионом или анионом */
export function saltName(): ChoiceQuestion {
  const s = pick(SALT_ITEMS)
  const [anion, ...cation] = s.name.split(' ')
  const near = SALT_ITEMS.filter((x) => x !== s && (x.name.startsWith(anion + ' ') || x.name.endsWith(' ' + cation.join(' '))))
  const { options, correctIndex } = makeOptions(
    capital(s.name),
    sample(near, 3).map((x) => capital(x.name)),
  )
  return {
    kind: 'choice', id: `saltname-${s.formula}`, tag: 'Соли',
    prompt: 'Как называется соль?',
    display: s.formula,
    options, correctIndex,
    explain: `${s.formula} — ${s.name}.`,
  }
}

const ANION_NAMES: [string, string][] = [
  ['Cl^-', 'хлорид'],
  ['NO3^-', 'нитрат'],
  ['SO4^2-', 'сульфат'],
  ['CO3^2-', 'карбонат'],
  ['PO4^3-', 'фосфат'],
  ['S^2-', 'сульфид'],
]

/** Какой кислотный остаток отвечает названию соли */
export function anionByName(): ChoiceQuestion {
  const [ion, name] = pick(ANION_NAMES)
  const { options, correctIndex } = makeOptions(ion, ANION_NAMES.map(([i]) => i).filter((i) => i !== ion))
  return {
    kind: 'choice', id: `anion-${name}`, tag: 'Соли',
    prompt: `Какой кислотный остаток в солях, которые называются «${name}»?`,
    options, correctIndex,
    explain: `«${capital(name)}» — соль с остатком ${ion}.`,
  }
}
