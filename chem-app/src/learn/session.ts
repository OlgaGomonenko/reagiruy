// Логика прохождения набора заданий: очередь, повтор ошибок в конце, подсчёт точности
import { useState } from 'react'
import type { Question } from '../types'
import { shuffle } from './random'

/** Та же задача с перемешанными вариантами — чтобы ответ не запоминался по позиции */
export function reshuffle(q: Question): Question {
  if (q.kind !== 'choice') return q
  const correct = q.options[q.correctIndex]
  const options = shuffle(q.options)
  return { ...q, options, correctIndex: options.indexOf(correct) }
}

/** Проверка введённого ответа: точное совпадение; «почти» — если ошибка только в регистре букв */
export function checkInput(value: string, answers: string[], numeric = false): { correct: boolean; nearMiss: boolean } {
  if (numeric) {
    // «58,5», «58.5» и «58,5 г/моль» — один и тот же ответ
    const num = (x: string) => Number((/-?\d+(?:[.,]\d+)?/.exec(x)?.[0] ?? 'NaN').replace(',', '.'))
    const v = num(value)
    return { correct: answers.some((a) => num(a) === v), nearMiss: false }
  }
  const v = value.trim().replace(/\s+/g, ' ')
  if (answers.includes(v)) return { correct: true, nearMiss: false }
  const lower = v.toLowerCase()
  return { correct: false, nearMiss: answers.some((a) => a.toLowerCase() === lower) }
}

interface SessionOptions {
  /** Вызывается один раз на задание — при первой попытке */
  onFirstAttempt: (q: Question, correct: boolean) => void
  /** Повторять ошибки в конце набора; в тестах — нет */
  retry?: boolean
}

export function useSession(initial: Question[], { onFirstAttempt, retry = true }: SessionOptions) {
  const [queue, setQueue] = useState<Question[]>(initial)
  const [pos, setPos] = useState(0)
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({})
  const [solved, setSolved] = useState(0)

  const total = initial.length
  const current = queue[pos] as Question | undefined
  const finished = pos >= queue.length

  /** Зафиксировать ответ на текущее задание */
  function answer(correct: boolean) {
    if (!current) return
    if (!(current.id in firstTry)) {
      setFirstTry((prev) => ({ ...prev, [current.id]: correct }))
      onFirstAttempt(current, correct)
    }
    // Пары собираются до конца в любом случае, поэтому не повторяются
    if (correct || current.kind === 'match' || !retry) setSolved((s) => s + 1)
    else setQueue((prev) => [...prev, reshuffle(current)])
  }

  function next() {
    setPos((p) => p + 1)
  }

  const correctFirst = Object.values(firstTry).filter(Boolean).length

  return {
    current,
    pos,
    finished,
    /** Текущее задание — последнее в очереди */
    isLast: pos === queue.length - 1,
    total,
    solved,
    correctFirst,
    accuracy: total ? correctFirst / total : 0,
    answer,
    next,
  }
}
