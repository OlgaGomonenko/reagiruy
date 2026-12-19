// Наборы заданий для тестов: пропуск главы и входной/итоговый тест апробации
import type { Chapter, Question } from '../types'
import { CHAPTERS } from './chapters'
import { sample, shuffle } from './random'

/** Доля верных ответов, чтобы тест пропуска главы считался сданным */
export const PASS_SHARE = 0.8

/** Около 12 заданий: поровну из каждого урока главы */
export function chapterTest(chapter: Chapter): Question[] {
  const per = Math.max(2, Math.round(12 / chapter.lessons.length))
  const seen = new Set<string>()
  const result: Question[] = []
  for (const lesson of chapter.lessons) {
    for (const q of lesson.makeQuestions(per)) {
      if (!seen.has(q.id)) {
        seen.add(q.id)
        result.push(q)
      }
    }
  }
  return shuffle(result)
}

/**
 * Входной и итоговый тест: по два задания из каждой главы, из двух разных уроков.
 * Возвращает задания и главу каждого задания — для разбивки результата.
 */
export function diagnosticTest(): { questions: Question[]; chapterOf: Record<string, string> } {
  const chapterOf: Record<string, string> = {}
  const questions: Question[] = []
  for (const chapter of CHAPTERS) {
    for (const lesson of sample(chapter.lessons, 2)) {
      // Генератор может вернуть уже взятое задание — тогда берём следующее из набора.
      // «Соедини пары» не берём: в тесте каждое задание — один ответ
      const q = lesson.makeQuestions(lesson.size).find((x) => x.kind !== 'match' && !(x.id in chapterOf))
      if (q) {
        chapterOf[q.id] = chapter.id
        questions.push(q)
      }
    }
  }
  return { questions, chapterOf }
}
