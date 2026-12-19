// Генераторы заданий по элементам. Все числа берутся из датасета elements.json
// (Periodic-Table-JSON, CC BY-SA 3.0) — ничего не придумывается вручную.
import type { ChemicalElement, ChoiceQuestion, InputQuestion, MatchQuestion } from '../../types'
import elementsData from '../../data/elements.json'
import { makeOptions, pick, sample } from '../random'

const all = elementsData as ChemicalElement[]
const bySymbol = new Map(all.map((e) => [e.symbol, e]))

/** Элемент по символу; ошибка сразу видна при разработке, если символ опечатан */
export function el(symbol: string): ChemicalElement {
  const found = bySymbol.get(symbol)
  if (!found) throw new Error(`Нет элемента с символом ${symbol}`)
  return found
}

const els = (symbols: string[]) => symbols.map(el)

/** Элементы школьного курса: первые 38 и известные тяжёлые металлы, йод, барий */
export const SCHOOL = all.filter((e) => e.atomicNumber <= 38 || [47, 50, 53, 56, 78, 79, 80, 82].includes(e.atomicNumber))

/** Самые частые элементы — для первого урока */
export const BASIC = els(['H', 'He', 'Li', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'S', 'Cl', 'K', 'Ca'])

/** Элементы, у которых символ образован от латинского названия, непохожего на русское */
export const LATIN = els(['H', 'C', 'N', 'O', 'Na', 'Si', 'S', 'K', 'Fe', 'Cu', 'Ag', 'Sn', 'Au', 'Hg', 'Pb'])

/** Как читается символ на уроке химии */
export const READING: Record<string, string> = {
  H: 'аш', C: 'цэ', N: 'эн', O: 'о', Na: 'натрий', Si: 'силициум', P: 'пэ', S: 'эс', K: 'калий',
  Fe: 'феррум', Cu: 'купрум', Ag: 'аргентум', Sn: 'станнум', Au: 'аурум', Hg: 'гидраргирум', Pb: 'плюмбум',
}

/** Относительная атомная масса так, как её округляют в школьных расчётах (хлор — 35,5) */
export function schoolMass(e: ChemicalElement): string {
  if (e.symbol === 'Cl') return '35,5'
  return String(Math.round(e.atomicMass))
}

const reading = (e: ChemicalElement) => (READING[e.symbol] ? ` (читается «${READING[e.symbol]}»)` : '')

// ───────────── Символы и названия ─────────────

export function nameBySymbol(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const { options, correctIndex } = makeOptions(e.name, pool.map((x) => x.name))
  return {
    kind: 'choice', id: `name-by-symbol-${e.symbol}`, tag: 'Символы',
    prompt: 'Какой элемент обозначается этим символом?', display: e.symbol,
    options, correctIndex,
    explain: `${e.symbol} — ${e.name.toLowerCase()}${reading(e)}.`,
  }
}

export function symbolByName(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const { options, correctIndex } = makeOptions(e.symbol, pool.map((x) => x.symbol))
  return {
    kind: 'choice', id: `symbol-by-name-${e.symbol}`, tag: 'Символы',
    prompt: `Выбери символ элемента «${e.name}»`,
    options, correctIndex,
    explain: `${e.name} обозначается ${e.symbol}${reading(e)}.`,
  }
}

export function typeSymbol(pool: ChemicalElement[]): InputQuestion {
  const e = pick(pool)
  return {
    kind: 'input', id: `type-symbol-${e.symbol}`, tag: 'Символы',
    prompt: `Напиши символ элемента «${e.name}»`, placeholder: 'Например, Mg',
    answers: [e.symbol],
    explain: `${e.name} — ${e.symbol}. Первая буква символа заглавная, вторая строчная.`,
  }
}

export function symbolByLatin(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const { options, correctIndex } = makeOptions(e.symbol, pool.map((x) => x.symbol))
  return {
    kind: 'choice', id: `symbol-by-latin-${e.symbol}`, tag: 'Латынь',
    prompt: `Латинское название — ${e.nameLatin}. Какой это символ?`,
    options, correctIndex,
    explain: `${e.nameLatin} → ${e.symbol}: символ берётся из первых букв латинского названия. По-русски — ${e.name.toLowerCase()}.`,
  }
}

export function matchSymbols(pool: ChemicalElement[]): MatchQuestion {
  const chosen = sample(pool, 4)
  return {
    kind: 'match', id: `match-${chosen.map((e) => e.symbol).sort().join('-')}`, tag: 'Пары',
    prompt: 'Соедини символ с названием',
    pairs: chosen.map((e) => [e.symbol, e.name]),
    explain: chosen.map((e) => `${e.symbol} — ${e.name.toLowerCase()}`).join(', ') + '.',
  }
}

// ───────────── Порядковый номер ─────────────

export function numberOf(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const z = e.atomicNumber
  const near = [z - 2, z - 1, z + 1, z + 2, z + 3].filter((n) => n > 0).map(String)
  const { options, correctIndex } = makeOptions(String(z), near)
  return {
    kind: 'choice', id: `number-of-${e.symbol}`, tag: 'Порядковый номер',
    prompt: `Какой порядковый номер у элемента «${e.name}»?`, display: e.symbol,
    options, correctIndex,
    explain: `${e.name} стоит в клетке № ${z}.`,
  }
}

