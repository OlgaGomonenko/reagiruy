// Химические расчёты: разбор формул, молярная масса, проверка баланса уравнений.
// Всё считается программой из атомных масс датасета — вручную ответы не задаются.
import { el, schoolMass } from './generators/elements'

export type AtomCounts = Record<string, number>

/**
 * Разбирает формулу в число атомов каждого элемента: Ca(OH)2 → { Ca: 1, O: 2, H: 2 }.
 * Поддерживает вложенные скобки. Пометки ↑ ↓ игнорируются.
 */
export function parseFormula(formula: string): AtomCounts {
  const src = formula.replace(/[↑↓\s]/g, '')
  let pos = 0

  function readNumber(): number {
    const m = /^\d+/.exec(src.slice(pos))
    if (!m) return 1
    pos += m[0].length
    return Number(m[0])
  }

  function readGroup(): AtomCounts {
    const counts: AtomCounts = {}
    const add = (part: AtomCounts, k: number) => {
      for (const [s, n] of Object.entries(part)) counts[s] = (counts[s] ?? 0) + n * k
    }
    while (pos < src.length && src[pos] !== ')') {
      if (src[pos] === '(') {
        pos++
        const inner = readGroup()
        if (src[pos] !== ')') throw new Error(`Нет закрывающей скобки в ${formula}`)
        pos++
        add(inner, readNumber())
      } else {
        const m = /^[A-Z][a-z]?/.exec(src.slice(pos))
        if (!m) throw new Error(`Не удалось разобрать ${formula} с позиции ${pos}`)
        el(m[0]) // проверяем, что такой элемент существует
        pos += m[0].length
        add({ [m[0]]: 1 }, readNumber())
      }
    }
    return counts
  }

  const result = readGroup()
  if (pos !== src.length) throw new Error(`Лишняя скобка в ${formula}`)
  return result
}

/** Ar по-школьному числом: хлор 35,5, остальные — до целых */
export function arNumber(symbol: string): number {
  return Number(schoolMass(el(symbol)).replace(',', '.'))
}

/** Молярная масса в г/моль по школьным округлённым Ar */
export function molarMass(formula: string): number {
  const counts = parseFormula(formula)
  const sum = Object.entries(counts).reduce((s, [sym, n]) => s + arNumber(sym) * n, 0)
  return Math.round(sum * 10) / 10
}

/** Число как пишут в России: 58,5 */
export function ru(n: number): string {
  return String(n).replace('.', ',')
}

/** Расписанный расчёт молярной массы: M(H2SO4) = 2·1 + 32 + 4·16 = 98 г/моль */
export function molarMassSteps(formula: string): string {
  const counts = parseFormula(formula)
  const terms = Object.entries(counts).map(([sym, n]) => (n > 1 ? `${n}·${ru(arNumber(sym))}` : ru(arNumber(sym))))
  return `M(${formula}) = ${terms.join(' + ')} = ${ru(molarMass(formula))} г/моль`
}

export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b)
}

export function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
export const roman = (n: number) => ROMAN[n] ?? String(n)

/** Сумма атомов стороны уравнения с учётом коэффициентов */
export function sideCounts(formulas: string[], coefs: number[]): AtomCounts {
  const total: AtomCounts = {}
  formulas.forEach((f, i) => {
    for (const [s, n] of Object.entries(parseFormula(f))) total[s] = (total[s] ?? 0) + n * coefs[i]
  })
  return total
}

/** Уравнение сбалансировано: каждого элемента слева столько же, сколько справа */
export function isBalanced(left: string[], right: string[], coefs: number[]): boolean {
  const l = sideCounts(left, coefs.slice(0, left.length))
  const r = sideCounts(right, coefs.slice(left.length))
  const keys = new Set([...Object.keys(l), ...Object.keys(r)])
  return [...keys].every((k) => l[k] === r[k])
}

/** Наибольший общий делитель набора — для проверки, что коэффициенты нельзя сократить */
export function gcdAll(nums: number[]): number {
  return nums.reduce((a, b) => gcd(a, b))
}

/** Формула с коэффициентом для текста: 2H2O, но O2 при единице */
export const withCoef = (c: number, f: string) => (c === 1 ? f : `${c}${f}`)

export function equationText(left: string[], right: string[], coefs: number[]): string {
  const l = left.map((f, i) => withCoef(coefs[i], f)).join(' + ')
  const r = right.map((f, i) => withCoef(coefs[left.length + i], f)).join(' + ')
  return `${l} → ${r}`
}
