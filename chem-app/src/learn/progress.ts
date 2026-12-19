// Прогресс ученика: хранится только на этом устройстве (localStorage), без регистрации
import { useSyncExternalStore } from 'react'
import type { Question } from '../types'

const STORAGE_KEY = 'reagiruy-progress-v1'

/** Через сколько дней повторить ошибку на каждой ступени: 0 — сегодня, затем 1, 3, 7 */
const REVIEW_INTERVALS = [0, 1, 3, 7]

export interface Mistake {
  question: Question
  /** Ступень интервального повторения; после последней ошибка считается выученной */
  box: number
  /** День, начиная с которого ошибку пора повторить (ГГГГ-ММ-ДД) */
  due: string
}

export interface LessonRecord {
  /** Лучшая точность, 0..1 */
  best: number
  times: number
  /** Урок засчитан тестом пропуска главы, а не пройден */
  skipped?: boolean
}

/** Результат входного или итогового теста для апробации */
export interface CheckResult {
  kind: 'pre' | 'post'
  day: string
  correct: number
  total: number
  seconds: number
  /** По главам: [верно, всего] */
  byChapter: Record<string, [number, number]>
}

/** Данные для апробации; всё анонимно: случайный код участника и, по желанию, класс */
export interface Study {
  participant: string
  group: string
  checks: CheckResult[]
  /** Оценки утверждений анкеты 1..5 и комментарий */
  survey: { day: string; answers: number[]; comment: string } | null
}

export interface Progress {
  xp: number
  lessons: Record<string, LessonRecord>
  streak: { count: number; lastDay: string | null }
  today: { day: string; xp: number }
  dailyGoal: number
  mistakes: Mistake[]
  /** Сколько разных дней ученик занимался */
  activeDays: number
  study: Study
}

function newParticipant(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(4))
  return 'R-' + Array.from(bytes, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 6).toUpperCase()
}

const DEFAULT: Progress = {
  xp: 0,
  lessons: {},
  streak: { count: 0, lastDay: null },
  today: { day: '', xp: 0 },
  dailyGoal: 30,
  mistakes: [],
  activeDays: 0,
  study: { participant: '', group: '', checks: [], survey: null },
}

/** Сегодняшняя дата по местному времени в формате ГГГГ-ММ-ДД */
export function todayKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return todayKey(new Date(y, m - 1, d + n))
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT
    const parsed = JSON.parse(raw) as Partial<Progress>
    return { ...DEFAULT, ...parsed, study: { ...DEFAULT.study, ...parsed.study } }
  } catch {
    return DEFAULT
  }
}

let state: Progress = load()
if (!state.study.participant) {
  state = { ...state, study: { ...state.study, participant: newParticipant() } }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Без хранилища код участника будет новым при каждой загрузке
  }
}
const listeners = new Set<() => void>()

function save(next: Progress) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Хранилище переполнено или запрещено — прогресс останется до перезагрузки
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Текущий прогресс; компонент перерисуется при любом изменении */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state)
}

/** Серия «живая», если последний урок был сегодня или вчера */
export function activeStreak(p: Progress): number {
  const today = todayKey()
  if (p.streak.lastDay === today || p.streak.lastDay === addDays(today, -1)) return p.streak.count
  return 0
}

export function todayXp(p: Progress): number {
  return p.today.day === todayKey() ? p.today.xp : 0
}

export function dueMistakes(p: Progress): Mistake[] {
  const today = todayKey()
  return p.mistakes.filter((m) => m.due <= today)
}

/** Записывает пройденный урок или повторение: XP, серия дней, лучшая точность */
export function finishSession(opts: { key: string | null; accuracy: number; xp: number }) {
  const today = todayKey()
  const p = state
  const streakCount =
    p.streak.lastDay === today
      ? p.streak.count
      : p.streak.lastDay === addDays(today, -1)
        ? p.streak.count + 1
        : 1
  const lessons = { ...p.lessons }
  if (opts.key) {
    const prev = lessons[opts.key]
    lessons[opts.key] = { best: Math.max(prev?.best ?? 0, opts.accuracy), times: (prev?.times ?? 0) + 1 }
  }
  save({
    ...p,
    xp: p.xp + opts.xp,
    lessons,
    streak: { count: streakCount, lastDay: today },
    activeDays: p.activeDays + (p.streak.lastDay === today ? 0 : 1),
    today: { day: today, xp: (p.today.day === today ? p.today.xp : 0) + opts.xp },
  })
}

/** Ошибка в задании: попадает в «Повторение» на сегодня */
export function recordMistake(question: Question) {
  const today = todayKey()
  const rest = state.mistakes.filter((m) => m.question.id !== question.id)
  // Храним не больше 60 последних ошибок
  save({ ...state, mistakes: [{ question, box: 0, due: today }, ...rest].slice(0, 60) })
}

/** Ответ в повторении: верно — ступень выше, неверно — снова с нуля */
export function reviewAnswer(questionId: string, correct: boolean) {
  const today = todayKey()
  const mistakes = state.mistakes.flatMap((m) => {
    if (m.question.id !== questionId) return [m]
    if (!correct) return [{ ...m, box: 0, due: addDays(today, 1) }]
    const box = m.box + 1
    if (box >= REVIEW_INTERVALS.length) return []
    return [{ ...m, box, due: addDays(today, REVIEW_INTERVALS[box]) }]
  })
  save({ ...state, mistakes })
}

/** Тест пропуска главы сдан: непройденные уроки главы засчитываются */
export function skipLessons(keys: string[], accuracy: number) {
  const lessons = { ...state.lessons }
  for (const k of keys) if (!lessons[k]) lessons[k] = { best: accuracy, times: 0, skipped: true }
  save({ ...state, lessons })
}

export function saveCheck(result: CheckResult) {
  // Хранится последний результат каждого вида
  const checks = [...state.study.checks.filter((c) => c.kind !== result.kind), result]
  save({ ...state, study: { ...state.study, checks } })
}

export function saveSurvey(answers: number[], comment: string) {
  save({ ...state, study: { ...state.study, survey: { day: todayKey(), answers, comment } } })
}

export function setStudyGroup(group: string) {
  save({ ...state, study: { ...state.study, group } })
}

export function resetProgress() {
  // Код участника сохраняется, чтобы не путать результаты одного ученика
  save({ ...DEFAULT, study: { ...DEFAULT.study, participant: state.study.participant } })
}