export function elementByNumber(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const { options, correctIndex } = makeOptions(e.name, pool.map((x) => x.name))
  return {
    kind: 'choice', id: `element-by-number-${e.symbol}`, tag: 'Порядковый номер',
    prompt: `Какой элемент стоит в клетке № ${e.atomicNumber}?`,
    options, correctIndex,
    explain: `№ ${e.atomicNumber} — ${e.name.toLowerCase()} (${e.symbol}).`,
  }
}

export function protonsOf(pool: ChemicalElement[]): InputQuestion {
  const e = pick(pool)
  return {
    kind: 'input', id: `protons-of-${e.symbol}`, tag: 'Строение атома',
    prompt: `Сколько протонов в ядре атома элемента «${e.name}»?`, display: e.symbol, placeholder: 'Число',
    answers: [String(e.atomicNumber)],
    explain: `Число протонов равно порядковому номеру: у ${e.symbol} это ${e.atomicNumber}.`,
  }
}

// ───────────── Атомная масса ─────────────

export function massOf(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const correct = schoolMass(e)
  const { options, correctIndex } = makeOptions(correct, pool.map(schoolMass))
  return {
    kind: 'choice', id: `mass-of-${e.symbol}`, tag: 'Атомная масса',
    prompt: `Чему равна относительная атомная масса Ar элемента «${e.name}» (округлённо)?`, display: e.symbol,
    options, correctIndex,
    explain: `Ar(${e.symbol}) = ${e.atomicMass} ≈ ${correct}.`,
  }
}

export function heavier(pool: ChemicalElement[]): ChoiceQuestion {
  // Берём два элемента с заметной разницей масс, чтобы вопрос был однозначным
  let a = pick(pool)
  let b = pick(pool)
  while (a === b || Math.abs(a.atomicMass - b.atomicMass) < 2) {
    a = pick(pool)
    b = pick(pool)
  }
  const heavy = a.atomicMass > b.atomicMass ? a : b
  const options = [a.name, b.name]
  return {
    kind: 'choice', id: `heavier-${[a.symbol, b.symbol].sort().join('-')}`, tag: 'Атомная масса',
    prompt: 'Атом какого элемента тяжелее?',
    options, correctIndex: options.indexOf(heavy.name),
    explain: `Ar(${a.symbol}) ≈ ${schoolMass(a)}, Ar(${b.symbol}) ≈ ${schoolMass(b)}. Тяжелее — ${heavy.name.toLowerCase()}.`,
  }
}

// ───────────── Периоды и семейства ─────────────

export function periodOf(pool: ChemicalElement[]): ChoiceQuestion {
  const e = pick(pool)
  const { options, correctIndex } = makeOptions(String(e.period), ['1', '2', '3', '4', '5', '6'])
  return {
    kind: 'choice', id: `period-of-${e.symbol}`, tag: 'Периоды',
    prompt: `В каком периоде находится элемент «${e.name}»?`, display: e.symbol,
    options, correctIndex,
    explain: `${e.name} — в ${e.period}-м периоде: у его атома ${e.period} электронн${e.period === 1 ? 'ый слой' : e.period < 5 ? 'ых слоя' : 'ых слоёв'}.`,
  }
}

/** Семейства, принадлежность к которым однозначна в любом школьном учебнике */
const FAMILIES: { name: string; members: string[] }[] = [
  { name: 'Щелочные металлы', members: ['Li', 'Na', 'K', 'Rb'] },
  { name: 'Галогены', members: ['F', 'Cl', 'Br', 'I'] },
  { name: 'Благородные газы', members: ['He', 'Ne', 'Ar', 'Kr'] },
]

export function familyOf(): ChoiceQuestion {
  const family = pick(FAMILIES)
  const e = el(pick(family.members))
  const options = FAMILIES.map((f) => f.name)
  return {
    kind: 'choice', id: `family-of-${e.symbol}`, tag: 'Семейства',
    prompt: `К какому семейству относится ${e.name.toLowerCase()}?`, display: e.symbol,
    options, correctIndex: options.indexOf(family.name),
    explain: `${family.name}: ${family.members.join(', ')}.`,
  }
}

const METALS = els(['Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'Al', 'Fe', 'Cu', 'Zn', 'Ag', 'Au', 'Hg', 'Pb', 'Sn', 'Cr', 'Mn'])
const NONMETALS = els(['H', 'C', 'N', 'O', 'F', 'P', 'S', 'Cl', 'Br', 'I'])

export function metalOrNot(): ChoiceQuestion {
  const isMetal = Math.random() < 0.5
  const e = pick(isMetal ? METALS : NONMETALS)
  const options = ['Металл', 'Неметалл']
  return {
    kind: 'choice', id: `metal-or-not-${e.symbol}`, tag: 'Металлы и неметаллы',
    prompt: `${e.name} — это металл или неметалл?`, display: e.symbol,
    options, correctIndex: isMetal ? 0 : 1,
    explain: isMetal
      ? `${e.name} — металл.`
      : `${e.name} — неметалл. Неметаллы расположены в правом верхнем углу таблицы, водород — особый случай.`,
  }
}
