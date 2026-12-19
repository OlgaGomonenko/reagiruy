// Генераторы заданий по валентности, формулам и расчётам.
// Берутся только реально существующие вещества из списков ниже; индексы,
// валентности и массы перепроверяются программой (src/learn/selfcheck.ts).
import type { ChoiceQuestion, FormulaPart, FormulaQuestion, InputQuestion } from '../../types'
import { arNumber, lcm, molarMass, molarMassSteps, parseFormula, roman, ru } from '../chem'
import { makeOptions, pick } from '../random'
import { plural } from '../plural'

// ───────────── Бинарные соединения ─────────────

/** [символ, число атомов в формуле, валентность] */
type Atom = [string, number, number]

export interface Binary {
  formula: string
  name: string
  /** Атомы в порядке записи формулы */
  atoms: [Atom, Atom]
  /** Элемент с переменной валентностью — о нём спрашиваем «определи валентность» */
  variable?: string
}

const ox = (formula: string, name: string, sym: string, n: number, val: number, m: number, variable = true): Binary => ({
  formula,
  name,
  atoms: [
    [sym, n, val],
    ['O', m, 2],
  ],
  variable: variable ? sym : undefined,
})

export const BINARY: Binary[] = [
  // Оксиды элементов с переменной валентностью
  ox('FeO', 'оксид железа(II)', 'Fe', 1, 2, 1),
  ox('Fe2O3', 'оксид железа(III)', 'Fe', 2, 3, 3),
  ox('Cu2O', 'оксид меди(I)', 'Cu', 2, 1, 1),
  ox('CuO', 'оксид меди(II)', 'Cu', 1, 2, 1),
  ox('CO', 'оксид углерода(II)', 'C', 1, 2, 1),
  ox('CO2', 'оксид углерода(IV)', 'C', 1, 4, 2),
  ox('SO2', 'оксид серы(IV)', 'S', 1, 4, 2),
  ox('SO3', 'оксид серы(VI)', 'S', 1, 6, 3),
  ox('NO', 'оксид азота(II)', 'N', 1, 2, 1),
  ox('N2O3', 'оксид азота(III)', 'N', 2, 3, 3),
  ox('NO2', 'оксид азота(IV)', 'N', 1, 4, 2),
  ox('N2O5', 'оксид азота(V)', 'N', 2, 5, 5),
  ox('P2O5', 'оксид фосфора(V)', 'P', 2, 5, 5),
  ox('Cl2O7', 'оксид хлора(VII)', 'Cl', 2, 7, 7),
  ox('MnO2', 'оксид марганца(IV)', 'Mn', 1, 4, 2),
  ox('Mn2O7', 'оксид марганца(VII)', 'Mn', 2, 7, 7),
  ox('Cr2O3', 'оксид хрома(III)', 'Cr', 2, 3, 3),
  ox('CrO3', 'оксид хрома(VI)', 'Cr', 1, 6, 3),
  ox('SiO2', 'оксид кремния(IV)', 'Si', 1, 4, 2),
  ox('PbO2', 'оксид свинца(IV)', 'Pb', 1, 4, 2),
  ox('SnO2', 'оксид олова(IV)', 'Sn', 1, 4, 2),
  // Оксиды элементов с постоянной валентностью
  ox('Li2O', 'оксид лития', 'Li', 2, 1, 1, false),
  ox('Na2O', 'оксид натрия', 'Na', 2, 1, 1, false),
  ox('K2O', 'оксид калия', 'K', 2, 1, 1, false),
  ox('MgO', 'оксид магния', 'Mg', 1, 2, 1, false),
  ox('CaO', 'оксид кальция', 'Ca', 1, 2, 1, false),
  ox('BaO', 'оксид бария', 'Ba', 1, 2, 1, false),
  ox('ZnO', 'оксид цинка', 'Zn', 1, 2, 1, false),
  ox('Al2O3', 'оксид алюминия', 'Al', 2, 3, 3, false),
  // Летучие водородные соединения (у водорода валентность I)
  { formula: 'H2S', name: 'сероводород', atoms: [['H', 2, 1], ['S', 1, 2]], variable: 'S' },
  { formula: 'NH3', name: 'аммиак', atoms: [['N', 1, 3], ['H', 3, 1]], variable: 'N' },
  { formula: 'CH4', name: 'метан', atoms: [['C', 1, 4], ['H', 4, 1]], variable: 'C' },
  { formula: 'PH3', name: 'фосфин', atoms: [['P', 1, 3], ['H', 3, 1]], variable: 'P' },
  { formula: 'SiH4', name: 'силан', atoms: [['Si', 1, 4], ['H', 4, 1]], variable: 'Si' },
  // Хлориды (у хлора в хлоридах валентность I)
  { formula: 'CuCl', name: 'хлорид меди(I)', atoms: [['Cu', 1, 1], ['Cl', 1, 1]], variable: 'Cu' },
  { formula: 'CuCl2', name: 'хлорид меди(II)', atoms: [['Cu', 1, 2], ['Cl', 2, 1]], variable: 'Cu' },
  { formula: 'FeCl2', name: 'хлорид железа(II)', atoms: [['Fe', 1, 2], ['Cl', 2, 1]], variable: 'Fe' },
  { formula: 'FeCl3', name: 'хлорид железа(III)', atoms: [['Fe', 1, 3], ['Cl', 3, 1]], variable: 'Fe' },
  { formula: 'PCl3', name: 'хлорид фосфора(III)', atoms: [['P', 1, 3], ['Cl', 3, 1]], variable: 'P' },
  { formula: 'PCl5', name: 'хлорид фосфора(V)', atoms: [['P', 1, 5], ['Cl', 5, 1]], variable: 'P' },
  { formula: 'NaCl', name: 'хлорид натрия', atoms: [['Na', 1, 1], ['Cl', 1, 1]] },
  { formula: 'MgCl2', name: 'хлорид магния', atoms: [['Mg', 1, 2], ['Cl', 2, 1]] },
  { formula: 'CaCl2', name: 'хлорид кальция', atoms: [['Ca', 1, 2], ['Cl', 2, 1]] },
  { formula: 'AlCl3', name: 'хлорид алюминия', atoms: [['Al', 1, 3], ['Cl', 3, 1]] },
  // Сульфиды (у серы в сульфидах валентность II)
  { formula: 'Na2S', name: 'сульфид натрия', atoms: [['Na', 2, 1], ['S', 1, 2]] },
  { formula: 'ZnS', name: 'сульфид цинка', atoms: [['Zn', 1, 2], ['S', 1, 2]] },
  { formula: 'Al2S3', name: 'сульфид алюминия', atoms: [['Al', 2, 3], ['S', 3, 2]] },
]

