// Апробация: анкета, выгрузка результатов участника и сводка по классу.
// Всё анонимно: случайный код участника, по желанию — класс. Имён не собираем.
import type { CheckResult, Progress } from './progress'

export const SURVEY: string[] = [
  'Задания были понятными',
  'Разбор ошибок помогал понять тему',
  'Мне было интересно заниматься',
  'Я стал(а) лучше понимать химию',
  'Удобно заниматься с телефона',
  'Я бы продолжил(а) заниматься в приложении',
]

/** Запись одного участника: одна строка JSON, её ученик копирует и отправляет */
export interface StudyRecord {
  app: 'reagiruy'
  v: 1
  id: string
  group: string
  pre: CheckResult | null
  post: CheckResult | null
  usage: { xp: number; lessons: number; activeDays: number }
  survey: { answers: number[]; comment: string } | null
}

export function buildRecord(p: Progress): StudyRecord {
  const find = (kind: CheckResult['kind']) => p.study.checks.find((c) => c.kind === kind) ?? null
  return {
    app: 'reagiruy',
    v: 1,
    id: p.study.participant,
    group: p.study.group,
    pre: find('pre'),
    post: find('post'),
    usage: {
      xp: p.xp,
      lessons: Object.values(p.lessons).filter((l) => !l.skipped).length,
      activeDays: p.activeDays,
    },
    survey: p.study.survey ? { answers: p.study.survey.answers, comment: p.study.survey.comment } : null,
  }
}

/** Достаёт записи участников из вставленного текста; повторы одного кода — берётся последняя */
export function parseRecords(text: string): { records: StudyRecord[]; bad: { line: number; text: string }[] } {
  const byId = new Map<string, StudyRecord>()
  const bad: { line: number; text: string }[] = []
  // Каждая запись — объект {...} на отдельной строке; лишний текст вокруг (подписи из чата) пропускаем
  text.split(/\r?\n/).forEach((line, index) => {
    const start = line.indexOf('{')
    const end = line.lastIndexOf('}')
    if (start < 0 || end < start) {
      // Пустые строки пропускаем, остальное без {…} — явно не запись
      if (line.trim()) bad.push({ line: index + 1, text: line.trim() })
      return
    }
    try {
      const r = JSON.parse(line.slice(start, end + 1)) as Partial<StudyRecord>
      if (r.app !== 'reagiruy' || typeof r.id !== 'string') throw new Error('не запись')
      byId.set(r.id, r as StudyRecord)
    } catch {
      bad.push({ line: index + 1, text: line.trim() })
    }
  })
  return { records: [...byId.values()], bad }
}

export const pct = (c: CheckResult | null) => (c && c.total ? Math.round((c.correct / c.total) * 100) : null)

export function mean(values: (number | null)[]): number | null {
  const xs = values.filter((v): v is number => v !== null && Number.isFinite(v))
  return xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null
}

/** CSV для Excel/Google Таблиц: разделитель «;», дробная часть через запятую */
export function toCsv(records: StudyRecord[]): string {
  const head = ['код', 'класс', 'вход %', 'итог %', 'прирост', 'уроков', 'дней', 'XP', ...SURVEY.map((_, i) => `анкета ${i + 1}`), 'комментарий']
  const cell = (v: string | number | null) => {
    const s = v === null ? '' : String(v)
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const rows = records.map((r) => {
    const pre = pct(r.pre)
    const post = pct(r.post)
    return [
      r.id,
      r.group,
      pre,
      post,
      pre !== null && post !== null ? post - pre : null,
      r.usage?.lessons ?? null,
      r.usage?.activeDays ?? null,
      r.usage?.xp ?? null,
      ...SURVEY.map((_, i) => r.survey?.answers?.[i] ?? null),
      r.survey?.comment ?? '',
    ]
      .map(cell)
      .join(';')
  })
  // BOM — чтобы Excel открыл кириллицу правильно
  return '\uFEFF' + [head.join(';'), ...rows].join('\r\n')
}

export function downloadText(filename: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
