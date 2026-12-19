// Генераторы по уравнениям реакций. Коэффициенты в списке перепроверяются
// подсчётом атомов (src/learn/selfcheck.ts), а ответ ученика проверяется так же.
import type { BalanceQuestion, ChoiceQuestion } from '../../types'
import { equationText } from '../chem'
import { makeOptions, pick } from '../random'

export type ReactionType = 'соединения' | 'разложения' | 'замещения' | 'обмена'

export interface Equation {
  left: string[]
  right: string[]
  coefs: number[]
  type: ReactionType
  /** Посложнее: для второго урока про коэффициенты */
  hard?: boolean
}

const eq = (left: string, right: string, coefs: number[], type: ReactionType, hard = false): Equation => ({
  left: left.split(' + '),
  right: right.split(' + '),
  coefs,
  type,
  hard,
})

export const EQUATIONS: Equation[] = [
  // Соединения
  eq('H2 + O2', 'H2O', [2, 1, 2], 'соединения'),
  eq('Mg + O2', 'MgO', [2, 1, 2], 'соединения'),
  eq('Cu + O2', 'CuO', [2, 1, 2], 'соединения'),
  eq('Na + Cl2', 'NaCl', [2, 1, 2], 'соединения'),
  eq('N2 + H2', 'NH3', [1, 3, 2], 'соединения'),
  eq('SO2 + O2', 'SO3', [2, 1, 2], 'соединения'),
  eq('Fe + Cl2', 'FeCl3', [2, 3, 2], 'соединения', true),
  eq('Al + O2', 'Al2O3', [4, 3, 2], 'соединения', true),
  eq('Al + S', 'Al2S3', [2, 3, 1], 'соединения', true),
  eq('P + O2', 'P2O5', [4, 5, 2], 'соединения', true),
  // Разложения
  eq('H2O', 'H2 + O2', [2, 2, 1], 'разложения'),
  eq('H2O2', 'H2O + O2', [2, 2, 1], 'разложения'),
  eq('HgO', 'Hg + O2', [2, 2, 1], 'разложения'),
  eq('KClO3', 'KCl + O2', [2, 2, 3], 'разложения', true),
  eq('Fe(OH)3', 'Fe2O3 + H2O', [2, 1, 3], 'разложения', true),
  // Замещения
  eq('Zn + HCl', 'ZnCl2 + H2', [1, 2, 1, 1], 'замещения'),
  eq('Na + H2O', 'NaOH + H2', [2, 2, 2, 1], 'замещения'),
  eq('Ca + H2O', 'Ca(OH)2 + H2', [1, 2, 1, 1], 'замещения'),
  eq('Al + HCl', 'AlCl3 + H2', [2, 6, 2, 3], 'замещения', true),
  eq('Fe2O3 + H2', 'Fe + H2O', [1, 3, 2, 3], 'замещения', true),
  // Обмена
  eq('NaOH + H2SO4', 'Na2SO4 + H2O', [2, 1, 1, 2], 'обмена'),
  eq('BaCl2 + Na2SO4', 'BaSO4 + NaCl', [1, 1, 1, 2], 'обмена'),
  eq('CuSO4 + NaOH', 'Cu(OH)2 + Na2SO4', [1, 2, 1, 1], 'обмена'),
  eq('AlCl3 + NaOH', 'Al(OH)3 + NaCl', [1, 3, 1, 3], 'обмена', true),
  eq('Ca(OH)2 + HNO3', 'Ca(NO3)2 + H2O', [1, 2, 1, 2], 'обмена', true),
]

/** Уравнения только для вопроса о типе: коэффициенты все единицы, расставлять нечего */
const TYPE_ONLY: Equation[] = [
  eq('CaO + H2O', 'Ca(OH)2', [1, 1, 1], 'соединения'),
  eq('CaCO3', 'CaO + CO2', [1, 1, 1], 'разложения'),
  eq('Fe + CuSO4', 'FeSO4 + Cu', [1, 1, 1, 1], 'замещения'),
  eq('CuO + H2', 'Cu + H2O', [1, 1, 1, 1], 'замещения'),
  eq('NaCl + AgNO3', 'AgCl + NaNO3', [1, 1, 1, 1], 'обмена'),
  eq('HCl + NaOH', 'NaCl + H2O', [1, 1, 1, 1], 'обмена'),
]

const TYPE_HINT: Record<ReactionType, string> = {
  соединения: 'из нескольких веществ получается одно: A + B → AB',
  разложения: 'из одного вещества получается несколько: AB → A + B',
  замещения: 'простое вещество замещает атомы в сложном: A + BC → AC + B',
  обмена: 'два сложных вещества обмениваются составными частями: AB + CD → AD + CB',
}

const key = (e: Pick<Equation, 'left' | 'right'>) => [...e.left, '=', ...e.right].join('+')

export function balance(pool: Pick<Equation, 'left' | 'right' | 'coefs'>[], tag: string): BalanceQuestion {
  const e = pick(pool)
  return {
    kind: 'balance', id: `balance-${key(e)}`, tag,
    prompt: 'Расставь коэффициенты',
    left: e.left, right: e.right, answer: e.coefs,
    explain: equationText(e.left, e.right, e.coefs) + '.',
  }
}

export const balanceEasy = () => balance(EQUATIONS.filter((e) => !e.hard), 'Коэффициенты')
export const balanceHard = () => balance(EQUATIONS.filter((e) => e.hard), 'Коэффициенты')

export function reactionType(): ChoiceQuestion {
  const e = pick([...EQUATIONS, ...TYPE_ONLY])
  const text = equationText(e.left, e.right, e.coefs)
  const options = ['соединения', 'разложения', 'замещения', 'обмена']
  return {
    kind: 'choice', id: `type-${key(e)}`, tag: 'Типы реакций',
    prompt: `К какому типу относится реакция ${text}?`,
    options: options.map((o) => `Реакция ${o}`), correctIndex: options.indexOf(e.type),
    explain: `Это реакция ${e.type}: ${TYPE_HINT[e.type]}.`,
  }
}

/** Какой коэффициент стоит перед веществом — быстрый вопрос с выбором */
export function coefficientOf(): ChoiceQuestion {
  const e = pick(EQUATIONS)
  const all = [...e.left, ...e.right]
  // Спрашиваем про вещество с коэффициентом больше 1, чтобы вопрос не был тривиальным
  const candidates = all.map((f, i) => ({ f, c: e.coefs[i] })).filter((x) => x.c > 1)
  const { f, c } = pick(candidates)
  const { options, correctIndex } = makeOptions(String(c), ['1', '2', '3', '4', '5', '6'])
  const masked = equationText(e.left, e.right, e.coefs.map((k, i) => (all[i] === f ? 0 : k))).replace(/(^|\s)0/, '$1?')
  return {
    kind: 'choice', id: `coef-${key(e)}-${f}`, tag: 'Коэффициенты',
    prompt: `Какой коэффициент нужен вместо «?»: ${masked}`,
    options, correctIndex,
    explain: `${equationText(e.left, e.right, e.coefs)}.`,
  }
}