const VARIABLE = BINARY.filter((b) => b.variable)

/** Пояснение «валентность через НОК»: НОК(V, II) = 10; P: 10 : 5 = 2, O: 10 : 2 = 5 */
function lcmExplain(atoms: [Atom, Atom], formula: string): string {
  const [[s1, , v1], [s2, , v2]] = atoms
  const k = lcm(v1, v2)
  return `НОК(${roman(v1)}, ${roman(v2)}) = ${k}; ${s1}: ${k} : ${v1} = ${k / v1}, ${s2}: ${k} : ${v2} = ${k / v2} → ${formula}.`
}

export function valenceOf(): ChoiceQuestion {
  const b = pick(VARIABLE)
  const target = b.atoms.find((a) => a[0] === b.variable)!
  const other = b.atoms.find((a) => a[0] !== b.variable)!
  const v = target[2]
  const near = [v - 2, v - 1, v + 1, v + 2, v + 3].filter((n) => n >= 1 && n <= 8).map(roman)
  const { options, correctIndex } = makeOptions(roman(v), near)
  const units = other[1] * other[2]
  return {
    kind: 'choice', id: `valence-of-${b.formula}`, tag: 'Валентность',
    prompt: `Определи валентность элемента ${target[0]} в соединении ${b.formula}`, display: b.formula,
    options, correctIndex,
    explain: `У ${other[0]} валентность ${roman(other[2])}: ${other[1]} · ${roman(other[2])} = ${units} ${plural(units, ['единица', 'единицы', 'единиц'])} валентности. ${units === 1 ? 'Она приходится' : 'Они приходятся'} на ${target[1] > 1 ? `${target[1]} атома` : 'один атом'} ${target[0]}: ${units} : ${target[1]} = ${roman(v)}.`,
  }
}

