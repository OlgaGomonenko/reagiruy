// Небольшие помощники для случайного выбора в генераторах заданий
import type { Question } from '../types'

/** Новый перемешанный массив (алгоритм Фишера — Йетса) */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** Случайный элемент массива */
export function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

/** n разных случайных элементов массива */
export function sample<T>(items: readonly T[], n: number): T[] {
  return shuffle(items).slice(0, n)
}

/**
 * Варианты ответа: правильный + до (total - 1) неправильных без повторов.
 * Возвращает перемешанные варианты и индекс правильного.
 */
export function makeOptions(correct: string, distractors: readonly string[], total = 4) {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct)))
  const options = shuffle([correct, ...sample(unique, total - 1)])
  return { options, correctIndex: options.indexOf(correct) }
}

/**
 * Собирает набор заданий без повторов: по очереди вызывает генераторы,
 * пропуская задания, id которых уже встречался.
 */
export function collectUnique(generators: (() => Question)[], size: number): Question[] {
  const result: Question[] = []
  const seen = new Set<string>()
  let attempts = 0
  while (result.length < size && attempts < size * 30) {
    const q = generators[attempts % generators.length]()
    attempts++
    if (seen.has(q.id)) continue
    seen.add(q.id)
    result.push(q)
  }
  return shuffle(result)
}