export function buildFormulaByValence(): FormulaQuestion {
  const b = pick(BINARY)
  const parts = b.atoms.map(([s, , v]) => ({ text: s, valence: roman(v) })) as [FormulaPart, FormulaPart]
  return {
    kind: 'formula', id: `build-valence-${b.formula}`, tag: 'Формула по валентности',
    prompt: `Составь формулу: ${b.name}`,
    parts, answer: [b.atoms[0][1], b.atoms[1][1]],
    explain: lcmExplain(b.atoms, b.formula),
  }
}

/** Неверные варианты формулы: те же элементы с другими индексами */
function wrongIndexFormulas(a: Atom, b: Atom): string[] {
  const make = (n1: number, n2: number) => `${a[0]}${n1 > 1 ? n1 : ''}${b[0]}${n2 > 1 ? n2 : ''}`
  const [n1, n2] = [a[1], b[1]]
  return [make(1, 1), make(n2, n1), make(1, n2), make(n1, 1), make(a[2], b[2]), make(n1 + 1, n2), make(n1, n2 + 1)]
}

export function formulaByName(): ChoiceQuestion {
  const b = pick(BINARY)
  const { options, correctIndex } = makeOptions(b.formula, wrongIndexFormulas(...b.atoms))
  return {
    kind: 'choice', id: `formula-by-name-${b.formula}`, tag: 'Формулы',
    prompt: `Выбери формулу: ${b.name}`,
    options, correctIndex,
    explain: lcmExplain(b.atoms, b.formula),
  }
}

// ───────────── Соли и гидроксиды из ионов ─────────────

interface Ion {
  text: string
  charge: number
  /** Название в родительном падеже для катиона («алюминия») или в именительном для аниона («сульфат») */
  name: string
  poly?: boolean
}

const CATIONS: Ion[] = [
  { text: 'Na', charge: 1, name: 'натрия' },
  { text: 'K', charge: 1, name: 'калия' },
  { text: 'NH4', charge: 1, name: 'аммония', poly: true },
  { text: 'Ag', charge: 1, name: 'серебра' },
  { text: 'Mg', charge: 2, name: 'магния' },
  { text: 'Ca', charge: 2, name: 'кальция' },
  { text: 'Ba', charge: 2, name: 'бария' },
  { text: 'Zn', charge: 2, name: 'цинка' },
  { text: 'Cu', charge: 2, name: 'меди(II)' },
  { text: 'Fe', charge: 2, name: 'железа(II)' },
  { text: 'Fe', charge: 3, name: 'железа(III)' },
  { text: 'Al', charge: 3, name: 'алюминия' },
]

const ANIONS: Ion[] = [
  { text: 'Cl', charge: 1, name: 'хлорид' },
  { text: 'NO3', charge: 1, name: 'нитрат', poly: true },
  { text: 'OH', charge: 1, name: 'гидроксид', poly: true },
  { text: 'SO4', charge: 2, name: 'сульфат', poly: true },
  { text: 'CO3', charge: 2, name: 'карбонат', poly: true },
  { text: 'PO4', charge: 3, name: 'фосфат', poly: true },
]

/** Сочетания, которых не существует или которые распадаются в воде — их не спрашиваем */
const NOT_EXISTING = new Set(['NH4-OH', 'Ag-OH', 'Al-CO3', 'Fe3-CO3', 'Cu-CO3'])
const ionKey = (c: Ion, a: Ion) => `${c.text}${c.text === 'Fe' && c.charge === 3 ? '3' : ''}-${a.text}`

export const SALTS = CATIONS.flatMap((c) => ANIONS.filter((a) => !NOT_EXISTING.has(ionKey(c, a))).map((a) => ({ c, a })))

/** Формула по частям и индексам: Al + SO4 с индексами 2 и 3 → Al2(SO4)3 */
export function assemble(parts: FormulaPart[], counts: number[]): string {
  return parts
    .map((p, i) => {
      const n = counts[i]
      if (n === 1) return p.text
      return p.poly ? `(${p.text})${n}` : `${p.text}${n}`
    })
    .join('')
}

const chargeLabel = (n: number, sign: '+' | '-') => `${n > 1 ? n : ''}${sign}`

export function saltParts(c: Ion, a: Ion) {
  const k = lcm(c.charge, a.charge)
  const parts: [FormulaPart, FormulaPart] = [
    { text: c.text, poly: c.poly, charge: chargeLabel(c.charge, '+') },
    { text: a.text, poly: a.poly, charge: chargeLabel(a.charge, '-') },
  ]
  const answer: [number, number] = [k / c.charge, k / a.charge]
  return { parts, answer, formula: assemble(parts, answer), name: `${a.name} ${c.name}`, k }
}

export function buildSalt(): FormulaQuestion {
  const { c, a } = pick(SALTS)
  const s = saltParts(c, a)
  const [p1, p2] = s.parts
  return {
    kind: 'formula', id: `build-salt-${s.formula}`, tag: 'Формулы солей',
    prompt: `Составь формулу: ${s.name}`,
    parts: s.parts, answer: s.answer,
    explain: `Заряды ${p1.text}^${p1.charge} и ${p2.text}^${p2.charge}. НОК = ${s.k}: ${s.answer[0]} · (${c.charge}+) и ${s.answer[1]} · (${a.charge}−) дают ноль → ${s.formula}.`,
  }
}

// ───────────── Молярная масса и массовая доля ─────────────

/** Вещества для расчётов — все из школьного курса */
export const CALC_SUBSTANCES = [
  'H2O', 'CO2', 'O2', 'N2', 'NH3', 'CH4', 'HCl', 'NaCl', 'NaOH', 'KOH', 'HNO3', 'H2SO4', 'H3PO4',
  'CaCO3', 'CaO', 'MgO', 'Al2O3', 'Fe2O3', 'SO2', 'SO3', 'P2O5', 'Ca(OH)2', 'Na2CO3', 'KCl',
  'CuSO4', 'Na2SO4', 'BaCl2', 'AgNO3', 'Al(OH)3', 'C2H5OH',
]

export function molarMassInput(): InputQuestion {
  const f = pick(CALC_SUBSTANCES)
  const m = molarMass(f)
  return {
    kind: 'input', id: `molar-${f}`, tag: 'Молярная масса',
    prompt: `Вычисли молярную массу ${f}, г/моль`, display: f, placeholder: 'Число, г/моль',
    answers: [ru(m)], numeric: true,
    explain: `${molarMassSteps(f)}.`,
  }
}

export function molarMassChoice(): ChoiceQuestion {
  const f = pick(CALC_SUBSTANCES)
  const m = molarMass(f)
  const others = CALC_SUBSTANCES.map((x) => `${ru(molarMass(x))} г/моль`)
  const { options, correctIndex } = makeOptions(`${ru(m)} г/моль`, others)
  return {
    kind: 'choice', id: `molar-choice-${f}`, tag: 'Молярная масса',
    prompt: `Чему равна молярная масса ${f}?`, display: f,
    options, correctIndex,
    explain: `${molarMassSteps(f)}.`,
  }
}

/** ω в процентах с одним знаком после запятой */
export function massFraction(formula: string, symbol: string): number {
  const n = parseFormula(formula)[symbol]
  return Math.round(((n * arNumber(symbol)) / molarMass(formula)) * 1000) / 10
}

export function massFractionChoice(): ChoiceQuestion {
  // Берём вещества хотя бы из двух элементов
  const f = pick(CALC_SUBSTANCES.filter((x) => Object.keys(parseFormula(x)).length >= 2))
  const counts = parseFormula(f)
  const symbols = Object.keys(counts)
  const sym = pick(symbols)
  const w = massFraction(f, sym)
  const distractors = [
    ...symbols.filter((s) => s !== sym).map((s) => massFraction(f, s)),
    Math.round((100 - w) * 10) / 10,
    ...CALC_SUBSTANCES.filter((x) => parseFormula(x)[sym] && x !== f).map((x) => massFraction(x, sym)),
  ].map((x) => `${ru(x)}%`)
  const { options, correctIndex } = makeOptions(`${ru(w)}%`, distractors)
  const n = counts[sym]
  return {
    kind: 'choice', id: `omega-${f}-${sym}`, tag: 'Массовая доля',
    prompt: `Какова массовая доля ${sym} в ${f}?`, display: f,
    options, correctIndex,
    explain: `ω(${sym}) = ${n > 1 ? `${n}·` : ''}${ru(arNumber(sym))} : ${ru(molarMass(f))} · 100% ≈ ${ru(w)}%.`,
  }
}
